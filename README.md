# Navalha Fina — Frontend (React + Vite)

Frontend para o sistema de agendamento de barbearia, conectado à API local (`http://localhost:7071/api`). Inclui landing page, fluxo de agendamento, dashboard do time e rotina de manutenção.

## Rotas principais
- `/` landing com serviços e CTA.
- `/agendar` wizard de agendamento: seleciona profissional, data, slot de 1h e cria booking via `POST /booking`.
- `/login` autenticação por telefone/senha; token persiste em `localStorage` e é enviado no header `Authorization`.
- `/confirmar` cliente cola o código do booking e confirma via `POST /booking/{id}/confirm`.
- `/dashboard` lista horários ocupados e permite confirmar via `POST /booking/{id}/confirm`.
- `/manutencao` executa `POST /maintenance/expire`.
- Todas as rotas (exceto `/login`) exigem sessão ativa; sem token o usuário é redirecionado para `/login`.

## Tecnologias
- React + Vite + TypeScript
- React Router, React Query, Axios
- date-fns, lucide-react

## Variáveis
- `VITE_API_BASE` (opcional): base da API; default `/api` (usa proxy do Vite em dev). Em produção, aponte para sua Function App, ex.: `https://minha-func.azurewebsites.net/api`.
- O front envia `date` como `YYYY-MM-DD` (sem timezone), conforme aceito em `/booking/slots`; os horários são retornados pela API já na grade correta (08–12 / 14–19, UTC).

## Scripts
- `npm run dev` — ambiente de desenvolvimento.
- `npm run build` — build de produção.
- `npm run preview` — serve o build gerado.

## Estilo/branding
Layout tematizado para barbearia com espaço reservado para logo e nome (atual "Navalha Fina"). Ajuste cores e fontes em `src/index.css`.
