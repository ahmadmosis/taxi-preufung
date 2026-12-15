// Rechtstexte – ENTWURF, vor dem Verkaufsstart anwaltlich prüfen lassen.
// Platzhalter in [eckigen Klammern] vor dem Start ausfüllen.
window.LEGAL_VERSION = '2026-12-15';
window.LEGAL = {
anbieter: {
  name: 'Ahmad Jamil Mosis',
  firma: '[Name der App / Geschäftsbezeichnung]',
  strasse: 'Dr.-Rörig-Damm 84-86',
  ort: '33102 Paderborn',
  land: 'Deutschland',
  email: 'ahmadclh@gmail.com',
  ust: '[Umsatzsteuer-ID nach § 27a UStG – oder: „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmer).“]',
  preis: '[Preis]'
},

impressum: a => `
<h2>Angaben gemäß § 5 DDG</h2>
<p>${a.name}<br>${a.firma}<br>${a.strasse}<br>${a.ort}<br>${a.land}</p>
<h2>Kontakt</h2>
<p>E-Mail: <a href="mailto:${a.email}">${a.email}</a><br>Kontaktformular: <a href="#kontakt">in der App unter „Kontakt“</a></p>
<h2>Umsatzsteuer</h2>
<p>${a.ust}</p>
<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
<p>${a.name}, Anschrift wie oben.</p>
<h2>Verbraucherstreitbeilegung</h2>
<p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
<h2>Hinweis</h2>
<p>Dieses Lernangebot ist unabhängig und steht in keiner Verbindung zur Industrie- und Handelskammer (IHK). Die Inhalte bereiten auf die Fachkundeprüfung vor; ein Prüfungserfolg kann nicht garantiert werden.</p>`,

datenschutz: a => `
<p class="hint">Stand: 15.12.2026</p>
<h2>1. Verantwortlicher</h2>
<p>${a.name}, ${a.strasse}, ${a.ort}. E-Mail: <a href="mailto:${a.email}">${a.email}</a></p>
<h2>2. Überblick</h2>
<p>Wir verarbeiten nur die Daten, die wir brauchen, um dir die Lern-App bereitzustellen, dein Konto und Abo zu verwalten und Missbrauch zu verhindern. Wir verwenden <b>keine Werbe- oder Tracking-Cookies</b> und keine Analyse-Dienste. Schriftarten werden von unserem eigenen Server geladen.</p>
<h2>3. Aufruf der App (Hosting)</h2>
<p>Die App wird über GitHub Pages (GitHub Inc., 88 Colin P. Kelly Jr. St, San Francisco, CA 94107, USA) ausgeliefert. Beim Aufruf verarbeitet GitHub technisch notwendige Daten (IP-Adresse, Zeitpunkt, angeforderte Datei, Browser-Typ). Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (sichere und stabile Bereitstellung). Die Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework bzw. Standardvertragsklauseln.</p>
<h2>4. Speicherung auf deinem Gerät</h2>
<p>Die App speichert im Speicher deines Browsers (localStorage): deinen Lernfortschritt, die gewählte Sprache, eine zufällige Geräte-Kennung und – wenn du angemeldet bist – deine Anmelde-Sitzung. Das ist für die von dir gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst diese Daten jederzeit über die Browser-Einstellungen löschen.</p>
<h2>5. Konto und Anmeldung</h2>
<p>Für ein Konto verarbeiten wir deine E-Mail-Adresse und optional deinen Vornamen. Die Anmeldung erfolgt per Einmal-Code an deine E-Mail-Adresse. Wir speichern außerdem, wann du den AGB und der Datenschutzerklärung zugestimmt hast. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertrag). Dienstleister: Supabase Inc. (Datenbank und Anmeldung), Server-Standort Frankfurt am Main (EU); mit Supabase besteht ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO.</p>
<h2>6. Schutz der Inhalte und Missbrauchsabwehr</h2>
<p>Um unerlaubtes Kopieren und das Teilen von Konten zu verhindern, speichern wir pro Konto bis zu zwei Geräte-Kennungen mit dem Zeitpunkt der letzten Nutzung sowie die Zeitpunkte der Inhaltsabrufe. Bei Videos und Fragen kann deine E-Mail-Adresse dezent eingeblendet werden. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO (Schutz unserer Inhalte vor unerlaubter Weitergabe). Abrufprotokolle werden nach 90 Tagen gelöscht, Geräte-Kennungen spätestens 90 Tage nach der letzten Nutzung.</p>
<h2>7. Zahlung</h2>
<p>Zahlungen werden über Stripe Payments Europe Ltd., 1 Grand Canal Street Lower, Dublin, Irland, abgewickelt. Stripe erhält die für die Zahlung nötigen Daten (z. B. Name, E-Mail, Zahlungsdaten). Wir selbst sehen und speichern keine vollständigen Karten- oder Kontodaten, nur den Abo-Status. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und c DSGVO. Stripe kann Daten auch in die USA übermitteln (Data Privacy Framework / Standardvertragsklauseln).</p>
<h2>8. Videos</h2>
<p>Lernvideos werden über Cloudflare R2 (Cloudflare Inc., 101 Townsend St, San Francisco, CA 94107, USA) ausgeliefert. Dabei wird deine IP-Adresse technisch verarbeitet. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO. Übermittlung in die USA auf Grundlage des Data Privacy Framework.</p>
<h2>9. Kontakt, Kündigung und Widerruf</h2>
<p>Wenn du uns schreibst, kündigst oder widerrufst, verarbeiten wir deine Angaben (Name, E-Mail, Inhalt), um dein Anliegen zu bearbeiten und die Erklärung nachweisen zu können. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und c DSGVO. Kündigungen und Widerrufe bewahren wir bis zum Ablauf der gesetzlichen Verjährungsfrist (in der Regel 3 Jahre) auf.</p>
<h2>10. Speicherdauer</h2>
<p>Kontodaten löschen wir, wenn du dein Konto löschst bzw. nach Vertragsende, soweit keine gesetzlichen Aufbewahrungspflichten bestehen (z. B. Rechnungen 8 bzw. 10 Jahre nach HGB/AO).</p>
<h2>11. Deine Rechte</h2>
<p>Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO). Schreib dafür an <a href="mailto:${a.email}">${a.email}</a>. Du kannst dich außerdem bei einer Aufsichtsbehörde beschweren, z. B. bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Kavalleriestr. 2–4, 40213 Düsseldorf.</p>
<h2>12. Pflicht zur Bereitstellung</h2>
<p>Für die kostenlosen Inhalte brauchst du kein Konto. Für das Abo sind E-Mail-Adresse und Zahlungsdaten erforderlich; ohne sie können wir den Vertrag nicht schließen.</p>`,

agb: a => `
<p class="hint">Stand: 15.12.2026</p>
<h2>§ 1 Geltungsbereich, Anbieter</h2>
<p>Diese AGB gelten für alle Verträge über die Lern-App „${a.firma}“ zwischen ${a.name}, ${a.strasse}, ${a.ort} („Anbieter“) und den Nutzern. Abweichende Bedingungen der Nutzer gelten nicht.</p>
<h2>§ 2 Leistungen</h2>
<p>(1) Die App bietet Lerninhalte zur Vorbereitung auf die Fachkundeprüfung für den Taxi- und Mietwagenverkehr: Lerntexte, Übungsfragen, Fallstudien, Rechentrainer, Prüfungssimulation und Lernvideos in Deutsch, Arabisch und Türkisch.</p>
<p>(2) Ein Teil der Inhalte ist kostenlos und ohne Konto nutzbar. Der volle Umfang („Premium“) erfordert ein kostenpflichtiges Abo.</p>
<p>(3) Die Inhalte sind sorgfältig erstellt, ersetzen aber keine Rechtsberatung. Ein Prüfungserfolg wird nicht geschuldet. Die App steht in keiner Verbindung zur IHK. Örtliche Regelungen (Taxiordnung, Tarif) sind selbst zu prüfen.</p>
<h2>§ 3 Vertragsschluss</h2>
<p>(1) Die Darstellung des Abos in der App ist kein bindendes Angebot. Mit Klick auf „Zahlungspflichtig abonnieren“ gibst du ein verbindliches Angebot ab. Der Vertrag kommt zustande, wenn wir die Zahlung bestätigen und den Zugang freischalten.</p>
<p>(2) Vor dem Absenden kannst du deine Angaben prüfen und korrigieren. Der Vertragstext wird von uns gespeichert; diese AGB kannst du jederzeit in der App abrufen und ausdrucken. Vertragssprache ist Deutsch.</p>
<h2>§ 4 Preise und Zahlung</h2>
<p>(1) Das Premium-Abo kostet ${a.preis} € pro Monat. ${a.ust.startsWith('[')?'[Hinweis zur Umsatzsteuer ergänzen]':'Die Preise sind Endpreise.'}</p>
<p>(2) Die Zahlung erfolgt monatlich im Voraus über den Zahlungsdienstleister Stripe (z. B. Kreditkarte, PayPal oder weitere angebotene Zahlungsarten).</p>
<p>(3) Preisänderungen für laufende Abos werden nur mit deiner ausdrücklichen Zustimmung wirksam. Stimmst du nicht zu, können beide Seiten zum Ende des Abrechnungsmonats kündigen.</p>
<h2>§ 5 Laufzeit und Kündigung</h2>
<p>(1) Das Abo läuft jeweils einen Monat und verlängert sich automatisch um einen weiteren Monat, wenn es nicht gekündigt wird.</p>
<p>(2) Du kannst jederzeit zum Ende des laufenden Abrechnungsmonats kündigen – ohne Kündigungsfrist und ohne Anmeldung über den Button <a href="#kuendigen">„Verträge hier kündigen“</a>, per E-Mail oder schriftlich. Bis zum Ende des bezahlten Monats bleibt der Zugang bestehen.</p>
<p>(3) Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.</p>
<h2>§ 6 Nutzungsrechte und Pflichten</h2>
<p>(1) Du erhältst für die Dauer des Abos ein einfaches, nicht übertragbares Recht, die Inhalte für deine persönliche Prüfungsvorbereitung zu nutzen.</p>
<p>(2) Ein Konto darf nur von einer Person genutzt werden, auf höchstens zwei Geräten gleichzeitig. Ein Gerät wird automatisch frei, wenn es 14 Tage nicht genutzt wurde.</p>
<p>(3) Nicht erlaubt sind insbesondere: Zugangsdaten weitergeben; Inhalte (Texte, Fragen, Videos) kopieren, herunterladen, aufnehmen, veröffentlichen oder verkaufen; automatisiertes Auslesen (Scraping, Bots); Umgehen technischer Schutzmaßnahmen.</p>
<p>(4) Bei einem erheblichen Verstoß können wir den Zugang nach vorheriger Abmahnung, bei schweren Verstößen auch sofort sperren und den Vertrag aus wichtigem Grund kündigen. Weitere Ansprüche, insbesondere wegen Urheberrechtsverletzung, bleiben vorbehalten.</p>
<h2>§ 7 Widerrufsrecht</h2>
<p>Verbrauchern steht ein gesetzliches Widerrufsrecht zu. Einzelheiten stehen in der <a href="#widerrufsbelehrung">Widerrufsbelehrung</a>.</p>
<h2>§ 8 Verfügbarkeit und Änderungen der Inhalte</h2>
<p>Wir bemühen uns um eine hohe Verfügbarkeit, können aber Unterbrechungen durch Wartung oder Störungen nicht ausschließen. Wir dürfen Inhalte aktualisieren und verbessern, solange der Vertragszweck nicht beeinträchtigt wird. Gesetzliche Rechte bei digitalen Produkten (§§ 327 ff. BGB) bleiben unberührt.</p>
<h2>§ 9 Haftung</h2>
<p>Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit sowie nach dem Produkthaftungsgesetz. Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den vorhersehbaren, vertragstypischen Schaden begrenzt. Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen.</p>
<h2>§ 10 Schlussbestimmungen</h2>
<p>Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts. Bei Verbrauchern gilt diese Rechtswahl nur, soweit dadurch nicht der Schutz zwingender Vorschriften des Staates entzogen wird, in dem der Verbraucher seinen gewöhnlichen Aufenthalt hat. Sollte eine Bestimmung unwirksam sein, bleibt der Vertrag im Übrigen wirksam.</p>`,

widerrufsbelehrung: a => `
<p class="hint">Hinweis an den Betreiber: Das gesetzliche Muster wurde zum 19.06.2026 geändert (Anlage 1 zu Art. 246a § 1 Abs. 2 EGBGB). Diesen Text vor dem Start mit dem aktuellen amtlichen Muster abgleichen.</p>
<h2>Widerrufsrecht</h2>
<p>Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
<p>Um dein Widerrufsrecht auszuüben, musst du uns (${a.name}, ${a.strasse}, ${a.ort}, E-Mail: ${a.email}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über deinen Entschluss, diesen Vertrag zu widerrufen, informieren. Du kannst dafür auch die elektronische Widerrufsfunktion <a href="#widerrufen">„Vertrag widerrufen“</a> in der App nutzen oder das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
<p>Zur Wahrung der Widerrufsfrist reicht es aus, dass du die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absendest.</p>
<h2>Folgen des Widerrufs</h2>
<p>Wenn du diesen Vertrag widerrufst, haben wir dir alle Zahlungen, die wir von dir erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über deinen Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das du bei der ursprünglichen Transaktion eingesetzt hast, es sei denn, mit dir wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden dir wegen dieser Rückzahlung Entgelte berechnet.</p>
<h2>Vorzeitiges Erlöschen des Widerrufsrechts</h2>
<p>Bei einem Vertrag über die Bereitstellung digitaler Inhalte, die sich nicht auf einem körperlichen Datenträger befinden, erlischt das Widerrufsrecht, wenn wir mit der Vertragserfüllung begonnen haben, nachdem du (1) ausdrücklich zugestimmt hast, dass wir vor Ablauf der Widerrufsfrist mit der Vertragserfüllung beginnen, (2) deine Kenntnis davon bestätigt hast, dass du durch deine Zustimmung mit Beginn der Vertragserfüllung dein Widerrufsrecht verlierst, und (3) wir dir eine Bestätigung des Vertrags einschließlich dieser Zustimmung auf einem dauerhaften Datenträger (z. B. E-Mail) zur Verfügung gestellt haben.</p>
<h2>Muster-Widerrufsformular</h2>
<p>(Wenn du den Vertrag widerrufen willst, dann fülle bitte dieses Formular aus und sende es zurück.)</p>
<p>– An ${a.name}, ${a.strasse}, ${a.ort}, E-Mail: ${a.email}<br>
– Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung / die Bereitstellung der folgenden digitalen Inhalte (*)<br>
– Bestellt am (*)<br>
– Name des/der Verbraucher(s)<br>
– Anschrift des/der Verbraucher(s)<br>
– Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)<br>
– Datum<br>
(*) Unzutreffendes streichen.</p>`
};
