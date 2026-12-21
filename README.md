# DrivenBy23-Backend

Node.js API voor **Driven by 23 — De kampioensbanners als tijdlijn**. De API slaat de boodschappen van bezoekers op ("Wat drijft jou?") samen met het kampioensjaar dat ze kozen. De frontend gebruikt die boodschappen in de 3D-arena.

- Online API: https://drivenby23-api.onrender.com/api/health
- Frontend: https://github.com/jesseballer08/DrivenBy23-Frontend

## Project starten

Je hebt [Node.js](https://nodejs.org/) nodig.

    git clone https://github.com/jesseballer08/DrivenBy23-Backend.git
    cd DrivenBy23-Backend
    npm install
    cp .env.example .env
    npm run dev

Vul daarna je eigen waarden in `.env` in (zie hieronder). De API draait op http://localhost:3000.

## Database

De API gebruikt MongoDB via [mongoose](https://mongoosejs.com/). Je kunt kiezen:

- **MongoDB Atlas** (online): maak een gratis cluster aan en zet de connection string in `MONGODB_URI`.
- **Lokaal** (macOS met Homebrew):

      brew tap mongodb/brew
      brew install mongodb-community
      brew services start mongodb/brew/mongodb-community

  Gebruik dan `MONGODB_URI=mongodb://127.0.0.1:27017/drivenby23`.

De server start pas als de verbinding met de database gelukt is. Ontbreekt `MONGODB_URI`, dan stopt de server met een duidelijke foutmelding.

## Omgevingsvariabelen

| Naam | Uitleg | Voorbeeld |
|---|---|---|
| `PORT` | Poort waarop de API draait (op Render automatisch) | `3000` |
| `MONGODB_URI` | Connection string van MongoDB | `mongodb+srv://<gebruiker>:<wachtwoord>@<cluster>.mongodb.net/drivenby23` |
| `FRONTEND_URL` | Adres(sen) van de frontend die de API mogen gebruiken, komma-gescheiden | `https://<jullie-frontend>.vercel.app` |

Het bestand `.env` staat in `.gitignore` en komt nooit in de repo. Gebruik `.env.example` als voorbeeld.

## CORS

Alleen onze eigen frontend mag de API vanuit de browser gebruiken:

- `http://localhost:5173` (de frontend lokaal met Vite)
- de adressen in `FRONTEND_URL`

Andere websites krijgen geen toestemming van de browser. Een link rechtstreeks openen in de browser of testen met curl werkt wel altijd.

## Online zetten (Render)

De API draait op [Render](https://render.com/) als Web Service, gekoppeld aan de `main`-branch. Elke merge in `main` zet automatisch een nieuwe versie online.

| Instelling | Waarde |
|---|---|
| Build Command | `npm install` |
| Start Command | `npm start` |
| Environment Variables | `MONGODB_URI` (Atlas) en `FRONTEND_URL` |

De geheime gegevens staan alleen in Render, nooit in de repo. De gratis versie slaapt na 15 minuten zonder bezoekers, dus het eerste verzoek kan tot een minuut duren.

## Datamodel

Een boodschap (`Message`) heeft deze velden:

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
| GET | `/api/messages` | Haalt boodschappen op, de nieuwste eerst |
| GET | `/api/messages/random` | Haalt één willekeurige boodschap op |
| GET | `/api/messages/stats` | Aantal boodschappen per kampioensjaar en het totaal |
| POST | `/api/messages` | Slaat een boodschap van een bezoeker op |

### GET /api/messages/random

Haalt één willekeurige boodschap op. Met de optionele parameter `year` kun je
de resultaten beperken tot één kampioensjaar (1991, 1992, 1993, 1996, 1997 of
1998).

Voorbeelden:

    https://drivenby23-api.onrender.com/api/messages/random
    https://drivenby23-api.onrender.com/api/messages/random?year=1991

Mogelijke antwoorden:

| Status | Wanneer | Antwoord |
|---|---|---|
| 200 | Boodschap gevonden | `{ "status": "success", "data": { "message": { ... } } }` |
| 200 | Geen passende boodschap gevonden | `{ "status": "success", "data": { "message": null } }` |
| 400 | Ongeldig jaar | `{ "status": "fail", "data": { "year": "..." } }` |
| 500 | Onverwachte fout in de server | `{ "status": "error", "message": "Er ging iets mis op de server" }` |

### GET /api/messages

Optionele query parameters:

| Parameter | Uitleg | Standaard |
|---|---|---|
| `year` | Alleen boodschappen van dit kampioensjaar (1991, 1992, 1993, 1996, 1997 of 1998) | alle jaren |
| `limit` | Aantal boodschappen, een geheel getal van 1 tot 100 | 50 |

Voorbeelden:

    https://drivenby23-api.onrender.com/api/messages
    https://drivenby23-api.onrender.com/api/messages?year=1991
    https://drivenby23-api.onrender.com/api/messages?year=1991&limit=10

Mogelijke antwoorden:

| Status | Wanneer | Antwoord |
|---|---|---|
| 200 | Boodschappen opgehaald | `{ "status": "success", "data": { "messages": [ ... ] } }` |
| 400 | Ongeldig jaar of ongeldige limit | `{ "status": "fail", "data": { "year": "...", "limit": "..." } }` |
| 500 | Onverwachte fout in de server | `{ "status": "error", "message": "Er ging iets mis op de server" }` |

### GET /api/messages/stats

Geeft per kampioensjaar het aantal boodschappen, ook de jaren zonder boodschappen (met 0), en het totaal. De frontend kan dit gebruiken om per jaar te tonen hoeveel bezoekers iets achterlieten.

Voorbeeld:

    https://drivenby23-api.onrender.com/api/messages/stats

Antwoord:

```json
{
  "status": "success",
  "data": {
    "perJaar": {
      "1991": 2,
      "1992": 1,
      "1993": 0,
      "1996": 1,
      "1997": 0,
      "1998": 0
    },
    "totaal": 4
  }
}
```

| Status | Wanneer | Antwoord |
|---|---|---|
| 200 | Aantallen opgehaald | `{ "status": "success", "data": { "perJaar": { ... }, "totaal": 4 } }` |
| 500 | Onverwachte fout in de server | `{ "status": "error", "message": "Er ging iets mis op de server" }` |

### POST /api/messages

Body (JSON):

```json
{
  "text": "Nooit opgeven",
  "year": 1991
}
```

Testen met curl:

```bash
curl -i -X POST https://drivenby23-api.onrender.com/api/messages -H "Content-Type: application/json" -d '{"text":"Nooit opgeven","year":1991}'
```

Mogelijke antwoorden:

| Status | Wanneer | Antwoord |
|---|---|---|
| 201 | Boodschap opgeslagen | `{ "status": "success", "data": { "message": { ... } } }` |
| 400 | Lege tekst, meer dan 140 tekens of ongeldig jaar | `{ "status": "fail", "data": { "text": "...", "year": "..." } }` |
| 400 | De body is geen geldige JSON | `{ "status": "fail", "data": { "body": "De body is geen geldige JSON" } }` |
| 500 | Onverwachte fout in de server | `{ "status": "error", "message": "Er ging iets mis op de server" }` |

## Werkwijze

- Elk stuk werk start als issue op het [project-bord](https://github.com/users/jesseballer08/projects/3).
- Per issue een eigen branch: `naam/issueN`.
- Commits volgen [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) en bevatten `Refs #N`.
- De laatste commit van een issue bevat `Fixes #N` en een eigen reflectie.
- Werk komt in `main` via een pull request, na een review door de andere.