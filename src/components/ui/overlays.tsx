"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Popover from "@radix-ui/react-popover";
import { Drawer } from "vaul";
import { IconChevronDown, IconX } from "@tabler/icons-react";
import { Button } from "./button";

/* Radix (diálogo, menu, popover) e Vaul (gaveta), todos com os tokens do site.
   Os três do Radix já vêm com foco preso, Esc, clique fora e os papéis ARIA
   certos — é por isso que eles entram em vez de um <div> com onClick. */

const SURFACE =
  "bg-[var(--surface)] text-[var(--text)] border border-[var(--line)] rounded-[var(--radius)] shadow-[0_16px_48px_rgb(0_0_0/0.18)] font-[var(--sans)]";

const ITEM =
  "flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius)] px-3 text-[0.95rem] outline-none data-highlighted:bg-[var(--accent-soft)]";

export function DemoDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="outline">Abrir um diálogo</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[199] bg-black/40" />
        <Dialog.Content
          className={`fixed left-1/2 top-1/2 z-[200] w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 p-6 ${SURFACE}`}
        >
          <Dialog.Title className="m-0 font-[var(--serif)] text-[1.3rem] font-semibold">
            Diálogo do Radix
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-[0.95rem] text-[var(--muted)]">
            O foco fica preso aqui dentro, Esc fecha e o fundo não rola. Nada
            disso precisou ser escrito à mão.
          </Dialog.Description>
          <div className="mt-6 flex justify-end gap-3">
            <Dialog.Close asChild>
              <Button variant="ghost" size="sm">
                Fechar
              </Button>
            </Dialog.Close>
          </div>
          <Dialog.Close
            aria-label="Fechar"
            className="absolute right-4 top-4 text-[var(--muted)]"
          >
            <IconX size={18} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function DemoMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">
          Um menu <IconChevronDown size={16} />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={6}
          className={`z-[200] min-w-[200px] p-2 ${SURFACE}`}
        >
          <DropdownMenu.Item className={ITEM}>Primeiro item</DropdownMenu.Item>
          <DropdownMenu.Item className={ITEM}>Segundo item</DropdownMenu.Item>
          <DropdownMenu.Separator className="my-2 h-px bg-[var(--line)]" />
          <DropdownMenu.Item className={ITEM}>
            Navega com as setas
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function DemoPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="outline">Um popover</Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={6}
          className={`z-[200] w-[260px] p-4 text-[0.95rem] ${SURFACE}`}
        >
          Fica ancorado no gatilho e se vira sozinho quando não cabe na tela.
          <Popover.Arrow className="fill-[var(--line)]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function DemoDrawer() {
  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <Button variant="outline">Uma gaveta (Vaul)</Button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[199] bg-black/40" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-[200] mt-24 flex max-h-[80vh] flex-col rounded-t-[12px] border border-[var(--line)] bg-[var(--surface)] p-6 font-[var(--sans)] text-[var(--text)]">
          <div
            aria-hidden="true"
            className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-[var(--line)]"
          />
          <Drawer.Title className="m-0 font-[var(--serif)] text-[1.2rem] font-semibold">
            Gaveta
          </Drawer.Title>
          <p className="mt-2 text-[0.95rem] text-[var(--muted)]">
            Arraste para baixo para fechar. No celular o gesto é o mesmo de um
            app nativo.
          </p>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
