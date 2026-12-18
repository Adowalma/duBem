# DoBem AO — Decisões e configurações

Registo das decisões tomadas e das configurações em vigor. Actualizar sempre que uma decisão mudar, indicando a data e o motivo.

## 1. Decisões

D01 a D15 são de 20/11/2026.

| # | Decisão | Motivo |
|---|---|---|
| D01 | Nome **DoBem AO**, domínio **dobem.ao**, hashtag **#DoBemAO** | O "DoBem" e o #DoBem já são usados pelo dobem.pt (Portugal); o ponto e o hífen cortam hashtags |
| D02 | O Portal do Voluntário é **fonte e caso de estudo**, sem parceria | Evitar dependência; tratá-lo como os outros casos |
| D03 | Casos e protótipos **podem existir antes do contacto**, rotulados como conceito independente | A organização não deve ser um bloqueio; muitas não são acessíveis |
| D04 | **Não anonimizar** por regra; usar a checklist de publicação | Prática comum e aceite (LinkedIn/Behance); a checklist cobre os riscos |
| D05 | Portfólio e organização juntos; **a organização pesa mais** | Assumir o motor real sem perder o propósito |
| D06 | Spec completo para o núcleo; **guia de uma página** para contribuidores | O contribuidor só precisa do essencial |
| D07 | Se houver implementação, a **organização fica autónoma**: contas, dados e domínio em nome dela | Os voluntários saem; a solução tem de continuar |
| D08 | Dados e salvaguarda fazem parte de um caso completo; ferramentas gratuitas são **preferenciais, não obrigatórias** | Adequação acima de regra fixa |
| D09 | O contacto **não é obrigatório**; o caminho por defeito é a visibilidade | Alcance realista |
| D10 | Registar as **propostas existentes** por caso, com crédito; propostas podem servir de base a outras | Colaboração em vez de concorrência |
| D11 | Medir o **progresso** da DoBem AO (§16 do spec) | Saber se gera valor |
| D12 | Prioridade às organizações **pequenas e médias**; grandes ficam como referência; neutralidade | Onde o contributo pesa mais |
| D13 | Lançamento pelo **perfil do fundador** → dobem.ao (landing em destaque) | Definir o padrão antes de abrir a contribuidores |
| D14 | A lista é um **radar de casos**, não uma fonte de verdade nem um directório | Evitar o "segundo directório" |
| D15 | Marcar **"em curso" exige nome, perfil ou contacto válido e data**; só o perfil público aparece em dobem.ao; expira 30 dias após a última actualização | Firmar o compromisso e saber quem manifestou interesse, sem casos presos indefinidamente |
| D16 | (17/12/2026) Documentos da iniciativa em `docs/`; princípios e funcionamento no spec, pendentes e candidatos neste registo; instruções para agentes só no `AGENTS.md` e no §20 do spec | Evitar repetições que acabam por divergir |
| D17 | (17/12/2026) A organização pode pedir **alterações ou a retirada** de um caso de dobem.ao, sem justificação | A organização pesa mais (D05); como o contacto prévio não é obrigatório, tem de poder responder depois |
| D18 | (17/12/2026) Páginas estáticas de apoio à landing: **casos, detalhe do caso, guia, organizações e 404** (a página de organizações saiu com a D22). O detalhe é uma página, não uma janela sobreposta | Fechar o fluxo sem criar plataforma nem contas; cada caso precisa de um link próprio para ser partilhado |
| D19 | (17/12/2026) Os casos **não têm ilustração própria** | Junto de um caso, o desenho parecia representar a organização ou uma solução existente; e desenhar um por caso não é sustentável |
| D20 | (17/12/2026) A página inicial **dá contexto e não apresenta casos**: mostra exemplos ilustrados de proposta, com a necessidade geral a que respondem, e encaminha para `/casos`, onde fica a lista pedida no §17 do spec. A rever quando houver propostas publicadas | Primeiro perceber o que se pode propor, depois escolher a organização; ainda não há propostas que justifiquem destaque |
| D21 | (17/12/2026) O site apresenta a iniciativa **pela afirmativa**, sem dizer o que ela não é. Mantém-se a etiqueta de conceito independente em cada caso | Negar uma ideia é pô-la na cabeça de quem lê |
| D22 | (17/12/2026) A organização **entra em contacto directamente** a partir da landing e da página do caso; não há página própria para organizações | O texto da landing já diz o que pode fazer; a página era um passo a mais |
| D23 | (17/12/2026) Para pegar num caso, o contribuidor deixa **nome e perfil ou contacto num formulário na página do caso**, com o link do post se já publicou. O estado é actualizado à mão | Não obrigar a escrever um e-mail; saber quem está em cada caso e acompanhar o percurso |
| D24 | (17/12/2026) Cada caso apresenta os **links úteis** já encontrados no radar | Dar um ponto de partida a quem quer contribuir |
| D25 | (18/12/2026) A lista em `/casos` inclui **todos os casos do radar com hipótese formulada**, não só os três candidatos ao piloto (§3). Ficam de fora os que o radar marca sem base para propor, com identidade por confirmar ou de grande dimensão | A lista serve quem quer contribuir; os pilotos são só os primeiros, e várias propostas por caso são bem-vindas (R13) |
| D26 | (18/12/2026) `/casos` passa a oferecer **duas vistas, blocos (por defeito) e lista**, e um **filtro por área** (as áreas vêm dos próprios casos). Os blocos seguem a linha de "Como funciona": células separadas por linhas finas; no hover muda a cor do título e a seta roda, sem marcar a borda. Sem JavaScript, os controlos não aparecem e os casos surgem todos, em blocos | Uma linha por caso ocupava cerca de 160 px e não escala com dezenas de casos; os blocos ocupam menos, a lista serve a quem quer comparar hipóteses e o filtro evita percorrer tudo |
| D27 | (18/12/2026) No site, o ponto de partida de cada caso chama-se **"O que observámos"**: uma **lista** de frases curtas, com o que se encontrou em fontes públicas e **o que falta, dito de forma directa** (por exemplo, "Sem site próprio encontrado"), sem apontar a solução nem escrever uma pergunta. "Encontrado" descreve a pesquisa e não afirma que não existe (R18). A página do caso convida a confirmar, ajustar ou seguir outro caminho. No spec e no radar mantém-se a "hipótese de necessidade", que continua a ser hipótese enquanto não houver validação | "Hipótese por validar" e o "E se…?" limitavam quem contribui ao que já tínhamos imaginado; "diagnóstico" soa a autoridade; "observável" é a palavra do spec. A lista lê-se de relance. Dizer o que falta dirige o olhar para onde queremos chegar; a regra da D21 (pela afirmativa) aplica-se à apresentação da iniciativa, não às observações dos casos |
| D28 | (18/12/2026) O **estado do caso** não aparece, por agora, nos cartões nem na lista de `/casos`, até haver decisão sobre como o apresentar (o estado aparece na página de cada caso; é calculado, ver D29). Ideia testada e retirada: ponto de cor mais texto, numa linha discreta no fim do cartão | O estado é importante para quem escolhe, mas ainda não está decidido como mostrá-lo sem pesar no cartão |
| D29 | (18/12/2026) A página do caso mostra **quem está no caso** ("Neste caso": nome, com ligação ao perfil público se houver, e "Ver proposta" ou "Em curso desde") e `/casos` lista as **propostas publicadas** (passaram para `/propostas`, ver D31). O **estado do caso passa a ser calculado** a partir das participações (`src/data/participations.ts`), em vez de escrito em `cases.ts` | Uma só fonte de verdade: o estado não fica desactualizado em relação a quem está no caso. Mostrar quem já está evita contactos repetidos à organização sem bloquear (§5.4) |
| D30 | (18/12/2026) `/casos` junta ao filtro por área uma **pesquisa** (organização, área, contexto, observações e competências, sem distinguir acentos) e **paginação** de 12 casos, tudo no cliente; o estado fica no endereço (`?q=`, `?area=`, `?pagina=`). Sem JavaScript, os casos aparecem todos. A escala foi testada com dados fictícios, só em `npm run dev`, já retirados | Preparar a lista para dezenas de casos sem servidor nem bibliotecas; o endereço permite partilhar uma pesquisa. Os dados fictícios nunca chegam ao site publicado (§6 do `AGENTS.md`) |
| D31 | (18/12/2026) As **propostas publicadas** passam para uma página própria, **`/propostas`**, com ligação no menu e no rodapé, as mais recentes primeiro, com pesquisa (pessoa, organização e resumo) e paginação como em `/casos`. `/casos` fica só com os casos | Com dezenas de casos e de propostas, as duas listas na mesma página não escalavam: quem procura um caso não tem de percorrer as propostas, e as propostas ganham um endereço próprio para serem partilhadas |

