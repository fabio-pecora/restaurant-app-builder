# Restaurant App Factory

Piattaforma App Builder per Ristoranti. Apri la cartella in VS Code.

## Setup rapido
1) `npm install`
2) crea `apps/web/.env` con:
```
JWT_SECRET=change_me_to_a_long_random_string
DATABASE_URL="file:./dev.db"
```
3) `npm run prisma:generate`
4) `npm run dev` e vai su http://localhost:3000
5) Registrati, configura l'app su /builder, poi clicca "Genera App"
6) `npm run generate:app` per creare lo ZIP Expo in `packages/generator/dist/`

> La pubblicazione su App Store/Google Play è responsabilità del cliente.
