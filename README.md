# Barbershop Hub

Criar um site profissional, completo e pronto para uso comercial para uma barbearia no Brasil chamada BARBERSHOP. Objetivo: centralizar agenda, pagamentos e faturamento em um sistema próprio, usando WhatsApp apenas para notificações automáticas.

DESIGN:
- Moderno, responsivo (mobile first)
- Identidade visual masculina/barbearia
- Paleta: preto com detalhes em roxo
- Tipografia moderna, forte e profissional
- Idioma PT-BR
- SEO local otimizado para barbearias

ESTRUTURA DO SITE (CLIENTE):
- Página inicial com apresentação e CTAs
- Página de serviços (corte, barba, combo etc.)
- Tabela de preços
- Galeria de fotos
- Depoimentos
- Página Sobre o Barbeiro
- Horários de funcionamento
- Localização com mapa integrado
- Botão principal: AGENDAR HORÁRIO
- Formulário de contato
- Aviso de LGPD

SISTEMA DE AGENDAMENTO:
- Agendamento direto no site
- Escolha de serviço, data e horário
- Verificação automática de disponibilidade
- Bloqueio de conflitos de horário
- Salvamento em banco de dados

PAGAMENTOS:
- PIX (QR Code + chave)
- Cartão de crédito
- Cartão de débito
- Dinheiro (solicitar valor para troco)
- Status: pago, pendente, pagamento no local

PAINEL ADMINISTRATIVO (BARBEIRO):
- Login e senha
- Usuário admin inicial no banco
- Agenda diária, semanal e mensal
- Lista de agendamentos com nome, serviço, horário, pagamento e status
- Botão confirmar agendamento
- Cancelar e remarcar
- Notificação interna de novos agendamentos
- Controle de faturamento: diário, semanal, mensal e por forma de pagamento
- Gerenciamento de serviços, preços e horários disponíveis

NOTIFICAÇÕES:
- Notificação automática para admin ao novo agendamento
- Envio automático de confirmação via WhatsApp para cliente
- Envio automático de aviso via WhatsApp para barbeiro

BACKEND:
- Banco de dados para clientes, agendamentos, pagamentos e faturamento
- Histórico completo
- Sistema seguro e organizado

RESULTADO ESPERADO:
Aplicação web full-stack pronta para uso comercial por uma barbearia brasileira, com foco em profissionalismo, automação e controle total da operação.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9e9c0d6f-673f-44bb-80fc-d98b21e40e80).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
