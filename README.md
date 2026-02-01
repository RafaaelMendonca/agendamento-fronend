# Navalha Fina — Frontend (React + Vite)

Frontend cliente para agendamento em barbearia, conectado à API local (`http://localhost:7071/api`). Fluxo: login/cadastro, agendar, confirmar ou cancelar pelo próprio cliente.

## Rotas do app
- `/login`: login ou cadastro (telefone + senha, cadastro pede nome e sobrenome). Sessão persiste em `localStorage`.
- `/agendar`: seleciona profissional (default `global`), data, slot de 1h e cria booking via `POST /booking`.
- `/confirmar`: lista agendamentos pendentes do usuário atual (armazenados no dispositivo). Botões:
  - **Confirmar** → `POST /booking/{id}/confirm`
  - **Cancelar** → `POST /booking/{id}/cancel` com modal de confirmação (Enter confirma, Esc/click fora cancela).
- Todas as rotas, exceto `/login`, exigem sessão; sem token, redireciona para `/login`.

## API usada (resumo de `routes.md`)
- Auth:
  - `POST /auth/signup` { phone, password, first_name, last_name }
  - `POST /auth/login` { phone, password } → { token, user_id, phone }
  - `GET /auth/me` → { user_id, phone, first_name, last_name } (quando auth ligada)
- Booking:
  - `POST /booking` { customer_id, professional_id? (default "global"), start_time, end_time, notes }
  - `POST /booking/{id}/confirm` (403 se não for o criador)
  - `POST /booking/{id}/cancel` (403 se não for o criador; antes do início)
  - `GET /booking/slots` ?professional_id&date (default "global")

## Identidade do cliente
- O front usa o nome + sobrenome retornados por `/auth/me` (ou telefone/userId como fallback) para `customer_id`; campo em `/agendar` fica readonly para evitar divergência e garantir que só o criador possa confirmar/cancelar.
- Pendências (para confirmar/cancelar) são salvas por usuário em `localStorage` usando chave `navalha.pendingBookings:<userId|phone>`.

## Comportamento de slots e conflitos
- Profissional default: `global`, alinhado ao backend.
- Slots mostram toda a grade 08–12 / 14–19; horários passados aparecem riscados/vermelhos e são bloqueados.

## Estilo/UX
- Tema barbearia, CTA para agendar/confirmar, sem dashboard interno.
- Botões com cores: confirmar (verde), cancelar (vermelho), secundários em cinza.
- Modal customizado para cancelar (Esc fecha, Enter confirma, click fora fecha).

## Estrutura de código
- `src/api/`: `client.ts` (baseURL inteligente + Authorization), `auth.ts`, `me.ts`, `booking.ts`.
- `src/context/AuthContext.tsx`: login/signup, `/auth/me`, estado do usuário, limpeza de pendências ao trocar conta.
- `src/utils/storage.ts`: chave de storage por usuário.
- Páginas: `Login`, `Booking`, `Confirm`, `Home`.
- Componentes: `Navbar`, `Hero`, `Services`, `SlotSelector`, `Footer`.
- CSS: `App.css` (slots, modal, botões), `index.css` (tema).

## Variáveis e build
- `VITE_API_BASE` (opcional): base da API. Default: `http://localhost:7071/api` em localhost, senão `/api`.
- Scripts:
  - `npm run dev`
  - `npm run build`
  - `npm run preview`
