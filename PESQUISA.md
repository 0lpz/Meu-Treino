# Pesquisa: o que pode ajudar o Meu Treino

Pesquisa feita em 03/12/2026. Separei o que **já usei** no app do que **vale a pena olhar depois**.

## 1. Banco de dados (salvar fora do Claude)

| Opção | Por que sim | Por que não | Veredito |
|---|---|---|---|
| **Supabase** | Postgres de verdade, grátis, API pronta, regras de segurança por linha (RLS), servidor em São Paulo | Projeto grátis pausa após 1 semana sem uso | **Escolhido** |
| Firebase (Firestore) | Grátis, muito usado | Configuração e SDK mais pesados pra um app de um arquivo | Alternativa |
| Google Planilhas + Apps Script | Dados numa planilha que dá pra abrir | Lento, gambiarra pra concorrência, cota diária | Só se quiser ver em planilha |
| PocketBase | Um executável só, simples | Precisa de servidor ligado 24h (VPS) | Pra quando quiser hospedar o próprio |

Como o app usa o Supabase: sem biblioteca, só `fetch` na API REST. A chave pública vai no cabeçalho `apikey`. O **código da dupla** vai no cabeçalho `x-sala`, e as regras do `supabase.sql` só liberam as linhas daquela sala.

- [Supabase: pausa de projetos grátis](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Supabase: preços e limites](https://supabase.com/docs/pricing)
- [Supabase: chaves de API (publishable vai só no `apikey`)](https://supabase.com/docs/guides/api/api-keys)
- [Supabase: migrar pras chaves novas](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys)
- [Supabase: proteger a API e ler cabeçalhos com `current_setting`](https://supabase.com/docs/guides/api/securing-your-api)
- [Supabase: Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [PostgREST: papéis e cabeçalhos da requisição](https://postgrest.org/en/latest/schema_structure.html)

## 2. Hospedagem do site

- **GitHub Pages** (escolhido): grátis, HTTPS, publica direto do repositório.
- Cloudflare Pages ou Netlify: também grátis e com deploy a cada push. Boas se um dia quiser um build (Vite, por exemplo).

Atenção: uma página publicada no Claude não consegue chamar o Supabase, porque o Claude bloqueia conexões com outros sites. Por isso o app novo vai pro GitHub Pages.

## 3. Virar "app de verdade"

| Opção | Por que sim | Por que não | Veredito |
|---|---|---|---|
| **Capacitor** (Ionic) | Embrulha o app web num app Android de verdade, com plugins oficiais (vibração, notificação, tela acesa, botão voltar) | Precisa compilar (resolvido com GitHub Actions) | **Escolhido** |
| PWA (só site instalado) | Zero build | No Android parece "site"; sem notificação confiável com a tela bloqueada | Fica só pro iPhone |
| React Native / Flutter | Apps nativos completos | Reescrever tudo do zero | Exagero pra dupla |
| TWA (Bubblewrap) | APK leve que abre o site | Precisa do site no ar e de verificação de domínio; sem plugins | Alternativa |

- [Capacitor: documentação](https://capacitorjs.com/docs)
- [Capacitor: barras do sistema e área segura no Android](https://capacitorjs.com/docs/apis/system-bars)
- [Capacitor: notificações locais](https://capacitorjs.com/docs/apis/local-notifications)
- [@capacitor/assets: gera ícones e tela de abertura](https://github.com/ionic-team/capacitor-assets)
- [softprops/action-gh-release: publica o APK em Releases](https://github.com/softprops/action-gh-release)
- iPhone: sem conta paga da Apple (US$ 99/ano) não dá pra instalar app fora da App Store, por isso o iPhone usa o site instalado na Tela de Início.

## 4. Exercícios e imagens

- **[free-exercise-db](https://github.com/yuhonas/free-exercise-db)** (usado): mais de 800 exercícios em JSON, com 2 fotos cada. As 36 fotos dos 18 exercícios do plano estão em `img/ex/`. A licença é Unlicense, mas uma [issue aberta](https://github.com/yuhonas/free-exercise-db/issues/12) questiona a origem das fotos: ok pro uso de vocês, não pra vender.
- [wger](https://github.com/wger-project/wger): gerenciador de treino open source com API REST e base de exercícios. Bom pra puxar mais exercícios em português no futuro.
- [ExerciseDB API](https://github.com/exercisedb/exercisedb-api): base com GIFs. Confira a licença antes de usar.

## 5. Apps open source pra se inspirar

- [Liftosaur](https://github.com/astashov/liftosaur): PWA de musculação "pra programadores", com programas escritos em texto. Ótima referência de progressão de carga automática.
- [wger](https://github.com/wger-project/wger): referência de modelo de dados (treinos, sessões, peso, nutrição).
- openGym: PWA self-hosted em React.

## 6. Skills e plugins do Claude Code que ajudam

**Usada no redesenho (v5):** a skill **frontend-design**, oficial da Anthropic ([plugin no diretório oficial](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design)). Ela lista o que deixa uma tela com "cara de IA" (fundo creme com serifa, preto com um só verde-limão, rótulos em CAIXA ALTA, fonte monoespaçada em rótulos, textos ligados por "·", cartões todos iguais) e pede um conceito tirado do assunto. Daí veio a barra com anilhas, as cores das anilhas de competição e a fonte Archivo. Pra instalar no Claude Code: `/plugin install frontend-design@claude-plugins-official`.

Outros plugins do diretório que valem olhar: **Mobile Design System** (monta um guia de componentes pra app) e **Mobile App Design (iOS)** (telas no padrão do iPhone).

**Já disponíveis nesta sessão:**

- `superpowers:brainstorming`: pensar uma funcionalidade nova antes de codar.
- `superpowers:systematic-debugging`: achar a causa de um bug antes de mexer.
- `superpowers:verification-before-completion`: obriga a testar antes de dizer "pronto".
- `code-review` e `security-review`: revisar o código e a segurança (útil pro banco).
- `design:accessibility-review` e `design:ux-copy`: revisar acessibilidade e os textos do app.
- `run`: abrir e testar o app num navegador.

**Pra instalar:**

- [anthropics/skills](https://github.com/anthropics/skills), com a skill **frontend-design** (interfaces com cara própria, fugindo da "cara de IA") e a **webapp-testing** (testes com Playwright). No Claude Code: `/plugin marketplace add anthropics/skills`. Veja também o [catálogo em skills.sh](https://skills.sh/anthropics/skills).
- **Supabase MCP** ([repositório](https://github.com/supabase-community/supabase-mcp), [anúncio oficial](https://supabase.com/blog/claude-connector)): deixa o Claude ver e mexer no seu banco direto. Setup: `claude mcp add --transport http supabase https://mcp.supabase.com/mcp`. Use em modo somente leitura (`?read_only=true`) se for só pra consultar.

## 7. Próximas ideias (em ordem de valor)

1. **Progressão automática**: se fechou todas as séries com folga 2 treinos seguidos, sugerir +2,5 kg (estilo Liftosaur).
2. **Lembrete à noite**: notificação "hoje é Treino B" (precisa de push, que no iPhone só funciona com o app instalado).
3. **Mais exercícios**: puxar da free-exercise-db ou da wger pra trocar um exercício no editor escolhendo de uma lista com foto.
4. **Gráfico de volume semanal** (séries × reps × carga) no Cartão.
