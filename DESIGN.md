# DESIGN.md

# Guia de Design — DoBem AO

## 1. Objectivo

Este documento define as orientações visuais, de experiência e comunicação do DoBem AO.

O objectivo é manter consistência entre as diferentes secções e páginas do website, sem limitar a evolução natural do projecto.

O design deve servir a mensagem e facilitar a compreensão. Não deve acrescentar complexidade sem uma razão concreta.

## 2. Identidade visual

### Cores

A identidade utiliza uma combinação de tons claros, escuros e cores de destaque.

| Token      | Valor     | Utilização                                    |
| ---------- | --------- | --------------------------------------------- |
| Primary    | `#315bdb` | Cor principal, elementos de destaque e acções |
| Accent     | `#D5F36A` | Destaques pontuais e elementos gráficos       |
| Background | `#f5f5f0` | Fundo principal                               |
| Dark       | `#191919` | Texto principal e fundos escuros              |
| Muted      | `#777770` | Texto secundário e informação complementar    |

As cores devem ser utilizadas através das variáveis CSS existentes.

Não introduzir novas cores sem necessidade. Quando for necessário um novo tom, avaliar primeiro se pode ser obtido a partir da paleta actual.

### Tipografia

A identidade utiliza:

- **Space Grotesk:** títulos e elementos de maior destaque.
- **DM Sans:** texto corrido, navegação, botões e informação complementar.

A tipografia deve criar hierarquia visual clara.

Os títulos de destaque devem ser curtos, de preferência até cinco palavras. A explicação fica no texto de apoio.

Os títulos podem ser expressivos e ocupar espaço, mas devem manter boa legibilidade e adaptar-se aos diferentes ecrãs.

Evitar utilizar demasiados tamanhos, pesos ou famílias tipográficas sem necessidade.

## 3. Direcção visual

O website deve transmitir uma identidade contemporânea, criativa e acessível.

Características principais:

- Tipografia forte e expressiva.
- Composições editoriais e alguma assimetria.
- Fundos claros e contraste com elementos escuros.
- Utilização pontual de azul e verde-lima.
- Fotografia e elementos gráficos como apoio à comunicação.
- Espaçamento generoso entre conteúdos.

A composição não deve parecer excessivamente corporativa, institucional ou semelhante a um marketplace.

### Referências visuais

As referências utilizadas durante a definição da identidade foram:

- Lomo EdTech — https://dribbble.com/shots/27809468-Website-for-a-Edtech-Company-Lomo
- ROX Healthcare — https://dribbble.com/shots/27531985-Website-for-a-Healthcare-Company-ROX
- Stay Insurance — https://dribbble.com/shots/27464254-Landing-Page-for-Insurance-Services-Stay
- Loop Marketplace — https://dribbble.com/shots/27689800-Loop-Marketplace-Local-Brands-Landing-Page
- FLEXY — https://dribbble.com/shots/27681291-FLEXY-Buy-Now-Pay-Later-Mobile-App

Estas referências servem para inspiração de composição, tipografia, hierarquia e utilização de elementos visuais. Não devem ser reproduzidas directamente.

## 4. Utilização de elementos visuais

### Fotografia

As imagens devem reforçar o contexto do conteúdo apresentado.

Dar preferência a imagens relacionadas com:

- Trabalho e colaboração entre pessoas.
- Organizações e iniciativas sociais.
- Planeamento e desenvolvimento de soluções.
- Tecnologia e processos de criação.
- Actividades comunitárias.

Evitar imagens meramente decorativas ou que possam transmitir uma realidade diferente da apresentada.

Não utilizar fotografias de crianças ou beneficiários como elementos decorativos. Respeitar sempre a privacidade e o contexto das organizações.

Nos casos de estudo, usar imagens de banco, ilustrações ou dados fictícios e mostrar de forma visível a etiqueta "Conceito independente, não oficial, sem afiliação à organização." (§10 do `docs/dobem-spec-v2.md`).

Antes de haver uma proposta publicada, o caso apresenta-se só com texto (organização, o que observámos e competências). Não criar uma ilustração para cada caso: parece mostrar uma solução que ainda não existe e não é sustentável à medida que surgem casos.

A página do caso mostra só o essencial e usa as células de "Como funciona": linhas finas, etiqueta pequena em maiúsculas no topo e conteúdo em baixo. Três células: o que observámos, o que sabemos (com fontes) e uma célula lima que leva ao formulário. O cuidado de publicação, quando existe, vai na nota com asterisco. As perguntas em aberto (objectivos, ferramentas, recursos, solução proporcional) são iguais em todos os casos e não se repetem na página. A assinatura são dois hexágonos do mosaico do hero (`Hexagon.astro`) junto ao título; o caso seguinte é uma linha, como na lista de casos.

A página inicial dá contexto e encaminha para `/casos`; não apresenta casos. Os esboços de `ProposalExamples.astro` mostram formatos de proposta e a necessidade geral a que respondem, nunca uma organização.

O fundo da página mantém-se claro entre secções: a cor fica dentro das peças e o fundo escuro a toda a largura é só do rodapé.

