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

## Treino da dupla (a partir de 07/12/2026)

WL e Caio acabaram de começar na academia. Objetivo: ganhar massa, definir e correr. Duas versões anteriores (7 e depois 5 exercícios, 5 dias por semana) foram trocadas antes de começar a valer, porque ainda eram muita coisa pra quem está começando.

### O que a pesquisa mostrou

**Estudos**
- **2 ou 3 dias dão resultado parecido.** Com o mesmo total de séries na semana, treinar 2, 3 ou 4 dias dá ganhos parecidos em iniciantes ([revisão de frequência](https://www.sciencedirect.com/science/article/abs/pii/S1440244018308624), [Schoenfeld 2016](https://pubmed.ncbi.nlm.nih.gov/27102172/)). Treino de corpo inteiro e treino dividido também dão o mesmo resultado em quem não treinava ([ensaio com iniciantes](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9107721/), [revisão](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8372753/)). O ACSM recomenda 2 a 3 treinos de corpo inteiro pra iniciante ([ACSM 2009](https://pubmed.ncbi.nlm.nih.gov/19204579/)).
- **Pouco volume já funciona no começo.** 1 série dá quase o mesmo que 3 nas primeiras semanas ([Cannon e Marino](https://pubmed.ncbi.nlm.nih.gov/17313291/), [Radaelli](https://pubmed.ncbi.nlm.nih.gov/25546444/)). Treinos curtos e poucos exercícios também deixam iniciantes bem mais fortes ([dose mínima, Sports Medicine 2024](https://pubmed.ncbi.nlm.nih.gov/38509414/), [James Steele na NPR](https://www.npr.org/transcripts/nx-s1-5653285)).
- **Máquina ou peso livre, tanto faz pra músculo** ([Haugen 2023](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10426227/)). Por isso o app dá opções com máquina em "Substituir".
- **Corrida não atrapalha o ganho de massa** ([Schumann 2022](https://pubmed.ncbi.nlm.nih.gov/34757594/)). Pra começar a correr, o padrão é alternar corrida e caminhada ([Couch to 5K, NHS](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan)).
- **O maior risco é desistir, não treinar pouco.** De 40% a 65% de quem entra na academia para em 5 a 8 meses ([revisão](https://pmc.ncbi.nlm.nih.gov/articles/PMC8194699)). Numa academia brasileira, 63% abandonaram nos 3 primeiros meses ([Scielo](https://www.scielo.br/j/rbce/a/WtzM3gBFRkcrqY7xKZsVNnm/)). Num estudo com 389 mil usuários de app, o que mais previu continuar treinando foi a constância nos primeiros 28 dias ([Frontiers 2026](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2026.1710202/full)). O ACSM de 2026 diz o mesmo: um treino que a pessoa consegue manter vale mais do que números perfeitos ([ACSM 2026](https://acsm.org/science-spotlight-acsm-releases-new-position-stand-on-resistance-training/)).

**Treinadores, YouTube e sites**
- O "treino minimalista" do Jeff Nippard (YouTube) tem 2 treinos de corpo inteiro por semana, de menos de 45 minutos ([resumo](https://fitnessvolt.com/jeff-nippard-minimalist-training-program/), [Jefit](https://www.jefit.com/routines/485156/jeff-nippard-2-day-minimalist-workout)).
- Os programas de iniciante mais indicados no Reddit (r/Fitness Basic Beginner Routine, GZCLP) usam poucos exercícios básicos e carga subindo aos poucos ([r/Fitness](https://thefitness.wiki/routines/r-fitness-basic-beginner-routine/), [Jefit](https://www.jefit.com/blog/best-reddit-workout-programs)).
- Guias pra iniciante falam em 4 a 5 exercícios de 2 a 3 séries, e 2 treinos por semana já bastam pra progredir ([guia 2x por semana](https://betterme.world/articles/2-full-body-workouts-a-week/), [Built With Science](https://builtwithscience.com/how-many-days-a-week-work-out/)).
- No Brasil, o mais citado é: iniciante, 2 a 3 vezes por semana, 30 a 45 minutos, 2 a 3 séries por exercício ([Metrópoles](https://www.metropoles.com/saude/treino-ideal-iniciantes-academia), [Olhar Digital](https://olhardigital.com.br/2026/04/29/curiosidades/especialistas-revelam-quantas-series-fazer-para-ganhar-massa-muscular-mais-rapido/), [Tua Saúde](https://www.tuasaude.com/treino-full-body/)).
- Planos "híbridos" de iniciante (musculação + corrida) começam a corrida com caminhada e sobem aos poucos ([StrengthLog](https://www.strengthlog.com/12-week-beginner-hybrid-athlete-program/)).

### A decisão: 3 treinos de 4 exercícios + 2 corridas (decidido em 05/12/2026)

Primeiro o plano era mais enxuto (2 treinos + 1 corrida). WL pediu pra já começar com o plano de 3 dias de academia e 2 de corrida, mas mantendo só 4 exercícios por treino.

| Dia | Treino | Tempo |
|---|---|---|
| Segunda, Treino A | Agachamento 3×8–12, Supino reto 3×8–12, Puxada (ou barra fixa) 3×8–12, Mesa flexora 2×10–15 | ~35 min |
| Terça | Corrida e caminhada (1 min correndo + 1,5 min andando, 6 vezes) | ~25 min |
| Quarta, Treino B | Leg press 3×10–12, Desenvolvimento com halteres 3×8–12, Remada baixa 3×10–12, Terra romeno 2×10–12 | ~35 min |
| Quinta | Corrida e caminhada (só caminhar se as pernas estiverem pesadas) | ~25 min |
| Sexta, Treino C | Agachamento 3×8–12, Supino com halteres 3×8–12, Remada baixa 3×10–12, Rosca direta 2×10–12 | ~35 min |
| Sábado | Caminhada, opcional | |
| Domingo | Descanso total | |

- 4 exercícios por treino, cobrindo os movimentos básicos: agachar, empurrar, puxar e dobrar o quadril. O tríceps trabalha junto no supino e no desenvolvimento, por isso não tem exercício só pra ele.
- Cada músculo grande trabalha 2 a 3 vezes por semana, com um dia de folga entre os treinos.
- Esforço: parar cada série quando sentir que daria pra fazer só mais 2 ou 3 repetições.
- Semana difícil? O botão "Pular o treino" não conta contra a semana. Mais de um treino pulado na semana não conta pro próximo nível.
- **Nível 3** (os mesmos 3 treinos e 2 corridas, mas com 5 exercícios: entram prancha, abdominal e tríceps na corda): o app oferece sozinho depois de 8 semanas com pelo menos 6 semanas fechadas.
- O plano vem do app, então vale pros dois (WL e Caio) assim que cada um atualizar. Quem editou o próprio plano vê um aviso com "Usar o novo".

### O que entrou no app junto
- **Trocar o dia**: "Não dá hoje? Trocar com outro dia" troca o treino de hoje com outro dia da semana (inclusive um que ficou pra trás). Dá pra desfazer.
- **Vídeo**: cada exercício tem um botão que abre a busca no YouTube de como fazer.
- **Substituir**: máquina ocupada ou não tem? Mostra 3 trocas com o mesmo movimento.
- **Subir de nível**: aviso automático quando a constância chega.

### Feito depois (v7 do app)
- [feito] Cintura junto com o peso, na aba Corpo. Depois de 2 semanas de medidas o app lê os dois juntos: peso subindo com cintura parada é músculo; os dois subindo é sinal de gordura; peso parado e cintura caindo é recomposição.
- [feito] Resumo da semana: no domingo (e na segunda, se não viu) aparece no Treino, e fica sempre no topo do Histórico. Treinos, recordes, volume, corrida, proteína, peso e cintura, com um recado do personal.
- [feito] Planilha do histórico (Ajustes): um arquivo CSV com todos os treinos, cargas, como foi cada exercício, corridas, peso, cintura e proteína. No app abre o compartilhar do Android; no site baixa direto.
- [feito] Modo escuro (Ajustes > Aparência): automático, claro ou escuro.
- [feito] Pular o treino do dia (com motivo opcional: dolorido, doente, sem tempo, viagem). O dia fica riscado e não conta contra a semana, mas semana com mais de um treino pulado não conta pro nível 2. Antes de pular, o app lembra que dá pra trocar de dia.
- [feito] Cronômetro do treino no cartão do dia: Começar, Pausar, Continuar e Terminar. O tempo desconta as pausas, fica guardado e aparece no Tá pago, no mural e no histórico. Na corrida, Terminar marca a corrida feita e preenche os minutos. Marcar uma série com o treino pausado volta a contar.
- [feito] A aba Dupla mostra se o parceiro está com o app antigo (sem o treino novo), com plano editado por ele, ou em versão anterior, com botão pra mandar o link. O app agora manda a versão junto com os dados.

## Fora do plano (de propósito)

- Gerar treino com IA: vocês já têm um plano combinado, e trocar o treino toda hora atrapalha a progressão.
- Ranking com outras pessoas: o app é da dupla.
- Login com e-mail e senha: o código da dupla já resolve, sem cadastro.
