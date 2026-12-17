// Casos possíveis em destaque, escolhidos no radar (docs/decisoes-e-configuracoes.md, §2 e §3).
// A ideia é sempre uma hipótese: ainda não foi validada com a organização.
// Não incluir responsáveis, telefones, e-mails nem moradas.
export interface Case {
  id: string;
  slug: string; // endereço em /casos/
  art: 'ficha' | 'comunidade' | 'apoio'; // esboço ilustrativo em CaseArt.astro
  organization: string;
  area: string;
  context: string;
  source?: { label: string; url: string }; // fonte pública do contexto
  hypothesis: string;
  skills: string[];
  care?: string; // cuidados na publicação (spec, §10 e §13)
  status: 'Sem proposta ainda' | 'Em estudo' | 'Com proposta';
}

export const cases: Case[] = [
  {
    id: 'CASO-PV',
    slug: 'portal-do-voluntario',
    art: 'ficha',
    organization: 'Portal do Voluntário Angola',
    area: 'Voluntariado',
    context: 'Reúne mais de 400 organizações num directório público.',
    hypothesis: 'E se cada organização tivesse uma ficha clara?',
    skills: ['Dados', 'UX/UI'],
    status: 'Sem proposta ainda',
  },
  {
    id: 'ORG-429',
    slug: 'vitilindos',
    art: 'comunidade',
    organization: 'Associação Vitilindos de Angola',
    area: 'Saúde e inclusão',
    context: 'Junta pessoas com vitiligo em nove províncias.',
    hypothesis: 'E se a comunidade tivesse um espaço digital próprio?',
    skills: ['Websites', 'Comunicação'],
    care: 'Envolve dados de saúde. Usa só dados fictícios e prevê recolher o mínimo necessário.',
    status: 'Sem proposta ainda',
  },
  {
    id: 'ORG-200',
    slug: 'maos-livres',
    art: 'apoio',
    organization: 'Associação Mãos Livres',
    area: 'Direitos humanos',
    context: 'Presta assistência jurídica gratuita desde 2000.',
    hypothesis: 'E se encontrar apoio começasse numa página simples?',
    skills: ['Websites', 'Conteúdo'],
    care: 'É uma organização de direitos humanos. Antes de publicar, pergunta-te: correria mal se a organização visse isto?',
    status: 'Sem proposta ainda',
  },
];
