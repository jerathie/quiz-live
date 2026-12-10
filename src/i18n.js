/* ---------- teacher interface in German ----------
   The app is written in English. When the interface language is German, every text the
   teacher sees is swapped for its German version as it appears on screen (see I18N below).
   On the projector (.stage) the quiz's own language decides, so students never see a mix.
   Anything inside [translate=no] (quiz content: titles, questions, answers) is never touched. */
const DE={
// library
'Quick start':'Kurzanleitung','Settings':'Einstellungen','Results':'Ergebnisse','Import':'Importieren','+ New quiz':'+ Neues Quiz',
'Play':'Spielen','▶ Play':'▶ Spielen','Demo':'Demo','▶ Demo':'▶ Demo','Play live':'Live spielen','Edit':'Bearbeiten','Duplicate':'Duplizieren','Export':'Exportieren','Delete':'Löschen',
'Try it with simulated students — no server needed':'Mit simulierten Schüler*innen ausprobieren – ohne Server','Simulated students — no server needed':'Simulierte Schüler*innen – ohne Server',
'Needs your game server (Settings)':'Braucht deinen Spielserver (Einstellungen)',
'Quizzes are saved in this browser.':'Quizze werden in diesem Browser gespeichert.','Quizzes are saved in this browser — use Export to keep copies as files.':'Quizze werden in diesem Browser gespeichert – mit „Exportieren“ sicherst du Kopien als Dateien.',
'Save quizzes in a folder on this laptop…':'Quizze in einem Ordner auf diesem Laptop speichern …',
'Choose your Quiz Live folder (or any folder). A “Quiz Library” folder is created inside it, and every quiz is saved there as a file.':'Wähle deinen Quiz-Live-Ordner (oder einen beliebigen Ordner). Darin entsteht ein Ordner „Quiz Library“, in dem jedes Quiz als Datei gespeichert wird.',
'Quizzes are saved in your folder':'Quizze werden in deinem Ordner gespeichert:','— any quiz file (.json) you put there shows up here.':'– jede Quiz-Datei (.json), die du dort ablegst, erscheint hier.',
'Reload the folder':'Ordner neu laden','Change folder':'Ordner wechseln','Use browser storage':'Browserspeicher verwenden','Your quiz folder':'Dein Quiz-Ordner','needs permission again.':'braucht wieder deine Erlaubnis.','Open folder':'Ordner öffnen',
'No game server set yet — open Settings.':'Noch kein Spielserver eingetragen – öffne die Einstellungen.','Game server':'Spielserver',
'No quizzes yet. Create one, import a Quiz Live / Quiz Board file — or':'Noch keine Quizze. Erstelle eines, importiere eine Quiz-Live- oder Quiz-Board-Datei – oder','Add the sample quiz':'füge das Beispiel-Quiz hinzu',
'Resume ▸':'Fortsetzen ▸','End game':'Spiel beenden','Game in progress ·':'Laufendes Spiel ·',
'Tip: in Chrome/Edge, “Save quizzes in a folder on this laptop…” lets you pick e.g. your Quiz Live folder – a “Quiz Library” folder is created inside, every quiz is saved there as a file, and new files in it show up automatically.':'Tipp: In Chrome/Edge kannst du mit „Quizze in einem Ordner auf diesem Laptop speichern …“ z. B. deinen Quiz-Live-Ordner wählen – darin entsteht ein Ordner „Quiz Library“, jedes Quiz wird dort als Datei gespeichert, und neue Dateien darin erscheinen automatisch.',
// folders & search
'Folders':'Ordner','All quizzes':'Alle Quizze','+ New folder':'+ Neuer Ordner','+ Subfolder':'+ Unterordner','New folder':'Neuer Ordner','Rename':'Umbenennen','Rename folder':'Ordner umbenennen','Delete folder':'Ordner löschen','Create':'Anlegen','Name':'Name','Move':'Verschieben','Move…':'Verschieben …',
'Folders keep quizzes apart — e.g. Englisch › 9e, Kunst › Q1.':'Ordner halten Quizze auseinander – z. B. Englisch › 9e, Kunst › Q1.','Drag a quiz onto a folder to move it.':'Ziehe ein Quiz auf einen Ordner, um es zu verschieben.',
'Tip: “Englisch/9e” creates a folder inside a folder.':'Tipp: „Englisch/9e“ legt einen Ordner in einem Ordner an.','Search titles, questions and answers…':'Titel, Fragen und Antworten durchsuchen …','Sort':'Sortieren','Recently edited':'Zuletzt bearbeitet','Title A–Z':'Titel A–Z',
'No quizzes in this folder yet.':'In diesem Ordner sind noch keine Quizze.','+ New quiz here':'+ Neues Quiz hier','All quizzes (no folder)':'Alle Quizze (kein Ordner)','…or a new folder':'… oder ein neuer Ordner','e.g. Englisch/9e':'z. B. Englisch/9e',
'Already in this folder':'Liegt schon in diesem Ordner','Already in All quizzes':'Liegt schon unter „Alle Quizze“','Moved to All quizzes':'Nach „Alle Quizze“ verschoben','Could not move that quiz':'Das Quiz konnte nicht verschoben werden','The folder could not be deleted — it may contain other files':'Der Ordner konnte nicht gelöscht werden – vielleicht liegen andere Dateien darin',
// import
'Paste JSON — a Quiz Live quiz, or Quiz Board sets':'JSON einfügen – ein Quiz-Live-Quiz oder Quiz-Board-Sets','…or choose quiz files (.json / Quiz Board .html) — several at once work, or just drag them into the window':'… oder Quiz-Dateien wählen (.json / Quiz-Board-.html) – auch mehrere auf einmal, oder einfach ins Fenster ziehen',
'Make a quiz with AI:':'Quiz mit KI erstellen:','Copy AI instructions':'KI-Anleitung kopieren','— paste them into Copilot, ChatGPT etc., add your topic, and paste the answer above.':'– in Copilot, ChatGPT o. Ä. einfügen, Thema dazuschreiben und die Antwort oben einfügen.',
'Choose…':'Auswählen …','Files':'Dateien','With AI':'Mit KI','Cancel':'Abbrechen','Close':'Schließen','Done':'Fertig','Save':'Speichern','Back':'Zurück','Use':'Übernehmen','Copy':'Kopieren','Change':'Ändern','Reset':'Zurücksetzen','Hide':'Ausblenden','Remove':'Entfernen','Yes':'Ja','Got it':'Verstanden','⇩ Download':'⇩ Herunterladen',
// settings
'Game server address (your Cloudflare Worker)':'Adresse des Spielservers (dein Cloudflare Worker)','Students join at this address. Quizzes are never stored there — only the game that is running.':'Unter dieser Adresse treten die Schüler*innen bei. Quizze werden dort nie gespeichert – nur das laufende Spiel.',
'Test connection':'Verbindung testen','Staff code (only if the server owner set one)':'Kollegiums-Code (nur falls die Betreiberin / der Betreiber einen festgelegt hat)','Staff code / Kollegiums-Code':'Kollegiums-Code',
'This game server is for staff only. Enter the code you got from the colleague who runs it.':'Dieser Spielserver ist nur für Lehrkräfte. Gib den Code ein, den du von der Kollegin / dem Kollegen bekommen hast, der ihn betreibt.',
'Sounds':'Töne','Volume':'Lautstärke','Music volume':'Musik-Lautstärke','Background music (lobby, questions, podium)':'Hintergrundmusik (Lobby, Fragen, Siegerehrung)',
'Sounds play only on this computer. Replace any of them with your own clip (MP3, WAV or OGG) — it is saved in this browser. Defaults: game-show sounds and music from Mixkit and Pixabay, answer pop from Kenney (CC0).':'Töne laufen nur auf diesem Computer. Jeden kannst du durch einen eigenen Clip ersetzen (MP3, WAV oder OGG) – er wird in diesem Browser gespeichert. Standard: Gameshow-Töne und Musik von Mixkit und Pixabay, Antwort-Plopp von Kenney (CC0).',
'Player joins the lobby':'Spieler*in tritt der Lobby bei','An answer comes in':'Eine Antwort kommt an','Last 5 seconds (tick)':'Letzte 5 Sekunden (Ticken)','Time’s up':'Zeit abgelaufen','Answers revealed':'Antworten aufgedeckt','Scoreboard appears':'Punktestand erscheint','New round starts':'Neue Runde beginnt','Class vote starts':'Klassenabstimmung beginnt','Winner / podium':'Sieger*innen / Siegerpodest',
'Lobby music (loops)':'Lobby-Musik (Schleife)','Thinking music — classic & double rounds (loops)':'Denkmusik – klassische und doppelte Runden (Schleife)','Thinking music — calm: think rounds, sketches, team tasks (loops)':'Denkmusik – ruhig: Denkrunden, Skizzen, Teamaufgaben (Schleife)','Podium music after the fanfare (loops)':'Musik auf dem Siegerpodest nach der Fanfare (Schleife)','Default':'Standard',
'Interface language':'Sprache der Oberfläche','Game intro (title card)':'Spielbeginn (Titelkarte)',
// results
'Every live game is saved here automatically (last 40). The file opens in Excel: name, % correct (rounded down), grade, game points and % per question.':'Jedes Live-Spiel wird hier automatisch gespeichert (die letzten 40). Die Datei öffnet sich in Excel: Name, % richtig (abgerundet), Note, Spielpunkte und % pro Frage.',
'No games yet.':'Noch keine Spiele.','Grade column':'Notenspalte','none — % only':'keine – nur %','⇩ Results':'⇩ Ergebnisse',
'Download the results as a table (Excel) — also saved under Library → Results':'Ergebnisse als Tabelle (Excel) herunterladen – auch gespeichert unter Bibliothek → Ergebnisse',
// setup
'Game mode':'Spielform','Solo':'Einzeln','Teams':'Teams','Teams — own devices':'Teams – eigene Geräte','Teams — one device per team':'Teams – ein Gerät pro Team',
'Everyone plays for themselves.':'Alle spielen für sich.','Each student answers on their own phone; the team score is the average per member, plus a bonus when the whole team is right.':'Alle antworten auf dem eigenen Handy; die Teampunkte sind der Durchschnitt pro Mitglied, plus Bonus, wenn das ganze Team richtig liegt.',
'Each team shares one phone, tablet or laptop and answers together.':'Jedes Team teilt sich ein Handy, Tablet oder Laptop und antwortet gemeinsam.',
'Who decides the teams?':'Wer bestimmt die Teams?','Students choose their team when joining':'Die Schüler*innen wählen ihr Team beim Beitreten','Random and balanced (you can still move players)':'Zufällig und ausgeglichen (du kannst trotzdem umsetzen)',
'+ Team':'+ Team','Remove team':'Team entfernen','Change icon':'Symbol ändern','Click an icon to change it.':'Klicke ein Symbol an, um es zu ändern.',
'Teams choose their own name and symbol (any member can change it in the lobby)':'Teams wählen Namen und Symbol selbst (jedes Mitglied kann sie in der Lobby ändern)','Teams choose their own name and symbol':'Teams wählen Namen und Symbol selbst',
'Scoreboard':'Punktestand','After every question':'Nach jeder Frage','Only at the end of each round (faster)':'Nur am Ende jeder Runde (schneller)',
'Close a question as soon as everyone has answered':'Frage schließen, sobald alle geantwortet haben','Show the question on phones too':'Frage auch auf den Handys zeigen',
'Title cards for the game and each round':'Titelkarten für das Spiel und jede Runde','Shuffle the answers (new order every game; true/false stays as it is)':'Antworten mischen (neue Reihenfolge in jedem Spiel; richtig/falsch bleibt, wie es ist)',
'Open the lobby':'Lobby öffnen','Open the lobby ▸':'Lobby öffnen ▸','Simulated students':'Simulierte Schüler*innen','Ready to play':'Bereit zum Spielen',
'Start the demo instead':'Stattdessen die Demo starten','A live game needs your Cloudflare game server (Settings). Inside Claude’s page viewer only the':'Ein Live-Spiel braucht deinen Cloudflare-Spielserver (Einstellungen). In Claudes Seitenansicht funktioniert nur die',
'works — it runs without a server, with simulated students and a phone preview.':'– sie läuft ohne Server, mit simulierten Schüler*innen und Handy-Vorschau.',
'Set the game server address in Settings first.':'Trage zuerst in den Einstellungen die Adresse des Spielservers ein.',
// game controls (projector follows the quiz language)
'Start ▸':'Start ▸','Let’s play ▸':'Los geht’s ▸','Next ▸':'Weiter ▸','Scores ▸':'Punktestand ▸','Close ▸':'Schließen ▸','↶ Back':'↶ Zurück','End game & close room':'Spiel beenden und Raum schließen',
'Scan the code or open the address and type the PIN.':'Code scannen oder die Adresse öffnen und den PIN eingeben.','Each team joins on one device.':'Jedes Team tritt mit einem Gerät bei.',
'Click a name to move it to the next team.':'Klicke auf einen Namen, um ihn ins nächste Team zu verschieben.','Shuffle teams':'Teams mischen',
'Click a sketch to mark it as good.':'Klicke eine Skizze an, um sie als gelungen zu markieren.','Click an answer to mark it as good.':'Klicke eine Antwort an, um sie als gelungen zu markieren.','Click an answer to change it: ✓ → ✗ → ½.':'Klicke eine Antwort an, um sie zu ändern: ✓ → ✗ → ½.',
'Score each player: ✗ / ½ / ✓':'Bewerte jede*n: ✗ / ½ / ✓','Score each team: ✗ / ½ / ✓':'Bewerte jedes Team: ✗ / ½ / ✓',
'Nothing is sent to the internet.':'Nichts wird ins Internet geschickt.','You can also play along in the phone preview.':'Du kannst in der Handy-Vorschau auch selbst mitspielen.','Join yourself in the':'Spiel selbst mit in der','phone preview':'Handy-Vorschau','Phone preview':'Handy-Vorschau',
'⤢ Exit full screen':'⤢ Vollbild beenden','Teacher view':'Lehreransicht','Opens a second window for your laptop: the projector screen plus the answers':'Öffnet ein zweites Fenster für deinen Laptop: das Beamerbild plus die Lösungen','Allow pop-ups for this page to open the teacher view':'Erlaube Pop-ups für diese Seite, um die Lehreransicht zu öffnen','This browser cannot open a teacher view':'Dieser Browser kann keine Lehreransicht öffnen','Full screen (F)':'Vollbild (F)','Pause (Space)':'Pause (Leertaste)','Library':'Bibliothek','The game room has closed':'Der Spielraum wurde geschlossen',
'Reveal':'Aufdecken','Show answer':'Antwort zeigen','Skip':'Überspringen','Hide correct':'Richtige ausblenden','Show correct':'Richtige zeigen',
// editor
'Copy format guide':'Format-Anleitung kopieren','Copy JSON':'JSON kopieren','Save & play ▸':'Speichern und spielen ▸','Quiz outline':'Quiz-Übersicht',
'⚙ Quiz settings':'⚙ Quiz-Einstellungen','Quiz settings':'Quiz-Einstellungen','Title, language, title image':'Titel, Sprache, Titelbild','Title':'Titel','Subtitle (optional)':'Untertitel (optional)',
'Language on screen and phones':'Sprache auf Leinwand und Handys','English':'Englisch','Deutsch':'Deutsch','Title image (optional)':'Titelbild (optional)','🖼 Add title image':'🖼 Titelbild hinzufügen','Shown on the big screen when the quiz starts.':'Erscheint auf der Leinwand, wenn das Quiz beginnt.',
'Also show the question on phones':'Frage auch auf den Handys zeigen','Text answers always appear on phones; pictures only on the big screen.':'Antworttexte erscheinen immer auf den Handys, Bilder nur auf der Leinwand.',
'+ Question':'+ Frage','+ Round':'+ Runde','+ new round':'+ neue Runde','Click to edit · drag to reorder · ↑ ↓ keys jump between questions':'Klicken zum Bearbeiten · ziehen zum Umsortieren · Pfeiltasten ↑ ↓ springen zwischen den Fragen',
'Round name / topic':'Name / Thema der Runde','Game style':'Spielweise','Timer (s, 0 = off)':'Timer (s, 0 = aus)','Timer (s)':'Timer (s)','Colour':'Farbe','↑ Move round':'↑ Runde verschieben','Move up':'Nach oben','Move down':'Nach unten','Up':'Hoch','Down':'Runter','Remove round':'Runde entfernen',
'Classic — speed counts':'Klassisch – Tempo zählt','Think — no speed bonus':'Nachdenken – kein Tempo-Bonus','Double points (speed counts)':'Doppelte Punkte (Tempo zählt)','Consensus — teams must agree (team mode)':'Konsens – das Team muss sich einigen (Teammodus)','Buzzer — first to buzz answers out loud':'Buzzer – wer zuerst buzzert, antwortet laut','Wager — bet points before each question':'Wetten – vor jeder Frage Punkte setzen',
'Add a question to this round':'Frage zu dieser Runde hinzufügen','+ Add a question to this round':'+ Frage zu dieser Runde hinzufügen','Questions':'Fragen','Creative':'Kreativ','Team tasks':'Teamaufgaben','From a word list':'Aus einer Wortliste',
'Consensus, buzzer and wager are round styles (above). Jigsaw clues and “uncover the picture” are under “More options” in a question.':'Konsens, Buzzer und Wetten sind Spielweisen der Runde (oben). Puzzle-Hinweise und „Bild aufdecken“ findest du in einer Frage unter „Weitere Optionen“.',
'Multiple choice':'Multiple Choice','2–6 answers, one or more correct':'2–6 Antworten, eine oder mehrere richtig','True / false':'Richtig / falsch','Two answers':'Zwei Antworten','Typed answer':'Getippte Antwort','Students type a word or phrase':'Die Schüler*innen tippen ein Wort oder eine Wendung',
'Gap fill':'Lückentext','A text with gaps':'Ein Text mit Lücken','Error hunt':'Fehlersuche','Error hunt (tap the mistake)':'Fehlersuche (Fehler antippen)','Tap the mistake in a sentence':'Den Fehler im Satz antippen',
'Number':'Zahl','Number / estimate':'Zahl / Schätzung','Estimate — close answers score too':'Schätzen – knappe Antworten punkten auch','Put in order':'Reihenfolge','Sort items into the right order':'Elemente in die richtige Reihenfolge bringen',
'Match pairs':'Paare zuordnen','Words and meanings, pictures …':'Wörter und Bedeutungen, Bilder …','Tap the image':'Bild antippen','Find the right spot in a picture':'Die richtige Stelle im Bild finden',
'Open answer':'Offene Antwort','Open answer (you judge)':'Offene Antwort (du bewertest)','Free answer — you judge':'Freie Antwort – du bewertest','Best argument':'Bestes Argument','Best argument (write + class vote)':'Bestes Argument (schreiben + Klassenabstimmung)','Answers, then a class vote':'Antworten, dann Klassenabstimmung',
'Sketch':'Skizze','Sketch on the phone':'Skizze auf dem Handy','Draw, then vote':'Zeichnen, dann abstimmen','Poll / word cloud':'Umfrage / Wortwolke','Poll / word cloud (no points)':'Umfrage / Wortwolke (ohne Punkte)','Opinions, no right answer':'Meinungen, keine richtige Antwort',
'Vocab race':'Vokabel-Rennen','Vocab race (Quizlet Live style)':'Vokabel-Rennen (wie Quizlet Live)','Quizlet-Live style, cards spread across phones':'Wie Quizlet Live, Karten über die Handys verteilt',
'Team list':'Teamliste','Team list (everyone adds)':'Teamliste (alle ergänzen)','Collect as many as you can':'So viele wie möglich sammeln','Relay':'Staffel','Relay (each member answers a part)':'Staffel (jedes Mitglied beantwortet einen Teil)','Each member answers one part':'Jedes Mitglied beantwortet einen Teil',
'Live task with roles':'Live-Aufgabe mit Rollen','Live task with roles (you score)':'Live-Aufgabe mit Rollen (du bewertest)','Roles on each phone':'Rollen auf jedem Handy',
'Import Quizlet set…':'Quizlet-Set importieren …','Vocab race + match questions':'Vokabel-Rennen + Zuordnungsfragen','Import a Quizlet set':'Ein Quizlet-Set importieren',
'◂ Previous':'◂ Zurück','Question type':'Fragetyp','Question':'Frage','Points':'Punkte','More options':'Weitere Optionen','Copy to…':'Kopieren nach …','Copy this question into another quiz or round':'Diese Frage in ein anderes Quiz oder eine andere Runde kopieren',
'Teacher note (shown with the answer, optional)':'Notiz für dich (erscheint mit der Antwort, optional)','Note:':'Notiz:','🖼 Picture':'🖼 Bild','♪ Audio clip':'♪ Audioclip','🎵 Add a song (search)':'🎵 Song hinzufügen (Suche)','Remove picture':'Bild entfernen','Remove audio':'Audio entfernen',
'Answers — click':'Antworten – klicke','to mark the correct one':'an, um die richtige zu markieren','Mark as the correct answer':'Als richtige Antwort markieren','This answer is correct':'Diese Antwort ist richtig','Several answers can be correct':'Mehrere Antworten können richtig sein',
'+ Option':'+ Antwort','Remove option':'Antwort entfernen','Option A':'Antwort A','Option B':'Antwort B','Option C':'Antwort C','Option D':'Antwort D','Option E':'Antwort E','Option F':'Antwort F','Caption (optional)':'Beschriftung (optional)','Picture as answer':'Bild als Antwort','True ✓':'Richtig ✓','True':'Richtig','False':'Falsch',
'Accepted answers — one per line':'Akzeptierte Antworten – eine pro Zeile','Exact spelling only':'Nur exakte Schreibweise','Exact spelling only (otherwise small typos still count)':'Nur exakte Schreibweise (sonst zählen kleine Tippfehler trotzdem)',
'Text with gaps —':'Text mit Lücken –','[answer]':'[Antwort]','[answer/variant]':'[Antwort/Variante]','answer / variant':'Antwort / Variante','{right|wrong|wrong}':'{richtig|falsch|falsch}','for a dropdown (first option is correct, phones shuffle)':'für eine Auswahlliste (erste Option ist richtig, die Handys mischen)','to type,':'zum Tippen,','or':'oder',
'Sentence — put the mistake(s) between *asterisks*, e.g. I *am wanting* to …':'Satz – den Fehler / die Fehler zwischen *Sternchen* setzen, z. B. I *am wanting* to …','Correct version (shown when you reveal)':'Richtige Fassung (erscheint beim Aufdecken)',
'Correct number':'Richtige Zahl','Unit (optional)':'Einheit (optional)','Full points within ±':'Volle Punkte innerhalb ±','Some points up to ±':'Teilpunkte bis ±',
'Items in the CORRECT order — one per line (2–8). Phones get them shuffled.':'Elemente in der RICHTIGEN Reihenfolge – eines pro Zeile (2–8). Die Handys bekommen sie gemischt.',
'Pairs — left side and its match (2–6). Phones get the right side shuffled.':'Paare – linke Seite und ihr Gegenstück (2–6). Die Handys bekommen die rechte Seite gemischt.','+ Pair':'+ Paar',
'Add a picture first (🖼 Picture) — then click on it to mark the correct spot.':'Füge zuerst ein Bild hinzu (🖼 Bild) – klicke dann darauf, um die richtige Stelle zu markieren.','Click the picture where the correct spot is':'Klicke im Bild auf die richtige Stelle','Size of the correct area':'Größe des richtigen Bereichs',
'Full points inside the circle, some points close to it. Phones get a smaller copy of the picture.':'Volle Punkte im Kreis, Teilpunkte knapp daneben. Die Handys bekommen eine kleinere Kopie des Bildes.',
'What counts as correct (shown when you reveal)':'Was als richtig zählt (erscheint beim Aufdecken)','What counts (criteria, shown when you reveal)':'Was zählt (Kriterien, erscheinen beim Aufdecken)','What makes a strong answer (optional, shown when you reveal)':'Was eine starke Antwort ausmacht (optional, erscheint beim Aufdecken)','What to look for (optional, shown when you reveal)':'Worauf du achtest (optional, erscheint beim Aufdecken)',
'Everyone writes one short answer (max. 200 characters). The answers appear numbered on screen; start a class vote and the top 3 are shown with their authors.':'Alle schreiben eine kurze Antwort (max. 200 Zeichen). Die Antworten erscheinen nummeriert auf der Leinwand; starte eine Klassenabstimmung, dann werden die besten 3 mit Namen gezeigt.',
'Students draw on their phone. You can mark good sketches, and start a class vote for the best one.':'Die Schüler*innen zeichnen auf dem Handy. Du kannst gelungene Skizzen markieren und eine Klassenabstimmung über die beste starten.',
'Options — one per line (2–6)':'Optionen – eine pro Zeile (2–6)','Word cloud — students type up to 3 words':'Wortwolke – die Schüler*innen tippen bis zu 3 Wörter','No points — great for warm-ups and opinions.':'Keine Punkte – gut zum Einstieg und für Meinungen.',
'Accepted entries — one per line (optional; if empty, everything counts until you reject it)':'Akzeptierte Einträge – einer pro Zeile (optional; wenn leer, zählt alles, bis du es ablehnst)','How many entries for full points?':'Wie viele Einträge für volle Punkte?',
"Team members add entries on their phones and see the team's list grow. Duplicates count once.":'Die Teammitglieder ergänzen Einträge auf ihren Handys und sehen die Liste des Teams wachsen. Doppelte zählen einmal.',
'Parts — each team member gets one (2–8). Accepted answers separated by “/”.':'Teile – jedes Teammitglied bekommt einen (2–8). Akzeptierte Antworten durch „/“ getrennt.','+ Part':'+ Teil',
'Roles — one per line (handed out at random within each team; leave empty for none)':'Rollen – eine pro Zeile (werden im Team zufällig verteilt; leer lassen für keine)','Full-team bonus / team agrees':'Bonus fürs ganze Team / Team ist sich einig',
'Cards — one per line: term ⇥ definition (paste straight from a Quizlet export; “ - ” or “;” work too)':'Karten – eine pro Zeile: Begriff ⇥ Definition (direkt aus einem Quizlet-Export einfügen; „ - “ oder „;“ gehen auch)',
'Term → find the definition / translation':'Begriff → Definition / Übersetzung finden','Definition / translation → find the term':'Definition / Übersetzung → Begriff finden',
'A wrong tap sends the team back to the start (like Quizlet Live). Otherwise: the team is frozen for 3 seconds.':'Ein falscher Tipp schickt das Team zurück an den Start (wie bei Quizlet Live). Sonst: Das Team ist 3 Sekunden gesperrt.',
'Every team member sees the same clue, but the possible answers are spread across the team’s phones — whoever has the right one must tap it, so teams have to talk. Points for every card solved, extra for finishing first, second, third.':'Alle im Team sehen denselben Hinweis, aber die möglichen Antworten sind über die Handys des Teams verteilt – wer die richtige hat, muss sie antippen, also muss das Team reden. Punkte für jede gelöste Karte, extra für Platz eins, zwei und drei.',
'Add at least 4 cards (term, tab, definition — one per line).':'Mindestens 4 Karten hinzufügen (Begriff, Tab, Definition – eine pro Zeile).','The question is empty.':'Die Frage ist leer.',
'Jigsaw clues — one per line. In team games each member gets a different clue on their phone; the team has to share them.':'Puzzle-Hinweise – einer pro Zeile. Im Teamspiel bekommt jedes Mitglied einen anderen Hinweis aufs Handy; das Team muss sie zusammentragen.',
'Uncover the picture gradually while the timer runs (earlier answers score more)':'Bild nach und nach aufdecken, während der Timer läuft (frühere Antworten bringen mehr)','Clue shown on the phones':'Hinweis auf den Handys',
'Full-team bonus (+20 %) when every member is right':'Bonus fürs ganze Team (+20 %), wenn alle richtig liegen','Mix the order':'Reihenfolge mischen',
'Preview':'Vorschau','Big screen, with the answer shown':'Leinwand, mit eingeblendeter Antwort','Title card':'Titelkarte','Round title card':'Titelkarte der Runde','Untitled':'Ohne Titel',
'Close without saving?':'Ohne Speichern schließen?','Discard changes':'Änderungen verwerfen',
// songs
'Song title and artist, e.g. Last Christmas Wham':'Songtitel und Interpret*in, z. B. Last Christmas Wham','Not linked yet: search and pick the right version.':'Noch nicht verknüpft: suchen und die richtige Version wählen.','▶ Test':'▶ Testen',
'Play the part students will hear':'Den Teil abspielen, den die Schüler*innen hören','Start at':'Start bei','Play automatically':'Automatisch abspielen','Link automatically':'Automatisch verknüpfen','Linking…':'Verknüpfe …',
'Picks the top search result — test each with ▶ afterwards.':'Nimmt jeweils das oberste Suchergebnis – teste danach jeden Song mit ▶.',
'Apple’s 30-second preview — often the chorus, so short clips keep it a guessing game. “Play more” on the answer screen plays the rest.':'Apples 30-Sekunden-Vorschau – oft der Refrain, kurze Clips halten es also spannend. „Mehr abspielen“ auf dem Antwortbildschirm spielt den Rest.',
'Play more':'Mehr abspielen',
// copy to / quizlet
'Quiz and round':'Quiz und Runde','This quiz — new round':'Dieses Quiz – neue Runde','a new round':'eine neue Runde','The question stays here too. Pictures and audio are copied with it.':'Die Frage bleibt auch hier. Bilder und Audio werden mitkopiert.',
'Quizlet set':'Quizlet-Set','In Quizlet: ⋯ →':'In Quizlet: ⋯ →','→ Copy text (term and definition separated by a tab). Paste it here — other lists with “ - ” or “;” work too.':'→ Text kopieren (Begriff und Definition durch Tab getrennt). Hier einfügen – andere Listen mit „ - “ oder „;“ gehen auch.',
'Make these questions':'Daraus machen','Put them into':'Einfügen in','Max. cards to use (0 = all)':'Höchstens so viele Karten (0 = alle)',
'— all cards in ONE team task, like Quizlet Live (answers spread across the team’s phones)':'– alle Karten in EINER Teamaufgabe, wie bei Quizlet Live (Antworten über die Handys des Teams verteilt)',
'Multiple choice: term → definition':'Multiple Choice: Begriff → Definition','Multiple choice: definition → term':'Multiple Choice: Definition → Begriff','Typed answer: definition → write the term':'Getippte Antwort: Definition → Begriff schreiben','Typed answers: exact spelling only':'Getippte Antworten: nur exakte Schreibweise',
'Add questions':'Fragen hinzufügen','Accept all':'Alle übernehmen',
// toasts & confirmations
'Saved':'Gespeichert','Copied':'Kopiert','Folder reloaded':'Ordner neu geladen','Could not read the quiz folder':'Der Quiz-Ordner konnte nicht gelesen werden','Could not save that quiz':'Dieses Quiz konnte nicht gespeichert werden',
'Copy added below — you are editing the copy':'Kopie darunter eingefügt – du bearbeitest jetzt die Kopie','Preview could not be played.':'Die Vorschau konnte nicht abgespielt werden.','This song preview could not be loaded.':'Diese Song-Vorschau konnte nicht geladen werden.','All songs linked':'Alle Songs verknüpft',
'The game room no longer exists on the server.':'Der Spielraum existiert auf dem Server nicht mehr.','Demo: the export works in a real game (downloads are blocked in this viewer).':'Demo: Der Export funktioniert im echten Spiel (in dieser Ansicht sind Downloads blockiert).',
'End the game and close the room? Students will be disconnected. (The results stay saved under Results.)':'Spiel beenden und Raum schließen? Die Schüler*innen werden getrennt. (Die Ergebnisse bleiben unter „Ergebnisse“ gespeichert.)',
};
// texts with numbers or names in them
const DE_RX=[
 [/^Game in progress · /,'Laufendes Spiel · '],
 [/\b(\d+) rounds?\b/g,(m,n)=>n+(n==='1'?' Runde':' Runden')],
 [/\b(\d+) questions?\b/g,(m,n)=>n+(n==='1'?' Frage':' Fragen')],
 [/\b(\d+) players?\b/g,(m,n)=>n+(n==='1'?' Spieler*in':' Spieler*innen')],
 [/\b(\d+) cards?\b/g,(m,n)=>n+(n==='1'?' Karte':' Karten')],
 [/^· question (\d+) of (\d+)$/,'· Frage $1 von $2'],
 [/^(\d+) simulated students are joining\.$/,'$1 simulierte Schüler*innen treten bei.'],
 [/^(\d+) gaps? · points per correct gap$/,'$1 Lücke(n) · Punkte pro richtiger Lücke'],
 [/ · teams race through all of them in one go$/,' · die Teams rasen in einem Durchgang durch alle'],
 [/^Round colour (#\w+)$/,'Rundenfarbe $1'],
 [/^Round (\d+)$/,'Runde $1'],
 [/^Team (\d+)$/,'Team $1'],
 [/^Left (\d+)$/,'Links $1'],[/^Match (\d+)$/,'Gegenstück $1'],[/^Part (\d+)$/,'Teil $1'],
 [/^(.*) — drag to move$/,(m,a)=>(DE[a]||a)+' – zum Verschieben ziehen'],[/^(.*) — students answer on their phones$/,(m,a)=>(DE[a]||a)+' – Antworten auf den Handys'],[/^\((.*)\)$/,(m,a)=>DE[a]?'('+DE[a]+')':m],
 [/^⚠ /,'⚠ '],
 [/^(\d+) songs? (?:are|is) not linked yet\.$/,(m,n)=>n+(n==='1'?' Song ist noch nicht verknüpft.':' Songs sind noch nicht verknüpft.')],
 [/^Imported (\d+) quiz(?:zes)?/,'$1 Quiz(ze) importiert'],[/ · could not read: /,' · nicht lesbar: '],[/^Could not read /,'Nicht lesbar: '],[/^Imported (\d+)$/,'$1 importiert'],
 [/^(\d+) questions added$/,'$1 Fragen hinzugefügt'],[/^Copied to round (\d+)$/,'In Runde $1 kopiert'],[/^Copied to “(.*)”, round (\d+)$/,'Kopiert nach „$1“, Runde $2'],
 [/^(\d+) song\(s\) not found — search them by hand$/,'$1 Song(s) nicht gefunden – bitte von Hand suchen'],
 [/^Delete “(.*)”\?$/,'„$1“ löschen?'],[/^Delete question (\d+)(.*)\?$/,'Frage $1 löschen$2?'],
 [/^Remove (.*) from the game\?$/,'$1 aus dem Spiel entfernen?'],[/^Remove round “(.*)” and its (\d+) questions\?$/,'Runde „$1“ mit ihren $2 Fragen entfernen?'],
 [/^Copy the (\d+) quiz(?:zes)? from browser storage into this folder\?$/,'Die $1 Quiz(ze) aus dem Browserspeicher in diesen Ordner kopieren?'],
 [/^Reset “(.*)” to “(.*)”\?$/,'„$1“ auf „$2“ zurücksetzen?'],
 [/^Audio file is large \((.*) MB\) — a short clip works best$/,'Audiodatei ist groß ($1 MB) – ein kurzer Clip ist besser'],[/^That file is too large \((.*) MB\) — use a shorter clip$/,'Die Datei ist zu groß ($1 MB) – nimm einen kürzeren Clip'],
 [/^PIN (\S+) · /,'PIN $1 · '],
 [/^(\d+) found in all folders$/,'$1 gefunden in allen Ordnern'],[/^found in all folders$/,'gefunden in allen Ordnern'],[/^New folder in (.*)$/,'Neuer Ordner in $1'],[/^Moved to (.*)$/,'Verschoben nach $1'],[/^Move “$/,'„'],[/^”$/,'“ verschieben'],
 [/^Nothing found for “$/,'Nichts gefunden für „'],[/^Delete the empty folder “(.*)”\?$/,'Leeren Ordner „$1“ löschen?'],
 [/^This folder still has (\d+) quiz(?:zes)? — move or delete (?:them|it) first$/,'In diesem Ordner liegen noch $1 Quiz(ze) – verschiebe oder lösche sie zuerst'],
];
let UI=lsGet('ql-ui','en');
function trS(s,lang){if(lang!=='de')return s;const k=s.trim();if(!k||!/[A-Za-z]/.test(k))return s;
 let d=DE[k];
 if(d==null){const m=k.match(/^([^A-Za-z(+]*)(.*?)([\s▸…:]*)$/);if(m&&m[2]&&DE[m[2]]!=null)d=m[1]+DE[m[2]]+m[3]}
 if(d==null){let x=k;for(const [r,f] of DE_RX)x=x.replace(r,f);if(x!==k)d=x}
 return d==null?s:s.replace(k,d)}
const I18N_SKIP='[translate=no],textarea,script,style,#phonepanel,.toastx';
function i18nLang(el){const st=el.closest&&el.closest('.stage');return st?SL:UI}
function i18n(root){if(!root)return;
 const one=n=>{const p=n.parentElement;if(!p||p.closest(I18N_SKIP))return;const l=i18nLang(p);if(l!=='de')return;const v=trS(n.nodeValue,l);if(v!==n.nodeValue)n.nodeValue=v};
 if(root.nodeType===3){one(root);return}if(root.nodeType!==1)return;if(root.closest&&root.closest(I18N_SKIP))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())one(n);
 const els=[root,...root.querySelectorAll('[title],[placeholder],[aria-label]')];
 for(const e of els){if(!e.getAttribute||e.closest(I18N_SKIP))continue;const l=i18nLang(e);if(l!=='de')continue;for(const a of ['title','placeholder','aria-label']){const v=e.getAttribute(a);if(v){const t=trS(v,l);if(t!==v)e.setAttribute(a,t)}}}}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')i18n(m.target);else m.addedNodes.forEach(i18n)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
function setUI(l){UI=l==='de'?'de':'en';lsSet('ql-ui',UI);document.documentElement.lang=UI;render()}
