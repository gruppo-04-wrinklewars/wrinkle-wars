# Wrinkle Wars — Guida completa all'installazione e all'avvio

**Gruppo 04 · Progetto scolastico · Gioco di carte collezionabili digitale**

Wrinkle Wars è un gioco di carte ambientato nelle Terre Canute. Il progetto comprende un backend Java/Spring Boot, un frontend React/Vite e i materiali di comunicazione del gruppo. L'interfaccia e i contenuti del gioco sono in italiano; i sorgenti, gli identificatori del database e i campi delle API utilizzano principalmente l'inglese.

Questa è la repository di integrazione: permette di scaricare i tre componenti nelle versioni esatte selezionate dal gruppo, avviarli insieme e distribuire un archivio ZIP completo.

## Stato della consegna - 9 dicembre 2026

| Componente | Revisione integrata |
| --- | --- |
| Backend | `f4b12752b6278fbef241c626a1328435c2c375da` (baseline funzionale `f6b2f5b`) |
| Frontend | `38e59393fbec43c3f34fd5158edf50d5b097b5d2` |
| Marketing | `d55251c3cae2ee93a526b874d06189e6ab0553f2` |

Il puntatore backend incorpora le sole modifiche documentali BE-80 successive al collaudo funzionale. La baseline ha superato 404 test JUnit, 8 test Python, 306 richieste di carico e 18 richieste smoke scambi. Il workflow Compose integrato e i 24 controlli di integrazione frontend sono documentati nel README backend. I materiali aggiuntivi BE-80 comprendono 43 tabelle, 74 chiavi esterne, 69 immagini, 104 operazioni API e 657 file verificati con SHA-256. I due dump provengono esclusivamente da un database iniziale isolato con tre account staff dimostrativi, non da produzione. I dati e le credenziali dimostrative sono pubblici e non sono adatti a un servizio esposto.

La release tecnica `backend-materials-f4b1275` conserva il solo archivio dei materiali. Il workflow `Package completo` scarica e verifica l'asset selezionato da `delivery/backend-materials.json`, controlla la revisione del backend e integra i file nello ZIP finale. Una mancanza o una difformita' blocca il packaging; non viene pubblicato uno ZIP parziale. I puntatori frontend e marketing sono aggiornati alle revisioni riportate nella tabella. I 24 controlli di integrazione precedenti si riferiscono al frontend `62e02ee`; la revisione aggiornata richiede un nuovo collaudo Compose e una nuova esecuzione del packaging. Il repository marketing comprende il dossier di progetto, la strategia digitale, le grafiche e i materiali promozionali. Verificare anche la completezza della documentazione frontend e della presentazione finale.

Le informazioni di stato e i risultati del collaudo storico riportati nei paragrafi successivi si riferiscono a revisioni precedenti; per la baseline definitiva consultare il README backend e il lock dei materiali.

## Stato storico dell'integrazione - 8 dicembre 2026

Questo snapshot di sviluppo non è una release ufficiale. Le versioni distribuite dal repository principale sono i commit dei submodule registrati, non necessariamente gli ultimi commit dei rispettivi branch main.

