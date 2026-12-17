// Casos possíveis em destaque, escolhidos no radar (docs/decisoes-e-configuracoes.md, §2 e §3).
// A ideia é sempre uma hipótese: ainda não foi validada com a organização.
// Não incluir responsáveis, telefones, e-mails nem moradas.
export interface Case {
  id: string;
  organization: string;
  area: string;
  context: string;
  hypothesis: string;
  skills: string[];
  status: 'Sem proposta ainda' | 'Em estudo' | 'Com proposta';
}

export const cases: Case[] = [
  {
    id: 'CASO-PV',
    organization: 'Portal do Voluntário Angola',
    area: 'Voluntariado',
    context: 'Reúne mais de 400 organizações num directório público.',
    hypothesis: 'Uma ficha clara por organização facilitaria a pesquisa.',
    skills: ['Dados', 'UX/UI'],
    status: 'Sem proposta ainda',
  },
  {
    id: 'ORG-429',
    organization: 'Associação Vitilindos de Angola',
    area: 'Saúde e inclusão',
    context: 'Junta pessoas com vitiligo em nove províncias.',
    hypothesis: 'Um espaço digital próprio daria mais voz à comunidade.',
    skills: ['Websites', 'Comunicação'],
    status: 'Sem proposta ainda',
  },
  {
    id: 'ORG-200',
    organization: 'Associação Mãos Livres',
    area: 'Direitos humanos',
    context: 'Presta assistência jurídica gratuita desde 2000.',
    hypothesis: 'Uma página simples ajudaria mais pessoas a encontrar apoio.',
    skills: ['Websites', 'Conteúdo'],
    status: 'Sem proposta ainda',
  },
];
