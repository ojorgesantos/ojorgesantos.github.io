# Check-in diário — Divulga Ceará & Empregos

Página independente de presença diária, publicada no GitHub Pages e conectada ao Supabase.

## Experiência
- Abrir a página e tocar uma vez em **Fazer check-in**.
- Sem formulário, Gmail, senha ou coleta de endereço IP.
- Identificador anônimo aleatório salvo no armazenamento local do navegador.
- Um registro por identificador e por dia, usando o horário de Fortaleza.
- Exibição de total de presenças, sequência, pontos e últimos sete dias.

## URLs
- Check-in: https://ojorgesantos.github.io/check-in/
- Página de apresentação no WordPress: https://divulgacearavagas.wordpress.com/check-in/
- Portal antigo: https://ojorgesantos.github.io/comunidade/ (redireciona para o Check-in)

## Backend
Projeto Supabase: `zhadzgjghuruflobevrp`.
A Edge Function `ceara-checkin` registra e consulta presenças usando a tabela `daily_checkins` e a função `register_daily_checkin`. A chave privilegiada fica somente no ambiente da Edge Function; não é publicada no HTML.

## Limitação importante
A identidade é anônima e vinculada ao navegador/dispositivo. Limpar os dados do site ou trocar de aparelho pode gerar um novo identificador e permitir um novo histórico. Sem conta ou verificação adicional, não é possível garantir que uma pessoa física tenha apenas um registro por dia em todos os dispositivos.

## Privacidade
O fluxo do Check-in não solicita e-mail, senha ou endereço IP. O navegador guarda apenas um identificador aleatório para reconhecer o mesmo dispositivo nas próximas visitas.
