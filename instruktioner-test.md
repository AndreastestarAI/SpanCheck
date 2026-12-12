# Arbetsflöde för testning, publicering & felsökning (GitHub + Cloudflare)

Denna guide beskriver hur nya funktioner, designändringar och buggfixar testas säkert i en isolerad miljö innan de släpps skarpt på **Planeryapp.com**.

---

## Del 1: Skapa en testmiljö (GitHub)

Huvudsidan som besökarna ser ligger alltid på grenen `main`. För att inte riskera att förstöra något skarpt skapar vi en kopia (en "branch").

1. Gå till ditt repository på **GitHub.com**.
2. Klicka på rullgardinsmenyn uppe till vänster där det står **`main`**.
3. Skriv ett beskrivande namn för ditt test i sökrutan, till exempel `test-kategorier` eller `fix-mobilmeny`.
4. Klicka på **"Create branch: [ditt-namn] from main"**.
5. Kontrollera att knappen uppe till vänster nu visar ditt nya gren-namn istället för `main`. Du jobbar nu i en säker kopia.

---

## Del 2: Gör ändringar och koda (GitHub)

1. Öppna den fil du vill ändra (t.ex. `index.html`) medan du står i din testgren.
2. Klicka på penn-ikonen (**Edit this file**) för att redigera koden.
3. Klistra in eller skriv din nya kod.
4. Klicka på den gröna knappen **Commit changes...** uppe till höger.
5. Skriv en kort kommentar om vad du gjort (t.ex. *"Lagt till kategoriknappar"*) och bekräfta med **Commit changes** (se till att alternativet *"Commit directly to the [ditt-testnamn] branch"* är valt).

---

## Del 3: Förhandsvisa och testa live (Cloudflare Pages)

Varje gång du sparar kod i en testgren bygger Cloudflare automatiskt en hemlig testversion av hela hemsidan.

1. Logga in på **://cloudflare.com**.
2. Gå till **Workers & Pages** i vänstermenyn och klicka på ditt projekt (**planeryapp**).
3. Under fliken **Deployments** ser du dina senaste uppdateringar. Vänta ca 30–60 sekunder tills din testgren får en grön bock och statusen **Success** (den är märkt med **Preview**).
4. Klicka på länken bredvid din testgren (ser ut ungefär som `test-kategorier.planeryapp.pages.dev`).
5. **Testa noggrant:**
   * Öppna testlänken på både dator och mobil.
   * Klicka på alla knappar, länkar och kategorier.
   * Testa att installera appen på hemskärmen (PWA) om du ändrat app-specifik kod.

---

## Del 4: Släpp uppdateringen skarpt (GitHub -> Planeryapp.com)

När allt fungerar felfritt på testlänken är det dags att föra över koden till huvudsidan (`main`).

1. Gå tillbaka till ditt repository på **GitHub.com**.
2. Högst upp brukar det dyka upp en gul ruta med ditt testnamn och en grön knapp: **Compare & pull request**. Klicka på den. *(Om rutan inte syns: gå till fliken **Pull requests** -> **New pull request** och välj `base: main` samt `compare: [ditt-testnamn]`).*
3. Granska dina ändringar längst ner på sidan (grönt = ny kod, rött = borttagen kod).
4. Klicka på **Create pull request**.
5. Klicka på den gröna knappen **Merge pull request** och sedan **Confirm merge**.
6. *(Valfritt)* Klicka på **Delete branch** för att städa bort den gamla testgrenen nu när koden är flyttad.
7. **Klart!** Cloudflare känner av ändringen i `main` och uppdaterar riktiga **Planeryapp.com** inom 1 minut.

---

## Del 5: Felsökning & Nödåtgärder

### Problem A: "Jag ser inte mina ändringar på testlänken eller mobilen"
* **Orsak:** Webbläsaren eller din PWA-app visar en gammal sparad version (cache).
* **Lösning 1:** Öppna testlänken i ett **Inkognito-/Privat fönster** i webbläsaren.
* **Lösning 2 (För PWA-mobilappar):** Öppna filen `sw.js` (Service Worker) i GitHub och ändra versionsnumret längst upp (t.ex. från `const CACHE_NAME = 'app-v1';` till `'app-v2';`). Spara. Då tvingas mobilen att ladda ner den nya koden.

### Problem B: "Jag råkade släppa en bugg till riktiga Planeryapp.com!"
Du behöver inte få panik eller stresskoda. Återställ sidan direkt via Cloudflare:
1. Gå till **Cloudflare** -> **Workers & Pages** -> ditt projekt -> **Deployments**.
2. Leta upp den näst senaste versionen under **Production** (den som fungerade innan ditt misstag).
3. Klicka på de tre prickarna (**...**) längst ut till höger på den raden.
4. Välj **Rollback to this deployment**.
5. Hemsidan återställs på 1 sekund till den gamla versionen. Därefter kan du i lugn och ro laga felet i en ny testgren på GitHub.

### Problem C: "Cloudflare visar 'Failed' istället för 'Success' vid bygge"
* **Orsak:** Oftast ett stavfel i filnamn eller en trasig länk i inställningarna.
* **Lösning:** Klicka på **View details** bredvid det röda krysset i Cloudflare och skrolla längst ner i byggloggen för att se vilken fil som orsakade felet. Rätta till filen i din testgren på GitHub och spara igen.
