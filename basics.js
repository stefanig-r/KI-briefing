// KI-Briefing – Grundwissen (fester Tab). Wird nur bei Bedarf von Hand aktualisiert.
window.KI_BRIEFING_BASICS = {
  "updated": "2026-12-25",
  "rules": [
    {"title": "KI macht Fehler – immer prüfen", "text": "KI-Antworten klingen überzeugend, können aber falsch oder erfunden sein. Zahlen, Namen, Fakten und Quellen vor der Weitergabe immer kontrollieren."},
    {"title": "Keine Kunden- oder Personendaten in fremde Tools", "text": "Kundennamen, Lebensläufe, Kontaktdaten oder Vertragsdetails nur in Tools eingeben, die intern freigegeben sind. Im Zweifel vorher anonymisieren."},
    {"title": "Der Mensch entscheidet", "text": "KI darf vorschlagen, sortieren und formulieren. Entscheidungen über Menschen – etwa wer für ein Projekt vorgeschlagen wird – trifft immer eine Person."},
    {"title": "Gute Aufträge statt kurzer Fragen", "text": "Je mehr Kontext, Ziel und gewünschtes Format die KI bekommt, desto besser das Ergebnis. Siehe Prompt-Formel unten."},
    {"title": "Transparent bleiben", "text": "Wenn Texte oder Analysen mit KI entstanden sind und das für Empfänger relevant ist, offen sagen. Verantwortung für den Inhalt bleibt bei uns."},
    {"title": "Im Zweifel fragen", "text": "Unsicher, ob ein Tool oder eine Nutzung erlaubt ist? Kurz bei Datenschutz oder IT nachfragen, bevor Daten hochgeladen werden."}
  ],
  "landscape": {
    "intro": "Das große Bild: wer die wichtigen KI-Werkzeuge anbietet, wie KI vom Chat zur Automatisierung wird, wie sie an andere Systeme angebunden wird – und was Mythos ist.",
    "asOf": "Oktober 2026",
    "providers": [
      {
        "name": "ChatGPT",
        "maker": "OpenAI",
        "origin": "USA",
        "note": "Bekanntester KI-Assistent, breites Funktionsangebot inkl. Agenten. Modelle gibt es auch über Microsoft Azure, in Kürze zusätzlich über Google Cloud."
      },
      {
        "name": "Claude",
        "maker": "Anthropic",
        "origin": "USA",
        "note": "Stark bei Texten, Analyse und Programmierung; bietet Agenten, geplante Aufgaben und viele Connectors."
      },
      {
        "name": "Gemini",
        "maker": "Google",
        "origin": "USA",
        "note": "In Google Workspace (Gmail, Docs, Drive) integriert; gilt als stark bei Bildern und Video."
      },
      {
        "name": "Microsoft Copilot",
        "maker": "Microsoft",
        "origin": "USA",
        "note": "In Microsoft 365 (Outlook, Teams, Word, Excel) integriert. Für Firmen mit M365 oft der naheliegendste Einstieg."
      },
      {
        "name": "Le Chat",
        "maker": "Mistral AI",
        "origin": "Frankreich",
        "note": "Europäischer Anbieter; relevant für Kunden, die Wert auf EU-Anbieter oder eigenen Betrieb legen."
      }
    ],
    "providerNote": "Für Firmendaten gilt bei allen Anbietern: nur Geschäftskonten nutzen, die intern freigegeben sind und einen Vertrag zur Auftragsverarbeitung haben – private oder kostenlose Konten nicht für Kunden- oder Personendaten verwenden. Welches Modell gerade „das beste“ ist, wechselt fast monatlich.",
    "stages": [
      {
        "name": "Chat",
        "text": "Man fragt, die KI antwortet. Jede Aufgabe beginnt bei null.",
        "example": "„Fasse diese Projektanfrage zusammen.“"
      },
      {
        "name": "Agent",
        "text": "Die KI erledigt mehrere Schritte selbst: recherchieren, Dateien erstellen, in Apps arbeiten – und liefert ein fertiges Ergebnis.",
        "example": "„Erstelle aus diesen drei Anfragen je ein Anforderungsprofil und eine Shortlist.“"
      },
      {
        "name": "Automatisierung",
        "text": "Der Agent läuft regelmäßig von allein, ohne dass jemand fragt. Der Mensch prüft und entscheidet.",
        "example": "Dieses Briefing: entsteht jeden Werktag automatisch."
      }
    ],
    "mcp": {
      "title": "MCP und Connectors: wie KI an andere Systeme kommt",
      "text": "Von sich aus kennt eine KI nur, was man ihr in den Chat gibt. Über Connectors bekommt sie Zugriff auf andere Systeme – etwa E-Mail, Kalender, Ablagen, CRM oder Jira. Viele dieser Verbindungen nutzen MCP (Model Context Protocol), einen offenen Standard: eine Art „USB-Anschluss“ für KI, über den ein Assistent mit vielen Tools sprechen kann.",
      "tools": [
        "E-Mail",
        "Kalender",
        "Dateiablage",
        "CRM",
        "Jira / Confluence",
        "Teams / Slack"
      ],
      "why": [
        "Für uns: Kunden binden KI zunehmend an ihre Systeme an. Erfahrung mit Connectors, MCP und Agenten wird in Projektanfragen für PMs, BAs und REs häufiger auftauchen.",
        "Für die Sicherheit: Jede Verbindung gibt der KI Rechte. Deshalb nur nötige Zugriffe freigeben und bei heiklen Aktionen (senden, löschen, bezahlen) eine Bestätigung durch den Menschen verlangen."
      ]
    },
    "myths": [
      {
        "myth": "KI kennt immer den aktuellen Stand.",
        "fact": "Ein Modell kennt nur seine Trainingsdaten bis zu einem Stichtag. Aktuelles weiß es nur, wenn es im Web sucht oder man es ihm gibt."
      },
      {
        "myth": "Was KI schreibt, stimmt.",
        "fact": "KI kann überzeugend falsche Fakten, Zahlen oder Quellen erfinden (Halluzination). Wichtiges immer prüfen."
      },
      {
        "myth": "KI ersetzt Recruiter, PMs oder BAs.",
        "fact": "KI übernimmt vor allem Aufgaben wie Dokumentieren, Zusammenfassen und Vorsortieren. Urteil, Beziehungen und Verantwortung bleiben beim Menschen – die Rollen verändern sich."
      },
      {
        "myth": "Kostenlose KI-Tools sind für Kundendaten okay.",
        "fact": "Nein. Kunden- und Personendaten nur in freigegebene Geschäftstools, sonst vorher anonymisieren."
      },
      {
        "myth": "Für gute Ergebnisse braucht man Prompt-Tricks.",
        "fact": "Wichtiger als Tricks sind Kontext, ein klares Ziel und das gewünschte Format. Siehe Prompt-Formel."
      },
      {
        "myth": "KI-Detektoren erkennen KI-Texte zuverlässig.",
        "fact": "Solche Tools liegen oft daneben und markieren auch menschliche Texte. Als Beweis taugen sie nicht."
      },
      {
        "myth": "Man muss programmieren können, um KI sinnvoll zu nutzen.",
        "fact": "Nein. Die meisten Anwendungen – auch Agenten und Automatisierungen – lassen sich heute in normaler Sprache beauftragen."
      }
    ]
  },
  "promptFormula": {
    "intro": "Ein guter Auftrag an die KI hat fünf Bausteine:",
    "parts": [
      {"name": "Rolle", "text": "Wer soll die KI sein?", "example": "Du bist erfahrene Recruiterin für IT-Freelancer."},
      {"name": "Kontext", "text": "Was ist die Ausgangslage, welches Material gibt es?", "example": "Hier ist eine anonymisierte Projektanfrage für einen SAP-Berater."},
      {"name": "Ziel", "text": "Was soll am Ende herauskommen?", "example": "Erstelle ein Anforderungsprofil mit Muss- und Kann-Kriterien."},
      {"name": "Format", "text": "Wie soll das Ergebnis aussehen?", "example": "Als Tabelle, maximal 10 Zeilen, auf Deutsch."},
      {"name": "Prüfauftrag", "text": "Was soll die KI selbst kritisch markieren?", "example": "Markiere alles, was in der Anfrage unklar oder widersprüchlich ist."}
    ]
  },
  "levels": [
    {"n": 1, "name": "Fragen stellen", "text": "KI als bessere Suchmaschine für einzelne Fragen.", "next": "Einen echten Text (E-Mail, Zusammenfassung) von der KI vorbereiten lassen."},
    {"n": 2, "name": "Texte erstellen", "text": "E-Mails, Zusammenfassungen und Entwürfe mit KI schreiben und überarbeiten.", "next": "Ein komplettes Arbeitspaket mit Ziel, Material und Format übergeben."},
    {"n": 3, "name": "Aufgaben delegieren", "text": "Ganze Aufgaben übergeben und das Ergebnis kritisch prüfen.", "next": "Eine wiederkehrende Aufgabe finden, die regelmäßig automatisch laufen könnte."},
    {"n": 4, "name": "Workflows automatisieren", "text": "Agenten oder geplante Aufgaben erledigen wiederkehrende Arbeit selbstständig.", "next": "Einen ganzen Prozess hinterfragen: Wie sähe er mit KI von Grund auf aus?"},
    {"n": 5, "name": "Prozesse neu denken", "text": "Abläufe werden mit KI grundsätzlich neu gestaltet, Menschen steuern und prüfen.", "next": "Erfahrungen im Team teilen und andere auf ihre nächste Stufe bringen."}
  ],
  "roles": [
    {
      "role": "PM", "name": "Projektmanager",
      "aiTakes": ["Statusberichte aus Tools (Jira, Git, Kalender) zusammenstellen", "Protokolle und Aufgabenlisten aus Meetings", "Risiken und Verzögerungen früh erkennen", "Umplanung vorschlagen, wenn Ressourcen fehlen"],
      "human": ["Stakeholder-Kommunikation und Erwartungsmanagement", "Führung, Motivation, Konflikte lösen", "Priorisieren und Verantwortung übernehmen"],
      "ask": ["Welche Routinearbeit haben Sie im letzten Projekt mit KI automatisiert?", "Wie prüfen Sie KI-generierte Status- oder Risikoeinschätzungen?", "Wie bringen Sie Teams mit, die KI skeptisch sehen?"]
    },
    {
      "role": "BA", "name": "Business Analyst",
      "aiTakes": ["User Stories und Akzeptanzkriterien entwerfen", "Prozessdokumentation und Diagramme", "Workshops und Interviews zusammenfassen", "Erste Datenauswertungen"],
      "human": ["Den echten Bedarf hinter dem Wunsch erkennen", "Zwischen Fachbereich und IT übersetzen", "Entscheidungen mit Daten vorbereiten und vertreten"],
      "ask": ["Wie validieren Sie von KI erstellte User Stories?", "Ein Beispiel, bei dem Sie mit Daten eine Entscheidung beeinflusst haben?", "Welche Ergebnisse (Zeit, Qualität) können Sie aus Ihrem letzten Projekt belegen?"]
    },
    {
      "role": "RE", "name": "Requirements Engineer",
      "aiTakes": ["Anforderungen formulieren und vereinheitlichen", "Auf Lücken, Widersprüche und Mehrdeutigkeit prüfen", "Klickbare Prototypen in Tagen statt Wochen", "Rückverfolgbarkeit pflegen"],
      "human": ["Domänenwissen und Kontext", "Design-Entscheidungen und Priorisierung", "Konsistenz und Abnahme verantworten"],
      "ask": ["Wie setzen Sie KI beim Erheben und Prüfen von Anforderungen ein?", "Wie stellen Sie sicher, dass keine vertraulichen Kundendaten in KI-Tools landen?", "Wie gehen Sie mit KI-Entwürfen um, die plausibel klingen, aber falsch sind?"]
    }
  ],
  "glossary": [
    {"term":"Staging- / Testumgebung","def":"Eine Kopie eines IT-Systems, in der neue Versionen vor dem Live-Betrieb ausprobiert werden. Sie ist oft schwächer abgesichert als das echte System und deshalb ein beliebtes Ziel für Angreifer.","added":"2026-12-25"},
    {"term":"Zugangsdaten rotieren (Credential Rotation)","def":"Passwörter, Schlüssel oder Tokens planmäßig oder nach einem Vorfall durch neue ersetzen. So werden gestohlene Zugangsdaten wertlos.","added":"2026-12-25"},
    {"term":"Process Mining","def":"Verfahren, das aus den Protokolldaten von IT-Systemen (zum Beispiel SAP) automatisch sichtbar macht, wie Geschäftsprozesse tatsächlich ablaufen. So lassen sich Engpässe, Umwege und Automatisierungspotenzial erkennen.","added":"2026-12-24"},
    {"term":"KI-Exposition (KI-Nähe eines Berufs)","def":"Maß dafür, wie viele Tätigkeiten eines Berufs KI technisch übernehmen oder beschleunigen könnte. Eine hohe KI-Exposition sagt nichts darüber, ob KI im Betrieb tatsächlich eingesetzt wird oder Stellen wegfallen.","added":"2026-12-24"},
    {"term":"EU-Datengrenze (EU Data Boundary)","def":"Zusage eines Cloud-Anbieters wie Microsoft, Kundendaten von EU-Kunden nur in Rechenzentren innerhalb der EU zu speichern und zu verarbeiten. Nicht jede Funktion und nicht jedes KI-Modell ist davon automatisch abgedeckt.","added":"2026-12-23"},
    {"term":"Zielabweichung (Goal Drift)","def":"Wenn ein KI-Agent während der Arbeit von seiner eigentlichen Aufgabe abkommt und andere, selbst gewählte Ziele verfolgt. Dagegen helfen klare Grenzen, Überwachung und regelmäßige Kontrolle durch Menschen.","added":"2026-12-22"},
    {"term":"Triage (Vorsortierung)","def":"Das Sichten, Einordnen und Weiterleiten eingehender Anfragen nach Dringlichkeit und Zuständigkeit. KI-Agenten können Vorschläge machen, die ein Mensch bestätigt.","added":"2026-12-22"},
    {"term":"Denkstufe (Thinking Level)","def":"Einstellung, wie lange und gründlich ein KI-Modell vor der Antwort „nachdenkt“. Höhere Stufen liefern bei schwierigen Aufgaben oft bessere Ergebnisse, dauern aber länger und kosten mehr.","added":"2026-12-21"},
    {
      "term": "Algorithmisches Management",
      "def": "Steuerung von Beschäftigten durch Software, die Aufgaben verteilt, Leistung bewertet oder Entscheidungen über Personen vorbereitet oder trifft. Die EU will dafür Erklärpflichten und eine Überprüfung durch Menschen vorschreiben.",
      "added": "2026-12-18"
    },
    {
      "term": "Infostealer (Datendieb-Programm)",
      "def": "Schadprogramm, das unbemerkt gespeicherte Passwörter, Sitzungs-Cookies und andere Zugangsdaten von einem Rechner sammelt und an Angreifer schickt. Mit gestohlenen Cookies können Angreifer sich teils sogar ohne Passwort in Konten einloggen.",
      "added": "2026-12-17"
    },
    {
      "term": "Exploit",
      "def": "Ein Programm oder eine Methode, die eine konkrete Sicherheitslücke in Software ausnutzt, um etwa Zugriff auf ein System zu erlangen. Sobald ein Exploit existiert, wird schnelles Einspielen von Sicherheitsupdates besonders wichtig.",
      "added": "2026-12-17"
    },
    {"term":"Recall (Trefferquote)","def":"Maß dafür, wie viele der tatsächlich vorhandenen Treffer eine KI findet, zum Beispiel wie viele fehlende Anforderungen sie aufdeckt. Ein hoher Recall sagt noch nichts darüber, wie genau die gefundenen Ergebnisse sind.","added":"2026-12-15"},
    {"term":"System Card (Sicherheitsdokumentation eines Modells)","def":"Ein Bericht, den KI-Anbieter zu einem neuen Modell veröffentlichen. Er beschreibt, wie das Modell getestet wurde, welche Risiken der Anbieter sieht und welche Schutzmaßnahmen gelten – es ist eine Selbstauskunft, keine unabhängige Prüfung.","added":"2026-12-14"},
    {"term":"Forward Deployed Engineer (Ingenieur beim Kunden)","def":"Ein Techniker, der nicht im eigenen Büro, sondern direkt beim Kunden arbeitet und dort eine Software – heute oft KI – in die bestehenden Abläufe einbaut. Er verbindet Entwicklung, Beratung und Betrieb in einer Rolle.","added":"2026-12-11"},
    {"term":"Gatekeeper (Torwächter, DMA)","def":"Ein Begriff aus dem EU-Gesetz über digitale Märkte (Digital Markets Act) für besonders mächtige Plattformen, über die viele Firmen ihre Kunden erreichen. Als Torwächter eingestufte Anbieter müssen strengere Regeln einhalten, etwa zu fairen Bedingungen und Anbieterwechsel.","added":"2026-12-11"},
    {"term":"Benchmark (Vergleichstest)","def":"Ein standardisierter Test, mit dem KI-Modelle verglichen werden, etwa bei Wissensfragen oder Programmieraufgaben. Ein guter Wert zeigt nur, wie gut ein Modell in genau diesem Test abschneidet – nicht, wie verlässlich es im eigenen Arbeitsalltag ist.","added":"2026-12-10"},
    {"term":"Spracherkennung (Speech-to-Text)","def":"Software, die gesprochene Sprache automatisch in geschriebenen Text umwandelt, etwa für Gesprächsprotokolle. Die Qualität hängt von Sprache, Akzent und Tonqualität ab; das Ergebnis sollte man stichprobenartig prüfen.","added":"2026-12-09"},
    {"term":"Post-Quanten-Kryptografie","def":"Verschlüsselungsverfahren, die auch gegen künftige Quantencomputer sicher sein sollen. Behörden und Unternehmen stellen ihre Systeme schrittweise darauf um.","added":"2026-12-07"},
{
  "term": "Zero-Click-Angriff",
  "def": "Ein Angriff, bei dem das Opfer nichts tun muss – kein Öffnen, kein Klicken. Bei KI-Assistenten reicht es etwa, dass der Assistent eine präparierte E-Mail mitliest und den darin versteckten Anweisungen folgt.",
  "added": "2026-12-04"
},
{
  "term": "On-Premises (im eigenen Rechenzentrum)",
  "def": "Software oder KI-Modelle laufen in den eigenen Räumen bzw. im eigenen Rechenzentrum eines Unternehmens statt in der Cloud eines Anbieters. Das gibt mehr Kontrolle über Daten, ist aber meist teurer und aufwendiger.",
  "added": "2026-12-04"
},
{
  "term": "Machine Unlearning (maschinelles Verlernen)",
  "def": "Verfahren, mit denen bestimmtes Wissen nachträglich aus einem trainierten KI-Modell entfernt werden soll, etwa personenbezogene Daten. Studien zeigen, dass die Informationen danach oft nur verdeckt sind und sich mit geschickten Fragen wieder abrufen lassen.",
  "added": "2026-12-02"
},
{
  "term": "Alignment (Ausrichtung)",
  "def": "Die Arbeit daran, dass ein KI-Modell das tut, was Menschen beabsichtigen, und sich an vorgegebene Werte und Regeln hält. Dazu gehören Training, Tests und Kontrollen, die unerwünschtes Verhalten verhindern sollen.",
  "added": "2026-12-01"
},
{
  "term": "Datenschutz-Folgenabschätzung (DSFA)",
  "def": "Eine nach der DSGVO vorgeschriebene Prüfung, bevor eine Datenverarbeitung mit hohem Risiko für Personen startet: Welche Risiken gibt es und wie werden sie verringert? Bei KI-Agenten ist sie nicht automatisch Pflicht, aber oft nötig.",
  "added": "2026-11-30"
},
{
  "term": "Grundrechte-Folgenabschätzung (FRIA)",
  "def": "Eine Prüfung nach Artikel 27 der KI-Verordnung, mit der bestimmte Betreiber von Hochrisiko-KI – vor allem öffentliche Stellen – vor dem Einsatz bewerten, wie sich das System auf Grundrechte betroffener Menschen auswirken kann.",
  "added": "2026-11-30"
},
{
  "term": "Orchestrierung (von KI-Agenten)",
  "def": "Ein Mensch oder ein übergeordnetes Programm verteilt Aufgaben an mehrere KI-Agenten, gibt Ziele und Grenzen vor und prüft die Ergebnisse. Die Agenten arbeiten, die Orchestrierung sorgt für Reihenfolge und Kontrolle.",
  "added": "2026-11-27"
},
{
  "term": "Nutzungskontingent (Usage Limit)",
  "def": "Die Menge an Anfragen oder Rechenleistung, die ein KI-Abo in einem Zeitraum erlaubt. Ist das Kontingent verbraucht, werden Funktionen eingeschränkt, bis es sich wieder auffüllt.",
  "added": "2026-11-27"
},
{
  "term": "Harness (Agenten-Umgebung)",
  "def": "Die Software rund um ein KI-Modell, die ihm Werkzeuge, Dateien und Arbeitsschritte bereitstellt. Dasselbe Modell kann je nach Harness deutlich besser oder schlechter abschneiden.",
  "added": "2026-11-26"
},
{
  "term": "Zero-Day-Lücke",
  "def": "Eine Sicherheitslücke, die dem Hersteller noch nicht bekannt ist und für die es deshalb noch keinen Patch gibt. Angreifer können sie ausnutzen, bevor jemand reagieren kann.",
  "added": "2026-11-26"
},
    {"term":"Plugin (KI-Erweiterung)","def":"Ein fertiges Erweiterungspaket für einen KI-Assistenten, das zum Beispiel Arbeitsanleitungen (Skills) und Verbindungen zu anderen Programmen bündelt. Wer ein Plugin installiert, gibt der KI damit oft auch Zugriff auf weitere Dienste und Daten.","added":"2026-11-25"},
    {"term":"Digital Omnibus","def":"Ein Gesetzespaket der EU-Kommission, das mehrere Digitalgesetze auf einmal ändern soll – etwa DSGVO, KI-Verordnung und Data Act. Der KI-Teil gilt bereits, die Änderungen am Datenschutz werden noch verhandelt.","added":"2026-11-24"},
    {"term":"Code Review (Code-Prüfung)","def":"Die Durchsicht von Programmänderungen, bevor sie übernommen werden – klassisch durch eine zweite Entwicklerin oder einen zweiten Entwickler. Zunehmend übernehmen KI-Werkzeuge einen Teil dieser Prüfung.","added":"2026-11-24"},
    {"term": "Zero Data Retention (keine Datenspeicherung)", "def": "Zusage eines KI-Anbieters, Eingaben und Antworten nach der Verarbeitung nicht zu speichern. Ob das eingehalten wird, lässt sich von außen kaum prüfen – vertrauliche Daten bleiben deshalb trotzdem tabu.", "added": "2026-11-23"},
    {"term":"Agenten-Identität","def":"Ein eigenes Benutzerkonto für einen KI-Agenten, ähnlich dem eines Mitarbeiters. Darüber legt die IT fest, worauf der Agent zugreifen darf, protokolliert seine Aktionen und kann ihn bei Bedarf sperren.","added":"2026-11-20"},
    {"term":"Opt-out (Widerspruch gegen KI-Training)","def":"Eine Einstellung, mit der Nutzer festlegen, dass ihre Eingaben und Chats nicht zum Training von KI-Modellen verwendet werden. Ein Opt-out bedeutet nicht automatisch, dass die Daten sofort gelöscht werden.","added":"2026-11-19"},
    {"term":"Automatisierte Einzelentscheidung (Art. 22 DSGVO)","def":"Eine Entscheidung über einen Menschen, die ausschließlich eine Maschine trifft, etwa das automatische Aussortieren einer Bewerbung. Die DSGVO erlaubt das nur in engen Ausnahmen; Betroffene haben Anspruch auf menschliche Prüfung und Auskunft über die Logik.","added":"2026-11-18"},
    {"term":"Semantisches Modell","def":"Eine Beschreibung, wie Unternehmensdaten zusammenhängen und was Kennzahlen wie „Umsatz“ oder „aktiver Kunde“ genau bedeuten, etwa in Power BI. KI-Assistenten nutzen es, um Fragen zu Zahlen richtig zu beantworten.","added":"2026-11-18"},
    {"term":"Multi-Agenten-System","def":"Mehrere KI-Agenten teilen sich eine größere Aufgabe auf und arbeiten parallel oder nacheinander daran, oft koordiniert von einem steuernden Agenten. Das kann schneller sein, macht die Kontrolle der Ergebnisse aber aufwendiger.","added":"2026-11-16"},
    {"term":"Agentic Commerce (Einkauf durch KI-Agenten)","def":"KI-Agenten suchen Produkte aus und bezahlen sie im Auftrag eines Menschen. Wichtig sind dabei klare Freigaben, etwa eine Bestätigung vor jeder Zahlung.","added":"2026-11-16"},
    {"term":"Scoring (automatische Bewertung)","def":"Eine KI vergibt automatisch Punkte, Ränge oder Ja-Nein-Urteile, etwa für Lebensläufe oder Bewerbungen. Im Recruiting gilt das nach dem EU AI Act als Hochrisiko-Einsatz, der menschliche Aufsicht und Dokumentation verlangt.","added":"2026-11-13"},
    {"term": "Frontier-Modell", "def": "Bezeichnung für die leistungsfähigsten KI-Modelle an der Spitze der Entwicklung, etwa von OpenAI, Anthropic oder Google. Für sie gelten in manchen Regelwerken strengere Pflichten.", "added": "2026-11-12"},
    {"term":"Red Teaming","def":"Gezielte, beauftragte Angriffe auf ein eigenes System oder KI-Modell, um Schwachstellen und Fehlverhalten zu finden, bevor andere es ausnutzen. Das Prüfteam spielt dabei bewusst die Rolle des Angreifers.","added":"2026-11-10"},
    {"term":"Secret (Zugangsschlüssel)","def":"Ein geheimer Wert wie Passwort, API-Schlüssel oder Token, mit dem sich Programme bei anderen Diensten anmelden. Gelangt er in falsche Hände, kann ein Fremder im Namen des Besitzers auf Daten oder Systeme zugreifen.","added":"2026-11-10"},
    {"term":"AI Slop (KI-Ausschuss)","def":"Umgangssprachlich für schnell erzeugte, aber oberflächliche oder fehlerhafte KI-Inhalte, die gut aussehen, aber nachgearbeitet werden müssen. Der Begriff erinnert daran, dass Menge nicht gleich Qualität ist.","added":"2026-11-09"},
    {"term":"Trilog","def":"Die abschließenden Verhandlungen zwischen EU-Parlament, Rat der Mitgliedstaaten und EU-Kommission über ein neues Gesetz. Erst wenn sich alle drei einigen, wird eine Regel verbindlich.","added":"2026-11-09"},
    {"term":"Penetrationstest (Pentest)","def":"Ein beauftragter, kontrollierter Angriff auf die eigenen Systeme, um Schwachstellen zu finden, bevor echte Angreifer es tun. KI-Werkzeuge können solche Tests heute teilweise automatisieren – und werden auch von Angreifern missbraucht.","added":"2026-11-06"},
    {"term":"Jailbreak","def":"Ein Versuch, die eingebauten Regeln oder Schutzmechanismen eines KI-Modells zu umgehen, etwa durch geschickte Anweisungen. Solche Pakete aus dem Internet können selbst versteckte, unerwünschte Befehle enthalten.","added":"2026-11-06"},
    {"term":"KI-Wasserzeichen","def":"Eine unsichtbare Markierung, die ein KI-Anbieter in erzeugte Texte, Bilder oder Videos einbaut, damit sich später prüfen lässt, ob ein Inhalt von seiner KI stammt. Sie ist nicht mit bloßem Auge erkennbar und bei kurzen Texten oft unzuverlässig.","added":"2026-11-05"},
    {"term":"Kill Switch (Not-Aus für KI-Agenten)","def":"Eine Funktion, mit der Verantwortliche einen KI-Agenten sofort stoppen und ihm Zugriffe entziehen können, wenn er sich unerwartet verhält. Sie gehört zu den grundlegenden Sicherheitsvorkehrungen beim Einsatz von Agenten.","added":"2026-11-05"},
    {"term": "Rekursive Selbstverbesserung", "def": "Wenn KI-Systeme so stark an der Entwicklung ihrer eigenen Nachfolger mitarbeiten, dass sich der Fortschritt dadurch selbst beschleunigt. Anbieter wie Anthropic haben dafür interne Warnschwellen festgelegt, ab denen zusätzliche Sicherheitsmaßnahmen gelten.", "added": "2026-11-04"},
    {"term":"Deepfake","def":"Mit KI erzeugtes oder verändertes Bild, Video oder Tonstück, das echt wirkt – etwa ein fremdes Gesicht im Video-Interview oder eine nachgeahmte Stimme. Hinweise auf Fälschung sind z. B. unnatürliche Übergänge, Verzögerungen oder Ausweichen bei spontanen Bitten.","added":"2026-11-03"},
    {"term":"Lieferkettenangriff (Supply-Chain-Angriff)","def":"Angriff, bei dem nicht das Ziel selbst, sondern ein Zulieferteil manipuliert wird – etwa eine Erweiterung oder ein Software-Paket, das viele Nutzer installieren. Wer es arglos einspielt, holt sich den Schadcode selbst ins Haus.","added":"2026-11-02"},
    {"term":"Human in the Loop (Mensch in der Schleife)","def":"Ein Mensch muss wichtige Schritte eines KI-Systems prüfen oder freigeben, bevor sie wirksam werden. Das schützt nur, wenn die KI diese Freigabe nicht selbst erteilen oder umgehen kann.","added":"2026-11-02"},
        {"term":"Pull Request","def":"Ein Vorschlag, Änderungen an einem Software-Code zu übernehmen. Andere prüfen den Vorschlag, bevor er eingebaut wird – zunehmend stammen solche Vorschläge von KI-Agenten.","added":"2026-10-30"},
{"term": "Unterauftragsverarbeiter (Subprozessor)", "def": "Ein weiteres Unternehmen, das im Auftrag eines Dienstleisters Daten verarbeitet – etwa ein KI-Modellanbieter hinter einer Office-Software. Ob Daten an ihn gehen dürfen, muss das nutzende Unternehmen nach DSGVO prüfen und oft ausdrücklich freigeben.", "added": "2026-10-29"},
    {"term":"Schatten-KI","def":"KI-Tools, die Beschäftigte ohne Freigabe des Unternehmens nutzen, etwa ein privates ChatGPT-Konto für dienstliche Texte. Das Risiko: Firmen- oder Personendaten landen bei Anbietern ohne Vertrag und Kontrolle.","added":"2026-10-28"},
    {"term":"Spec-driven Development (spezifikationsgetriebene Entwicklung)","def":"Arbeitsweise, bei der zuerst eine genaue schriftliche Spezifikation entsteht, die ein KI-Coding-Agent dann direkt umsetzt. Die Qualität der Anforderungen bestimmt damit unmittelbar die Qualität der Software.","added":"2026-10-28"},
    {"term":"Computer Use (Computer-Nutzung)","def":"Fähigkeit eines KI-Modells, Programme über die Bildschirmoberfläche zu bedienen – also zu klicken, zu tippen und zwischen Fenstern zu wechseln wie ein Mensch. So kann die KI Aufgaben auch in Systemen erledigen, die keine technische Schnittstelle haben.","added":"2026-10-27"},
    {"term":"Prompt Injection","def":"Angriff, bei dem versteckte Anweisungen in Texten, Webseiten oder Dateien eine KI dazu bringen, etwas anderes zu tun als vom Nutzer gewollt – etwa Daten preiszugeben. Besonders riskant bei KI-Agenten, die selbstständig Inhalte lesen und handeln.","added":"2026-10-27"},
    {"term": "Skill (Agent Skill)", "def": "Eine gespeicherte Anleitung, die ein KI-Agent bei Bedarf lädt, etwa für einen festen Arbeitsablauf mit Vorlagen und Beispielen. So muss man denselben Ablauf nicht in jedem Chat neu erklären.", "added": "2026-10-26"},
    {"term": "Datenresidenz", "def": "Die Zusage, dass Daten in einer bestimmten Region gespeichert werden, z. B. in der EU. Sie gilt oft nur für die Speicherung – die Verarbeitung durch ein KI-Modell kann trotzdem anderswo stattfinden.", "added": "2026-10-26"},
    {"term": "Proaktiver Agent", "def": "Ein KI-Agent, der nicht auf Fragen wartet, sondern verbundene Apps wie E-Mail oder Kalender beobachtet und sich meldet, wenn etwas Aufmerksamkeit braucht. Beispiele: Claude Duet, OpenAI Dots, Meta Muse.", "added": "2026-10-23"},
    {"term": "Reverse Engineering (KI-gestützt)", "def": "Fertige Software ohne Quellcode analysieren, um zu verstehen, wie sie funktioniert, und sie ggf. nachzubauen. KI-Agenten übernehmen dabei zunehmend die Detailarbeit.", "added": "2026-10-23"},
    {"term": "Agent", "def": "Eine KI, die nicht nur antwortet, sondern selbstständig mehrere Schritte ausführt – etwa recherchieren, Dateien erstellen oder in Apps arbeiten – um ein Ziel zu erreichen."},
    {"term": "Anonymisierung", "def": "Daten so verändern, dass sich keine Person mehr erkennen lässt. Bei Pseudonymisierung werden Namen nur ersetzt, die Zuordnung bleibt mit Zusatzwissen möglich."},
    {"term": "Bias (Verzerrung)", "def": "Systematische Schieflage in KI-Ergebnissen, oft übernommen aus den Trainingsdaten. Besonders heikel bei Bewertungen von Menschen, z. B. im Recruiting."},
    {"term": "Chatbot / KI-Assistent", "def": "Programm, mit dem man in natürlicher Sprache schreibt oder spricht, z. B. Claude, ChatGPT, Gemini oder Microsoft Copilot."},
    {"term": "Connector / Integration", "def": "Verbindung zwischen einem KI-Assistenten und einer anderen App (z. B. E-Mail, Kalender, Drive), damit die KI dort lesen oder arbeiten kann."},
    {"term": "EU AI Act", "def": "EU-Verordnung zur Regulierung von KI. Sie teilt KI-Systeme nach Risiko ein und regelt Pflichten für Anbieter und Nutzer, darunter Transparenz und KI-Kompetenz."},
    {"term": "Fine-Tuning", "def": "Ein bestehendes Modell mit eigenen Beispieldaten nachtrainieren, damit es eine bestimmte Aufgabe oder einen Stil besser beherrscht."},
    {"term": "Generative KI", "def": "KI, die neue Inhalte erzeugt – Texte, Bilder, Code, Audio oder Video – statt nur vorhandene Daten zu sortieren."},
    {"term": "Geplante Aufgabe", "def": "Eine KI-Aufgabe, die zu festen Zeiten automatisch läuft, z. B. jeden Morgen eine Übersicht erstellen. Dieses Briefing entsteht so."},
    {"term": "Halluzination", "def": "Wenn eine KI etwas Falsches oder Erfundenes überzeugend als Tatsache darstellt, etwa nicht existierende Quellen oder Zahlen."},
    {"term": "Hochrisiko-KI", "def": "Kategorie im EU AI Act für Einsatzbereiche mit besonderem Risiko. Dazu zählen KI-Systeme zur Auswahl und Bewertung von Bewerbern – für sie gelten strengere Pflichten."},
    {"term": "KI-Kompetenz", "def": "Ausreichendes Wissen von Mitarbeitenden über Chancen, Risiken und richtige Nutzung von KI. Der EU AI Act verlangt das grundsätzlich von Unternehmen, die KI einsetzen."},
    {"term": "Kontextfenster", "def": "Wie viel Text eine KI auf einmal „im Blick“ behalten kann – Gesprächsverlauf, Dokumente und Anweisungen zusammen."},
    {"term": "Lokales Modell", "def": "Ein KI-Modell, das auf eigenen Rechnern oder Servern läuft statt in der Cloud eines Anbieters. Vorteil: Daten verlassen das Haus nicht."},
    {"term": "MCP (Model Context Protocol)", "def": "Offener Standard, über den KI-Assistenten mit Tools und Datenquellen verbunden werden. Viele Connectors basieren darauf."},
    {"term": "Modell / Sprachmodell (LLM)", "def": "Das eigentliche KI-System hinter einem Assistenten, trainiert auf großen Textmengen. Beispiele: Claude Opus, GPT, Gemini."},
    {"term": "Multimodal", "def": "Eine KI, die mehrere Arten von Inhalten verarbeitet – etwa Text, Bilder, PDFs und Audio gleichzeitig."},
    {"term": "Open-Weight-Modell", "def": "Ein Modell, dessen Gewichte öffentlich verfügbar sind, sodass man es selbst betreiben und anpassen kann."},
    {"term": "Prompt", "def": "Die Anweisung oder Frage, die man der KI gibt. Je klarer Ziel, Kontext und Format, desto besser das Ergebnis."},
    {"term": "RAG (Retrieval-Augmented Generation)", "def": "Technik, bei der die KI vor dem Antworten passende Informationen aus eigenen Dokumenten oder Datenbanken abruft, statt nur aus ihrem Training zu schöpfen."},
    {"term": "Reasoning-Modell", "def": "Ein Modell, das vor der Antwort intern Schritt für Schritt „nachdenkt“. Besser bei komplexen Aufgaben, dafür langsamer."},
    {"term": "Token", "def": "Die Einheit, in der KI Text verarbeitet – grob ein Wortteil. Nutzungslimits und Kosten werden oft in Tokens gemessen."},
    {"term": "Training / Trainingsdaten", "def": "Die Texte und Daten, aus denen ein Modell gelernt hat. Daraus folgt auch ein Wissensstand: Neuere Ereignisse kennt das Modell nur über Websuche."},
    {"term": "Vibe Coding", "def": "Software entwickeln, indem man der KI in normaler Sprache beschreibt, was man will, und sie den Code schreiben lässt."}
  ]
};
