# Office of Suspicion: frontend

Browser client for Office of Suspicion, a real-time social deduction game about corporate accounting fraud. Next.js 15 (App Router), React 19, Tailwind CSS 4 and Socket.IO. The game server lives in a separate repo, [fraud-game](https://github.com/rickparapinski/fraud-game).

## Run it locally

Start the backend first (port 4000). Then create `.env.local` in this folder:

```bash
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
NEXT_PUBLIC_DEV_CONTROLS=true
NEXT_PUBLIC_ALLOW_BOTS=true
```

```bash
npm install
npm run dev
```

Open http://localhost:3000. A game needs at least 4 players. To play alone, create a room, open DEVELOPER_TOOLS in the sidebar and spawn bots.

| Command | What it does |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SOCKET_URL` | Backend URL. Required: there is no default |
| `NEXT_PUBLIC_DEV_CONTROLS` | `true` shows the DEVELOPER_TOOLS panel with the role picker |
| `NEXT_PUBLIC_ALLOW_BOTS` | `true` adds bot controls to that panel, so it also needs `NEXT_PUBLIC_DEV_CONTROLS` |

The last two only show or hide buttons. The backend must also have `ALLOW_DEV_CONTROLS=true` or `ALLOW_BOTS=true` for them to work.

## Pages

| Route | Contents |
|---|---|
| `/` | Boot sequence, then create or join a room |
| `/room/[roomCode]` | The game |
| `/handbook` | How to play |
| `/promo` | Self-running promo animation |

## Layout

| Path | Contents |
|---|---|
| `src/hooks/useGameLogic.js` | Connection, resume and join, server events, all game state |
| `src/hooks/useGameActions.js` | Everything the client sends during a game |
| `src/lib/` | Socket instance, saved session, sound effects, constants shared with the backend by hand |
| `src/components/` | Game panels |
| `src/components/ui/` | Toast, day summary and game over windows |
| `src/app/globals.css` | Windows 95 and terminal styling |

`src/lib/constants.js` copies values from the backend's `utils/constants.js` and `utils/gameLogic.js`. Change both together. When rules or phase lengths change, update `/handbook` too.

## Deploy

Vercel deploys `main` to production and gives each pushed branch a preview URL. Set `NEXT_PUBLIC_SOCKET_URL` to the deployed backend in the Vercel project settings.
