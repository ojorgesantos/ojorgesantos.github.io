# Comunidade — Divulga Ceará & Empregos

Aplicação social independente publicada em GitHub Pages e conectada ao Supabase.

## Produto
- Cadastro aberto com e-mail/senha ou nickname/senha.
- Login com Google integrado ao frontend; ativação depende de configurar Client ID/Secret no Google Cloud e habilitar Google Provider no Supabase.
- Senha: mínimo de 8 caracteres, com maiúsculas, minúsculas e números (a configuração global do Supabase Auth também deve permitir 8).
- TAG escolhida pelo membro e exclusiva.
- Publicações com texto e imagens JPG, PNG, WEBP ou GIF até 5 MB.
- Curtidas, comentários, mural pessoal, perfis, seguidores e seguindo.
- Chats privados individuais.
- Check-in diário autenticado: 10 XP, sequência e níveis.
- Sem blogs, salas públicas ou grupos públicos.

## Antifraude e moderação
- Edge Function de cadastro aplica limite de um cadastro por IP/conexão a cada 24 horas; o IP é transformado em HMAC e o registro temporário expira em 24 horas.
- Filtros SQL automáticos bloqueiam padrões explícitos de propaganda nazista/neonazista/fascista, supremacismo e incitação de ódio em publicações e comentários.
- Denúncia de publicações gravada em `community_reports`.
- O filtro é heurístico, não é um classificador de IA, pode falhar e não substitui moderação humana.
- Imagens ainda não passam por análise visual automatizada. Não divulgar como se houvesse inspeção de imagem por IA.

## URLs
- Aplicação: https://ojorgesantos.github.io/comunidade/
- Portal: https://divulgacearavagas.wordpress.com/comunidade/
- Política de privacidade: https://divulgacearavagas.wordpress.com/politica-de-privacidade/

## Backend
Projeto Supabase: `zhadzgjghuruflobevrp`.
As tabelas `community_*` são protegidas por RLS. O check-in é limitado por unicidade de usuário/data e a pontuação é atribuída no banco. As imagens ficam no bucket `community-posts`, com upload restrito à pasta do usuário e leitura pública das imagens publicadas. A chave publishable pode estar no cliente; a chave service_role permanece exclusivamente nos segredos das Edge Functions.

## Pendências antes de anunciar como pronta
- Configurar e testar Google OAuth com credenciais próprias no Google Cloud e Supabase.
- Conferir no painel Auth a senha mínima global de 8 caracteres e proteção contra senhas vazadas.
- Testar cadastro/login com e-mail e nickname, limite de IP e duas contas na mesma rede.
- Testar upload de cada formato de imagem em Android e desktop.
- Implementar moderação visual automatizada e painel de análise de denúncias.
- Testar chats privados e fluxos de bloqueio/denúncia entre duas contas reais.

## Nota de autenticação por nickname
O login por nickname usa um identificador interno de autenticação gerado no servidor. A recuperação de senha dessa modalidade ainda não está disponível; o usuário deve guardar a senha. Não armazenar senhas em tabelas da aplicação.