No hero, a fotografia mostra pessoas adultas a criar ou a planear. O título sobrepõe-se à imagem de propósito: escolher fotografias com uma zona clara e calma onde o texto passa, sem rostos nem mãos por baixo.

Creditar o autor e a licença quando a fotografia o exigir.

### Elementos gráficos

Elementos decorativos, símbolos e formas geométricas podem ser utilizados para dar personalidade à interface.

No entanto:

- Não devem competir com o conteúdo.
- Não devem ser adicionados apenas para preencher espaços.
- Devem manter coerência com a identidade.
- Devem ser utilizados com moderação.
- A seta indica sempre uma ligação. Não a usar como decoração.

### Cartões e separadores

Os cartões devem ser utilizados quando ajudam a agrupar ou distinguir informação.

Evitar transformar todos os conteúdos em cartões.

Linhas horizontais e bordas devem ajudar a organizar a página, não separar automaticamente todos os elementos.

Uma secção não precisa de uma linha no início e outra no final. O espaçamento pode ser suficiente para estabelecer separação visual.

## 5. Componentes e consistência

Os componentes visuais existentes devem ser reutilizados sempre que fizer sentido.

Actualmente, destacam-se:

- `Button.astro`: botões com variantes `primary` e `secondary`.
- `SectionHeading.astro`: estrutura de títulos de secção.
- `Modal.astro`: feedback e confirmações, no padrão que as pessoas conhecem (ícone, título, texto, um ou dois botões). O ícone vive dentro do hexágono: lima com visto quando correu bem, azul com ponto de interrogação para perguntas, vermelho (`#b3261e`) com cruz para erros. O vermelho é só para erros, aqui e nos campos do formulário.
- Componentes de layout e secções: estrutura principal da página.

Antes de criar um novo componente visual, verificar se já existe um componente com responsabilidade semelhante.

Novas variantes devem ser adicionadas quando representam uma necessidade real, não apenas para resolver uma ocorrência isolada.

## 6. Experiência e responsividade

O website deve funcionar correctamente em computadores, tablets e dispositivos móveis.

A adaptação não deve consistir apenas em reduzir tamanhos.

Deve preservar:

- Hierarquia da informação.
- Legibilidade.
- Espaçamento adequado.
- Navegação intuitiva.
- Acesso claro às acções principais.
- Boa apresentação das imagens.

Evitar elementos que provoquem deslocamento horizontal indesejado.

Botões e links devem ter áreas de interacção adequadas e estados visuais perceptíveis.

## 7. Linguagem e comunicação

A comunicação deve manter um tom:

- Directo.
- Humano.
- Claro.
- Positivo.
- Próximo, sem perder profissionalismo.

Utilizar português de Portugal, respeitando a realidade e o contexto angolano.

Apresentar o DoBem AO pela afirmativa: dizer o que é, o que faz e o que a pessoa pode fazer. Não o definir pelo que não é ("não somos uma agência"), porque isso põe na cabeça de quem lê precisamente a ideia que se quer evitar. Excepção: a etiqueta obrigatória dos casos (§10 do spec) e as regras práticas do guia.

Evitar:

- Linguagem excessivamente institucional.
- Expressões genéricas de marketing.
- Promessas de impacto que não possam ser demonstradas.
- Textos longos quando uma explicação simples é suficiente.
- Termos técnicos sem necessidade.

O conteúdo deve explicar o que está a ser apresentado sem exagerar a importância ou o alcance de uma iniciativa.

Na página inicial, cada secção responde a uma só pergunta, para se completarem sem se repetirem:

| Secção        | Pergunta                                                        |
| ------------- | --------------------------------------------------------------- |
| Hero          | O que me convidam a fazer?                                      |
| Sobre         | O que é e quem ganha?                                           |
| Como funciona | Que passos sigo e qual depende da organização?                  |
| Exemplos      | Que forma pode ter uma proposta?                                |
| Participa     | Em que condições participo? E se eu for de uma organização?     |

A vantagem para os dois lados (o que ganha quem contribui e o que ganha a organização) é o principal argumento: pode e deve aparecer em mais do que uma secção. Nos restantes textos, verificar se outra secção já o diz.

## 8. Consistência entre páginas

As páginas devem partilhar a mesma identidade visual, mas não precisam de utilizar exactamente a mesma composição.

É importante manter consistência em:

- Tipografia.
- Paleta de cores.
- Botões.
- Navegação.
- Espaçamentos.
- Tratamento de títulos.
- Estilo de imagens.
- Comportamento responsivo.

Cada página pode ter uma composição própria, desde que continue reconhecível como parte do DoBem AO.

## 9. Critérios para alterações

Antes de introduzir uma alteração visual, avaliar:

1. Resolve um problema de comunicação ou usabilidade?
2. Está alinhada com a identidade existente?
3. Melhora a hierarquia ou a compreensão?
4. Pode ser resolvida reutilizando componentes existentes?
5. Introduz complexidade visual desnecessária?

Não alterar elementos apenas para tornar a interface diferente.

## 10. Princípio fundamental

**O design deve dar clareza e personalidade ao DoBem AO, sem competir com aquilo que o projecto procura comunicar.**
