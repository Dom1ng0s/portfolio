import {
  AmbientLight, BoxGeometry, Color, DirectionalLight, Group, Mesh, MeshStandardMaterial,
  OrthographicCamera, Scene, SphereGeometry, Vector3, WebGLRenderer,
} from "three";

/** @type {boolean | undefined} */
let webgl2;

/* O teste de suporte precisa de um canvas descartavel: getContext() CRIA o
   contexto, e o segundo pedido devolve o mesmo objeto ignorando os atributos.
   Testar no proprio canvas da cena fazia o WebGLRenderer perder alpha e
   antialias sem avisar. */
function supportsWebGL2() {
  if (webgl2 === undefined) {
    try {
      webgl2 = Boolean(document.createElement("canvas").getContext("webgl2"));
    } catch {
      webgl2 = false;
    }
  }
  return webgl2;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {"stack" | "matching" | "individual" | "command"} kind
 */
export function createPortfolioRenderer(canvas, kind) {
  if (!supportsWebGL2()) return;

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const isStack = kind === "stack";
  /* A pilha do hero e quadrada: so assim as tres placas ficam longe o bastante
     umas das outras para cada rotulo caber na linha da sua placa. */
  const frame = isStack ? [420, 420, 2.7, 2.7] : [480, 240, 4, 2];
  renderer.setSize(frame[0], frame[1], false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-frame[2], frame[2], frame[3], -frame[3], 0.1, 50);
  camera.position.set(2.6, 4, 10);
  camera.lookAt(0, 0, 0);
  const light = new DirectionalLight(0xfff2db, 2.5);
  light.position.set(-3, 7, 5);
  scene.add(new AmbientLight(0xffffff, 1.6), light);

  /* Materiais pintados por token do CSS. O valor e lido do proprio canvas, que
     herda as custom properties do tema em vigor; guardamos o token para poder
     repintar quando o tema trocar, sem recriar a cena. */
  const styles = getComputedStyle(canvas);
  /** @type {{ material: MeshStandardMaterial, paint: string }[]} */
  const painted = [];

  /** @param {string} paint token --scene-* ou cor literal */
  function resolve(paint) {
    if (!paint.startsWith("--")) return paint;
    return styles.getPropertyValue(paint).trim() || "#888888";
  }

  function solid(geometry, paint) {
    const material = new MeshStandardMaterial({ color: new Color(resolve(paint)), roughness: 0.8 });
    painted.push({ material, paint });
    return new Mesh(geometry, material);
  }

  function box(parent, paint, x, y, z, width, height, depth) {
    const mesh = solid(new BoxGeometry(width, height, depth), paint);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function oval(parent, paint, x, y, z, width, height, depth) {
    const mesh = solid(new SphereGeometry(1, 24, 16), paint);
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    parent.add(mesh);
    return mesh;
  }

  const clamp = (value) => Math.min(Math.max(value, 0), 1);
  const ease = (t) => t * t * (3 - 2 * t);

  let update;
  /** @type {(() => number[]) | undefined} */
  let anchors;
  if (isStack) {
    const plates = ["--scene-deep", "--scene-mid", "--scene-shallow"]
      .map((paint) => box(scene, paint, 0, 0, 0, 4.2, 0.28, 2.2));
    update = (progress) => {
      const settled = 1 - (1 - progress) ** 2;
      plates.forEach((plate, index) => {
        plate.position.y = (index - 1) * (0.95 + 0.7 * (1 - settled));
        plate.rotation.y = (index - 1) * 0.5 * (1 - settled);
      });
    };
    /* Onde o rotulo de cada placa tem de ficar, em fracao da altura do canvas.
       Sai da projecao da propria placa, entao continua certo se a camera mudar. */
    const point = new Vector3();
    anchors = () => plates.map((plate, index) => {
      /* Sempre a posicao de repouso: o rotulo nao acompanha a montagem, senao
         ele sai do lugar quando a animacao ainda esta no comeco. */
      point.set(0, (index - 1) * 0.95, 0).project(camera);
      return (1 - point.y) / 2;
    });
  } else if (kind === "matching") {
    const nodes = [-2.6, 0, 2.6];
    box(scene, "--scene-rail", 0, -0.34, 0, 5.25, 0.08, 0.08);
    const blocks = nodes.map((x) => box(scene, "--scene-node", x, 0, 0, 1.07, 0.8, 0.86));
    const packet = oval(scene, "--scene-packet", 0, 0.61, 0, 0.22, 0.22, 0.22);
    update = (progress) => {
      packet.position.x = nodes[0] + (nodes[2] - nodes[0]) * ease(progress);
      /* O no que esta com o pacote sobe e cresce junto. So levantar deixava o
         bloco solto no ar, e a amplitude antiga rendia menos de 8 px na largura
         em que o canvas aparece. */
      blocks.forEach((block, index) => {
        const near = ease(clamp(1 - Math.abs(packet.position.x - nodes[index]) / 0.95));
        block.position.y = 0.12 * near;
        block.scale.setScalar(1 + 0.16 * near);
      });
    };
  } else {
    /* A unidade inteira: 24 avaliacoes. O perfil individual so alcanca a sua; o
       comando alcanca as 18 concluidas. E o mesmo endpoint nos dois casos, o que
       muda e o escopo - e e isso que a cena tem de mostrar. Dois cubos trocando
       um pacote nao diziam nada que o texto ao lado ja nao dissesse. */
    const isCommand = kind === "command";
    const columns = 6;
    const rows = 4;
    const gap = 0.92;
    /* Mascara fixa das 6 pendentes, escolhida espalhada para o bloco aceso nao
       sair em quadrado. */
    const pending = new Set([3, 7, 10, 16, 19, 22]);
    const mine = 9;
    const reached = (index) => (isCommand ? !pending.has(index) : index === mine);

    box(scene, "--scene-rail", 0, -0.03, 0, columns * gap, 0.06, rows * gap);
    const cells = Array.from({ length: columns * rows }, (unused, index) => box(
      scene,
      reached(index) ? (isCommand ? "--scene-packet-alt" : "--scene-packet") : "--scene-node",
      ((index % columns) - (columns - 1) / 2) * gap,
      0,
      (Math.floor(index / columns) - (rows - 1) / 2) * gap,
      0.64, 1, 0.64,
    ));

    update = (progress) => {
      cells.forEach((cell, index) => {
        const delay = (index % columns) * 0.03 + Math.floor(index / columns) * 0.05;
        const risen = reached(index) ? ease(clamp((progress - delay) / 0.45)) : 0;
        /* A caixa nasce com altura 1, entao a escala em y e a altura, e metade
           dela na posicao mantem a base assentada na placa. */
        const height = 0.12 + 0.58 * risen;
        cell.scale.y = height;
        cell.position.y = height / 2;
      });
    };
  }

  let last = 0;

  return {
    /** @param {number} progress */
    draw(progress) {
      last = progress;
      update(progress);
      renderer.render(scene, camera);
    },
    /** Rele os tokens do CSS e redesenha. Chamado quando o tema troca. */
    retint() {
      for (const { material, paint } of painted) material.color.set(resolve(paint));
      update(last);
      renderer.render(scene, camera);
    },
    /** Fracao vertical (0 no topo, 1 na base) de cada rotulo da pilha. */
    anchors() {
      return anchors?.();
    },
    dispose() {
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}

/**
 * Cena da pesagem: o boi e um modelo pronto, nao geometria montada aqui.
 *
 * Cinco tentativas de modelar um bovino com primitivas (elipsoides empilhados,
 * depois silhueta extrudada) renderam bicho de brinquedo: primitiva e boa em
 * forma abstrata, como as placas do hero e a grade da unidade, e ruim em
 * anatomia. O modelo e "Bull", de Quaternius, dominio publico (CC0), via
 * poly.pizza/m/a8PIIYwF7r. Vem com 25 animacoes e 1,0 MB; o arquivo em
 * public/models/boi.glb ficou so com a caminhada, em 300 KB (90 KB comprimidos).
 *
 * @param {HTMLCanvasElement} canvas
 */
export async function createWeighingModel(canvas) {
  if (!supportsWebGL2()) return;

  const [{ AnimationMixer, Box3, Vector3 }, { GLTFLoader }] = await Promise.all([
    import("three"),
    import("three/addons/loaders/GLTFLoader.js"),
  ]);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(320, 290, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-3, 3, 2.72, -2.72, 0.1, 50);
  /* A camera olha para o estrado, nao para a origem: e ali que o boi termina. */
  camera.position.set(1, 2, 10);
  camera.lookAt(1, -0.5, 0);
  scene.add(new AmbientLight(0xffffff, 1.6));
  const light = new DirectionalLight(0xfff2db, 2.5);
  light.position.set(-3, 7, 5);
  scene.add(light);

  const deck = new Mesh(new BoxGeometry(4.35, 0.22, 1.72), new MeshStandardMaterial({ color: new Color("#385b4c"), roughness: 0.8 }));
  deck.position.set(1.04, -1.59, 0);
  scene.add(deck);
  /* Sombra de contato: sem ela o animal flutua sobre o estrado. */
  const shadow = new Mesh(new SphereGeometry(1, 20, 12), new MeshStandardMaterial({ color: new Color("#33543f"), roughness: 1 }));
  shadow.scale.set(1.5, 0.012, 0.5);
  shadow.position.y = -1.465;
  scene.add(shadow);

  const gltf = await new GLTFLoader().loadAsync("/models/boi.glb");
  const bull = gltf.scene;
  /* O modelo e preto e anda no eixo Z. O rebanho da fazenda e Nelore, que e
     branco-acinzentado com extremidades escuras: como o GLB nao tem textura, so
     materiais nomeados, repintar e trocar a cor de cada um pelo nome. */
  const coat = {
    Main: "#d9d4c8", Main_Light: "#efebe3", Muzzle: "#2e2a24",
    Hooves: "#2f2b27", Horns: "#cfc6ae",
  };
  bull.traverse((object) => {
    for (const material of [object.material].flat()) {
      if (material && coat[material.name]) material.color.set(coat[material.name]);
    }
  });

  const walker = new Group();
  scene.add(walker);
  bull.rotation.y = Math.PI / 2;
  walker.add(bull);
  walker.updateMatrixWorld(true);
  /* Encaixe medido, nao chutado: altura alvo de 2 unidades, centrado em x e com
     os cascos assentados em y = 0 do grupo que anda. */
  const measure = () => new Box3().setFromObject(bull);
  bull.scale.setScalar(2 / measure().getSize(new Vector3()).y);
  walker.updateMatrixWorld(true);
  const fitted = measure();
  bull.position.x -= fitted.getCenter(new Vector3()).x;
  bull.position.y -= fitted.min.y;

  const mixer = new AnimationMixer(bull);
  const walk = gltf.animations[0];
  mixer.clipAction(walk).play();

  /* Alturas de apoio: o pasto e o tampo do estrado, que comeca em x = -1.14. */
  const soil = -1.87;
  const deckTop = -1.48;
  const edge = -1.14;
  const ground = (x) => {
    const t = Math.min(Math.max((x - edge) / 0.18, 0), 1);
    return soil + (deckTop - soil) * t * t * (3 - 2 * t);
  };

  return {
    /** @param {number} progress */
    draw(progress) {
      const x = -1.9 + 2.95 * progress;
      const front = ground(x + 1.5);
      const rear = ground(x - 1.5);
      /* O corpo fica na media dos dois apoios e inclina enquanto sobe: e o que
         faz a subida parecer um passo, e nao o boi atravessando o estrado. */
      walker.position.set(x, (front + rear) / 2, 0);
      walker.rotation.z = Math.atan2(front - rear, 3);
      /* Tres passadas inteiras no percurso: em numero cheio, o fim do trajeto
         cai no primeiro quadro do ciclo, com as quatro patas no chao. */
      mixer.setTime(progress * walk.duration * 3);
      const over = Math.min(Math.max((x - edge) / 1.3, 0), 1);
      shadow.visible = over > 0.05;
      shadow.position.x = x;
      shadow.scale.x = 1.5 * over;
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          for (const material of [object.material].flat()) material?.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
