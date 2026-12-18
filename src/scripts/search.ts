// Pesquisa nas listas (/casos, /propostas). Usado no frontmatter, para preparar o texto de cada item
// (data-search), e no cliente, para comparar com o que se escreve: sem acentos nem maiúsculas dos dois lados.
export const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

// Texto de pesquisa de um item, a partir dos campos onde se deve procurar
export const searchText = (...fields: (string | undefined)[]) => normalize(fields.filter(Boolean).join(' '));

// Todas as palavras escritas têm de aparecer no texto do item, por qualquer ordem
export function matches(text: string, query: string) {
  return normalize(query).split(/\s+/).filter(Boolean).every((term) => text.includes(term));
}
