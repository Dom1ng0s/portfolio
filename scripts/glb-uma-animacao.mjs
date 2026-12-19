/* Deixa num GLB uma unica animacao e reempacota o buffer, descartando accessors
   e bufferViews orfaos. Sem dependencia: le e escreve o container glTF binario
   na mao.

   Foi com isto que public/models/boi.glb saiu do original. A fonte e "Bull", de
   Quaternius, dominio publico (CC0), em https://poly.pizza/m/a8PIIYwF7r - 25
   animacoes e 1.038.360 bytes. Guardando so a caminhada:

     node scripts/glb-uma-animacao.mjs bull.glb public/models/boi.glb Walk

   300.604 bytes, 90 KB comprimidos. */
import fs from "node:fs";
const [, , input, output, keepName] = process.argv;

const file = fs.readFileSync(input);
const jsonLength = file.readUInt32LE(12);
const json = JSON.parse(file.slice(20, 20 + jsonLength).toString("utf8"));
const binStart = 20 + jsonLength + 8;
const bin = file.slice(binStart, binStart + file.readUInt32LE(20 + jsonLength));

json.animations = (json.animations || []).filter((a) => a.name === keepName);
if (json.animations.length !== 1) throw new Error("animacao nao encontrada: " + keepName);

const used = new Set();
const useAccessor = (i) => { if (i !== undefined && i !== null) used.add(i); };
for (const mesh of json.meshes || []) {
  for (const prim of mesh.primitives) {
    Object.values(prim.attributes).forEach(useAccessor);
    useAccessor(prim.indices);
    for (const target of prim.targets || []) Object.values(target).forEach(useAccessor);
  }
}
for (const skin of json.skins || []) useAccessor(skin.inverseBindMatrices);
for (const anim of json.animations) for (const s of anim.samplers) { useAccessor(s.input); useAccessor(s.output); }

const keptAccessors = [...used].sort((a, b) => a - b);
const accessorMap = new Map(keptAccessors.map((old, i) => [old, i]));
const viewsNeeded = [...new Set(keptAccessors
  .map((i) => json.accessors[i].bufferView)
  .filter((v) => v !== undefined))].sort((a, b) => a - b);
const viewMap = new Map(viewsNeeded.map((old, i) => [old, i]));

const chunks = [];
let offset = 0;
const newViews = viewsNeeded.map((old) => {
  const view = json.bufferViews[old];
  const start = view.byteOffset || 0;
  chunks.push(bin.slice(start, start + view.byteLength));
  const next = { buffer: 0, byteOffset: offset, byteLength: view.byteLength };
  if (view.byteStride !== undefined) next.byteStride = view.byteStride;
  if (view.target !== undefined) next.target = view.target;
  offset += view.byteLength;
  const pad = (4 - (offset % 4)) % 4;
  if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; }
  return next;
});

json.accessors = keptAccessors.map((old) => {
  const a = { ...json.accessors[old] };
  if (a.bufferView !== undefined) a.bufferView = viewMap.get(a.bufferView);
  return a;
});
json.bufferViews = newViews;
for (const mesh of json.meshes || []) for (const prim of mesh.primitives) {
  for (const k of Object.keys(prim.attributes)) prim.attributes[k] = accessorMap.get(prim.attributes[k]);
  if (prim.indices !== undefined) prim.indices = accessorMap.get(prim.indices);
  for (const target of prim.targets || []) for (const k of Object.keys(target)) target[k] = accessorMap.get(target[k]);
}
for (const skin of json.skins || []) if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = accessorMap.get(skin.inverseBindMatrices);
for (const anim of json.animations) for (const s of anim.samplers) { s.input = accessorMap.get(s.input); s.output = accessorMap.get(s.output); }

const newBin = Buffer.concat(chunks);
json.buffers = [{ byteLength: newBin.length }];
let jsonBuf = Buffer.from(JSON.stringify(json), "utf8");
while (jsonBuf.length % 4) jsonBuf = Buffer.concat([jsonBuf, Buffer.from(" ")]);

const header = Buffer.alloc(12);
header.write("glTF", 0); header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonBuf.length + 8 + newBin.length, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(jsonBuf.length, 0); jsonHeader.write("JSON", 4);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(newBin.length, 0); binHeader.writeUInt32LE(0x004e4942, 4);
fs.writeFileSync(output, Buffer.concat([header, jsonHeader, jsonBuf, binHeader, newBin]));
console.log("entrada", file.length, "-> saida", fs.statSync(output).size);