## 2. Radar de casos (folha de trabalho)

**Link:** https://claude.ai/artifact/KYCcEJLsaypXL5WxZ7NaJz

| Aba | Conteúdo |
|---|---|
| Lote 1 — contexto e links | 20 organizações pesquisadas, com links úteis |
| Oportunidades | observação (facto), hipótese, validação, nível, competências, contribuidor, estado, próximo passo, propostas existentes, em curso desde, perfil ou contacto do contribuidor, última actualização |
| Organizações | 428 do Portal + 28 de outras fontes; só campos essenciais |
| Notas | método, definições e fontes para os próximos lotes |

**Excluído por regra:** responsáveis, telefones, e-mails e moradas.

### Valores dos campos
- **Actividade actual:** valores e definições no §5.2 do spec.
- **Estado da pesquisa:** Por pesquisar · Pesquisado.
- **Presença digital:** Site activo · Site citado (não verificado) · Só menções de terceiros · Nada encontrado.
- **Validação:** Hipótese · Validada com a organização · Descartada.
- **Nível de intervenção:** Diagnóstico · Proposta/Protótipo · Implementação.
- **Estado do caso:** Descoberta · Contexto · Validação · Escopo · Diagnóstico · Proposta/Protótipo · Preview · Caso publicado · Sem interesse · Implementação.

## 3. Candidatos ao primeiro caso
| Caso | Porquê |
|---|---|
| Portal do Voluntário Angola | Diagnóstico de dados quase feito; um redesenho da área de organizações é visualmente forte |
| Associação Vitilindos de Angola (AVA) | Activa (2025), 160 membros, sem presença própria encontrada; atenção a dados de saúde |
| Associação Mãos Livres | Actividade relevante, sem site encontrado; organização de direitos humanos, cuidado extra na publicação |

## 4. Em aberto e por fazer
- [ ] Registar dobem.ao (antes de divulgar).
- [ ] Testar #DoBemAO num rascunho do LinkedIn.
- [ ] Confirmar no IAPI a marca "DoBem" em Angola.
- [ ] Escolher o primeiro caso (candidatos no §3).
- [ ] Confirmar que a identidade visual (`DESIGN.md`) é claramente distinta da do dobem.pt.
- [ ] Completar a landing page: já há uma primeira versão no código; rever o conteúdo face ao §17 do spec.
- [ ] Definir o tempo semanal disponível para a iniciativa.
- [ ] Escolher o serviço de formulários e definir `PUBLIC_FORM_ENDPOINT` no alojamento (D23).
- [ ] Criar os perfis de Instagram e LinkedIn e ligá-los no rodapé.
- [ ] Decidir a licença dos casos (por exemplo: reutilizável com crédito).
