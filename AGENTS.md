# AGENTS.md — DoBem AO

## 1. Contexto do projecto

O DoBem AO é uma iniciativa aberta que aproxima necessidades observáveis do terceiro sector angolano de pessoas com competências e vontade de contribuir.

O projecto transforma necessidades identificadas em propostas práticas, conceitos e protótipos que podem, posteriormente, ser apresentados às organizações envolvidas.

O desenvolvimento do website deve respeitar este propósito e a identidade do DoBem AO.

## 2. Documentação de referência

Antes de realizar alterações relevantes, consulta os documentos adequados:

- `docs/dobem-spec-v2.md` — define o propósito, os princípios, o funcionamento e os limites do DoBem AO.
- `docs/decisoes-e-configuracoes.md` — regista as decisões tomadas, o motivo de cada uma e as configurações em vigor.
- `docs/guia-contribuidor.md` — resume, para os contribuidores, como participar e publicar um caso.
- `ARCHITECTURE.md` — descreve a organização técnica e as convenções de implementação.
- `DESIGN.md` — define a identidade visual, a experiência e a linguagem do website.

Em caso de conflito:

1. O `docs/dobem-spec-v2.md` prevalece nas decisões relacionadas com o propósito e funcionamento da iniciativa.
2. O `DESIGN.md` orienta as decisões visuais e de experiência.
3. O `ARCHITECTURE.md` orienta as decisões técnicas.

Não alteres decisões documentadas sem uma razão concreta. Quando uma alteração for necessária, actualiza também a documentação afectada.

## 3. Princípios de desenvolvimento

- Privilegiar soluções simples, claras e fáceis de manter.
- Evitar duplicação de código e lógica.
- Reutilizar componentes quando existir uma necessidade real de reutilização.
- Não criar abstracções, estruturas ou camadas sem benefício concreto.
- Não adicionar dependências sem justificar a sua necessidade.
- Não introduzir tecnologias ou padrões apenas por preferência pessoal.
- Respeitar a estrutura e as convenções já existentes.
- Evitar alterações fora do âmbito da tarefa solicitada.

A simplicidade e a manutenção do projecto devem prevalecer sobre a complexidade desnecessária.

## 4. Tecnologias e implementação

O projecto utiliza Astro.

Durante o desenvolvimento:

- Privilegiar componentes Astro (`.astro`) para estruturas e conteúdos estáticos.
- Utilizar JavaScript ou TypeScript de acordo com a configuração e as convenções existentes.
- Evitar introduzir React ou outras bibliotecas de interface sem uma necessidade concreta de interactividade.
- Utilizar as funcionalidades nativas do Astro sempre que forem suficientes.
- Manter os estilos organizados e coerentes com os restantes componentes.
- Evitar valores visuais repetidos quando já existirem tokens ou variáveis definidos no projecto.

Não alterar a stack tecnológica sem uma necessidade devidamente justificada.

## 5. Componentes e organização

A estrutura actual está organizada em:

- `components/layout/` — elementos estruturais partilhados, como cabeçalho e rodapé.
- `components/sections/` — secções das páginas.
- `components/ui/` — elementos de interface reutilizáveis.
- `layouts/` — estruturas gerais das páginas.
- `pages/` — páginas e rotas da aplicação.

Regras:

- Cada componente deve ter uma responsabilidade clara.
- Não extrair elementos isolados apenas para aumentar a quantidade de componentes.
- Quando um padrão se repetir ou justificar reutilização, avaliar a sua extracção.
- Evitar componentes excessivamente grandes ou com responsabilidades diferentes.
- Manter a composição das páginas simples e legível.

A estrutura pode evoluir, mas qualquer reorganização deve responder a uma necessidade real.

## 6. Conteúdo e identidade do DoBem AO

O conteúdo do website deve:

- Utilizar português de Portugal, respeitando a realidade angolana.
- Manter uma linguagem clara, directa e acessível.
- Comunicar de forma positiva, sem promessas exageradas.
- Dar prioridade às necessidades e aos interesses das organizações.
- Evitar apresentar hipóteses como necessidades confirmadas.
- Não sugerir parcerias, aprovações ou implementações que ainda não tenham sido acordadas.

Os casos apresentados publicamente devem corresponder a propostas efectivamente desenvolvidas e estar correctamente identificados.

Não apresentar conteúdos fictícios, dados de demonstração ou projectos hipotéticos como iniciativas reais.

Ao trabalhar em casos, no radar ou em conteúdo sobre organizações, seguir a checklist de publicação (§10), as regras de dados (§13) e a spec para agentes (§20) do `docs/dobem-spec-v2.md`.

## 7. Experiência e qualidade

Todas as alterações visuais ou funcionais devem considerar:

- Responsividade em dispositivos móveis e desktop.
- Hierarquia visual e legibilidade.
- Navegação clara e consistente.
- Acessibilidade básica, incluindo textos alternativos, elementos semânticos e estados de foco.
- Coerência com os componentes e padrões já existentes.

Evitar adicionar elementos decorativos, animações ou efeitos que prejudiquem a clareza ou não acrescentem valor à experiência.

## 8. Regras para alterações

Antes de implementar:

1. Compreender o pedido e o contexto da funcionalidade.
2. Consultar os componentes e padrões já existentes.
3. Verificar se a solução pode aproveitar código existente.
4. Identificar os ficheiros realmente necessários para a alteração.

Depois de implementar:

1. Verificar se a alteração funciona como esperado.
2. Confirmar que não foram introduzidas inconsistências ou duplicações.
3. Executar as verificações disponíveis no projecto, quando aplicável.
4. Actualizar a documentação quando uma decisão, regra ou comportamento relevante tiver mudado.

Não alterar documentação por pequenas mudanças de implementação que não afectem decisões ou regras do projecto.

## 9. Comunicação e tomada de decisões

Quando trabalhares numa tarefa:

- Explicar brevemente as decisões técnicas relevantes.
- Assinalar limitações ou pressupostos que possam afectar o resultado.
- Não assumir requisitos que não foram definidos.
- Sinalizar contradições entre o pedido e as decisões documentadas.
- Apresentar alternativas apenas quando existir uma diferença relevante.
- Evitar criar trabalho adicional sem necessidade.

Quando uma decisão importante não estiver clara, pedir esclarecimento antes de avançar.

## 10. Regra principal

O objectivo não é construir a solução tecnicamente mais complexa, mas sim manter um website coerente, funcional e sustentável, fiel ao propósito do DoBem AO.

**Não complicar aquilo que pode ser resolvido de forma simples.**
