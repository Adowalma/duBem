# ARCHITECTURE.md — DoBem AO

## 1. Visão geral

O DoBem AO utiliza Astro para construir um website institucional leve, organizado por páginas e componentes reutilizáveis.

A arquitectura segue uma abordagem simples: as páginas organizam o conteúdo, os layouts definem estruturas partilhadas e os componentes concentram elementos visuais ou funcionais com responsabilidades específicas.

O objectivo é manter o código legível, evitar duplicação e permitir a evolução do website sem introduzir complexidade desnecessária.

## 2. Stack tecnológica

| Tecnologia | Responsabilidade                                     |
| ---------- | ---------------------------------------------------- |
| Astro      | Framework principal do website                       |
| HTML       | Estrutura e semântica do conteúdo                    |
| CSS        | Estilização e responsividade                         |
| JavaScript | Comportamentos e interactividade, quando necessários |
| TypeScript | Tipagem, de acordo com a configuração existente      |

Não adicionar novas tecnologias ou bibliotecas sem uma necessidade concreta.

## 3. Estrutura de pastas

O código segue esta estrutura:

```text
src/
├── assets/       imagens usadas pelos componentes
├── components/
│   ├── layout/   elementos partilhados, como cabeçalho e rodapé
│   ├── sections/ secções das páginas
│   └── ui/       elementos de interface reutilizáveis
├── data/         conteúdos usados em várias páginas
├── layouts/      estruturas gerais das páginas
└── pages/        páginas e rotas
```

Este documento descreve pastas e convenções, sem listar ficheiros. Só muda quando a estrutura ou uma convenção mudar; acrescentar um ficheiro a uma pasta existente não o exige.

A estrutura poderá evoluir à medida que forem adicionadas páginas e funcionalidades.

Não criar pastas ou subestruturas antecipadamente sem uma necessidade real.

A documentação da iniciativa está em `docs/`, na raiz do repositório. Não a colocar em `public/`: tudo o que aí está é publicado no site.

## 4. Responsabilidades

### 4.1. Pages — `src/pages/`

Responsáveis pelas páginas e rotas do website.

O Astro utiliza o sistema de encaminhamento baseado em ficheiros, pelo que a localização e o nome dos ficheiros determinam as respectivas rotas.

Por exemplo, `casos/index.astro` corresponde a `/casos` e `casos/[slug].astro` a `/casos/:slug`.

As páginas devem concentrar-se na composição do conteúdo e não acumular a implementação de todos os elementos visuais.

### 4.2. Layouts — `src/layouts/`

Responsáveis pelas estruturas partilhadas entre páginas.

O `MainLayout.astro` centraliza os elementos comuns à apresentação do website, como:

- Estrutura HTML principal.
- Metadados da página.
- Carregamento de estilos e fontes globais.
- Cabeçalho e rodapé, quando aplicável.
- Área de conteúdo da página.

Evitar repetir a mesma estrutura em várias páginas.

### 4.3. Components — `src/components/`

Os componentes estão organizados por responsabilidade.

**`layout/`**

Elementos estruturais utilizados em diferentes páginas.

Exemplos: `Header.astro` e `Footer.astro`.

**`sections/`**

Secções que representam blocos de conteúdo de uma página.

Exemplos: `HeroSection.astro`, `AboutSection.astro` e `ProposalExamples.astro`.

Cada secção deve manter a sua própria estrutura e estilos específicos, sempre que isso facilite a manutenção.

**`ui/`**

Elementos de interface reutilizáveis e independentes do conteúdo de uma secção específica.

Exemplos: `Button.astro` e `SectionHeading.astro`.

Antes de criar um novo componente, verificar se já existe algum que cumpra a mesma função.

## 5. Composição das páginas

As páginas devem utilizar os layouts e componentes existentes para construir a interface.

Exemplo simplificado da composição da homepage:

```astro
---
import MainLayout from '../layouts/MainLayout.astro';

import HeroSection from '../components/sections/HeroSection.astro';
import AboutSection from '../components/sections/AboutSection.astro';
import HowItWorksSection from '../components/sections/HowItWorksSection.astro';
import ProposalExamples from '../components/sections/ProposalExamples.astro';
import ContributeSection from '../components/sections/ContributeSection.astro';
---

<MainLayout>
  <HeroSection />
  <AboutSection />
  <HowItWorksSection />
  <ProposalExamples />
  <ContributeSection />
</MainLayout>
```

O exemplo representa a organização pretendida, não substitui a implementação actual sem necessidade.

## 6. Convenções de implementação

### Componentes Astro

- Utilizar ficheiros `.astro` para componentes de apresentação.
- Manter a lógica de preparação de dados na secção de frontmatter (`---`).
- Utilizar props quando um componente precisar de receber informação externa.
- Evitar lógica complexa directamente no template.
- Manter os componentes focados numa responsabilidade.

### Reutilização

Um elemento deve ser extraído para um componente quando:

- É utilizado em diferentes secções ou páginas.
- Possui uma responsabilidade própria e identificável.
- A reutilização facilita a manutenção ou consistência.
- Existe uma necessidade concreta de configuração através de props.

Não criar componentes apenas porque um bloco HTML possui poucas linhas.

### Estilos

- Manter os estilos próximos dos componentes quando forem específicos desses componentes.
- Utilizar os estilos globais para regras verdadeiramente partilhadas.
- Reutilizar as variáveis CSS e tokens já definidos.
- Evitar duplicar regras ou introduzir valores visuais inconsistentes.
- Considerar os diferentes tamanhos de ecrã durante a implementação.

### Interactividade

