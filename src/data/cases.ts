// Casos possíveis, escolhidos no radar (docs/decisoes-e-configuracoes.md, §2 e §3).
// A ideia é sempre uma hipótese: ainda não foi validada com a organização.
// Não incluir responsáveis, telefones, e-mails nem moradas.
export interface Case {
  id: string;
  slug: string; // endereço em /casos/
  organization: string;
  area: string;
  context: string;
  links: { label: string; url: string }[]; // fontes públicas, tiradas do radar
  hypothesis: string;
  skills: string[];
  care?: string; // cuidados na publicação (spec, §10 e §13)
  status: 'Aberto a propostas' | 'Em estudo' | 'Com proposta';
}

export const cases: Case[] = [
  {
    id: 'CASO-PV',
    slug: 'portal-do-voluntario',
    organization: 'Portal do Voluntário Angola',
    area: 'Voluntariado',
    context: 'Reúne mais de 400 organizações num directório público.',
    links: [
      { label: 'Portal do Voluntário: organizações', url: 'https://portaldovoluntario.ao/organizacoes/' },
      { label: 'Portal do Voluntário: ONG nacionais', url: 'https://portaldovoluntario.ao/ongs-nacionais/' },
    ],
    hypothesis: 'E se cada organização tivesse uma ficha clara?',
    skills: ['Dados', 'UX/UI'],
    status: 'Aberto a propostas',
  },
  {
    id: 'ORG-429',
    slug: 'vitilindos',
    organization: 'Associação Vitilindos de Angola',
    area: 'Saúde e inclusão',
    context: 'Junta pessoas com vitiligo em nove províncias.',
    links: [
      { label: 'Forbes África Lusófona (Junho de 2025)', url: 'https://forbesafricalusofona.com/?p=158582' },
    ],
    hypothesis: 'E se a comunidade tivesse um espaço digital próprio?',
    skills: ['Websites', 'Comunicação'],
    care: 'Envolve dados de saúde. Usa só dados fictícios e prevê recolher o mínimo necessário.',
    status: 'Aberto a propostas',
  },
  {
    id: 'ORG-200',
    slug: 'maos-livres',
    organization: 'Associação Mãos Livres',
    area: 'Direitos humanos',
    context: 'Presta assistência jurídica gratuita desde 2000.',
    links: [
      { label: 'Dullah Omar Institute: perfil da associação', url: 'https://dullahomarinstitute.org.za/acjr/resource-centre/associacao-maos-livres' },
      { label: 'O País: assistência jurídica em 2017', url: 'https://www.opais.ao/?p=5384' },
      { label: 'ANGOP: notícia de 2022', url: 'https://backoffice.angop.ao/en/noticias/politica/eleicoes2022-associacao-maos-livres-desaconselha-cidadaos-votar-e-permanecer-na-assembleia' },
    ],
    hypothesis: 'E se encontrar apoio começasse numa página simples?',
    skills: ['Websites', 'Conteúdo'],
    care: 'É uma organização de direitos humanos. Antes de publicar, pergunta-te: correria mal se a organização visse isto?',
    status: 'Aberto a propostas',
  },
];
