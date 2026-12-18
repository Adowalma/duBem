// Abre o modal de src/components/ui/Modal.astro (tem de estar na página).
// Resolve com 'confirmar' ou 'cancelar', ou com null se a pessoa o fechar (Esc ou clique fora).
export interface ModalOptions {
  tipo: 'ok' | 'erro' | 'pergunta';
  titulo: string;
  texto: string;
  link?: string; // mostrado por baixo do texto, por exemplo o link actual da proposta
  confirmar?: string;
  cancelar?: string; // sem ele, o modal só tem um botão
}

export function modal(options: ModalOptions): Promise<'confirmar' | 'cancelar' | null> {
  const dialog = document.querySelector<HTMLDialogElement>('dialog.modal');
  if (!dialog) return Promise.resolve(null);

  const link = dialog.querySelector<HTMLAnchorElement>('.modal-link')!;
  const confirm = dialog.querySelector<HTMLButtonElement>('.modal-confirm')!;
  const cancel = dialog.querySelector<HTMLButtonElement>('.modal-cancel')!;

  dialog.dataset.tipo = options.tipo;
  dialog.querySelector('h2')!.textContent = options.titulo;
  dialog.querySelector('p')!.textContent = options.texto;
  link.hidden = !options.link;
  link.href = options.link ?? '';
  link.textContent = options.link ?? '';
  confirm.textContent = options.confirmar ?? 'Fechar';
  cancel.hidden = !options.cancelar;
  cancel.textContent = options.cancelar ?? '';
  dialog.returnValue = '';

  return new Promise((resolve) => {
    const onBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', onBackdrop);
    dialog.addEventListener(
      'close',
      () => {
        dialog.removeEventListener('click', onBackdrop);
        const value = dialog.returnValue;
        resolve(value === 'confirmar' || value === 'cancelar' ? value : null);
      },
      { once: true },
    );
    dialog.showModal();
  });
}
