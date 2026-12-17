# Sajtens hälsopanel

En hälsokoll för hela nqu97.github.io som körs i webbläsaren.

## Vad den visar

- **Översikt:** antal sidor, hur många som svarar, snittid, hur många som har CSP, snittbetyg, senaste ändring och nyaste sidan.
- **Senaste ändringarna:** de 12 senaste commits på main från GitHubs öppna API, med länkar till commit och PR. Panelen sparar bara meddelande, datum och kort id, aldrig namn eller e-postadresser. Svaret sparas i `localStorage` i 10 minuter, eftersom GitHub tillåter 60 anrop i timmen utan inloggning.
- **Alla sidor:** varje sida i `sites/sites.json` plus startsidan hämtas från samma webbplats, sex åt gången. För varje sida visas HTTP-status, svarstid, storlek, sidbetyg och om README och miniatyrbild finns. Tabellen går att söka i, filtrera på tagg och sortera, och den kan visa bara sidor med anmärkningar.
- **Sidbetyg (0–100):** bygger på det sidan själv bestämmer över:

  | Kontroll | Poäng |
  |---|---|
  | Content-Security-Policy i `<meta>` | 25 |
  | CSP utan `'unsafe-inline'` och `'unsafe-eval'` för skript | 10 |
  | Inga inline-händelser (`onclick=` …) | 15 |
  | Inga inline-skript | 10 |
  | SRI (`integrity`) på externa skript | 10 |
  | Inget okrypterat `http://`-innehåll | 10 |
  | Referrer-policy i `<meta>` | 5 |
  | `target=_blank` har `rel=noopener` | 5 |
  | `lang`, `<title>`, beskrivning och viewport | 10 |

  Betygsgränserna är desamma som i MCP-verktyget `security_headers` (nqu97-mcp): A+ ≥ 95, A ≥ 80, B ≥ 65, C ≥ 50, D ≥ 35, annars F.
- **Värdens säkerhetsrubriker:** HTTP-rubrikerna från GitHub Pages betygsätts med samma funktion, `gradeHeaders`, som MCP-verktyget. De är lika för alla sidor och går inte att ändra på GitHub Pages, och därför räknas de inte in i sidbetygen.

Panelen hittar sin egen repo från adressen (`<namn>.github.io`), så den fungerar även om sajten kopieras till ett annat konto.

Sidan har en Content-Security-Policy som bara tillåter anrop till den egna webbplatsen och `api.github.com`.
