# DrivenBy23-Backend

Node.js API voor **Driven by 23 — De kampioensbanners als tijdlijn**. De API slaat de boodschappen van bezoekers op ("Wat drijft jou?") samen met het kampioensjaar dat ze kozen. De frontend gebruikt die boodschappen in de 3D-arena.

Frontend: https://github.com/jesseballer08/DrivenBy23-BuildDigitalProducts

## Project starten

Je hebt [Node.js](https://nodejs.org) nodig.

    git clone https://github.com/jesseballer08/DrivenBy23-Backend.git
    cd DrivenBy23-Backend
    npm install
    cp .env.example .env
    npm run dev

De API draait daarna op http://localhost:3000.

## Omgevingsvariabelen

Kopieer `.env.example` naar `.env` en vul de waarden in. Het bestand `.env` staat nooit op GitHub.

| Variabele | Uitleg |
|---|---|
| `PORT` | Poort waarop de server draait (standaard 3000) |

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