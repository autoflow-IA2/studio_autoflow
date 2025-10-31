# Studio Autoflow - Project TODO

## Fase 1: Core e Infraestrutura
- [x] Inicializar projeto Next.js com tRPC, banco de dados e autenticação
- [x] Configurar repositório Git
- [x] Configurar banco de dados PostgreSQL (Supabase/Neon)
- [x] Criar tabelas do banco de dados (users, images, subscriptions, credits)
- [x] Implementar helpers do banco de dados
- [x] Criar procedures tRPC para geração/edição de imagens
- [x] Criar página de Geração de Imagens (Text-to-Image) - MVP
- [x] Criar página Home com landing page e planos
- [x] Criar página de Histórico de Imagens

## Fase 2: Integração com Gemini API
- [x] Instalar biblioteca @google/generative-ai
- [x] Criar serviço de geração de imagens com Gemini
- [x] Criar serviço de edição de imagens com Gemini
- [x] Integrar Gemini nas procedures tRPC
- [x] Adicionar variável de ambiente GEMINI_API_KEY

## Fase 2: Monetização e Créditos
- [ ] Integração com Stripe (Stripe Billing)
- [ ] Configuração dos planos de assinatura (Básico, Pro, Ilimitado)
- [ ] Integração do Stripe Checkout
- [ ] Implementar webhooks do Stripe
- [x] Criar lógica de decremento de créditos (Backend)
- [x] Criar lógica de adição de créditos via webhook (Backend)
- [ ] Criar página de Assinatura
- [ ] Criar página de Perfil do Usuário

## Fase 3: Edição e UX
- [ ] Implementar funcionalidade de Edição de Imagens (Image + Text to Image)
- [ ] Criar interface de "Histórico" de imagens geradas
- [ ] Implementar download de imagens
- [ ] Melhorias de UX (loading states, barra de progresso, validação de prompt)
- [ ] Adicionar feedback visual e notificações

## Fase 4: Funcionalidades Futuras
- [ ] Inpainting/Outpainting Avançado
- [ ] Composição de Estilo
- [ ] Geração de Vídeo (Veo API)
- [ ] Comunidade e Galeria Pública
- [ ] Sistema de Afiliados/Referral
- [ ] Créditos Avulsos

## Otimização e Deploy
- [ ] Cache de Prompts
- [ ] Rate Limiting
- [ ] Otimização de Imagens e CDN
- [ ] Monitoramento (Prometheus/Grafana)
- [ ] Testes (unitários e integração)
- [ ] Deploy em produção (Vercel + Render/Fly.io)