- JavaScript nativo, em `<script>` no próprio componente, sem bibliotecas.
- O `MainLayout.astro` disponibiliza o atributo `data-reveal` (entrada suave).
- Efeitos ligados ao scroll são feitos em CSS (`animation-timeline`), sem JavaScript.

### Ícones

- Todos os ícones são SVG definidos em `components/ui/Icon.astro` e usados com `<Icon name=\"...\" />`.
- Não usar caracteres como setas ou asteriscos no código: cada dispositivo desenha-os de forma diferente.

### Dados e conteúdos

Para conteúdos estáticos, podem ser utilizados objectos e arrays no frontmatter dos componentes ou páginas.

Exemplo:

```astro
---
const items = [
  {
    title: 'Exemplo',
    description: 'Descrição do conteúdo.',
  },
];
---

<div>
  {items.map((item) => (
    <article>
      <h2>{item.title}</h2>
      <p>{item.description}</p>
    </article>
  ))}
</div>
```

Quando os dados começarem a ser utilizados em diferentes páginas ou componentes, avaliar a necessidade de os centralizar.

Os casos possíveis estão em `src/data/cases.ts`, e servem `/casos` e `/casos/:slug`. Acrescentar um caso é só acrescentar dados: não exige ilustração nem componente próprio. A lista chega inteira à página; a pesquisa, o filtro por área e a paginação são feitos no cliente, com o estado no endereço (`?q=&area=&pagina=`). A pesquisa e a paginação são partilhadas por `/casos` e `/propostas`: os componentes `SearchField`, `EmptyResult` e `Pagination` (em `components/ui/`) e os scripts `src/scripts/search.ts` e `src/scripts/pagination.ts`.

Dados fictícios, quando servem para testar, ficam num ficheiro próprio e só entram com `import.meta.env.DEV`: um build nunca os inclui.

O texto de `/guia` vem de `docs/guia-contribuidor.md`: alterar só aí. Há links para os títulos do guia, por isso, ao mudar um título, rever esses links.

Não introduzir uma camada de gestão de conteúdos sem necessidade.

### Formulário do caso

O site é estático. O formulário em `/casos/:slug` envia um POST (`caso` com o slug, `nome`, `contacto`, `post` e, opcional, `resumo` da proposta com até 160 caracteres, que só aparece no formulário depois do link e só se guarda com ele) para o endereço definido em `PUBLIC_FORM_ENDPOINT` (um serviço de formulários; ver `.env.example`). Sem essa variável, o botão fica desligado. Com JavaScript, a página envia sem sair dela (`Accept: application/json`) e mostra o resultado num modal (`Modal.astro` + `src/scripts/modal.ts`). O serviço responde `{ envio, ate, motivo, actual }`: `envio` é `novo`, `renovado`, `proposta`, `proposta-actualizada`, `resumo-actualizado` (mesmo link, resumo novo), `mantido`, `conflito` ou `erro`; `ate` é a data ISO do fim do prazo; `motivo` (com erro) é `campos`, `contacto`, `post` ou `servidor`. Com `conflito` (a pessoa já tem outro link de proposta), `actual` traz o link registado: a página pergunta se substitui ou mantém e reenvia com `decisao=substituir|manter`, e nada é gravado antes da resposta. Sem JavaScript, o serviço volta à página com os mesmos valores no endereço (`?envio=…`) e o link novo substitui o anterior. Um serviço que responda sem JSON mostra só "Recebido". O formulário fica limpo: antes de enviar só aparecem erros, junto ao campo; o resto do feedback vem depois do envio.

Quem está em cada caso fica em `src/data/participations.ts`, só com o que pode ser público (nome e perfil público); o e-mail fica no radar. É actualizado à mão a partir dos envios. Daí saem a lista "Neste caso", as propostas publicadas em `/propostas` (as mais recentes primeiro) e o **estado do caso**, que é calculado e não se escreve: com post é "Com proposta", com alguém em curso há menos de 30 dias é "Em estudo", senão "Aberto a propostas". A conta dos 30 dias é feita no build.

Em `npm run dev`, o formulário funciona sem configurar nada: um plugin do Vite (`scripts/form-local.mjs`, só em dev) recebe o envio em `/participar`. Os envios ficam em `src/data/participations.local.json`, fora do git, e juntam-se aos reais só em `npm run dev` (um build nunca os inclui). Depois de alterar `scripts/form-local.mjs`, reiniciar o `npm run dev`: o Node mantém a versão antiga em memória.

## 7. Evolução da arquitectura

A arquitectura deve acompanhar as necessidades reais do website.

Ao adicionar uma nova página:

1. Criar o ficheiro correspondente em `src/pages/`.
2. Reutilizar o layout existente quando adequado.
3. Aproveitar componentes já disponíveis.
4. Criar novos componentes apenas quando existir uma responsabilidade clara.
5. Manter a consistência com as convenções existentes.

Ao adicionar uma nova funcionalidade, avaliar primeiro se pode ser resolvida com os recursos nativos do Astro.

Interactividade mais complexa poderá justificar JavaScript no cliente ou uma biblioteca específica, mas essa decisão deve ser fundamentada.

## 8. Critérios de manutenção

Qualquer alteração à arquitectura deve procurar:

- Preservar a simplicidade da estrutura.
- Evitar duplicação de responsabilidades.
- Facilitar a localização e compreensão do código.
- Manter a coerência entre páginas e componentes.
- Não introduzir abstracções prematuras.
- Actualizar este documento quando a organização técnica mudar de forma relevante.

## 9. Princípio arquitectural

A arquitectura existe para facilitar o desenvolvimento e a manutenção do DoBem AO.

**A estrutura deve servir o projecto, e não o projecto servir a estrutura.**