| Componente | Commit integrato | Stato |
| --- | --- | --- |
| Backend | [`72d0a07`](https://github.com/gruppo-04-wrinklewars/backend/tree/72d0a071f56458ff29eff569d75406e2d75748c6) | BE-81 Mailpit, BE-84–91, BE-93–99 integrate (BE-85: 65 anziani e 4 pacchetti; BE-97/98A: proxy); BE-92 non integrata, BE-80 finale da completare |
| Frontend | [`5199654`](https://github.com/gruppo-04-wrinklewars/frontend/tree/5199654b6e5c25b6a225757a18e6402dc06b5fb6) | Interfaccia in sviluppo; main del componente ispezionato a `d169fcda6ba6757f9f10faf5500c8c4466bf6449`, non ancora integrato |
| Marketing | [`c09cb2b`](https://github.com/gruppo-04-wrinklewars/marketing/tree/c09cb2b2a4bc9ca945706c37c639e88b05245564) | Materiali versionati, invariati |

**Backend:** 398/398 JUnit versionati e 8/8 test Python superati su PostgreSQL isolato, nessun errore, fallimento o test saltato; [ultima CI riuscita](https://github.com/gruppo-04-wrinklewars/backend/actions/runs/48081886954). JavaDoc HTML generato con Java 21 e Maven Javadoc Plugin 3.11.2, zero righe warning; indice, sette collegamenti alle classi e asset di ricerca verificati automaticamente. Verifica interattiva JavaDoc riferita e revisionata per BE-79 (#111); rigenerare dalla revisione finale per BE-80.

**Consegna locale:** la [PR #125](https://github.com/gruppo-04-wrinklewars/backend/pull/125) include il file originale di bootstrap staff nel backend e nei futuri ZIP dei file versionati. Il collaudo isolato del Compose backend ha verificato 80 carte e 3 account staff; la regressione JUnit e la CI sono riuscite. Le credenziali dimostrative sono pubbliche, non vanno considerate segrete e non sono adatte a un servizio esposto. Non è stato eseguito alcun intervento su Render.

**Frontend e Compose:** la struttura React/Vite è ora alla radice di `frontend/`. Il Compose principale usa Node.js 24 e Nginx con proxy same-origin `/api` e fallback React Router. Il [precedente smoke test BE-72](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/actions/runs/47375241259) ha verificato avvio, catalogo di 80 carte, proxy, deep link e asset. Il workflow Compose include inoltre i controlli BE-97, BE-98A/98B e BE-99; verificare il risultato della CI di questo snapshot prima della distribuzione. Le pagine di autenticazione del frontend integrato sono prototipi non collegati alle API: non presentare questo snapshot come gioco completo collaudato.

**Attività residue:** [BE-78 #110](https://github.com/gruppo-04-wrinklewars/backend/issues/110) (revisione sorgenti frontend), [BE-80 #112](https://github.com/gruppo-04-wrinklewars/backend/issues/112) (regressione finale, frontend, carico, OpenAPI, Compose, verifica upgrade isolato e ZIP). Nessuna migrazione o verifica del database di produzione effettuata.

### Aggiornamenti recenti — BE-72–79 e BE-81–83

- BE-72–76: documentazione Java in inglese per DTO, entità, repository, servizi, motore, controller, configurazione e sicurezza; PR [#113](https://github.com/gruppo-04-wrinklewars/backend/pull/113), [#114](https://github.com/gruppo-04-wrinklewars/backend/pull/114), [#115](https://github.com/gruppo-04-wrinklewars/backend/pull/115), [#116](https://github.com/gruppo-04-wrinklewars/backend/pull/116), [#117](https://github.com/gruppo-04-wrinklewars/backend/pull/117).
- BE-77: guida ai test e identificatori tecnici in inglese, asserzioni e fixture preservate ([PR #123](https://github.com/gruppo-04-wrinklewars/backend/pull/123)).
- BE-78/79: documentazione degli strumenti e CI, README e documenti tecnici backend in inglese, generatore JavaDoc; due commit distinti nella [PR #124](https://github.com/gruppo-04-wrinklewars/backend/pull/124). Le versioni delle Actions sono invariate.
- BE-81: recupero password locale con Mailpit predefinito in Compose, template HTML e testo, senza account o chiavi; Resend opzionale. Token monouso di 15 minuti, hash SHA-256, revoca delle sessioni dopo reset. Due colonne nullable nella tabella `users`. Collaudo backend Mailpit riuscito nella PR #157; recapito Resend reale e collegamento frontend non collaudati.
- BE-82: `ChallengeResponse` espone `createdAt` e `acceptedAt` oltre alle date già presenti; stato API `IN_PROGRESS` derivato durante la battaglia, senza introdurre un nuovo stato nel database. BE-81/82: [PR #120](https://github.com/gruppo-04-wrinklewars/backend/pull/120).
- BE-83: inbox personale persistente per sfide, battaglie, scambi, annunci e manutenzione, con paginazione, conteggio non letti e aggiornamento stato di lettura. Nuova tabella `notifications`; nessuna cancellazione da parte del giocatore né scadenza temporale. Conservazione fino alla cancellazione definitiva dell'account; riferimenti all'attore anonimizzati negli avvisi superstiti. Nessun backfill delle sfide/scambi storici. [PR #122](https://github.com/gruppo-04-wrinklewars/backend/pull/122). Integrazione frontend pendente.

### BE-85 e BE-99

- BE-85 ([#137](https://github.com/gruppo-04-wrinklewars/backend/issues/137)): 65 immagini degli anziani e 4 dei pacchetti importate nel database; consumabili rinviati. Il precedente collaudo isolato ha verificato 69 hash e la persistenza dopo riavvio. Il frontend integrato non è stato aggiornato.
- BE-99 ([#165](https://github.com/gruppo-04-wrinklewars/backend/issues/165)): la dashboard aggiunge `weeklyAccess` con sette date da lunedì a domenica nel fuso Europe/Rome. La prima attività autenticata del nuovo giorno, anche con una sessione già aperta, registra l'accesso e applica il premio esistente una sola volta se consecutivo. Nessun accredito in background né ricostruzione delle date precedenti. Lo storico è privato e viene cancellato insieme all'account. Il collaudo Compose verifica il nuovo contratto attraverso Nginx, il ripristino Remember me e la presenza di una sola riga giornaliera nel database isolato. Consultare [DAILY_ACCESS.md](https://github.com/gruppo-04-wrinklewars/backend/blob/72d0a071f56458ff29eff569d75406e2d75748c6/wrinkle-wars-backend/docs/DAILY_ACCESS.md). Il proxy Vite e la visualizzazione del calendario React restano al team frontend.

### Risultati storici (non equivalenti al collaudo finale)

La [PR #103](https://github.com/gruppo-04-wrinklewars/backend/pull/103) aveva integrato le BE-01–71; il collaudo della distribuzione locale V8.3.3 comprendeva 121 JUnit (115 versionati e 6 privati), 323/323 richieste nel test di carico, verifica upgrade V8.2.6 su PostgreSQL temporaneo, 17/17 test Node e build del frontend storico separato. Questi risultati non certificano il frontend attuale o lo schema aggiornato BE-81/83. La distribuzione locale originale non è stata pubblicata integralmente.

### Backoffice avanzato — BE-60–71

- Dashboard staff con presenza online, iscrizioni, battaglie concluse e pacchetti pagati; serie giornaliere su 7, 14 o 30 giorni nel fuso Europe/Rome.
- Filtri parametrizzati prima di paginazione e conteggio; export CSV con colonne consentite, gerarchia staff, audit e limite di 10.000 righe.
- Manutenzione programmata da Owner/Admin, con blocco delle nuove operazioni di gioco previste e conservazione delle letture e delle battaglie già avviate. Nuova tabella `maintenance_window`.
- Annunci con pubblicazione e scadenza programmabili, mediante colonne nullable `publish_at` e `expire_at` in `static_pages`.
- Correzione del blocco concorrente per autocrediti e autoregali dello staff. Test HTTP, autorizzazioni e concorrenza estesi; test di carico isolato e CI automatica.
- Upgrade verificato su un database sacrificabile inizializzato con V8.2.6. Prima di aggiornare un database reale, effettuare un backup verificato. Il test di carico breve non misura la capacità massima in produzione. Non eseguito un test dedicato di riavvio durante una finestra programmata.

### Backoffice controllato — BE-47–52

- Archivio amministrativo in sola lettura; scritture generiche vietate e operazioni dedicate per ruoli, account, crediti e carte.
- Gerarchia Owner > Admin > Dev > USER: Owner e Admin gestiscono account di grado inferiore; Dev non modifica ruoli né disattiva/elimina account. Variazioni di crediti motivate e registrate nell'audit. Owner, Admin e Dev possono anche modificare i propri crediti e regalarsi pacchetti Base attivi, con motivazione e audit. L'eccezione non modifica i permessi sui ruoli o sulle operazioni distruttive.
- Creazione carte con URL immagine HTTP/HTTPS e validazione dei dati; modifica di descrizione, immagine e stato. Le carte ritirate sono escluse dalle nuove battaglie e dalle nuove estrazioni; protezioni per disponibilità del mazzo iniziale e dei pacchetti.
- Nuove colonne `active` nelle tabelle `elder_cards` e `consumable_cards`: eseguire un backup prima di aggiornare un database esistente. Collaudo effettuato su database temporaneo nuovo.
- BE-53–56: creazione e modifica dei pacchetti, prezzo, immagine e stato; apertura dei pacchetti Base già ottenuti anche dopo il ritiro. Regali gratuiti di pacchetti Base attivi, uno per richiesta, a destinatari autorizzati, con motivazione e audit. Pacchetti consumabili configurabili ma non acquistabili/apribili nella modalità Base.
- 228 FAQ originali inizializzate una sola volta; gestione di FAQ e annunci con pubblicazione, modifica e ritiro. Classificazione originale conservata. Le categorie FAQ sono modificabili con tre componenti validate (sezione, sottosezione, argomento).
- Nuovi campi dei pacchetti e seed FAQ: eseguire un backup prima di aggiornare un database esistente.

### Novità backend V8.2.1 — BE-46

- Ricerca esatta del giocatore tramite ID: `GET /api/users/{id}`; ricerca nickname esistente invariata.
- Abbinamento automatico: `POST /api/challenges/automatic` con `deckId` del proprio mazzo e modalità `BASE`. Le API richiedono autenticazione; il POST richiede anche il token CSRF.
- Priorità agli account idonei con sessione valida e attività negli ultimi due minuti; in assenza di giocatori online, scelta dell'ultimo login più recente. Presenza in memoria della singola istanza backend.
- Invio della sfida anche a un destinatario offline: stato `PENDING`, accettazione obbligatoria e scadenza originale di 72 ore. Vincoli dei mazzi, limite di sfide e motore di combattimento invariati.
- Aggiornamento dell'ultimo accesso a ogni login riuscito senza duplicare il premio giornaliero. Nessuna modifica allo schema del database.

## Indice

1. [Struttura e tecnologie](#1-struttura-e-tecnologie)
2. [Requisiti e installazione degli strumenti](#2-requisiti-e-installazione-degli-strumenti)
3. [Scaricare il progetto](#3-scaricare-il-progetto)
4. [Controlli prima dell'avvio](#4-controlli-prima-dellavvio)
5. [Avvio completo con Docker Desktop](#5-avvio-completo-con-docker-desktop)
6. [Accedere al gioco e alle API](#6-accedere-al-gioco-e-alle-api)
7. [Fermare, riavviare e aggiornare](#7-fermare-riavviare-e-aggiornare)
8. [Avvio manuale per lo sviluppo](#8-avvio-manuale-per-lo-sviluppo)
9. [Configurazione del database e sicurezza](#9-configurazione-del-database-e-sicurezza)
10. [Test e collaudo](#10-test-e-collaudo)
11. [Backup e ripristino](#11-backup-e-ripristino)
12. [Risoluzione dei problemi](#12-risoluzione-dei-problemi)
13. [Git Submodules e collaborazione](#13-git-submodules-e-collaborazione)
14. [Generare e pubblicare lo ZIP completo](#14-generare-e-pubblicare-lo-zip-completo)

## 1. Struttura e tecnologie

| Repository | Funzione | Branch di riferimento |
| --- | --- | --- |
| [wrinkle-wars](https://github.com/gruppo-04-wrinklewars/wrinkle-wars) | Integrazione, Compose, documentazione e packaging | main |
| [backend](https://github.com/gruppo-04-wrinklewars/backend) | API REST, autenticazione, persistenza e logica di gioco | main |
| [frontend](https://github.com/gruppo-04-wrinklewars/frontend) | Sito e portale di gioco, interfaccia utente e backoffice | main |
| [marketing](https://github.com/gruppo-04-wrinklewars/marketing) | Identità visiva, strategia e materiali promozionali | main |

```text
wrinkle-wars/
├── README.md
├── docker-compose.yml
├── .gitmodules
├── .gitignore
├── .github/
│   └── workflows/
│       ├── compose-smoke.yml
│       └── package.yml
├── docker/
│   └── frontend/
│       ├── Dockerfile
│       ├── Dockerfile.dockerignore
│       └── nginx.conf
├── backend/                      # submodule Git
│   └── wrinkle-wars-backend/
│       ├── pom.xml
│       ├── mvnw
│       ├── mvnw.cmd
│       ├── src/
│       ├── generate-javadoc.ps1
│       └── docs/
├── frontend/                     # submodule Git
│   ├── package.json
│   ├── package-lock.json
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── public/
│   └── src/
│       ├── app/
│       ├── features/
│       └── shared/
└── marketing/                    # submodule Git
    └── wrinkle-wars-marketing/
        ├── README.md
        ├── assets/
        ├── brand-identity/
        ├── market-research/
        ├── marketing-strategy/
        ├── presentations/
        ├── promotional-material/
        └── social-media/
```

Il backend contiene ora `Dockerfile`, `.dockerignore`, `compose.yaml`, `STAFF-CREDENTIALS.txt`, `STAFF-CREDENTIALS.example.txt`, sorgenti e documentazione. Il Dockerfile frontend e la configurazione Nginx sono forniti da questa repository in `docker/frontend/`; non occorrono Dockerfile nella repository frontend. Il codice React, il lockfile e gli asset sono già presenti nel submodule integrato, ma i flussi applicativi devono ancora essere completati e collaudati.

| Tecnologia | Versione/configurazione |
| --- | --- |
| Backend | Java 21, Spring Boot 4.1.2, Spring Data JPA, Spring Security |
| Build backend | Maven Wrapper; immagine Docker Maven 3.9 con Java 21 |
| Database | PostgreSQL 17 |
| Documentazione API | Springdoc OpenAPI 3.2.0 / Swagger UI |
| Frontend | React 19, React Router 7, Vite 8, ESLint, npm e lockfile |
| Build frontend | Node.js 24 (`node:24-bookworm-slim`) |
| Web server frontend | Nginx nella distribuzione Docker |
| Orchestrazione | Docker Compose v2 |
| Versionamento | Git, GitHub, Git Submodules |

In Docker, il browser comunica con il frontend Nginx, che inoltra le richieste /api al servizio backend sulla rete interna; il backend comunica con PostgreSQL tramite il nome di servizio `db`. Marketing è una raccolta di materiali, non un servizio da avviare.

## 2. Requisiti e installazione degli strumenti

### Modalità consigliata: Docker

Per Windows 10/11 compatibile con Docker Desktop servono:

- Docker Desktop con il motore in esecuzione e container Linux (backend WSL 2 consigliato su Windows).
- Git, se si scarica il codice tramite clone. Per uno ZIP completo già estratto Git non è necessario.
- Un browser moderno, connessione Internet per scaricare immagini e dipendenze al primo avvio e spazio libero sufficiente per le build.
- Indicativamente almeno 8 GB di RAM sul PC, meglio 16 GB per sviluppo; non è un requisito minimo misurato del gioco.

Installare Docker Desktop da [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/) e seguire i requisiti del proprio sistema operativo. Se richiesto su Windows, abilitare WSL 2 e la virtualizzazione, quindi riavviare. Per verificare WSL in PowerShell:

```powershell
wsl --status
```

Installare Git da [git-scm.com](https://git-scm.com/downloads), oppure su Windows:

```powershell
winget install --id Git.Git --exact
```

Aprire una nuova finestra di PowerShell dopo le installazioni. Avviare Docker Desktop e attendere che il motore sia attivo. Controllare:

```powershell
git --version
docker --version
docker compose version
docker info
```

Il comando `docker info` deve riuscire a contattare il motore Docker. Usare il comando moderno `docker compose` (con spazio). Con Docker non è necessario installare sul PC Java, Maven, Node.js o PostgreSQL: le immagini contengono gli strumenti necessari.

Su macOS e Linux i comandi Git e Docker Compose sono equivalenti, usando un motore Docker compatibile con Compose v2. Gli esempi principali di questa guida sono scritti per PowerShell su Windows.

### Modalità sviluppo senza container applicativi

Per avviare Java e React direttamente sul computer servono anche:

- JDK 21, ad esempio [Eclipse Temurin](https://adoptium.net/), con JAVA_HOME e PATH correttamente configurati.
- Node.js 24 con npm, da [nodejs.org](https://nodejs.org/).
- PostgreSQL 17 locale oppure un container PostgreSQL dedicato.
- Maven Wrapper già incluso: non è obbligatoria un'installazione Maven separata.

```powershell
java -version
node --version
npm --version
```

Java deve riportare la versione 21 e Node.js la versione 24. Se PowerShell blocca lo script npm.ps1, utilizzare `npm.cmd` al posto di `npm`. GitHub CLI (`gh`) è facoltativa e non serve per giocare, compilare o clonare le repository pubbliche.

## 3. Scaricare il progetto

### A. Metodo Git — consigliato ai membri del gruppo

Aprire PowerShell e scegliere una cartella di lavoro. Ad esempio:

```powershell
cd "$HOME\Downloads"
git clone --recurse-submodules https://github.com/gruppo-04-wrinklewars/wrinkle-wars.git
cd wrinkle-wars
git submodule status --recursive
```

Non eseguire il clone sopra una cartella esistente con lo stesso nome. Se il progetto è già sul PC, seguire la sezione di aggiornamento.

Il comando clona anche le tre repository, ai commit registrati nella repository principale. Se è stato utilizzato per errore un clone senza submodule:

```powershell
git submodule update --init --recursive
```

In `git submodule status`, un prefisso `-` indica un submodule non inizializzato, `+` indica un commit diverso da quello registrato e `U` indica un conflitto. Controllare lo stato prima di procedere.

### B. Metodo ZIP — consigliato per la consegna

Quando esisterà una release ufficiale, aprire [Releases](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/releases) e scaricare l'archivio completo denominato `wrinkle-wars-<versione>.zip` tra gli Assets della release. Non usare gli archivi automatici Source code di GitHub: non includono il contenuto dei submodule.

Per uno snapshot di lavoro generato da GitHub Actions, aprire [Actions](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/actions), selezionare un'esecuzione riuscita di **Package completo** e scaricare l'artifact `wrinkle-wars-completo`. L'artifact può essere un archivio esterno che contiene `wrinkle-wars-main.zip`: estrarre entrambi i livelli fino a trovare la cartella `wrinkle-wars`.

Aprire la cartella estratta e verificare che contenga `docker-compose.yml`, `backend`, `frontend` e `marketing`. Su Windows è possibile utilizzare Estrai tutto da Esplora file. Lo ZIP non contiene la cronologia Git, i file locali non versionati, le dipendenze scaricate o i dati PostgreSQL del PC. Per aggiornare uno ZIP scaricare un nuovo archivio completo, senza sovrascrivere eventuali modifiche locali non salvate.

## 4. Controlli prima dell'avvio

### File staff già incluso

Non occorre creare né copiare manualmente le credenziali: `backend/wrinkle-wars-backend/STAFF-CREDENTIALS.txt` è incluso nel submodule backend e contiene le credenziali dimostrative originali per OWNER, ADMIN e DEVELOPER. Consultare il file nella propria copia locale. Il file viene montato da Compose in sola lettura e rimane escluso dal contesto di build Docker. La prima attivazione degli account richiede la personalizzazione prevista dall'applicazione. Le credenziali versionate sono pubbliche e destinate esclusivamente al collaudo locale: per un servizio esposto utilizzare credenziali distinte e non pubbliche.

Controllare che il file sia presente:

```powershell
Test-Path .\backend\wrinkle-wars-backend\STAFF-CREDENTIALS.txt -PathType Leaf
Test-Path .\docker\frontend\Dockerfile
Test-Path .\docker\frontend\nginx.conf
Test-Path .\frontend\src\app\App.jsx
docker compose config --quiet
```

I controlli Test-Path devono restituire True quando tutti i file sono stati pubblicati; il controllo Compose deve terminare senza errori. La validazione del YAML non garantisce da sola la presenza dei sorgenti o il successo delle build.

**Se mancano Dockerfile o sorgenti:** verificare di avere estratto lo ZIP completo o inizializzato i submodule. Se i file non sono ancora presenti nei commit registrati, la pubblicazione è incompleta: non creare file sostitutivi arbitrari e non tentare di avviare l'intero gioco.

Verificare che le porte locali 8080, 5173 e 8025 non siano occupate da altri processi o da un altro stack Wrinkle Wars.

```powershell
Get-NetTCPConnection -LocalPort 8080,5173,8025 -State Listen -ErrorAction SilentlyContinue
```

Non terminare processi sconosciuti: identificare il servizio e fermarlo solo se appropriato. Il database del Compose non pubblica la porta 5432 sull'host.

## 5. Avvio completo con Docker Desktop

> Lo stack integrato è configurato per avviare backend, database, Mailpit e frontend attualmente registrato. L'interfaccia è ancora in sviluppo e l'autenticazione non è collegata alle API; l'avvio dei container non equivale al collaudo del gioco completo. Il file staff è già incluso nel checkout; verificarne la presenza come indicato nella sezione 4.

### Avviare soltanto backend, database e Mailpit (disponibile ora)

Dalla radice della repository principale:

```powershell
docker compose up --build -d db mailpit backend
docker compose ps
docker compose logs --tail=100 backend
```

Aprire http://localhost:8080/swagger-ui.html e verificare che il catalogo `/api/cards` contenga 80 carte. Attendere l'inizializzazione effettiva dei dati, non soltanto la prima risposta HTTP. Questo comando non costruisce il frontend. In alternativa, dalla cartella `backend/wrinkle-wars-backend` si può usare il Compose del solo backend, ma non avviare contemporaneamente entrambi gli stack sulla stessa porta. Il precedente smoke test del Compose principale è riuscito, ma il nuovo pin backend richiede ancora il collaudo integrato BE-80.

### Avviare lo stack integrato (snapshot di sviluppo)

Non è necessario eseguire prima l'avvio manuale della sezione 8.

1. Avviare Docker Desktop.
2. Aprire PowerShell nella cartella `wrinkle-wars`.
3. Eseguire il launcher Windows PowerShell, incluso nel repository e nello ZIP completo:

```powershell
powershell -ExecutionPolicy Bypass -File .\avvia-wrinkle-wars.ps1
```

Il launcher avvia `docker compose up -d --build`, verifica la raggiungibilità HTTP e mostra nel terminale, in quest'ordine: Gioco, Swagger, Mailpit e Accesso Backoffice. Segnala i servizi non ancora raggiungibili; non ferma i container, non cancella volumi e non cambia credenziali o impostazioni. La raggiungibilità HTTP non sostituisce un collaudo funzionale. Su altri sistemi, oppure per l'avvio diretto senza il riepilogo dei link, usare:

```powershell
docker compose up --build -d
```

Significato delle opzioni:

- `up`: crea e avvia i servizi descritti nel Compose.
- `--build`: costruisce o ricostruisce le immagini applicative dai sorgenti.
- `-d`: lascia i servizi in esecuzione in background.

Durante il primo avvio Docker scarica PostgreSQL 17, Mailpit e le immagini di build Java e Node.js e quelle di runtime Java/Nginx; Maven e npm scaricano le dipendenze. La durata dipende dalla connessione e dalle risorse del PC. Il backend originale viene compilato con Maven, mentre il frontend viene compilato con npm ci e npm run build. La build Docker del backend salta i test: eseguirli separatamente come descritto nella sezione 10.

PostgreSQL viene avviato e controllato tramite healthcheck prima del backend. Il Dockerfile backend originale attiva il profilo Spring `docker`, che usa l'indirizzo interno `db:5432`. Hibernate crea/aggiorna lo schema con ddl-auto=update; il popolamento iniziale carica i dati previsti dal codice, senza duplicarli in un normale secondo avvio riuscito. La versione completa contiene 80 modelli di carta, di cui 65 anziani e 15 consumabili. Il frontend viene servito da Nginx con il proxy verso il backend.

### Verificare i servizi

```powershell
docker compose ps
docker compose logs --tail=100 db backend frontend mailpit
```

I servizi attesi sono `db`, `backend`, `frontend` e `mailpit`. Il database deve diventare healthy, i servizi applicativi devono risultare in esecuzione. Il solo stato Up non prova che tutte le API siano pronte: leggere i log del backend fino all'avvio effettivo di Spring Boot e controllare che non ci siano errori bloccanti.

```powershell
docker compose logs -f backend
```

Premere Ctrl+C per uscire dalla visualizzazione dei log: non ferma i container avviati con -d.

Per verificare PostgreSQL dall'interno del container:

```powershell
docker compose exec db pg_isready -U postgres -d wrinklewars
```

Risposta attesa: accepting connections.

## 6. Accedere al gioco e alle API

| Servizio | Indirizzo locale | Note |
| --- | --- | --- |
| Gioco / frontend | [http://localhost:5173](http://localhost:5173) | Interfaccia nel browser |
| Swagger UI | [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) | Documentazione interattiva |
| Mailpit | [http://localhost:8025](http://localhost:8025) | Casella email locale per il recupero password |
| Accesso Backoffice | [http://localhost:5173/backoffice](http://localhost:5173/backoffice) | Accesso riservato allo staff |
| Backend | http://localhost:8080 | Server Spring Boot |
| API REST | http://localhost:8080/api | Prefisso degli endpoint, non necessariamente una pagina |
| OpenAPI JSON | [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs) | Specifica delle API |
| PostgreSQL | db:5432 (rete Docker) | Non esposto all'host dal Compose |

Aprire il frontend e, nella versione completa, utilizzare la registrazione o accedere con il proprio account di test. Le funzioni riservate allo staff dipendono dai ruoli e dal completamento dell'onboarding previsto. Le credenziali iniziali dimostrative sono già distribuite nel file staff versionato. Sono pubbliche; non riutilizzarle in ambienti esposti.

Swagger permette di consultare gli endpoint implementati. Le chiamate protette richiedono una sessione valida e, per le operazioni soggette a CSRF, il token previsto dalle API. Non disabilitare CSRF per aggirare un errore 403. Il browser usa il proxy frontend per le chiamate del gioco; preferire sempre lo stesso indirizzo localhost, senza alternarlo con 127.0.0.1 durante una sessione.

## 7. Fermare, riavviare e aggiornare

Dalla cartella principale:

| Comando | Effetto |
| --- | --- |
| `docker compose ps` | Stato dei servizi |
| `docker compose stop` | Ferma i container conservandoli |
| `docker compose start` | Riavvia i container precedentemente fermati |
| `docker compose restart backend` | Riavvia solo il backend |
| `docker compose down` | Ferma e rimuove container e rete del progetto, conserva il volume dati |
| `docker compose up --build -d` | Avvia o ricostruisce dopo modifiche ai sorgenti |

Per la normale chiusura:

```powershell
docker compose down
```

Il volume denominato wrinklewars-data (con prefisso del progetto Compose) conserva il database. Usare sempre la stessa cartella/nome di progetto Compose per ritrovare il volume corretto.

> **Attenzione:** docker compose down -v elimina anche i volumi del progetto, inclusi i dati di gioco. Non è un normale comando di arresto. Eseguirlo soltanto se si intende davvero cancellare il database e dopo un backup verificato. Evitare anche docker volume prune su volumi importanti.

### Aggiornare un clone Git

Prima di aggiornare verificare di non avere modifiche locali da salvare:

```powershell
git status --short
git submodule foreach --recursive 'git status --short'
git pull --ff-only origin main
git submodule sync --recursive
git submodule update --init --recursive
git submodule status --recursive
```

Se si lavora su un branch di sviluppo, non sovrascrivere le proprie modifiche: salvarle sul branch appropriato e aggiornare un clone di integrazione pulito. Dopo l'aggiornamento, dalla cartella principale:

```powershell
docker compose up --build -d
docker compose ps
```

Un normale pull recupera i commit selezionati nella repository principale, non necessariamente l'ultimo commit di ogni componente.

## 8. Avvio manuale per lo sviluppo

Questa modalità avvia Spring Boot e Vite in due terminali diversi. È alternativa all'avvio Docker completo. Fermare prima lo stack Compose, per evitare conflitti sulle porte.

### 8.1 Preparare un database PostgreSQL

Opzione A — PostgreSQL 17 installato localmente: tramite pgAdmin o psql, con un utente autorizzato, creare una sola volta il database se non esiste:

```sql
CREATE DATABASE wrinklewars;
```

Configurare l'utente e la password della propria installazione. Verificare che PostgreSQL ascolti su localhost:5432. Non eseguire DROP DATABASE e non ricreare un database già popolato.

Opzione B — PostgreSQL in Docker, senza avviare backend e frontend in container. I comandi seguenti creano un database di sviluppo separato dal volume del Compose. La porta è pubblicata soltanto su loopback.

```powershell
docker volume create ww-dev-data
docker run -d --name ww-dev-db -p 127.0.0.1:5432:5432 -e POSTGRES_DB=wrinklewars -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -v ww-dev-data:/var/lib/postgresql/data postgres:17
docker exec ww-dev-db pg_isready -U postgres -d wrinklewars
```

Eseguire docker run una sola volta. Se il container esiste già ed è fermo usare `docker start ww-dev-db`. Se la porta 5432 è occupata, scegliere ad esempio 5433 nel mapping host e adeguare DB_URL. I valori postgres/postgres sono esclusivamente dimostrativi, per l'ambiente locale isolato.

### 8.2 Terminale 1 — Backend

Dalla cartella principale:

```powershell
cd .\backend\wrinkle-wars-backend
$env:DB_URL = "jdbc:postgresql://localhost:5432/wrinklewars"
$env:DB_USERNAME = "postgres"
$env:DB_PASSWORD = "postgres"
$env:DDL_AUTO = "update"
.\mvnw.cmd --version
.\mvnw.cmd -B spring-boot:run
```

Sostituire le credenziali con quelle del proprio database se si utilizza PostgreSQL installato. Il valore update preserva i dati durante i normali riavvii; non è una migrazione universale per schemi storici incompatibili.

Attendere l'avvio di Spring Boot. Aprire Swagger su http://localhost:8080/swagger-ui.html. Lasciare il terminale aperto; per fermare il backend premere Ctrl+C.

Su macOS/Linux usare `./mvnw` al posto di `.\mvnw.cmd` e impostare le variabili con export. Se il wrapper estratto da ZIP non è eseguibile, usare `chmod +x mvnw`.

### 8.3 Terminale 2 — Frontend

Aprire un altro PowerShell e raggiungere la cartella frontend (adattare il percorso alla posizione del proprio clone/ZIP):

```powershell
cd "$HOME\Downloads\wrinkle-wars\frontend"
npm ci
npm run dev
```

npm ci installa le dipendenze dal lockfile senza aggiornarlo. Non copiare node_modules da altri PC. Vite usa normalmente la porta 5173. Il `vite.config.js` integrato contiene il plugin React ma non un proxy `/api`: l'avvio manuale serve a sviluppare l'interfaccia. Per verificare chiamate same-origin al backend utilizzare il Compose con Nginx; un eventuale proxy Vite va configurato e concordato nel repository frontend, non dato per esistente.

Aprire l'URL mostrato da Vite, normalmente http://localhost:5173. Lasciare il terminale aperto. Le modifiche al codice frontend vengono ricaricate dal server di sviluppo; per fermarlo premere Ctrl+C. Se Vite sceglie una porta alternativa perché 5173 è occupata, risolvere il conflitto oppure usare consapevolmente la porta indicata nel log.

Per compilare la distribuzione:

```powershell
npm run build
```

L'output viene scritto in dist/. Non versionare dist/ o node_modules/. Per la verifica integrata delle API usare il Compose: né il server Vite attuale né npm run preview da solo sostituiscono il proxy Nginx.

### 8.4 Arresto manuale

Premere Ctrl+C in ciascun terminale applicativo. Se si è usato il container di sviluppo:

```powershell
docker stop ww-dev-db
```

Le variabili PowerShell valgono per il terminale in cui sono impostate. Chiuderlo o rimuoverle quando non servono più:

```powershell
Remove-Item Env:DB_URL,Env:DB_USERNAME,Env:DB_PASSWORD,Env:DDL_AUTO -ErrorAction SilentlyContinue
```

## 9. Configurazione del database e sicurezza

| Impostazione | Default locale | Significato |
| --- | --- | --- |
| DB_URL | jdbc:postgresql://localhost:5432/wrinklewars | Connessione senza profilo Docker |
| DB_USERNAME | postgres | Utente locale dimostrativo |
| DB_PASSWORD | postgres | Password locale dimostrativa |
| DDL_AUTO | update | Gestione schema Hibernate |
| Profilo docker | db:5432/wrinklewars | Connessione sulla rete interna Docker |
| Profilo https | cookie Secure | Da utilizzare solo con HTTPS effettivo |

Il database Compose è separato da un PostgreSQL installato sul computer: non importa automaticamente dati da installazioni precedenti. Non sono state introdotte migrazioni Flyway. Hibernate usa `ddl-auto=update`; oltre alle modifiche storiche, BE-81 richiede due colonne nullable in `users` e BE-83 crea `notifications`. BE-82 non cambia lo schema delle sfide. Prima di utilizzare dati storici fare un backup verificato e provare l'upgrade su una copia isolata. La verifica di upgrade storica V8.2.6 non copre queste ultime modifiche.

La V8.2.0 prevede protezione CSRF, cookie di sessione HttpOnly e SameSite=Lax e timeout di inattività di 30 minuti. Il profilo https abilita Secure ma non configura certificati o terminazione TLS. Non abilitarlo per l'uso HTTP locale. I controlli delle autorizzazioni sui singoli endpoint sono implementati nel backend; il collaudo HTTP ha verificato, tra l'altro, il rifiuto dell'accesso backoffice a un utente normale.

**Non usare questa configurazione su Internet o in produzione.** Il Compose espone frontend, backend e Mailpit solo su 127.0.0.1; PostgreSQL resta sulla rete interna. Non modificare i binding per renderli pubblici senza una configurazione di sicurezza dedicata. Non inserire password reali, token GitHub, chiavi, dump con dati personali o dati di account nei commit o negli ZIP pubblici.

### Recupero password e notifiche

Con Docker Compose il recupero password usa **Mailpit** per impostazione predefinita. Non occorrono account, domini, chiavi API o file `.env`. Le email di recupero vengono catturate nella casella locale [http://localhost:8025](http://localhost:8025), non spedite alle caselle reali. Usare soltanto account sintetici: chi accede alla casella locale può leggere i link di recupero. Non esporla in rete. I messaggi scadono dopo un'ora e i token dopo 15 minuti.

1. Avviare `docker compose up --build -d`.
2. Registrare un account di test e richiedere il recupero tramite `POST /api/auth/forgot-password`, con token CSRF ottenuto da `GET /api/auth/csrf` e cookie della stessa sessione.
3. Aprire Mailpit, individuare il messaggio del destinatario e leggere il link del template HTML. Il pulsante e il link alternativo puntano a `http://localhost:5173/nuova-password#token=...`.
4. Fino al collegamento della pagina frontend, usare Swagger o un client HTTP per inviare il token e `newPassword` a `POST /api/auth/reset-password` con CSRF. Verificare che il vecchio accesso sia revocato e che il nuovo login funzioni. Non condividere token o screenshot della casella.

La risposta HTTP 202 alla richiesta di recupero è generica e non garantisce la consegna. L'interfaccia definitiva deve leggere il token dal frammento URL, rimuoverlo dall'indirizzo e mantenerlo solo in memoria. Mailpit non dimostra l'invio a un indirizzo email reale.

Per l'eventuale uso di Resend, copiare `.env.example` in `.env` nella radice e impostare `WW_RESET_EMAIL_PROVIDER=resend`, `WW_RESET_EMAIL_API_KEY`, `WW_RESET_EMAIL_FROM` e `WW_RESET_FRONTEND_ORIGIN`. Non versionare la chiave reale. Resend richiede un dominio mittente verificato per destinatari arbitrari. Fuori da Compose il provider resta Resend, disabilitato senza configurazione. Il contratto completo è in [PASSWORD-RESET.md](https://github.com/gruppo-04-wrinklewars/backend/blob/72d0a071f56458ff29eff569d75406e2d75748c6/wrinkle-wars-backend/docs/PASSWORD-RESET.md).

| API notifiche | Funzione |
| --- | --- |
| `GET /api/notifications?page=0&size=20&unreadOnly=false` | Inbox paginata |
| `GET /api/notifications/unread-count` | Numero di avvisi non letti |
| `PATCH /api/notifications/{id}/read` | Segna come letto |
| `PATCH /api/notifications/{id}/unread` | Segna come non letto |
| `PATCH /api/notifications/read-all` | Segna tutti come letti |

Le API richiedono sessione autenticata; le PATCH richiedono CSRF. Non esiste un endpoint DELETE per il giocatore. Il frontend può aggiornare il conteggio tramite polling. Consultare [NOTIFICATIONS.md](https://github.com/gruppo-04-wrinklewars/backend/blob/72d0a071f56458ff29eff569d75406e2d75748c6/wrinkle-wars-backend/docs/NOTIFICATIONS.md). Il backend è collaudato con JUnit; collegamento UI, verifica finale OpenAPI e recapito Resend reale restano da verificare.

## 10. Test e collaudo

### Test backend su PostgreSQL isolato

Usare un checkout dedicato con credenziali staff sintetiche e un database PostgreSQL nuovo e sacrificabile; non riutilizzare credenziali reali o il database del gioco. Il profilo H2 iniziale non è sufficiente per la suite completa. La suite corrente comprende **398 JUnit versionati** in 49 classi, compresi recupero password, timestamp sfide e notifiche. I sei test privati di `StaffBootstrapCredentialsTest` restano esclusi dal collaudo condiviso. Consultare [TESTING.md](https://github.com/gruppo-04-wrinklewars/backend/blob/72d0a071f56458ff29eff569d75406e2d75748c6/wrinkle-wars-backend/docs/TESTING.md) e il workflow backend `backend/.github/workflows/backend-tests.yml` per l'esecuzione CI-equivalente. Il runner storico `test-v8.3.3-backend.ps1` richiede ancora 121 test e non va usato come criterio della regressione attuale.

Aprire PowerShell nella cartella backend e creare un database temporaneo, con porta 55432 per evitare conflitti con il database di sviluppo:

```powershell
docker run --rm -d --name ww-readme-test-db -p 127.0.0.1:55432:5432 -e POSTGRES_DB=wrinklewars_test -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres postgres:17
docker exec ww-readme-test-db pg_isready -U postgres -d wrinklewars_test
```

Ripetere pg_isready se il database non è ancora pronto. Eseguire:

```powershell
$env:WW_ERASURE_DB_TEST = "true"
$env:WW_BE32_DB_TEST = "true"
.\mvnw.cmd -B clean "-Dspring.datasource.url=jdbc:postgresql://localhost:55432/wrinklewars_test" "-Dspring.datasource.username=postgres" "-Dspring.datasource.password=postgres" "-Dspring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect" "-Dspring.jpa.hibernate.ddl-auto=update" "-Dspring.jpa.properties.hibernate.hbm2ddl.halt_on_error=true" "-Dww.notifications.scan-ms=3600000" "-Dtest=*,!StaffBootstrapCredentialsTest" test
```

La suite include test di cancellazione account e concorrenza che modificano i dati: eseguirla esclusivamente sul database temporaneo appena predisposto. Verificare BUILD SUCCESS, 398 test eseguiti, zero errori, zero fallimenti e zero test saltati. I report Maven sono in target/surefire-reports/.

Al termine:

```powershell
docker stop ww-readme-test-db
```

Il container --rm viene eliminato dopo l'arresto. Rimuovere le variabili di abilitazione dei test con `Remove-Item Env:WW_ERASURE_DB_TEST,Env:WW_BE32_DB_TEST -ErrorAction SilentlyContinue`. Non eseguire tali test sul database del gioco. Vedere anche il README e il changelog backend.

### Test frontend

Sul frontend definitivo, dopo averne registrato il commit, dalla cartella `frontend/` con Node.js 24:

```powershell
npm ci
npm run lint
npm run build
```

Il `package.json` del frontend integrato non contiene uno script `test`. Registrare i risultati effettivi di lint, build e degli eventuali test automatizzati disponibili nella revisione finale. I 17 test Node del frontend storico non sono test del frontend attuale. Verificare anche i flussi UI/API nel browser.

### JavaDoc HTML del backend

Con Docker Desktop avviato, dalla radice del progetto:

```powershell
cd .\backend\wrinkle-wars-backend
powershell -ExecutionPolicy Bypass -File .\generate-javadoc.ps1
```

Il generatore usa Maven Javadoc Plugin 3.11.2 e Java 21 in UTF-8, locale inglese, senza avviare il database o usare le credenziali staff. L'output è `target/javadoc/index.html`; il log è `target/javadoc-maven.log`. Aprire il file HTML in Chrome o Edge (oppure trascinarlo nella finestra del browser). Verificare indice, package, classi e ricerca. L'HTML generato non è versionato e va rigenerato dalla revisione definitiva per la consegna autorizzata. Vedere [JAVADOC.md](https://github.com/gruppo-04-wrinklewars/backend/blob/72d0a071f56458ff29eff569d75406e2d75748c6/wrinkle-wars-backend/docs/JAVADOC.md).

### Test di carico HTTP

Dalla cartella backend, in un checkout di test isolato con fixture staff sintetica, eseguire `powershell -ExecutionPolicy Bypass -File .\test-load-v8.3.0.ps1` con Docker Desktop attivo. Lo scenario usa un database temporaneo e 2/5/10 worker, per 306 richieste misurate attese e 18 richieste smoke scambi; verificare errori, worker falliti, throughput e latenze effettivi. Il risultato storico 323/323 non è il risultato finale BE-80. Non eseguire contro il database di produzione.

### Collaudo integrato prima di una release

- [ ] I tre submodule sono presenti e puntano ai commit da distribuire.
- [ ] Build e test backend eseguiti; test PostgreSQL su database separato.
- [ ] Installazione npm e build frontend concluse.
- [ ] Docker Compose avvia i quattro servizi e il database risulta healthy.
- [ ] Home, asset e Swagger raggiungibili; nessun errore bloccante nei log.
- [ ] Registrazione, login, logout e autorizzazioni verificati nella versione completa.
- [ ] Catalogo, collezione, acquisti, apertura pacchetti, mazzi, scambi, sfide e storico verificati.
- [ ] Ricerca per ID e abbinamento automatico verificati via HTTP e browser con due account, anche con destinatario offline; nessuna battaglia prima dell'accettazione.
- [ ] Profilo, privacy, assistenza e backoffice verificati secondo le funzionalità pubblicate.
- [ ] Recupero password locale Mailpit, reset e revoca sessioni verificati; notifiche e timestamp sfide verificati in UI/API. Recapito Resend reale non richiesto per la consegna locale.
- [ ] OpenAPI aggiornato, ricerca JavaDoc nel browser, revisione tecnica frontend e test di carico eseguiti.
- [ ] Upgrade BE-81/83 verificato su copia isolata del database, senza intervenire sulla produzione.
- [ ] Dopo un riavvio normale, dati conservati e seed non duplicato.
- [ ] ZIP generato dai commit collaudati, estratto e verificato su una cartella pulita.
- [ ] Verificare che gli artefatti pubblici contengano soltanto le credenziali dimostrative autorizzate, senza credenziali di deployment o dati personali.

Una build riuscita non prova da sola che tutte le funzionalità siano corrette. Il collaudo deve considerare anche i test effettivamente eseguiti, quelli eventualmente saltati e i flussi nel browser.

## 11. Backup e ripristino

### Salvare il database del Compose

Dalla cartella principale, con db in esecuzione:

```powershell
docker compose exec -T db pg_dump -U postgres -d wrinklewars -Fc -f /tmp/wrinklewars-backup.dump
docker compose cp db:/tmp/wrinklewars-backup.dump .\wrinklewars-backup.dump
docker compose exec -T db rm /tmp/wrinklewars-backup.dump
```

Il backup viene creato nella cartella corrente. Controllarne l'esistenza e conservarlo fuori dal repository, in un luogo privato. Non aggiungerlo con git add. L'esportazione tramite file e docker compose cp evita problemi di codifica dei dump binari in Windows PowerShell.

Per verificare un ripristino, creare un database separato e vuoto (esempio: wrinklewars_restore_check, solo se non esiste già):

```powershell
docker compose cp .\wrinklewars-backup.dump db:/tmp/wrinklewars-backup.dump
docker compose exec -T db createdb -U postgres wrinklewars_restore_check
docker compose exec -T db pg_restore --exit-on-error -U postgres -d wrinklewars_restore_check /tmp/wrinklewars-backup.dump
docker compose exec -T db psql -U postgres -d wrinklewars_restore_check -c "SELECT count(*) FROM cards;"
docker compose exec -T db rm /tmp/wrinklewars-backup.dump
```

Questa procedura non sovrascrive il database di gioco. Il database di verifica occupa spazio finché non viene rimosso intenzionalmente. Un ripristino sul database originale richiede una procedura dedicata, arresto delle applicazioni che lo usano e un backup verificato. Non effettuare reset distruttivi per correggere un semplice problema di avvio.

## 12. Risoluzione dei problemi

| Problema | Controllo e soluzione |
| --- | --- |
| docker non riconosciuto | Installare Docker Desktop; riaprire il terminale e verificare PATH. |
| Cannot connect to Docker daemon | Aprire Docker Desktop, attendere il motore e provare docker info. |
| no configuration file provided | Entrare nella cartella che contiene docker-compose.yml. |
| Dockerfile not found | Verificare submodule e file; se la task non è pubblicata, attendere uno snapshot completo. |
| Porta already allocated / address already in use | Identificare chi usa 8080, 5173 o 8025; fermare l'altro stack oppure adattare il mapping host e gli URL. |
| Database unhealthy / connection refused | Controllare docker compose logs db e pg_isready; verificare nome host e credenziali. Nel Compose usare db, non localhost. |
| Password authentication failed | Verificare le credenziali del database effettivamente usato. Cambiare l'ambiente di un container già inizializzato non cambia automaticamente la password salvata nel volume. |
| Maven non scarica dipendenze | Controllare connessione, proxy e log; verificare Java 21 e il wrapper. Non modificare le versioni del POM casualmente. |
| npm ci fallisce | Controllare Node.js, rete e coerenza package.json/package-lock.json; non cancellare o rigenerare il lockfile per nascondere il problema. |
| npm.ps1 bloccato | In PowerShell utilizzare npm.cmd ci e npm.cmd run dev. |
| Errore di import App.jsx o CSS | Verificare che la pubblicazione frontend sia completa e che i nomi dei file rispettino maiuscole/minuscole. |
| Frontend 502 / API irraggiungibile | Leggere i log del backend e verificare che sia pronto; controllare proxy Nginx. Il Vite attuale non configura un proxy API. |
| HTTP 403 | Verificare sessione, ruolo, token CSRF e cookie; non aggirare la sicurezza. |
| HTTP 404 | Verificare l'URL e Swagger; l'endpoint potrebbe non esistere o non essere ancora pubblicato. |
| Swagger non raggiungibile | Controllare http://localhost:8080/swagger-ui.html, /v3/api-docs e i log Spring Boot. |
| Dati sembrano spariti | Verificare nome progetto Compose, volume e database effettivo. Non eliminare volumi. |
| Download ZIP senza sorgenti | Usare l'artifact Package completo o l'asset ZIP della release, non Source code / Code → Download ZIP. |
| Modifiche recenti assenti | Verificare i commit dei submodule: devono essere aggiornati nella repository principale dopo il collaudo. |

Comandi diagnostici utili dalla radice:

```powershell
docker compose config
docker compose ps -a
docker compose logs --tail=200
docker compose exec db pg_isready -U postgres -d wrinklewars
docker volume ls
```

Prima di condividere log o screenshot, oscurare password, token, cookie di sessione e dati personali.

## 13. Git Submodules e collaborazione

Ogni submodule registra uno SHA specifico, non un collegamento sempre aggiornato all'ultimo commit. Questo rende riproducibile lo snapshot integrato. Il branch main in .gitmodules è il riferimento per gli aggiornamenti espliciti.

Per lavorare su una funzionalità, usare la repository del componente, creare il proprio branch dalla base corretta, eseguire i test e aprire una Pull Request verso main. Non lavorare direttamente su un submodule in detached HEAD senza creare un branch. Tenere separati i commit di frontend, backend e marketing.

Le attività sono tracciate nel [Project Wrinkle Wars](https://github.com/orgs/gruppo-04-wrinklewars/projects/2) e nelle issue delle singole repository. Chi integra aggiorna la repository principale soltanto dopo aver scelto e verificato le versioni compatibili.

### Aggiornare i puntatori (solo responsabile dell'integrazione)

In un clone pulito della repository principale, dopo aver verificato che main dei componenti contenga le versioni da integrare:

```powershell
git switch main
git pull --ff-only origin main
git submodule update --init --recursive
git submodule update --remote backend frontend marketing
git diff --submodule=log
git status
```

Controllare gli SHA e il diff, effettuare il collaudo integrato prima di registrare i nuovi puntatori. Quindi:

```powershell
git add backend frontend marketing
git commit -m "Aggiorna versioni integrate"
git push origin main
```

Se le regole della repository richiedono una PR, effettuare il commit su un branch di integrazione e aprire la PR anziché fare push diretto su main. Per integrare un solo componente, aggiornare e aggiungere soltanto il submodule interessato. Non è necessario copiare manualmente le directory dei sorgenti da una repository all'altra.

## 14. Generare e pubblicare lo ZIP completo

Il workflow [Package completo](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/actions) effettua il checkout ricorsivo dei commit registrati e include i sorgenti versionati di backend, frontend e marketing. Scarica inoltre l'asset della release tecnica indicata in `delivery/backend-materials.json`. Verifica SHA-256, dimensione, revisione backend, elenco e hash dei singoli file, percorsi sicuri e assenza di collisioni. Dopo l'estrazione verifica anche lo ZIP finale.

### Generare il pacchetto

1. Aprire Actions e selezionare **Package completo**.
2. Premere **Run workflow**, scegliere il branch `main` aggiornato e confermare.
3. Verificare che tutti i passaggi del workflow siano riusciti, incluso `FINAL PACKAGE VERIFIED`.
4. Scaricare l'artifact **wrinkle-wars-completo** ed estrarre lo ZIP interno `gruppo-04-wrinklewars.zip`.
5. Verificare i tre componenti, il README, `database/`, `documentazione-tecnica/backend/`, `documentazione-progetto/backend/` e `SHA256SUMS.txt`.

L'archivio contiene SQL, dump PostgreSQL, diagramma ER, dizionario dati, OpenAPI JSON/YAML, Swagger offline, JavaDoc HTML, analisi PDF, regolamento e guide backend. L'asset tecnico non viene inserito come ZIP annidato: i suoi file sono estratti nella radice `wrinkle-wars/`. Non occorre copiarli manualmente. Il file `SHA256SUMS.txt` riguarda i materiali backend, non tutti i sorgenti. Per aggiornare il backend, rigenerare e collaudare un nuovo archivio e registrare un nuovo asset e lock: non riutilizzare i materiali di una revisione incompatibile.

### Release ufficiale

La release `backend-materials-*` e' una dipendenza del packaging e non genera il pacchetto completo. Per una release del progetto usare un tag separato sul commit integrato e verificato; il workflow allega lo ZIP finale alla release. Non usare gli archivi automatici Source code: non includono il contenuto dei submodule e dei materiali aggiuntivi. I materiali sono pubblici: mai caricare dati reali, backup privati, token o credenziali di produzione. La generazione dello ZIP non sostituisce il collaudo applicativo o la verifica di completezza dei materiali frontend, marketing e presentazione finale.

---

**Riferimenti:** [Organizzazione GitHub](https://github.com/gruppo-04-wrinklewars) · [Project Wrinkle Wars](https://github.com/orgs/gruppo-04-wrinklewars/projects/2) · [Docker Desktop](https://www.docker.com/products/docker-desktop/) · [Documentazione Docker Compose](https://docs.docker.com/compose/) · [Documentazione Git Submodules](https://git-scm.com/book/en/v2/Git-Tools-Submodules)

### BE-97: Multipart request limits

The integrated Nginx proxy accepts multipart request bodies up to 12 MiB, matching the backend request limit. The backend still enforces a 10 MiB catalog image file limit and a separate 2 MiB avatar limit. Nginx rejects larger request bodies with HTTP 413 before forwarding them; backend validation and permissions remain authoritative for requests within the proxy limit. The Compose smoke test uses synthetic PNGs and accounts to check a valid upload above 3 MiB, persisted bytes, ETag, both multipart limits, format and dimension validation, CSRF, staff permissions and the avatar limit. It does not change any component revision or prove frontend UI/API integration.

### BE-98A: Trusted proxy for password recovery

The integrated backend trusts only the reserved Nginx peer `172.30.98.2` on the dedicated internal `proxy_net` (`172.30.98.0/28`). The backend is assigned `172.30.98.3`; the `backend-proxy` DNS alias is scoped to this network. Dynamic allocation is restricted to `172.30.98.8/29`. Nginx overwrites `X-WW-Client-IP` with its immediate connection peer. Direct backend connections ignore forwarded IP headers. The existing five recovery requests and twenty reset attempts per ten minutes are unchanged; these are per network address, not per person. Do not attach untrusted containers to the proxy network or trust a shared NAT address. The local Compose stack can conflict with another stack using this fixed subnet; stop the conflicting stack only if authorized, or coordinate an alternative non-overlapping subnet, both static addresses and the trusted-proxy setting together. Do not delete other Docker networks or volumes. This local configuration does not establish a trust chain for Render or another external reverse proxy.

The Compose workflow checks independent clients, forged headers, direct/proxy cross-route limits, support identity and PostgreSQL ownership, Mailpit and multipart regression. The frontend and marketing pins remain unchanged. The frontend still requires UI/API wiring and final browser acceptance; a green Compose smoke test is not a full release certification.
