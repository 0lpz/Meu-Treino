# Meu Treino

App de treino da dupla **WL e Caio**. A semana é uma barra: cada dia que conta tem uma anilha, e treino pago enche a anilha com a cor dela (vermelho, azul e amarelo pros treinos A, B e C; verde pra corrida). Tem cronômetro de descanso, cargas com histórico, peso, proteína e a aba Dupla, com o placar da semana.

Na v6 entrou: sugestão de carga depois do "Como foi?" (Sobrou, Na medida, No limite), recordes festejados na hora, calculadora de anilhas, aquecimento do primeiro exercício, notas por exercício, uma tela por exercício (gráfico, recorde e 1RM estimado), volume por semana, mural da dupla com "Mandar um boa", semanas fechadas juntos e lembrete diário do treino (só no app Android). O plano completo e a pesquisa estão em `PLANO.md`.

## Instalar

**Android (app de verdade):** abra no celular
<https://github.com/0lpz/Meu-Treino/releases/latest/download/meu-treino.apk>,
baixe e abra o arquivo. Na primeira vez o Android pergunta se o navegador pode instalar apps: toque em **Configurações > Permitir desta fonte** e volte. Pode aparecer um aviso do Play Protect dizendo que o app é desconhecido: toque em **Mais detalhes > Instalar mesmo assim** (o app não está na Play Store, por isso o aviso).

**iPhone:** a Apple não deixa instalar app fora da App Store sem conta paga de desenvolvedor. No iPhone, abra <https://0lpz.github.io/Meu-Treino/> no Safari, toque em **Compartilhar > Adicionar à Tela de Início**. Fica com ícone e abre em tela cheia, igual a um app.

**Atualizar (Android):** o app avisa quando tem versão nova. É só baixar pelo mesmo link e instalar por cima: os dados continuam.

## Ligar a dupla

1. No celular do WL: **Ajustes** (botão no canto de cima) > **Dupla conectada** > **Gerar** > **Salvar e conectar**.
2. Toque em **Copiar convite** e mande pro Caio no WhatsApp.
3. O Caio instala o app, toca em **Sou o Caio** e cola o código da dupla no campo de baixo (ou em Ajustes depois).

O **código da dupla é a senha de vocês dois**. Quem não tem o código não lê nem grava nada. Não poste o convite em lugar público.

Se você já usava o site e tinha um código, cole o mesmo código no app: os dados descem do banco. Se os dados estavam só no celular, use **Ajustes > Copiar meus dados** no site e **Colar dados** no app.

## O que tem na pasta

| Arquivo | Pra quê |
|---|---|
| `index.html` | O app inteiro (HTML, CSS e JavaScript, sem build). O plano padrão fica no começo do `<script>` (`PLANO_PADRAO`). |
| `fonts/archivo.woff2` | A fonte do app (Archivo, licença OFL), guardada aqui pra funcionar sem internet. |
| `img/` | Ícones e fotos de como fazer cada exercício. |
| `supabase.sql` | Cria a tabela e as regras de segurança do banco. Roda uma vez. |
| `sw.js` + `manifest.webmanifest` | Deixam o site instalar na tela inicial do iPhone e abrir sem internet. |
| `package.json`, `capacitor.config.json`, `app/`, `assets/` | O app Android (Capacitor): configuração, ícones e o script que monta a pasta `www/`. |
| `testes/app.test.mjs` | Teste automático: abre o app num celular simulado e confere os fluxos principais. Roda antes de cada APK (`node testes/app.test.mjs`, precisa do Playwright). |
| `.github/workflows/app-android.yml` | Testa o app, gera o APK no GitHub a cada mudança e publica em **Releases**. |

## Como o APK é feito

A cada push que mexe no app, o GitHub Actions:

1. instala o Capacitor (`npm ci`) e roda o teste automático (se falhar, não gera APK);
2. monta a pasta `www/` com `node app/montar-www.mjs <versão>` (copia o site, liga as bibliotecas do Capacitor e grava o número da versão);
3. cria o projeto Android (`npx cap add android`), gera ícones e tela de abertura a partir de `assets/`;
4. compila com o Gradle e publica `meu-treino.apk` numa release `vN`.

O APK é assinado sempre com a mesma chave (`app/debug.keystore`), pra cada versão nova instalar por cima da anterior. É uma chave de teste, sem segredo: serve pra uso de vocês dois, não pra loja.

Recursos do celular que o app usa: vibração ao marcar série, notificação quando acaba o descanso com a tela bloqueada, lembrete diário do treino (Ajustes > Lembrete), tela acesa durante o treino e o botão voltar do Android.

Pra gerar no seu computador (precisa de Node 24, Java 21 e Android Studio): `npm install`, `node app/montar-www.mjs`, `npx cap add android` e abrir a pasta `android/` no Android Studio.

## Banco de dados (Supabase)

Já está criado. Se um dia precisar refazer:

1. Em [supabase.com](https://supabase.com), **New project** (região São Paulo).
2. **SQL Editor > New query**, cole o `supabase.sql` e clique em **Run**.
3. Em **Project Settings > API Keys**, copie o **Project URL** e a **publishable key** e troque no `BANCO_PADRAO`, no começo do script do `index.html`.

> Nunca use a chave **secret** / **service_role** no app.

Avisos do plano grátis: o projeto **pausa depois de 1 semana sem uso** (abrindo o app quase todo dia, não pausa; se pausar, clique em **Restore** no painel, os dados não se perdem). Limite de 500 MB, e cada pessoa ocupa poucos KB por mês.

## Como funciona a sincronização

- Cada pessoa tem uma linha na tabela `treino` (`sala` = código da dupla, `pessoa` = `wl` ou `caio`, `dados` = a semana inteira).
- O app salva no celular na hora e manda pro banco 1,5 s depois da última mudança. Sem internet, guarda e envia quando voltar.
- Ao abrir o app (e a cada 45 s com ele aberto), busca as duas linhas. Vale a versão mais nova.
- Se usar o mesmo perfil em dois aparelhos ao mesmo tempo, a última mudança ganha.

## Créditos

- Fonte: [Archivo](https://fonts.google.com/specimen/Archivo), da Omnibus-Type (SIL Open Font License).
- Fotos dos exercícios: [free-exercise-db](https://github.com/yuhonas/free-exercise-db), que se declara de domínio público (Unlicense). A origem das fotos não é 100% clara, então servem pro uso pessoal de vocês, não pra vender o app.
- App Android: [Capacitor](https://capacitorjs.com) (MIT).
- Ícone e desenho da barra: feitos pra este app.
