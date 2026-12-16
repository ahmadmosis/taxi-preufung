# Taxi Fachkunde – Übergabe (Stand 16.12.2026)

Kurzfassung des Projekts für jeden, der daran weiterarbeitet. Technische Details: `README.md`.

## 1. Was ist das Produkt?
Lern-App für die Fachkundeprüfung Taxi/Mietwagen (Unternehmerschein). Deutsch als Prüfungssprache, Hilfen auf Arabisch und Türkisch. Zielgruppe: Taxifahrer, viele mit wenig Technik-Erfahrung. Name noch offen (Arbeitstitel „Taxi Fachkunde“; „IHK“ darf nicht im Namen stehen; „Mosis“ abgelehnt).

- Live (Test): https://ahmadmosis.github.io/tf-114c9d61/
- Repository: github.com/ahmadmosis/tf-114c9d61 (öffentlich, GitHub Pages)
- Inhaber / Entscheider: Ahmad Mosis (Einzelunternehmer). Merges macht er selbst.

## 2. Inhalt
- 11 Fächer, 66 Kapitel, 189 Prüfungsfragen (inkl. Mehrfachauswahl), Prüfungssimulation (40 Fragen), Fehler wiederholen.
- Rechentrainer: 13 Aufgabentypen mit Zufallszahlen, „Lösungsansatz“ und Lösungsweg mit „Warum?“ je Schritt (DE/AR/TR).
- 19 Fallstudien (Geschichte + mehrere Fragen, Zahlen jedes Mal neu), 32 Rechenfragen mit Lösungsansatz + Lösungsweg.
- Videos (NotebookLM-Erklärvideos) DE/AR/TR auf Cloudflare R2 (Bucket `ihk-taxi-videos`). Kapitel für Fächer 06–11 sind angelegt, Videos folgen.
- Rechtstexte als ENTWURF in `legal.js` (Impressum, Datenschutz, AGB, Widerrufsbelehrung), Kündigungs- und Widerrufsbutton ohne Login.

## 3. Architektur
| Teil | Wo |
|---|---|
| Frontend (HTML/CSS/JS, ohne Framework) | `index.html` im Repo, GitHub Pages |
| Login, Abo-Status, geschützte Inhalte | Supabase-Projekt „Taxi Fachkunde“ (`vichknuruilztkyqqmcm`, Frankfurt) |
| Fallstudien-Generator | Supabase Edge Function `case-instance` (Quelltext NICHT im Repo) |
| Videos | Cloudflare R2, öffentliche URL `pub-a1abd772154b4c8a9203834592d2afe1.r2.dev` |
| Login-E-Mails | Supabase Auth mit eigenem SMTP (derzeit Gmail) |

Wichtige Datenbank-Funktionen: `get_bundle(p_device)` (alle erlaubten Inhalte), `case_access(p_device,p_action)` (Prüfung für die Edge Function), `submit_contract_request(...)` (Kündigung/Widerruf), `my_devices()`. Tabellen: `public.subscriptions`, `public.consents`, `private.content`, `private.devices`, `private.content_reads`, `private.contract_requests`.

Zugriff: Gäste sehen Fach 1 (PBefG) komplett, sonst nur Titel. Premium = aktives Abo oder Status `comp` (Freizugang), höchstens 2 Geräte (frei nach 14 Tagen ohne Nutzung), Abruf-Limits pro Stunde, Wasserzeichen mit E-Mail.

Freizugang vergeben (SQL im Supabase-Dashboard, nach Registrierung der Person):
```sql
insert into public.subscriptions(user_id,status)
select id,'comp' from auth.users where email='NAME@BEISPIEL.DE'
on conflict (user_id) do update set status='comp', updated_at=now();
```

## 4. Stand der Sicherheit (16.12.2026)
Erledigt:
- Inhalte nicht mehr im Repo; serverseitige Abo-Prüfung (getestet).
- Fallstudien kommen als geprüfte JSON-Daten von der Edge Function; kein Ausführen von nachgeladenem Code mehr (nach Merge des Branches `security-review`).
- Content-Security-Policy ohne `unsafe-eval`.
- Härtung: Tabellenrechte eingeschränkt, Zustimmungs-Zeitpunkt fälschungssicher, Bremse gegen Massen-Formulare.

Offen (Entscheidung nötig):
- **Teil C der Migration** erst NACH dem Merge ausführen (`get_bundle` schickt dann keinen Code mehr) – Datei `db/pending_teil_c_nach_merge.sql`.
- Video-Links sind öffentlich/teilbar → signierte, ablaufende Links (R2-API-Token nötig).
- Ein Abonnent bekommt alle Texte in einem Abruf → ggf. fachweise laden.
- Geräte-ID wird im Browser erzeugt → Gerätelimit umgehbar.
- Git-Historie enthält noch alte Inhaltsdateien → neues Repo ohne Historie oder privates Repo (GitHub Pro).

## 5. Offene Geschäfts-/Rechtsfragen
- Preis, App-Name, USt-Status (Kleinunternehmer?) in `legal.js` eintragen.
- Impressum: Privatadresse/Gmail öffentlich – ggf. Geschäftsadresse + eigene Domain/E-Mail.
- Datenschutz ergänzen: Google (Gmail-SMTP), Edge Function; Stripe-Hinweis erst bei Start der Zahlung.
- AVV mit Supabase/Cloudflare abschließen; Widerrufsbelehrung mit amtlichem Muster (Stand 19.06.2026) abgleichen; anwaltliche Prüfung vor Verkaufsstart.
- Stripe / Zahlung: bewusst pausiert, nicht aktivieren.
- Bei eigener Domain: E-Mail auf Resend umstellen (Gmail nur Übergang).

## 6. Arbeitsweise
- Änderungen nur auf eigenem Branch, Pull Request, Ahmad merged.
- Nach Merge: Strg+Umschalt+R; bei Dateiänderungen `VERSION` in `sw.js` erhöhen.
- Neue Videos: Ahmad lädt sie selbst in den R2-Bucket (gleiche Ordnerstruktur wie auf dem PC), danach werden sie in den Datenbank-Inhalt verlinkt.
- Videoerstellung: geplante Aufgabe „IHK Videos – 2x täglich“ (13:47 und 19:47) erzeugt NotebookLM-Videos auf Ahmads Windows-PC.
- Design: aktuell „Navy Gold“ (Nachtblau, Gold, grüner Fortschritt) nach Ahmads Vorlage.
