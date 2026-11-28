# Wrinkle Wars

Repository di integrazione del Gruppo 04. I sorgenti restano nelle repository backend, frontend e marketing. Ogni submodule registra un commit preciso; i branch indicati in `.gitmodules` servono per gli aggiornamenti espliciti.

## Scaricare il progetto

```sh
git clone --recurse-submodules https://github.com/gruppo-04-wrinklewars/wrinkle-wars.git
cd wrinkle-wars
```

Aggiornare ai commit registrati nella repository principale:

```sh
git pull --recurse-submodules
git submodule update --init --recursive
```

Solo chi integra le versioni, dopo aver verificato i componenti, aggiorna i puntatori:

```sh
git submodule update --init --remote
git diff --submodule=log
git add backend frontend marketing
git commit -m "Aggiorna versioni integrate"
git push
```

## Avvio locale (quando tutti i componenti saranno completi)

```sh
docker compose up --build -d
```

Frontend: http://localhost:5173. Backend: http://localhost:8080.
Il Compose riprende il file locale V8.2.0 con i percorsi adeguati alle due repository. PostgreSQL usa credenziali dimostrative locali e non espone porte verso l'host. Non usare questa configurazione in produzione. Marketing non e' un servizio Docker.

**Stato iniziale:** i componenti sono ancora in corso di pubblicazione. Il Compose non e' ancora collaudabile: mancano i Dockerfile e parti del codice applicativo. Non pubblicare una release del gioco prima della verifica integrata.

## Archivio ZIP completo

Il workflow `Package completo` puo' essere avviato manualmente da Actions per produrre un artifact ZIP dei commit registrati (anche per verificare l'assemblaggio). Quando una release viene pubblicata, lo stesso workflow allega lo ZIP completo alla release. Non include metadati `.git` o file locali non versionati. Il normale ZIP automatico di GitHub non contiene i sorgenti dei submodule.

Le release vanno create solo dopo il collaudo e dopo aver aggiornato i puntatori dei submodule. Verificare i contenuti pubblici prima del rilascio: lo ZIP include i file versionati dei tre componenti.
