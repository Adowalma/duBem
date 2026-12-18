// Formulário dos casos em localhost (só em `npm run dev`, nunca no build).
// Recebe o POST em /participar, grava em src/data/participations.local.json (fora do git)
// e responde à página do caso, que recarrega já com a pessoa na lista "Neste caso".
// Em produção, o formulário vai para PUBLIC_FORM_ENDPOINT (ARCHITECTURE.md, §6).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/participations.local.json', import.meta.url);

async function load() {
  try {
    return JSON.parse(await readFile(FILE, 'utf8'));
  } catch {
    return [];
  }
}

function isUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Resposta para a página (ARCHITECTURE.md, §6): { envio, ate, motivo, actual }
//   envio: novo · renovado · proposta · proposta-actualizada · resumo-actualizado · mantido · conflito · erro
//   motivo (com erro): campos · contacto · post · servidor
//   actual (com conflito): o link da proposta que já está registado
// Pedido do script da página (Accept: application/json): responde em JSON.
// Sem JavaScript: volta à página com os mesmos valores no endereço (?envio=…).
async function handle(req, res) {
  const back = req.headers.referer?.split(/[?#]/)[0] ?? '/casos';
  const wantsJson = req.headers.accept?.includes('application/json');
  const redirect = (params) => {
    if (wantsJson) res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(params));
    else res.writeHead(303, { Location: `${back}?${new URLSearchParams(params)}#participar` }).end();
  };

  try {
    let body = '';
    for await (const chunk of req) body += chunk;
    const form = new URLSearchParams(body);
    const caso = form.get('caso')?.trim();
    const nome = form.get('nome')?.trim();
    const contacto = form.get('contacto')?.trim();
    const post = form.get('post')?.trim();
    // O resumo acompanha o link da proposta: sem link, não se guarda
    const resumo = post ? form.get('resumo')?.replace(/\s+/g, ' ').trim().slice(0, 160) || undefined : undefined;
    const decisao = form.get('decisao'); // substituir · manter, depois de um conflito

    if (!caso || !nome || !contacto) return redirect({ envio: 'erro', motivo: 'campos' });
    if (!isUrl(contacto) && !isEmail(contacto)) return redirect({ envio: 'erro', motivo: 'contacto' });
    if (post && !isUrl(post)) return redirect({ envio: 'erro', motivo: 'post' });

    const today = new Date().toISOString().slice(0, 10);
    const expires = new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10);
    const entries = await load();
    // A mesma pessoa no mesmo caso renova a participação em vez de criar outra
    const existing = entries.find((entry) => entry.caso === caso && entry.contacto === contacto);
    let result;

    // Já há outro link registado: a página pergunta se substitui ou mantém, antes de gravar.
    // Sem JavaScript não há como perguntar, por isso o link novo substitui o anterior.
    if (existing?.post && post && post !== existing.post && !decisao && wantsJson) {
      return redirect({ envio: 'conflito', actual: existing.post });
    }

    if (existing) {
      const keep = decisao === 'manter' || post === existing.post;
      // Mesmo link com outro resumo: só o resumo muda
      const newSummary = post === existing.post && resumo && resumo !== existing.resumo;
      if (!post) result = 'renovado';
      else if (newSummary) result = 'resumo-actualizado';
      else if (keep) result = 'mantido';
      else result = existing.post ? 'proposta-actualizada' : 'proposta';
      existing.nome = nome;
      existing.actualizado = today;
      if (post && !keep) {
        // Link novo: o resumo é o que veio com ele (ou nenhum)
        existing.post = post;
        if (resumo) existing.resumo = resumo;
        else delete existing.resumo;
      }
      if (newSummary) existing.resumo = resumo;
    } else {
      result = post ? 'proposta' : 'novo';
      entries.push({
        caso,
        nome,
        contacto, // fica só neste ficheiro local, como no radar
        ...(isUrl(contacto) && { perfil: contacto }),
        desde: today,
        actualizado: today,
        ...(post && { post }),
        ...(resumo && { resumo }),
      });
    }

    await writeFile(FILE, `${JSON.stringify(entries, null, 2)}\n`);
    console.log(`[formulário] ${result}: ${nome} em ${caso}`);
    redirect({ envio: result, ate: expires });
  } catch (error) {
    console.error('[formulário]', error);
    redirect({ envio: 'erro', motivo: 'servidor' });
  }
}

// Plugin do Vite: só corre no servidor de desenvolvimento
export function localForm() {
  return {
    name: 'dobem-form-local',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method === 'POST' && req.url === '/participar') handle(req, res);
        else next();
      });
    },
  };
}
