// Liga os botões de um <Pagination /> (components/ui/Pagination.astro).
// `onPage` recebe a página pedida; a página chama depois `render` com a página actual e o total.
export function pagination(nav: HTMLElement, onPage: (page: number) => void) {
  const list = nav.querySelector<HTMLElement>('[data-pages]')!;
  const [previous, next] = nav.querySelectorAll<HTMLButtonElement>('[data-step]');
  let current = 1;

  previous.addEventListener('click', () => onPage(current - 1));
  next.addEventListener('click', () => onPage(current + 1));
  list.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-page]');
    if (!button) return;
    onPage(Number(button.dataset.page));
    list.querySelector<HTMLButtonElement>('[aria-current]')?.focus();
  });

  // Páginas a mostrar: a primeira, a última e as vizinhas da actual; o resto fica em reticências
  function numbers(total: number) {
    const shown = [...Array(total).keys()].map((index) => index + 1)
      .filter((page) => page === 1 || page === total || Math.abs(page - current) <= 1);
    return shown.flatMap((page, index) => (index > 0 && page - shown[index - 1] > 1 ? [0, page] : [page]));
  }

  return function render(page: number, total: number) {
    current = page;
    nav.hidden = total <= 1;
    previous.disabled = page === 1;
    next.disabled = page === total;
    list.replaceChildren(...numbers(total).map((number) => {
      const item = document.createElement('li');
      if (number === 0) {
        item.textContent = '…';
        item.setAttribute('aria-hidden', 'true');
        return item;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(number);
      button.dataset.page = String(number);
      button.setAttribute('aria-label', `Página ${number}`);
      if (number === page) button.setAttribute('aria-current', 'page');
      item.append(button);
      return item;
    }));
  };
}

// Lê e escreve a página no endereço (?pagina=), para se poder partilhar
export function pageFromUrl() {
  return Number(new URLSearchParams(location.search).get('pagina')) || 1;
}

export function updateUrl(values: Record<string, string>) {
  const url = new URL(location.href);
  Object.entries(values).forEach(([key, value]) => (value ? url.searchParams.set(key, value) : url.searchParams.delete(key)));
  history.replaceState(null, '', url);
}
