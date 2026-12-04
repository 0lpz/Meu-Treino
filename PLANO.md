# Plano de evolução do Meu Treino

Feito em 03/12/2026, depois da v5 (app Android + design da barra com anilhas). O status de cada item fica atualizado aqui.

Legenda: **[feito]** já está no app (v6). **[depois]** fica pra próxima rodada.

## O que a pesquisa mostrou

**Apps parecidos.** Os mais usados pra registrar treino na academia (Hevy, Strong, Jefit, FitNotes) são "cadernos de treino": registram séries, cargas e recordes, funcionam sem internet e exportam os dados. O Hevy se diferencia pelo lado social (seguir amigos, curtir treinos); o Strong por ser simples e rápido. Nenhum dos dois monta o programa sozinho ([comparação Hevy x Strong](https://setgraph.app/articles/hevy-vs-strong-app-comparison-2026), [Fitbod x Strong x Jefit x Hevy](https://www.jefit.com/blog/fitbod-vs-strong-vs-jefit-vs-hevy)). Nos apps brasileiros, o padrão é a "ficha de treino" com cargas (SmartGym, Smart Fit), e quem treina em academia costuma preferir os que registram série e carga ([Olhar Digital](https://olhardigital.com.br/2025/06/03/dicas-e-tutoriais/5-apps-para-montar-treino-de-academia-e-de-outros-esportes/), [Tecmundo](https://www.tecmundo.com.br/software/414274-10-apps-fitness-para-melhorar-sua-rotina-de-saude.htm)).

**Subir carga do jeito certo.** O método mais comum nos apps é a *progressão dupla*: mantém a carga e sobe as repetições até o topo da faixa (por exemplo 8 a 10); quando fecha todas as séries no topo, sobe o menor degrau de carga e volta pro começo da faixa ([Boostcamp](https://www.boostcamp.app/features/auto-progression), [Legion](https://legionathletics.com/double-progression), [Jefit](https://www.jefit.com/features/progressive-overload)). O Fitbod e o Alpha Progression fazem versões mais complexas, com microcargas quando o degrau é grande ([Alpha Progression](https://alphaprogression.com/en/blog/best-progressive-overload-apps)).

**Recordes e calculadoras.** Recorde pessoal festejado na hora, calculadora de anilhas e série de aquecimento aparecem juntos nos apps de força (Hevy, StrongLifts, Gym Log) ([Hevy](https://www.hevyapp.com/?p=10600), [StrongLifts](https://stronglifts.com/app/)). A estimativa de 1RM (Epley) é boa com até ~10 repetições e serve como referência, não como valor exato ([Wikipedia: 1RM](https://www.Wikipedia.org/wiki/1RM), [estudo no PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9465738)).

**O que faz a pessoa continuar treinando.** Um estudo da Penn State ligou a adesão a recursos que dão sensação de *autonomia*, *competência* e *comunidade*; seguir e ser seguido por gente treinando aumentou o vínculo ([Penn State](https://www.psu.edu/news/research/story/pumping-fitness-app-features-may-add-muscle-workout-commitment)). Sequências (streaks) e rankings são populares, mas com menos evidência direta. Pra dupla de vocês, o que mais pesa é o lado "comunidade": ver o outro treinando e reagir.

## O plano

### Fase 1: treino mais esperto (o coração do app)

1. **Como foi? + sugestão de carga** [feito]. Ao terminar as séries de um exercício, três botões: *Sobrou*, *Na medida*, *No limite*. Com isso o app aplica a progressão dupla de um jeito simples: "Sobrou" (ou duas vezes "Na medida" seguidas) sugere subir o menor degrau (1 kg, 2,5 kg ou 5 kg, conforme a carga); "No limite" duas vezes sugere manter. A sugestão aparece no exercício com um botão "Usar".
2. **Recordes pessoais** [feito]. Carga maior que todas as anteriores vira recorde: o app festeja na hora e mostra os recordes no Histórico e no cara a cara da dupla.
3. **Calculadora de anilhas** [feito]. Tocar em "anilhas" mostra quantas anilhas de cada cor vão de cada lado da barra (barra de 20 kg, 15 kg ou 10 kg), desenhadas na mesma linguagem da barra da semana.
4. **Aquecimento** [feito]. No primeiro exercício do dia: rampa de aquecimento com 40%, 60% e 80% da carga de trabalho.
5. **Notas por exercício** [feito]. Ex.: "banco na posição 4", "pegada fechada". Ficam salvas e aparecem sempre.
6. **Trocar exercício no dia** (máquina ocupada) [depois]. Lista de substitutos do mesmo grupo muscular.

### Fase 2: dupla mais viva

7. **Mural da dupla** [feito]. Lista do que cada um fez ("Caio pagou o Treino B em 48 min, ontem às 19:10", "WL bateu 2 recordes: Supino 40 kg e Remada 45 kg") com o botão "Mandar um boa". Os recordes do mesmo dia viram um item só, pra não lotar o mural. A reação chega pro outro quando ele abre o app.
8. **Semanas fechadas juntos** [feito]. Contador de semanas em que os dois fecharam a semana, no placar.
9. **Aviso no app quando o parceiro pagar o treino** [feito, dentro do app]. Notificação com o app fechado precisaria de um servidor de push [depois].

### Fase 3: rotina

10. **Lembrete do treino** [feito]. No app Android: notificação diária num horário escolhido ("Hoje é Treino A: pernas, peito e costas"). Nos dias de descanso, não avisa.
11. **Resumo da semana** [depois]. No domingo à noite, um cartão com o que foi feito e o que melhorou.

### Fase 4: evolução

12. **Tela de cada exercício** [feito]. Tocando no nome no Histórico: gráfico da carga, recorde, 1RM estimado e histórico completo.
13. **Volume da semana** [feito]. Séries × carga somadas por semana, pra ver se o treino está crescendo.
14. **Medidas do corpo** (braço, peito, cintura) [depois].
15. **Fotos de progresso** [depois]. Ficariam só no celular, pra não lotar o banco grátis.

### Fase 5: qualidade

16. **Teste automático** do app (Playwright) dentro do repositório, pra cada mudança ser conferida antes de virar APK [feito].
17. **Exportar planilha (CSV)** com todo o histórico [depois].
18. **Modo escuro** [depois].

## Treino v2 (a partir de 07/12/2026)

Objetivo da dupla: academia e corrida, ganhar massa e definição. O que a pesquisa diz e o que mudou:

- **Correr não atrapalha o ganho de massa.** Uma meta-análise com 43 estudos não achou perda de hipertrofia nem de força máxima ao juntar corrida e musculação; o que pode cair um pouco é a força explosiva, mais quando os dois são no mesmo treino ([Schumann et al., Sports Medicine 2022](https://pubmed.ncbi.nlm.nih.gov/34757594/)). Por isso a corrida continua em dias separados, na maior parte leve, com um dia de tiros curtos na quinta.
- **Volume por músculo.** Mais séries por semana dão mais músculo, até certo ponto; uns 10 séries semanais por músculo é uma referência comum ([Schoenfeld, Ogborn e Krieger 2017](https://researchgate.net/profile/Brad-Schoenfeld/publication/305455324_Dose-response_relationship_between_weekly_resistance_training_volume_and_increases_in_muscle_mass_A_systematic_review_and_meta-analysis/links/59dc0269458515e9ab4527d6/Dose-response-relationship-between-weekly-resistance-training-volume-and-increases-in-muscle-mass-A-systematic-review-and-meta-analysis.pdf)). O plano antigo tinha só 3 séries de posterior de coxa e 2 de bíceps por semana; o novo tem mesa flexora, rosca martelo e tríceps testa, e 4 séries no agachamento, supino e barra.
- **Frequência.** Treinar cada músculo 2 vezes por semana é pelo menos tão bom quanto 1 ([Schoenfeld et al. 2016](https://pubmed.ncbi.nlm.nih.gov/27102172/)). Os treinos A, B e C continuam de corpo inteiro, então cada músculo trabalha 2 a 3 vezes.
- **Proteína.** O ganho de massa com proteína para de crescer por volta de 1,6 g por kg por dia ([Morton et al. 2018](https://pubmed.ncbi.nlm.nih.gov/28698222/)). A meta do app (2 g/kg) fica acima disso, com folga.
- **Definição** vem de ganhar peso devagar (0,5 a 1 kg por mês) e não deixar a barriga crescer. As dicas da aba Corpo explicam o que fazer se o peso subir rápido ou cair.

Os treinos que já foram feitos continuam valendo: o app guarda qual plano valia em cada dia.

## Fora do plano (de propósito)

- Gerar treino com IA: vocês já têm um plano combinado, e trocar o treino toda hora atrapalha a progressão.
- Ranking com outras pessoas: o app é da dupla.
- Login com e-mail e senha: o código da dupla já resolve, sem cadastro.
