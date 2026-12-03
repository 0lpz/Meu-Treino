# Meu Treino

App de treino da dupla **WL e Caio**: ficha do dia com furos de cartão de ponto, cronômetro de descanso, cargas com histórico, peso, proteína e a aba Dupla, onde um vê o cartão do outro.

É um site estático (HTML, CSS e JavaScript num arquivo só, sem build). Os dados ficam no celular e, se o banco estiver ligado, também num banco **Supabase** (grátis).

## O que tem na pasta

| Arquivo | Pra quê |
|---|---|
| `index.html` | O app inteiro. O plano padrão fica no começo do `<script>` (`PLANO_PADRAO`). |
| `supabase.sql` | Cria a tabela e as regras de segurança do banco. Roda uma vez. |
| `sw.js` + `manifest.webmanifest` | Deixam instalar na tela inicial e abrir sem internet. |
| `img/` | Ícones do app e fotos de como fazer cada exercício. |

## 1. Criar o banco (5 minutos, uma vez só)

1. Entre em [supabase.com](https://supabase.com), crie uma conta e clique em **New project**. Nome: `meu-treino`. Região: **South America (São Paulo)**. Guarde a senha do banco em algum lugar (o app não usa).
2. No menu da esquerda, abra **SQL Editor**, clique em **New query**, cole todo o conteúdo de `supabase.sql` e clique em **Run**. Tem que aparecer "Success".
3. Abra **Project Settings > API Keys** (ou o botão **Connect** no topo) e copie:
   - o **Project URL** (algo como `https://abcdefgh.supabase.co`);
   - a **publishable key** (`sb_publishable_...`). Se só aparecer a antiga, use a **anon public**.

> Nunca use a chave **secret** / **service_role** no app.

## 2. Colocar o site no ar (GitHub Pages)

1. No GitHub, crie um repositório **público** chamado `meu-treino`.
2. Envie estes arquivos pra ele (ou peça pro Claude fazer o push).
3. No repositório: **Settings > Pages > Build and deployment > Source: Deploy from a branch**, branch `main`, pasta `/ (root)`, **Save**.
4. Em 1 ou 2 minutos o site fica em `https://SEU-USUARIO.github.io/meu-treino/`.

## 3. Ligar o app ao banco

No celular do WL:

1. Abra o site e toque em **Sou o WL**.
2. Vá em **Ajustes > Banco de dados**, cole o endereço e a chave pública, toque em **Gerar** (cria o código da dupla) e em **Salvar e conectar**. No topo vai aparecer "no banco · hora".
3. Toque em **Copiar convite** e mande pro Caio no WhatsApp.

No celular do Caio: abrir o link do convite, tocar em **Sou o Caio** e adicionar à tela inicial. Pronto.

**O código da dupla é a senha de vocês dois.** Quem não tem esse código não lê nem grava nada, mesmo tendo a chave pública (que fica no site). Não poste o convite em lugar público.

Se quiser, dá pra deixar o endereço e a chave fixos no código (`BANCO_PADRAO`, no começo do script). Aí o convite só precisa levar o código.

## 4. Trazer os dados do app antigo (o do Claude)

No app antigo: **Ajustes > Copiar meus dados**. No site novo: **Ajustes > Colar dados > Restaurar**. Depois disso, tudo sobe pro banco.

## Avisos do plano grátis do Supabase

- Projeto grátis **pausa depois de 1 semana sem uso**. Como vocês abrem o app quase todo dia, isso não deve acontecer. Se pausar, é só entrar no painel e clicar em **Restore**: os dados não se perdem.
- Limite de 500 MB de banco. O cartão de cada um ocupa poucos KB por mês.

## Como funciona a sincronização

- Cada pessoa tem uma linha na tabela `treino` (`sala` = código da dupla, `pessoa` = `wl` ou `caio`, `dados` = o cartão inteiro).
- O app salva no celular na hora e manda pro banco 1,5 s depois da última mudança. Sem internet, guarda e envia quando voltar.
- Ao abrir o app (e a cada 45 s com ele aberto), busca as duas linhas. Vale a versão mais nova.
- Se usar o mesmo perfil em dois aparelhos ao mesmo tempo, a última mudança ganha. Melhor cada um usar o próprio celular.

## Créditos

- Fotos dos exercícios: [free-exercise-db](https://github.com/yuhonas/free-exercise-db), que se declara de domínio público (Unlicense). As fotos vieram de uma base mais antiga e a origem delas não é 100% clara, então servem pro uso pessoal de vocês, não pra vender o app.
- Ilustrações e ícone: desenhados à mão em SVG pra este app.
- Fontes: Big Shoulders Display, DotGothic16 e Atkinson Hyperlegible (Google Fonts).
