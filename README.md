# Verbeterplanning

Gedeelde, live-bewerkbare Verbeterplanning-tijdlijn voor Précon — geen login,
iedereen met de link kan meekijken en meebewerken. Wijzigingen worden direct
opgeslagen in een gedeelde database, dus zichtbaar voor iedereen.

## Lokaal draaien

```bash
npm install
npm run dev
```

Zet in `.env.local`:

```
DATABASE_URL=<Neon-connectiestring>
```

## Deployen (Vercel)

1. Dit repo koppelen aan een nieuw Vercel-project.
2. `DATABASE_URL` instellen in Vercel → Environment Variables (zelfde Neon-
   database als hierboven — de tabellen staan er al in via
   `migrations/001_verbeterplanning.sql`, dus die hoeft niet nogmaals te
   draaien tenzij je een lege, nieuwe database gebruikt).
3. Push naar `main` → Vercel deployt automatisch.

## Let op

Er is bewust geen login. Iedereen die de URL heeft, kan de data bewerken.
