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

## Treino pra quem está começando (a partir de 07/12/2026)

Objetivo da dupla: academia e corrida, ganhar massa e definição. Os dois acabaram de começar na academia. Uma primeira versão (v2, com 7 exercícios por treino) ficou grande demais pra iniciante e foi trocada antes de começar a valer.

**O que a pesquisa diz:**

- **Dias.** Pra iniciante, 2 a 3 treinos de corpo inteiro por semana ([ACSM 2009](https://pubmed.ncbi.nlm.nih.gov/19204579/), [texto completo](https://sfu.ca/~ryand/kin343/ACSMresistance.pdf)). A posição nova do ACSM, de 2026, revisou 137 estudos e diz que adaptar o treino pra pessoa conseguir manter importa mais do que os números exatos ([ACSM 2026](https://acsm.org/science-spotlight-acsm-releases-new-position-stand-on-resistance-training/), [resumo](https://www.moveyourbonespt.com/blog/2026-acsm-resistance-training-guidelines)).
- **Repetições e esforço.** 8 a 12 repetições pra iniciante (ACSM 2009). Não precisa ir até a falha: parar 2 ou 3 repetições antes já dá estímulo (ACSM 2026).
- **Séries.** No começo, 1 série dá quase o mesmo resultado que 3 ([Cannon e Marino 2010](https://pubmed.ncbi.nlm.nih.gov/17313291/), [Radaelli et al. 2015](https://pubmed.ncbi.nlm.nih.gov/25546444/)); com os meses, mais séries passam a render mais ([Krieger 2010](https://pubmed.ncbi.nlm.nih.gov/20300012/)). Por isso: 2 a 3 séries por exercício, uns 13 séries por treino.
- **Programas famosos de iniciante** (r/Fitness Basic Beginner Routine, GZCLP, StrongLifts) têm o mesmo formato: 3 dias por semana, corpo inteiro, poucos exercícios básicos e carga subindo aos poucos ([r/Fitness](https://thefitness.wiki/routines/r-fitness-basic-beginner-routine/), [GZCLP](https://www.boostcamp.app/coaches/cody-lefever/gzcl-program-gzclp), [Jefit](https://www.jefit.com/blog/best-reddit-workout-programs)).
- **Corrida.** Juntar corrida e musculação não tira ganho de massa ([Schumann et al. 2022](https://pubmed.ncbi.nlm.nih.gov/34757594/)). Pra começar a correr, o padrão é alternar corrida e caminhada e ir aumentando, como no Couch to 5K do NHS (1 min correndo e 1 min e meio andando na primeira semana) ([NHS](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan)).
- **Proteína.** Acima de ~1,6 g por kg por dia o ganho de massa para de crescer ([Morton et al. 2018](https://pubmed.ncbi.nlm.nih.gov/28698222/)); a meta do app (2 g/kg) cobre isso.

**A semana (5 dias, 2 de descanso):**

| Dia | Treino |
|---|---|
| Segunda, Treino A | Agachamento 3×8–12, Supino reto 3×8–12, Puxada (ou barra fixa) 3×8–12, Mesa flexora 2×10–15, Prancha 2×20–40 s |
| Terça | Corrida e caminhada, 25 a 30 min |
| Quarta, Treino B | Leg press 3×10–12, Desenvolvimento com halteres 3×8–12, Remada baixa 3×10–12, Terra romeno 2×10–12, Abdominal 2×12–15 |
| Quinta | Corrida e caminhada, 25 a 30 min |
| Sexta, Treino C | Agachamento 3×8–12, Supino com halteres 3×8–12, Remada baixa 3×10–12, Rosca direta 2×10–12, Tríceps na corda 2×10–12 |
| Sábado | Caminhada leve (opcional) |
| Domingo | Descanso |

Cada treino tem 5 exercícios e uns 45 minutos. Cada músculo grande trabalha 2 a 3 vezes na semana. Depois de uns 3 a 4 meses treinando direto, dá pra aumentar (mais uma série ou um exercício por treino).

Os treinos que já foram feitos continuam valendo: o app guarda qual plano valia em cada dia.

## Fora do plano (de propósito)

- Gerar treino com IA: vocês já têm um plano combinado, e trocar o treino toda hora atrapalha a progressão.
- Ranking com outras pessoas: o app é da dupla.
- Login com e-mail e senha: o código da dupla já resolve, sem cadastro.
