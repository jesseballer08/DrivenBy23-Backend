# DrivenBy23-Backend

Node.js API voor **Driven by 23 — De kampioensbanners als tijdlijn**. De API slaat de boodschappen van bezoekers op ("Wat drijft jou?") samen met het kampioensjaar dat ze kozen. De frontend gebruikt die boodschappen in de 3D-arena.

Frontend: https://github.com/jesseballer08/DrivenBy23-Frontend

## Project starten

Je hebt [Node.js](https://nodejs.org) en een MongoDB-database nodig.

    git clone https://github.com/jesseballer08/DrivenBy23-Backend.git
    cd DrivenBy23-Backend
    npm install
    cp .env.example .env
    npm run dev

Vul daarna `MONGODB_URI` in je `.env` in. De API draait op http://localhost:3000.

## Database

Online gebruikt de API **MongoDB Atlas**. Lokaal kan je ook een eigen MongoDB gebruiken, bijvoorbeeld als je netwerk de verbinding met Atlas blokkeert (poort 27017).

MongoDB lokaal installeren op macOS:

    brew tap mongodb/brew
    brew install mongodb-community
    brew services start mongodb/brew/mongodb-community

Zet dan in je `.env`:

    MONGODB_URI=mongodb://127.0.0.1:27017/drivenby23

## Omgevingsvariabelen

Kopieer `.env.example` naar `.env` en vul de waarden in. Het bestand `.env` staat nooit op GitHub.

| Variabele | Uitleg |
|---|---|
| `PORT` | Poort waarop de server draait (standaard 3000) |
| `MONGODB_URI` | Connectiestring naar de MongoDB-database (Atlas of lokaal) |

## Datamodel

**Message**: een boodschap van een bezoeker.

| Veld | Type | Regels |
|---|---|---|
| `text` | String | Verplicht, maximaal 140 tekens |
| `year` | Number | Verplicht, één van 1991, 1992, 1993, 1996, 1997, 1998 |
| `createdAt` | Date | Automatisch |

## Endpoints

Alle antwoorden volgen het [JSend](https://github.com/omniti-labs/jsend)-formaat.

| Methode | Route | Uitleg |
|---|---|---|
| GET | `/api/health` | Controleert of de API werkt |

## Werkwijze

- Elk stuk werk start als issue op het [project-bord](https://github.com/users/jesseballer08/projects/3).
- Per issue een eigen branch: `naam/issueN`.
- Commits volgen [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) en bevatten `Refs #N`.
- De laatste commit van een issue bevat `Fixes #N` en een eigen reflectie.
- Werk komt in `main` via een pull request, na een review door de andere.