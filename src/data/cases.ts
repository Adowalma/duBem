// Casos possíveis, escolhidos no radar (docs/decisoes-e-configuracoes.md, §2 e §3).
// A observação é só o que encontrámos em fontes públicas, dito pela afirmativa e sem apontar a solução.
// A necessidade continua a ser uma hipótese: ainda não foi validada com a organização (D27).
// Não incluir responsáveis, telefones, e-mails nem moradas.
export interface Case {
  id: string;
  slug: string; // endereço em /casos/
  organization: string;
  area: string;
  context: string;
  links: { label: string; url: string }[]; // fontes públicas, tiradas do radar
  observations: string[]; // o que observámos, em frases curtas; dizem o que falta, sem apontar a solução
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
    observations: [
      'Campos vazios e erros de folha de cálculo nas tabelas.',
      'Siglas repetidas e sectores que divergem da actividade.',
    ],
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
    observations: [
      'Sem site nem perfil próprio encontrados.',
      'Aparece numa reportagem de 2025.',
      'O projecto de origem está no Instagram.',
    ],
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
    observations: [
      'Sem site próprio encontrado.',
      'Aparece em notícias e em perfis de terceiros.',
      'Em 2017, abrir mais escritórios dependia de financiamento.',
    ],
    skills: ['Websites', 'Conteúdo'],
    care: 'É uma organização de direitos humanos. Antes de publicar, pergunta-te: correria mal se a organização visse isto?',
    status: 'Aberto a propostas',
  },
  {
    id: 'ORG-007',
    slug: 'sagrada-esperanca',
    organization: 'Fundação Sagrada Esperança',
    area: 'Cultura',
    context: 'Fundação nacional, em Luanda, listada no Portal do Voluntário.',
    links: [
      { label: 'AllAfrica: homenagem a antigos atletas (Outubro de 2025)', url: 'https://fr.allafrica.com/stories/202510130731.html' },
    ],
    observations: [
      'Sem site próprio encontrado.',
      'Actividade noticiada em 2024 e 2025.',
    ],
    skills: ['Websites', 'Comunicação'],
    status: 'Aberto a propostas',
  },
  {
    id: 'ORG-338',
    slug: 'jucarente',
    organization: 'Associação Juvenil de Apoio aos Jovens Carentes',
    area: 'Serviços sociais',
    context: 'Recebeu o Prémio José Aparecido de Oliveira em 2023.',
    links: [
      { label: 'Site (citado no Portal, por verificar)', url: 'https://jucarente.ao' },
      { label: 'ANGOP: Prémio José Aparecido de Oliveira (Dezembro de 2023)', url: 'https://angop.ao/en/noticias/sociedade/tete-antonio-entrega-premio-jose-aparecido-de-oliveira' },
    ],
    observations: [
      'O Portal do Voluntário liga para o site da associação.',
      'O estado actual do site está por verificar.',
    ],
    skills: ['UX/UI', 'Websites'],
    care: 'Apoia jovens. Não uses fotografias nem dados de pessoas apoiadas.',
    status: 'Aberto a propostas',
  },
];
