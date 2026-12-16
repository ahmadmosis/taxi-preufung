# Taxi Fachkunde – Lern-App

Lern-App für die Fachkundeprüfung Taxi- und Mietwagenverkehr (Unternehmerschein) in **Deutsch**, mit Hilfen auf **Arabisch** und **Türkisch**. Unabhängiges Angebot, nicht mit der IHK verbunden.

## Technik
- Statische Web-App (HTML, CSS, JavaScript ohne Framework, ohne Build-Schritt), gehostet auf **GitHub Pages**.
- **Supabase** (Projekt in Frankfurt): Login, Abo-Status, geschützte Lerninhalte, Kündigung/Widerruf.
- **Supabase Edge Function `case-instance`**: erzeugt Fallstudien auf dem Server und liefert sie als JSON.
- **Cloudflare R2**: Lernvideos.
- **Service Worker** für das App-Gerüst (installierbar als App).

## Dateien im Repository
| Datei | Inhalt |
|---|---|
| `index.html` | Die ganze App: CSS, HTML-Gerüst und JavaScript (Router, Sprachen, Quiz, Rechentrainer, Fallstudien-Anzeige, Konto, Login) |
| `legal.js` | Rechtstexte (Impressum, Datenschutz, AGB, Widerrufsbelehrung) und Anbieterdaten – **Entwurf mit Platzhaltern** |
| `sw.js` | Service Worker (Cache des App-Gerüsts) |
| `manifest.json`, `icon.svg` | Installation als App |
| `fonts/` | Selbst gehostete Schriften (keine Google-Fonts-Abrufe) |
| `img/founder.jpg` | Foto für „Über uns“ |

**Nicht im Repository** (absichtlich): Fragen, Lerntexte, Fallstudien, Video-Links. Sie liegen in Supabase und werden erst nach der Zugriffsprüfung ausgeliefert.

## Inhalte laden
1. Beim Start ruft die App die Datenbank-Funktion `get_bundle(p_device)` auf.
2. Gäste und Nutzer ohne Abo bekommen **Fach 1 (PBefG)** vollständig, von den anderen Fächern nur Titel und Kapitelnamen (`locked: true`).
3. Nutzer mit aktivem Abo bekommen alle Fächer – höchstens auf 2 Geräten (Gerät wird nach 14 Tagen Nichtnutzung frei) und mit Abruf-Limit pro Stunde.
4. Die Prüfung passiert **auf dem Server**; der Browser blendet nur aus, was er ohnehin nicht bekommen hat.

## Fallstudien
- Die Generatoren (Geschichte, Zufallszahlen, Fragen, Lösungswege) laufen in der Edge Function `case-instance`; ihr Quelltext liegt **nicht** in diesem öffentlichen Repository.
- `POST /functions/v1/case-instance` mit `{action:'list'}` liefert die Liste, `{action:'get', id}` eine Fallstudie mit neuen Zahlen. Zugriff nur mit Login + Abo (SQL-Funktion `case_access`).
- Die App prüft jede Antwort streng (`vMeta`, `vQ`, `vInst`): falsche Typen, unbekannte Fragetypen oder unpassende Indizes werden abgelehnt. Es wird **kein** JavaScript aus dem Netz ausgeführt.

## Login
- Anmeldung per 6-stelligem E-Mail-Code (Supabase Auth, OTP). Kein Passwort.
- Die Sitzung liegt im `localStorage` (`tp_sess`) und wird automatisch erneuert.
- E-Mails werden derzeit über ein eigenes SMTP (Gmail) versendet.

## Sprachen
- `tp_lang2` = `de`, `ar` oder `tr`. Deutsch ist immer sichtbar (Prüfungssprache); Arabisch bzw. Türkisch erscheinen als Hilfe darunter.
- Helfer im Code: `h2()` (Zeile), `p2()` (Absatz), `x2()` (Block), `pick2()`. Arabisch wird rechts-nach-links dargestellt.

## Quiz
- Fragen pro Fach (`quiz: [{q, o:[…], c:[richtige Indizes], ex (AR), ex_de, ex_tr}]`). Mehrere Indizes in `c` = Mehrfachauswahl.
- Prüfungssimulation mit 40 Fragen aus den freigeschalteten Fächern; falsch beantwortete Fragen landen in „Fehler wiederholen“.

## Rechentrainer
- 13 Aufgabentypen (`G` in `index.html`), jedes Mal neue Zahlen. Antworten mit Komma oder Punkt; gerundete Werte zählen.
- Zu jedem Typ: „💡 Lösungsansatz“ und ein Lösungsweg mit „Warum?“ je Schritt in DE/AR/TR (`CX`).

## Lernfortschritt
- Bleibt im Browser (`localStorage`, z. B. `tp_stats`, `tp_last`, `tp_exams`). Noch keine Synchronisation zwischen Geräten.

## Offline
- Der Service Worker speichert das App-Gerüst (HTML, Schriften, Icons, `legal.js`).
- Ohne Internet: Fach 1 (zuletzt geladene kostenlose Version), Titel der übrigen Fächer und der Rechentrainer funktionieren; ein Hinweis zeigt „Offline“. Premium-Inhalte, Fallstudien, Login und Videos brauchen Internet.

## Deployment
1. Änderungen auf einem eigenen Branch, Pull Request auf `main`.
2. Nach dem Merge veröffentlicht GitHub Pages automatisch (1–2 Minuten).
3. Bei geänderten Dateien `VERSION` in `sw.js` erhöhen, damit Nutzer die neue Version bekommen.
4. Datenbank-Änderungen und die Edge Function werden separat in Supabase ausgerollt.

## Hinweis
Alle Texte sind eigene Formulierungen. Örtliche Taxiordnung und Tarif immer selbst prüfen. Keine Gewähr.
