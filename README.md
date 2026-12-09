# Wrinkle Wars

**The Elders · Gruppo 04 · Laboratorio Integrato · ITS ICT Piemonte**

Wrinkle Wars è un gioco di carte collezionabili digitale ambientato nelle Terre Canute. Crea il tuo mazzo di anziani, apri pacchetti, sfida altri giocatori e completa la tua collezione. L'interfaccia e i contenuti del gioco sono in italiano.

Questa repository integra backend, frontend e materiali marketing attraverso Git Submodules. Fornisce l'ambiente Docker Compose completo e il workflow GitHub Actions che genera lo ZIP da consegnare.

## 1. Versioni integrate e documentazione

Aggiornamento: **9 dicembre 2026**.

| Componente | Revisione registrata | Responsabilità |
| --- | --- | --- |
| [Backend](https://github.com/gruppo-04-wrinklewars/backend) | [9ea47d9](https://github.com/gruppo-04-wrinklewars/backend/tree/9ea47d98c53ab09b040bdc99e4ff74ac52810a4d) | API REST, sicurezza, PostgreSQL, regole, motore di gioco e test |
| [Frontend](https://github.com/gruppo-04-wrinklewars/frontend) | [62e02ee](https://github.com/gruppo-04-wrinklewars/frontend/tree/62e02eea9ce4a30655e842f0587358725d441f82) | Interfaccia React/Vite, arena, portale e backoffice |
| [Marketing](https://github.com/gruppo-04-wrinklewars/marketing) | [c09cb2b](https://github.com/gruppo-04-wrinklewars/marketing/tree/c09cb2b2a4bc9ca945706c37c639e88b05245564) | Materiali di comunicazione del gruppo, invariati rispetto all'integrazione collaudata |

Il backend applicativo collaudato è quello del commit [f6b2f5b](https://github.com/gruppo-04-wrinklewars/backend/tree/f6b2f5bbae799f0c63ab3fbdfb21afb23d541980). La revisione backend della tabella aggiunge soltanto l'aggiornamento documentale. Il frontend è mantenuto identico alla PR #49 approvata. Il commit del repository principale registra revisioni specifiche dei componenti, non un collegamento automatico ai rispettivi main.

### Guide dei componenti

- [README tecnico backend](https://github.com/gruppo-04-wrinklewars/backend/blob/9ea47d98c53ab09b040bdc99e4ff74ac52810a4d/wrinkle-wars-backend/README.md) — configurazione, architettura, contratti API, database, sicurezza e test.
- [Regolamento ufficiale](https://github.com/gruppo-04-wrinklewars/backend/blob/9ea47d98c53ab09b040bdc99e4ff74ac52810a4d/wrinkle-wars-backend/docs/RULEBOOK.md) — regole del gioco in italiano, modalità Rissa, mazzi, battaglie, crediti, pacchetti, sfide e scambi.
- [README frontend](https://github.com/gruppo-04-wrinklewars/frontend/blob/62e02eea9ce4a30655e842f0587358725d441f82/README.md) — sorgenti e strumenti del frontend.
- [Marketing](https://github.com/gruppo-04-wrinklewars/marketing/tree/c09cb2b2a4bc9ca945706c37c639e88b05245564) — materiali del gruppo.

Nello ZIP le guide backend si trovano rispettivamente in **backend/wrinkle-wars-backend/README.md** e **backend/wrinkle-wars-backend/docs/RULEBOOK.md**. La guida presente sostituisce le informazioni di avvio e di stato degli snapshot precedenti; lo storico resta consultabile nei commit e nei documenti dei componenti.

## 2. Cosa comprende il gioco

- Registrazione, login, collezione iniziale, profilo, preferenze privacy e cookie; sessioni Remember me e recupero password.
- Modalità **Rissa (Base)** attiva: 65 anziani nel set iniziale, quattro fazioni, quattro rarità; 15 consumabili nel catalogo per la futura modalità Acciacchi, ancora disabilitata.
- Tre pacchetti Base acquistabili con i crediti del gioco; tre Ricordi gratuiti e lo Starter del Tramonto alla registrazione. Immagini originali dei 65 anziani e dei 4 pacchetti incluse nel backend.
- Composizione, validazione e gestione dei mazzi, sfide manuali e automatiche con accettazione, arena animata, replay, log e cronologia.
- Scambio diretto di una carta contro una carta, con proposta completa e decisione del destinatario, senza controproposta.
- Serie e premi di accesso calcolati dal backend, calendario settimanale, premi battaglia e storico.
- FAQ, annunci, assistenza, notifiche personali e manutenzione lato server.
- Backoffice per OWNER, ADMIN e DEVELOPER, con ruoli, consultazione archivi, operazioni dedicate, filtri, CSV e audit.

Consultare il regolamento e Swagger per i dettagli e i vincoli effettivi. Le attività future sono escluse dal collaudo attuale.

## 3. Requisiti

Per avviare tutto con Docker non occorre installare separatamente Java, Maven, Node.js o PostgreSQL.

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) in esecuzione, con container Linux (WSL 2 consigliato su Windows).
- Docker Compose v2.
- Browser moderno, connessione Internet al primo build e spazio sufficiente per sorgenti, immagini e dipendenze.
- Git, soltanto se si usa il clone anziché lo ZIP completo.

Su Windows 10/11, aprire PowerShell dopo aver avviato Docker Desktop:

~~~powershell
docker --version
docker compose version
docker info
~~~

Per il clone serve anche **git --version**. Per sviluppo fuori dai container servono Java 21, Node.js 24 con npm e PostgreSQL 17. Docker Compose resta il metodo consigliato per la presentazione e il collaudo integrato.

## 4. Scaricare la versione completa

### A. ZIP di consegna (consigliato per la presentazione)

Aprire [GitHub Actions — Package completo](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/actions/workflows/package.yml) e scegliere un'esecuzione riuscita riferita al commit da distribuire. Scaricare l'artifact **wrinkle-wars-completo**. Estrarre l'artifact e, se presente, il file interno **wrinkle-wars-main.zip**. La cartella da aprire è **wrinkle-wars**, contenente docker-compose.yml e i tre componenti.

Non usare **Code → Download ZIP** o gli archivi automatici **Source code** di GitHub: non espandono i submodule e non costituiscono la consegna completa.

### B. Clone Git (consigliato per lo sviluppo)

~~~powershell
cd $HOME\Downloads
git clone --recurse-submodules https://github.com/gruppo-04-wrinklewars/wrinkle-wars.git
cd wrinkle-wars
git submodule status --recursive
~~~

Se la repository è stata clonata senza i componenti:

~~~powershell
git submodule update --init --recursive
git submodule status --recursive
~~~

Un prefisso meno indica un submodule non inizializzato; un più indica un commit diverso da quello registrato; U indica conflitto. Non clonare sopra una cartella esistente con modifiche da conservare.

### Struttura attesa

~~~text
wrinkle-wars/
  README.md
  docker-compose.yml
  .env.example
  .gitmodules
  .github/workflows/
    compose-smoke.yml
    package.yml
  docker/frontend/
    Dockerfile
    nginx.conf
    ...                    test smoke integrati
  backend/
    wrinkle-wars-backend/
      Dockerfile
      compose.yaml
      pom.xml
      STAFF-CREDENTIALS.txt
      STAFF-CREDENTIALS.example.txt
      src/
      docs/RULEBOOK.md
      README.md
  frontend/
    package.json
    package-lock.json
    public/
    src/
  marketing/
    README.md
    wrinkle-wars-marketing/
~~~

## 5. Avviare il progetto con Docker Compose

Dalla radice del progetto, controllare che siano presenti tutti i file:

~~~powershell
Test-Path .\backend\wrinkle-wars-backend\STAFF-CREDENTIALS.txt -PathType Leaf
Test-Path .\backend\wrinkle-wars-backend\Dockerfile -PathType Leaf
Test-Path .\frontend\package-lock.json -PathType Leaf
Test-Path .\docker\frontend\Dockerfile -PathType Leaf
docker compose config --quiet
~~~

I quattro Test-Path devono restituire True. La validazione Compose deve concludersi senza errori.

### Avvio ordinario

~~~powershell
docker compose up --build -d
docker compose ps
docker compose logs --tail=100 backend frontend
~~~

Docker compila il backend con Maven/Java 21 e il frontend con Node.js 24 e npm ci, poi serve il bundle con Nginx. PostgreSQL deve superare il proprio healthcheck prima dell'avvio backend. Le build applicative non eseguono automaticamente l'intera regressione JUnit.

Al primo avvio, il backend inizializza schema e dati. Su un database nuovo, attendere il completamento del seed, non soltanto lo stato Up del container. Verificare:

~~~powershell
docker compose exec db pg_isready -U postgres -d wrinklewars
(Invoke-RestMethod http://localhost:5173/api/cards).Count
~~~

La prima risposta deve essere accepting connections; sul database nuovo il catalogo originale contiene 80 modelli. Una risposta 502 può indicare che Spring Boot non è ancora pronto. Usare **docker compose logs -f backend** per seguire l'avvio; Ctrl+C interrompe la visualizzazione, non i servizi.

### Servizi locali

| Servizio | Indirizzo | Utilizzo |
| --- | --- | --- |
| **Gioco** | [http://localhost:5173](http://localhost:5173) | Registrazione, login e gioco |
| Backoffice | [http://localhost:5173/backoffice](http://localhost:5173/backoffice) | Account staff autorizzati |
| Backend | http://localhost:8080 | Server Spring Boot |
| Swagger | [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) | Documentazione interattiva REST |
| OpenAPI | [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs) | Contratto JSON, versione 8.4.0 |
| Mailpit | [http://localhost:8025](http://localhost:8025) | Recupero password, casella locale di test |
| PostgreSQL | db:5432, rete Docker | Database wrinklewars, nessuna porta host esposta |

Preferire localhost in modo coerente durante la sessione. Nginx inoltra /api al backend sulla rete interna e gestisce i deep link React Router.

### Account staff per la dimostrazione

Il file versionato **backend/wrinkle-wars-backend/STAFF-CREDENTIALS.txt** contiene le credenziali dimostrative autorizzate per OWNER, ADMIN e DEVELOPER. Consultare il file nella copia locale. Non è necessario crearlo manualmente per la distribuzione dimostrativa. Il file è montato in sola lettura e non incorporato nell'immagine Docker.

Con la configurazione predefinita, lo staff completa l'attivazione iniziale. Per una dimostrazione **isolata**, si può invece abilitare l'accesso diretto con le credenziali fisse:

~~~powershell
$env:WW_DEMO_FIXED_STAFF = 'true'
docker compose up --build -d
~~~

In alternativa impostare WW_DEMO_FIXED_STAFF=true in un file .env locale ignorato da Git. Questa modalità può ripristinare email/password dimostrative degli account bootstrap già presenti nel database; impedisce di modificarle o recuperarle tramite email. Non abilitarla su un database reale o condiviso. Disattivarla non annulla automaticamente le modifiche già applicate.

Le credenziali versionate sono pubbliche, quindi non sono segreti e **non sono adatte a un deployment pubblico**. Non inserire chiavi Resend, credenziali reali o dati personali nei sorgenti o nello ZIP condiviso.

### Recupero password

Mailpit è selezionato di default da Compose: cattura le email in locale senza inviarle agli indirizzi reali. Aprire http://localhost:8025 e usare soltanto account sintetici. Il link è monouso, valido 15 minuti. Il collaudo API end-to-end con Mailpit ha verificato HTML e testo, reset e revoca delle sessioni precedenti.

Resend è facoltativo e richiede un mittente verificato, una chiave privata e l'origine frontend autorizzata. Consultare il README backend e il documento PASSWORD-RESET.md. Nessuna chiave reale è richiesta per il normale avvio locale; nessun invio Resend reale è stato effettuato nel collaudo BE-80.

## 6. Architettura e tecnologie

| Livello | Tecnologia |
| --- | --- |
| Backend | Java 21, Spring Boot 4.1.2, Spring Security, JPA, Maven |
| Database | PostgreSQL 17, Hibernate |
| API | Springdoc OpenAPI 3.2.0 / Swagger, sessioni cookie e CSRF |
| Frontend | React 19, React Router 7, Vite 8, ESLint, npm |
| Distribuzione locale | Docker Compose, Nginx, Mailpit |
| Versionamento | Git, GitHub, submodule e GitHub Actions |

~~~mermaid
flowchart LR
    Browser["Browser :5173"] --> Nginx["Frontend Nginx"]
    Nginx -->|"/api - proxy interno"| Backend["Spring Boot :8080"]
    Backend --> DB[("PostgreSQL 17")]
    Backend --> Mailpit["Mailpit"]
    Dev["Swagger :8080"] --> Backend
~~~

Il backend è la fonte autorevole delle regole, della sicurezza e delle transazioni. React visualizza lo stato restituito dalle API. Marketing non è un servizio da eseguire.

La rete proxy dedicata usa 172.30.98.0/28, con Nginx 172.30.98.2 e backend 172.30.98.3. Nginx riscrive l'header di identificazione del client per il recupero password e accetta richieste multipart fino a 12 MiB. Le immagini del catalogo sono limitate a 10 MiB per file; gli avatar a 2 MiB. La configurazione è pensata per un singolo stack locale; non collegare container non fidati alla rete proxy. In caso di conflitto coordinare subnet, indirizzi e proxy attendibile insieme.

## 7. Arresto, aggiornamento e dati

| Comando | Effetto |
| --- | --- |
| docker compose stop | Ferma i servizi conservando i container |
| docker compose start | Riavvia i servizi già creati |
| docker compose restart backend | Riavvia solo il backend |
| docker compose down | Rimuove i container e la rete, conserva il volume dati |
| docker compose up --build -d | Avvia o ricostruisce le immagini applicative |

Il volume PostgreSQL **wrinklewars-data**, con il prefisso del progetto Compose, contiene lo stato del gioco. Usare la stessa cartella o lo stesso nome di progetto per ritrovare quel volume. La ricostruzione delle immagini non cancella automaticamente i dati.

**Non utilizzare docker compose down -v o docker volume prune per un normale aggiornamento.** Possono rimuovere i dati persistenti.

Per aggiornare un clone pulito:

~~~powershell
git status --short
git submodule foreach --recursive 'git status --short'
git switch main
git pull --ff-only origin main
git submodule sync --recursive
git submodule update --init --recursive
git submodule status --recursive
docker compose up --build -d
~~~

Prima conservare tutte le modifiche locali sui branch appropriati. Il pull della repository principale recupera i commit registrati dei componenti, non automaticamente tutte le nuove modifiche dei loro main.

### Backup e verifica ripristino

Con il servizio db in esecuzione, dalla radice:

~~~powershell
docker compose exec -T db pg_dump -U postgres -d wrinklewars -Fc -f /tmp/wrinklewars-backup.dump
docker compose cp db:/tmp/wrinklewars-backup.dump .\wrinklewars-backup.dump
docker compose exec -T db rm /tmp/wrinklewars-backup.dump
~~~

Conservare il dump fuori dal repository, in un luogo privato. Non aggiungerlo allo ZIP o a Git. Verificare il ripristino su un nuovo database separato, non su wrinklewars. Prima di ogni aggiornamento reale dello schema, eseguire backup verificato e collaudo della copia; il progetto usa Hibernate update, non un framework generale di migrazioni.

## 8. Sviluppo dopo la consegna

La consegna non blocca ulteriori miglioramenti. Backend, frontend e marketing sono repository indipendenti. Creare un branch del componente, lavorare sui suoi sorgenti, collaudare e aprire una PR. Dopo l'approvazione integrare le revisioni compatibili nel repository principale tramite una PR di aggiornamento dei gitlink.

Per il solo backend consultare **backend/wrinkle-wars-backend/README.md**; il Compose di quella cartella avvia backend, database e Mailpit. Non avviarlo contemporaneamente allo stack principale sulle stesse porte.

Per sviluppare React fuori dal suo container, con backend attivo su localhost:8080 e porta frontend libera:

~~~powershell
cd frontend
npm ci
npm run dev
~~~

Vite inoltra /api al backend, con target predefinito localhost:8080; VITE_BACKEND_URL permette di selezionare un target di sviluppo diverso. La build di produzione usa Nginx e la configurazione della repository principale.

~~~powershell
npm run lint
npm run build
~~~

Non modificare il lockfile o disabilitare controlli di sicurezza per risolvere un problema di build. Il frontend corrente non ha uno script test; i test di integrazione browser vanno distinti da una suite unitaria del frontend.

## 9. Collaudo BE-80 — risultati effettivi

La versione funzionale integrata (parent d8186ec, backend f6b2f5b, frontend 62e02ee) è stata collaudata su database e account sintetici.

| Controllo | Esito |
| --- | --- |
| [CI backend](https://github.com/gruppo-04-wrinklewars/backend/actions/runs/48208447984) | 404/404 JUnit, 51 classi, 8/8 Python, zero errori, fallimenti o skip |
| Build frontend definitiva e collaudo reale | 24/24 controlli browser/API, nessuna eccezione JavaScript non gestita |
| BE-92 | Tutti e 7 gli endpoint legacy assenti via HTTP e OpenAPI; nessuna richiesta browser a essi |
| [CI Docker integrata](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/actions/runs/48210350551) | Avvio, 80 carte, proxy e deep link, Mailpit, supporto, calendario, immagini, multipart e permessi superati |
| Carico HTTP | 306 richieste misurate, 18 richieste smoke scambi, zero errori e worker falliti |
| Restart | Remember me ripristinato, token ruotato/revocato e righe di accesso preservate |
| Migrazione isolata | Backup e ripristino da 737dad7, upgrade a f6b2f5b; dati sintetici e database sorgente preservati |

Le 24 verifiche frontend includono backoffice desktop/mobile, ruoli e permessi, FAQ, mazzi, sfida automatica e manuale, accettazione/rifiuto, arena, log e replay, shop, scambio diretto ed errori HTTP. Non sono 24 test unitari. Il risultato del vecchio frontend V8.3.3 non è attribuito alla versione attuale.

| Worker concorrenti | Richieste | Richieste/s | p50 ms | p95 ms | Max ms |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 2 | 36 | 28,35 | 21 | 271 | 274 |
| 5 | 90 | 60,49 | 18 | 372 | 444 |
| 10 | 180 | 104,96 | 24 | 344 | 583 |

### Limiti del collaudo e della consegna

- Test di carico brevi su Docker locale, non una misura della capacità produttiva massima.
- Migrazione provata su dati sintetici del baseline 737dad7: non sul database reale o sull'intero storico V8.3.3.
- Mailpit verificato end-to-end a livello API. Resend reale e deployment Render non collaudati; la configurazione esterna richiede una verifica separata.
- BE-78 chiusa con perimetro concordato: commenti e README del frontend lasciati invariati. Non si dichiara traduzione integrale del frontend. Il warning Vite sul chunk superiore a 500 kB non ha impedito la build; nessuna modifica funzionale introdotta per sopprimerlo.
- JavaDoc HTML si genera localmente dalla revisione finale mediante il comando indicato nel README backend. Il workflow standard include i file versionati, non gli output target/ o i test privati.
- Questa è la documentazione della versione funzionale collaudata. La generazione e verifica dello ZIP ufficiale su una nuova estrazione sono l'ultimo controllo di consegna, da registrare nella [BE-80 #112](https://github.com/gruppo-04-wrinklewars/backend/issues/112).

## 10. Generare lo ZIP ufficiale

Il workflow [Package completo](https://github.com/gruppo-04-wrinklewars/wrinkle-wars/actions/workflows/package.yml), definito in .github/workflows/package.yml, esegue checkout ricorsivo dei commit registrati e archivia tutti i file versionati della repository principale e dei tre componenti.

1. Dopo l'integrazione e la CI, aprire **Actions → Package completo**.
2. Premere **Run workflow**, scegliere main e confermare.
3. Controllare la spunta verde e il commit indicato nell'esecuzione.
4. Scaricare l'artifact **wrinkle-wars-completo**. L'archivio interno è **wrinkle-wars-main.zip**.
5. Estrarre in una cartella nuova, verificare README, regolamento, Dockerfile e componenti. Avviare da docker-compose.yml su un ambiente locale isolato, senza sovrapporsi a uno stack in uso.

Quello generato dalla repository principale è lo ZIP da consegnare. Non sostituirlo con una ricostruzione manuale o con lo ZIP storico. Il workflow pubblica soltanto i file versionati; include le credenziali dimostrative autorizzate, non i materiali privati locali non versionati. Prima di condividere controllare sempre il contenuto. Non allegare database, chiavi reali o log con dati personali.

Il workflow genera anche un asset ZIP quando viene pubblicata una release GitHub; una release ufficiale richiede una decisione separata. Il successo del workflow di packaging non sostituisce il collaudo Docker e non attesta un deployment pubblico.

## 11. Risoluzione dei problemi

| Problema | Azione consigliata |
| --- | --- |
| Docker non disponibile | Avviare Docker Desktop, controllare docker info e container Linux |
| Dockerfile o sorgenti mancanti | Estrarre l'artifact completo oppure inizializzare i submodule |
| Porte 8080, 5173 o 8025 occupate | Identificare lo stack/processo; fermarlo solo se autorizzati o coordinare le porte |
| Rete proxy sovrapposta | Verificare le reti Docker; non cancellare reti/volumi di altri progetti |
| PostgreSQL unhealthy | Controllare i log db, healthcheck, configurazione e volume |
| Frontend 502 | Controllare log backend, inizializzazione e proxy |
| 401/403 | Verificare login, permessi, sessione e CSRF; non aggirare i controlli |
| 404 su una vecchia API | Consultare Swagger: i sette alias BE-92 sono stati rimossi |
| Recupero password locale | Aprire Mailpit, controllare provider e origine frontend; nessuna email reale viene inviata di default |
| Dati apparentemente persi | Verificare nome progetto Compose e volume; non usare down -v |
| Nuove modifiche assenti | Controllare i commit registrati dei submodule |
| Bundle Vite sopra 500 kB | Avviso non bloccante se la build termina con successo |

Comandi diagnostici: **docker compose ps -a**, **docker compose logs --tail=200**, **docker compose config --quiet**, **docker volume ls**. Non pubblicare configurazioni risolte o log che contengano segreti, token o dati personali.

---

[Organizzazione GitHub](https://github.com/gruppo-04-wrinklewars) · [Project tasks](https://github.com/orgs/gruppo-04-wrinklewars/projects/2) · [Git Submodules](https://git-scm.com/book/en/v2/Git-Tools-Submodules) · [Docker Compose](https://docs.docker.com/compose/)

**Wrinkle Wars — The Elders**
