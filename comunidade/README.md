# Comunidade — Divulga Ceará & Empregos

Aplicação social independente publicada em GitHub Pages e conectada ao Supabase.

## Decisões de produto
- Cadastro aberto: e-mail/senha ou nickname/senha.
- TAG escolhida pelo membro e exclusiva, sem distinção entre maiúsculas/minúsculas.
- Publicações exclusivamente em texto.
- Check-in diário autenticado: 10 XP, sequência diária e níveis.
- Sem blogs, salas públicas ou grupos públicos.
- O WordPress funciona como portal e ponto de entrada.

## URLs
- Aplicação: https://ojorgesantos.github.io/comunidade/
- Portal: https://divulgacearavagas.wordpress.com/comunidade/

## Backend
Projeto Supabase: `zhadzgjghuruflobevrp`.
As tabelas `community_*` são protegidas por RLS. O check-in é limitado por unicidade de usuário/data e a pontuação é atribuída no banco. A chave publishable pode estar no cliente; a chave service_role permanece exclusivamente nos segredos das Edge Functions.

## Estado desta primeira entrega
Implementados: cadastro e login nas duas modalidades, perfil básico, TAG única, feed textual, comentários, curtidas, mural pessoal, contagem de seguidores/seguindo, descoberta de membros, seguir/deixar de seguir, chats privados individuais e check-in com XP/sequência/nível.

Em desenvolvimento: mural público de outros membros, notificações, denúncias integradas à interface e painel de moderação. O chat individual usa canais de atualização do Supabase Realtime; a experiência completa ainda precisa de testes com duas contas reais. As tabelas-base já foram criadas, mas esses fluxos não devem ser considerados prontos até implementação e testes próprios.

## Nota de autenticação por nickname
O login por nickname usa um identificador interno de autenticação gerado no servidor. A recuperação de senha dessa modalidade ainda não está disponível; o usuário deve guardar a senha. Não armazenar senhas em tabelas da aplicação.
