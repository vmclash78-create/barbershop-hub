# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Clientes da barbearia**: marcam horário pelo celular (mobile-first), escolhem serviço, data e horário, e definem a forma de pagamento.
- **Barbeiro / dono**: opera o painel admin no dia a dia — confirma, cancela e remarca agendamentos, gerencia serviços, preços e horários, e controla faturamento.
- **Dono do produto (nosso usuário)**: compra este sistema para revender a barbearias; personaliza identidade e conteúdo por cliente.

## Product Purpose

Sistema web completo para barbearias brasileiras centralizarem agenda, pagamentos e faturamento num sistema próprio, usando WhatsApp apenas para notificações automáticas. Sucesso = a barbearia agenda, recebe e controla o dinheiro inteiramente pelo sistema, sem depender de conversas soltas no WhatsApp.

## Positioning

Um sistema próprio de agendamento + pagamento + faturamento que substitui a agenda por WhatsApp: a barbearia tem controle total da operação (bloqueio de conflitos, histórico, relatórios) enquanto o cliente final agenda sozinho pelo site.

## Operating Context

- Idioma PT-BR, mercado brasileiro; PIX (QR Code + chave) como forma de pagamento central.
- Cliente final chega pelo celular; dono usa o painel diariamente dentro da barbearia.
- LGPD exige aviso de privacidade (página já existe).
- Lovable foi o gerador original do código; alterações no GitHub sincronizam de volta.

## Capabilities and Constraints

- Agendamento com verificação de disponibilidade e bloqueio de conflitos de horário.
- Pagamentos: PIX, crédito, débito e dinheiro (com valor para troco); status pago/pendente/no local.
- Painel admin com login, agenda diária/semanal/mensal, faturamento por período e forma de pagamento.
- Gerenciamento de serviços, preços e horários disponíveis.
- Notificações automáticas via WhatsApp (admin e cliente) — via hook do Supabase.
- Backend Supabase; stack React 18 + Vite + TypeScript + Tailwind + shadcn/ui.
- **White-label por natureza**: a identidade visual é uma identidade padrão de demonstração que será personalizada a cada barbearia cliente — cores e nome precisam ser fáceis de trocar.
- Conteúdo atual (depoimentos, galeria, dados de contato) é conteúdo de demonstração, não fatos de um negócio real.

## Brand Commitments

- Nenhum compromisso visual antigo sobrevive ao redesign: o visual preto/roxo atual é anti-referência explícita, a pedido do dono do produto.
- O nome "BARBERSHOP" é provisório; nenhum nome real confirmado.

## Evidence on Hand

- Código completo em `barbershop-hub/` (páginas, componentes, integração Supabase).
- Assets apenas genéricos: `src/assets/hero-barbershop.jpg` e `public/placeholder.svg`. Sem logo real, sem fotos reais.
- Depoimentos e dados de contato no código são fictícios (gerados pelo Lovable); novos não devem ser inventados como se fossem reais.
- Imagens do redesign serão geradas por IA (decisão confirmada pelo dono do produto).

## Product Principles

1. **Mobile-first absoluto**: o cliente final marca horário no celular, entre outras tarefas; cada superfície precisa funcionar perfeitamente em tela pequena.
2. **Agendar é o coração do produto**: todo caminho leva ao botão AGENDAR; nada compete com ele.
3. **Operação simples para o barbeiro**: o dono abre o painel entre um corte e outro — leitura rápida, ações com um toque.
4. **White-label-friendly**: a identidade padrão é bonita para vender o produto, mas tokenizada e fácil de rebrand por cliente.
5. **Confiança em cada tela**: PIX, LGPD e dinheiro exigem que o site pareça seguro, profissional e local — nada que pareça "site de template gringo".
