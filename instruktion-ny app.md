# planery-mall


6. Mall-snutt för startsidan (planeryapp.com)

När en ny app är klar klistrar du in detta 
kort i <main class="app-grid"> 
på startsidan och fyller på translations:

<!-- PLANERY STARTSIDA: .app-card snutt -->
<article class="app-card">
  <div class="app-icon">
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://w3.org">
      <rect width="36" height="36" rx="9" fill="#0f172a"/>
      <path d="M11 18H25M18 11V25" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  </div>
  <h2 class="app-title" data-i18n="newAppTitle">App Title</h2>
  <p class="app-desc" data-i18n="newAppDesc">Short description of the tool.</p>
  <a href="https://subdoman.planeryapp.com" class="btn" data-i18n="openTool">Open tool →</a>
</article>



# PLANERY — App Template

Standardmall för nya verktyg under `planeryapp.com`.

## Ta bort utvecklingslås & "Under construction"-märkning

När verktyget är färdigt och redo att publiceras publikt:

1. Öppna filen **`app.js`** i GitHub.
2. Klicka på pennikonen (**Edit this file**) uppe till höger.
3. Gå till **rad 2** som ser ut så här:
   ```javascript
   const DEV_PIN = "1234";
   ```
4. Ändra den till en tom textsträng:
   ```javascript
   const DEV_PIN = "";
   ```
5. Tryck på **Commit changes** för att spara.

Cloudflare Pages uppdaterar sidan automatiskt inom någon minut. Både kodlåset och märkningen *Under construction* är nu helt borttagna.

## Checklista vid ny app

- [ ] Byt `<title>` i `index.html` och ikonens `<path>` i SVG:n.
- [ ] Uppdatera `title` och `desc` (EN/SV) i `translations` i `app.js`.
- [ ] Koppla repot till en subdomän (`://planeryapp.com`) i Cloudflare Pages.
- [ ] Ta bort `DEV_PIN` enligt ovan när appen är klar.
- [ ] Lägg till appkortet (`.app-card`) på startsidan `planeryapp.com`.

