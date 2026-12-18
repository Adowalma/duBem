import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Quem pegou em cada caso (D15, D23). Só entra aqui o que pode ser público:
// o nome e o perfil público. O e-mail, quando é o único contacto, fica no radar.
// Em `npm run dev`, as participações enviadas pelo formulário vêm de participations.local.json
// (fora do git; ver scripts/form-local.mjs) e juntam-se a estas.
export interface Participation {
  caso: string; // slug do caso
  nome: string;
  perfil?: string; // URL público (LinkedIn, Behance, GitHub, portfólio…)
  desde: string; // data ISO do primeiro envio
  actualizado: string; // data ISO da última novidade
  post?: string; // link da proposta publicada
  resumo?: string; // opcional, até 160 caracteres: de que trata a proposta
}

const published: Participation[] = [];

// Só em `npm run dev`: um build nunca leva os envios de teste.
// Lido em cada pedido (e não importado), para a lista mostrar logo o último envio
// sem o Vite recarregar a página a meio da resposta
function local(): Participation[] {
  if (!import.meta.env.DEV) return [];
  try {
    return JSON.parse(readFileSync(join(process.cwd(), 'src/data/participations.local.json'), 'utf8'));
  } catch {
    return [];
  }
}

function all() {
  return [...published, ...local()];
}

// "Em curso" expira 30 dias depois da última novidade (spec, §5.4).
// O site é estático: a conta é feita no build, por isso o build tem de correr com regularidade.
const EXPIRES_DAYS = 30;

export function isActive(entry: Participation, now = new Date()) {
  const days = (now.getTime() - new Date(entry.actualizado).getTime()) / 86_400_000;
  return days <= EXPIRES_DAYS;
}

// Quem aparece na página do caso: quem tem proposta publicada e quem ainda está em curso
export function participantsOf(slug: string) {
  return all()
    .filter((entry) => entry.caso === slug && (entry.post || isActive(entry)))
    .sort((a, b) => Number(Boolean(b.post)) - Number(Boolean(a.post)) || b.actualizado.localeCompare(a.actualizado));
}

// Mais recentes primeiro
export function proposals() {
  return all()
    .filter((entry) => entry.post)
    .sort((a, b) => b.actualizado.localeCompare(a.actualizado));
}

export type CaseStatus = 'Aberto a propostas' | 'Em estudo' | 'Com proposta';

export function statusOf(slug: string): CaseStatus {
  const people = participantsOf(slug);
  if (people.some((entry) => entry.post)) return 'Com proposta';
  if (people.length > 0) return 'Em estudo';
  return 'Aberto a propostas';
}
