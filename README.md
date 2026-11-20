# Taxi-Prüfung Lernapp

Lern-App für die IHK-Fachkundeprüfung Taxi- und Mietwagenverkehr (Unternehmerschein).
Erklärungen auf Deutsch und Arabisch, Quizfragen im IHK-Stil und ein Rechentrainer mit Lösungsweg.

تطبيق للتحضير لامتحان IHK للتاكسي والـ Mietwagen، فيه شرح بالألماني والعربي، أسئلة، ومسائل حسابية مع الحل خطوة بخطوة.

## Inhalt
- 11 Fächer mit Kapiteln (DE + عربي)
- 189 Prüfungsfragen, Prüfungssimulation (40 Fragen), Fehler wiederholen
- Rechentrainer mit 13 Aufgabentypen (Zufallszahlen)
- Funktioniert auf Handy, Tablet und Laptop; als App installierbar; offline nutzbar nach dem ersten Öffnen

## Dateien
- `index.html` – die App
- `data.json` – alle Inhalte (Kapitel, Erklärungen, Fragen). Fragen ändern/ergänzen: hier bearbeiten.
- `manifest.json`, `icon.svg`, `sw.js` – Installation als App und Offline-Modus

## data.json – Aufbau
```json
[{ "id": "pbefg", "de": "Titel", "ar": "العنوان",
   "sections": [{ "de": "Kapitel", "ar": "الفصل", "pts": ["Stichpunkt"], "exp": "شرح عربي" }],
   "quiz": [{ "q": "Frage", "o": ["A","B","C"], "c": [0], "ex": "شرح الجواب" }] }]
```
`c` = Index der richtigen Antwort(en), beginnend bei 0. Mehrere Indizes = mehrere richtige Antworten.

## Hinweis
Alle Texte sind eigene Formulierungen; Stand November 2026. Örtliche Taxiordnung und Tarif immer selbst prüfen. Keine Gewähr.
