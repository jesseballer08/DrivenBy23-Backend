# DrivenBy23-Backend

Node.js API voor **Driven by 23 — De kampioensbanners als tijdlijn**. De API slaat de boodschappen van bezoekers op ("Wat drijft jou?") samen met het kampioensjaar dat ze kozen. De frontend gebruikt die boodschappen in de 3D-arena.

Frontend: https://github.com/jesseballer08/DrivenBy23-Frontend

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
| `PORT` | Poort waarop de API draait | `3000` |
| `MONGODB_URI` | Connection string van MongoDB | `mongodb+srv://<gebruiker>:<wachtwoord>@<cluster>.mongodb.net/drivenby23` |

Het bestand `.env` staat in `.gitignore` en komt nooit in de repo. Gebruik `.env.example` als voorbeeld.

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
| POST | `/api/messages` | Slaat een boodschap van een bezoeker op |

### GET /api/messages

Optionele query parameters:

| Parameter | Uitleg | Standaard |
|---|---|---|
| `year` | Alleen boodschappen van dit kampioensjaar (1991, 1992, 1993, 1996, 1997 of 1998) | alle jaren |
| `limit` | Aantal boodschappen, een geheel getal van 1 tot 100 | 50 |

Voorbeelden:

    http://localhost:3000/api/messages
    http://localhost:3000/api/messages?year=1991
    http://localhost:3000/api/messages?year=1991&limit=10

Mogelijke antwoorden:

| Status | Wanneer | Antwoord |
|---|---|---|
| 200 | Boodschappen opgehaald | `{ "status": "success", "data": { "messages": [ ... ] } }` |
| 400 | Ongeldig jaar of ongeldige limit | `{ "status": "fail", "data": { "year": "...", "limit": "..." } }` |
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
curl -i -X POST http://localhost:3000/api/messages -H "Content-Type: application/json" -d '{"text":"Nooit opgeven","year":1991}'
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