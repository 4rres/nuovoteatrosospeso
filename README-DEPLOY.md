# NTS — Nuovo Teatro Sospeso: Pubblicazione gratuita con URL personalizzato

## Come avere un URL personalizzato senza pagare un dominio

I domini di primo livello (`.it`, `.com`, `.org`) costano sempre una quota annuale al registro (circa 8–15 €/anno). Quello che puoi avere **gratis per sempre** con SSL (HTTPS), zero limiti di traffico fastidiosi e possibilità di scegliere tu il nome è un **sottodominio personalizzato** su una piattaforma statica.

Ecco le 3 opzioni migliori in ordine di pulizia dell'URL:

### Opzione 1 (consigliata): GitHub Pages con Organization gratuita
- **URL risultante:** `https://nuovoteatrosospeso.github.io` (oppure `https://nts-teatro.github.io`)
- **Perché conviene:**
  - Su GitHub puoi creare gratuitamente una **Organization** con il nome del gruppo (senza usare il tuo username personale `4rres` nell'URL).
  - Crei dentro l'organization un repository chiamato `<nome-org>.github.io` (es. `nuovoteatrosospeso.github.io`) e carichi il contenuto di questa cartella `sito-nts/`.
  - Attivi *Settings → Pages → Deploy from a branch (`main` / root)*.
  - Limite file per repo: il tuo sito pesa circa 62 MB totali, ampiamente sotto il limite consigliato (1 GB).

### Opzione 2: Cloudflare Pages
- **URL risultante:** `https://nuovoteatrosospeso.pages.dev`
- **Perché conviene:**
  - Colleghi un repo GitHub (anche privato) e scegli tu il nome progetto: quello diventa `<nome>.pages.dev`.
  - Banda illimitata gratuita, deploy istantanei a ogni `git push`.

### Opzione 3: Netlify
- **URL risultante:** `https://nuovoteatrosospeso.netlify.app`
- **Perché conviene:**
  - È già presente `netlify.toml` pronto in questa cartella con le regole di cache ottimizzate.
  - Puoi persino caricare la cartella trascinandola (*Netlify Drop*) o collegando GitHub, e cambiare gratuitamente il nome del sito in *Site settings → Change site name*.

---

## Nessun lock-in

Tutte e tre le soluzioni usano HTML/CSS/JS statici puri e percorsi relativi:
- Se un domani vorrai comprare `nuovoteatrosospeso.it` (o `.com`), ti basterà collegare il dominio dalle impostazioni del sito in 2 minuti senza toccare una riga di codice.

---

## Checklist prima di andare online

1. **URL canonico & Sitemap:** una volta scelto lo slug (es. `https://nuovoteatrosospeso.github.io/`), aggiorna `sitemap.xml` e aggiungi `<link rel="canonical" href="...">` in `index.html`.
2. **Contatti / Formspree:** il form punta attualmente all'endpoint Formspree esistente (`xkoqbgee`). Se vuoi separare le richieste di NTS da quelle di Spazio Melt, crea un nuovo form gratuito su Formspree legato alla mail di NTS e sostituisci l'URL nell'attributo `action` del `<form>` in `index.html`.
3. **Instagram NTS:** quando avrai il profilo Instagram di NTS, decommenta/aggiorna il link nel `<footer>` di `index.html`.
