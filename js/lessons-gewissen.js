// Modul 1: Gewissen & Dilemma
// Inhalte fuer Leonie (Klasse 8, Realschule BW, M-Niveau).
// Eigenstaendig verstaendlich, einfache Sprache, Alltagsanalogien.
// Inhalte komplett neu formuliert (kein Schulbuch-Material).

const LESSONS_GEWISSEN = [
  // ---------------------------------------------------------------
  {
    id: 1,
    title: 'Was ist ein Dilemma?',
    explanation: {
      html: `
        <h2>Was ist ein Dilemma?</h2>
        <p>Jeden Tag triffst du Entscheidungen: Was ziehe ich an? Mache ich erst die Hausaufgaben oder treffe ich mich mit Freunden? Bei den meisten Entscheidungen gibt es eine Moeglichkeit, die einfach besser ist. Manchmal aber steckst du fest: Egal, wie du dich entscheidest &ndash; es geht etwas schief. Das nennt man ein <strong>Dilemma</strong>.</p>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Stell dir eine Weggabelung vor. Beide Wege fuehren durch eine grosse Pfuetze. Egal, welchen Weg du nimmst &ndash; deine Schuhe werden nass. Ein Dilemma ist genau das: Beide Wege haben einen Nachteil, und du musst dich trotzdem fuer einen entscheiden.
        </div>

        <div class="info-card">
          <h3>Die Definition</h3>
          <p>Ein <strong>Dilemma</strong> ist eine Entscheidungssituation, in der es mindestens zwei Moeglichkeiten gibt. Man muss sich entscheiden &ndash; aber <strong>jede</strong> Entscheidung hat auch ein negatives Ende.</p>
        </div>

        <h3>Dilemma oder normale Entscheidung?</h3>
        <p>Der Unterschied ist wichtig:</p>
        <table class="icon-table">
          <tr><th>Normale Entscheidung</th><th>Dilemma</th></tr>
          <tr><td>Eine Moeglichkeit ist klar besser.</td><td>Keine Moeglichkeit ist wirklich gut.</td></tr>
          <tr><td>Beispiel: Apfel oder Schokolade essen.</td><td>Beispiel: Eine Freundin verraten oder fuer sie luegen.</td></tr>
          <tr><td>Danach fuehlst du dich meist gut.</td><td>Egal wie &ndash; ein schlechtes Gefuehl bleibt.</td></tr>
        </table>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Im Leben &ndash; und besonders in der Religion und Ethik &ndash; geht es oft um schwierige Entscheidungen. Wer erkennt, dass eine Situation ein Dilemma ist, urteilt fairer ueber sich und andere. Denn dann weiss man: Hier gibt es keine perfekte Loesung, nur ein Abwaegen.
        </div>

        <p>So sieht ein Dilemma als Bild aus &ndash; egal welche Option, am Ende steht ein Nachteil:</p>
        <svg viewBox="0 0 400 250" role="img" aria-label="Entscheidungsbaum eines Dilemmas" style="width:100%;max-width:420px;display:block;margin:1em auto;">
          <rect x="150" y="10" width="100" height="40" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
          <text x="200" y="35" text-anchor="middle" font-size="14" fill="#1F2937">Entscheidung</text>
          <line x1="180" y1="50" x2="90" y2="95" stroke="#6B7280" stroke-width="2"/>
          <line x1="220" y1="50" x2="310" y2="95" stroke="#6B7280" stroke-width="2"/>
          <rect x="30" y="95" width="120" height="40" rx="8" fill="#F9FAFB" stroke="#6B7280" stroke-width="2"/>
          <text x="90" y="120" text-anchor="middle" font-size="13" fill="#1F2937">Option A</text>
          <rect x="250" y="95" width="120" height="40" rx="8" fill="#F9FAFB" stroke="#6B7280" stroke-width="2"/>
          <text x="310" y="120" text-anchor="middle" font-size="13" fill="#1F2937">Option B</text>
          <line x1="90" y1="135" x2="90" y2="175" stroke="#6B7280" stroke-width="2"/>
          <line x1="310" y1="135" x2="310" y2="175" stroke="#6B7280" stroke-width="2"/>
          <rect x="20" y="175" width="140" height="55" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
          <text x="90" y="198" text-anchor="middle" font-size="12" fill="#991B1B">hat einen</text>
          <text x="90" y="214" text-anchor="middle" font-size="12" fill="#991B1B">Nachteil</text>
          <rect x="240" y="175" width="140" height="55" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
          <text x="310" y="198" text-anchor="middle" font-size="12" fill="#991B1B">hat einen</text>
          <text x="310" y="214" text-anchor="middle" font-size="12" fill="#991B1B">Nachteil</text>
        </svg>
      `
    },
    example: {
      title: 'Beispiel: Lara und die abgeschriebene Klassenarbeit',
      steps: [
        {
          label: 'Die Situation',
          html: `<p>Laras beste Freundin Mia hat in der Mathearbeit heimlich abgeschrieben. Die Lehrerin fragt Lara direkt: "Hast du gesehen, ob jemand abgeschrieben hat?" Lara hat es gesehen.</p>`
        },
        {
          label: 'Warum ist das ein Dilemma?',
          html: `<p>Lara hat zwei Moeglichkeiten &ndash; und beide fuehlen sich schlecht an:</p>
            <ul>
              <li><strong>Die Wahrheit sagen:</strong> Dann verraet sie ihre beste Freundin. Mia bekommt eine schlechte Note und ist vielleicht sehr enttaeuscht.</li>
              <li><strong>Luegen:</strong> Dann schuetzt sie Mia &ndash; aber sie luegt die Lehrerin an und tut so, als waere Betrug in Ordnung.</li>
            </ul>`
        },
        {
          label: 'Das Ergebnis',
          html: `<p>Egal, wie Lara sich entscheidet: Ein Teil von ihr wird sich schlecht fuehlen. Genau das macht es zu einem Dilemma. Es gibt keine Loesung, die fuer alle gut ist &ndash; nur ein Abwaegen, was Lara wichtiger ist: Ehrlichkeit oder Freundschaft.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'multiple-choice',
        question: 'Welche dieser Situationen ist ein <strong>echtes Dilemma</strong>?',
        options: [
          'Du ueberlegst, ob du zum Geburtstag ein Eis oder ein Stueck Kuchen isst.',
          'Dein bester Freund hat etwas geklaut. Verraetst du ihn (und verlierst seine Freundschaft) oder schweigst du (und deckst den Diebstahl)?',
          'Du entscheidest, ob du heute die blaue oder die rote Jacke anziehst.',
          'Du ueberlegst, ob du erst Mathe oder erst Deutsch lernst.'
        ],
        correct: 1,
        explanation: 'Richtig! Hier haben beide Moeglichkeiten ein negatives Ende: Entweder du verlierst die Freundschaft oder du deckst etwas Falsches. Das ist ein echtes Dilemma.',
        wrongExplanations: {
          0: 'Das ist eine normale Entscheidung &ndash; beide Moeglichkeiten sind angenehm, keine hat ein wirklich schlechtes Ende.',
          2: 'Das ist Geschmackssache, kein Dilemma. Keine der beiden Jacken hat einen ernsten Nachteil.',
          3: 'Das ist eine normale Planungsfrage. Egal in welcher Reihenfolge &ndash; es passiert nichts Schlimmes.'
        }
      },
      {
        type: 'matching',
        question: 'Ordne die Begriffe ihrer Erklaerung zu:',
        pairs: [
          { left: 'Dilemma', right: 'Situation, in der jede Entscheidung ein negatives Ende hat' },
          { left: 'Normale Entscheidung', right: 'Situation, in der eine Moeglichkeit klar besser ist' },
          { left: 'Handlungsoption', right: 'eine Moeglichkeit, wie man sich entscheiden koennte' }
        ]
      },
      {
        type: 'reflection',
        storageKey: 'L1E3',
        question: 'Beschreibe eine Situation aus deinem eigenen Leben, die fuer dich ein Dilemma war oder sein koennte. Was waren die beiden Moeglichkeiten, und warum war keine wirklich gut?',
        placeholder: 'Mein Dilemma war ...',
        minLength: 30,
        impulse: [
          'Manche denken bei einem Streit zwischen zwei Freunden, auf wessen Seite sie sich stellen sollen.',
          'Andere kennen das Dilemma, ein Geheimnis fuer sich zu behalten, obwohl es jemandem schaden koennte.',
          'Wichtig ist nicht die "richtige" Antwort, sondern dass du erkennst: Beide Wege haben einen Nachteil.'
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 2,
    title: 'Das Gewissen – die innere Stimme',
    explanation: {
      html: `
        <h2>Das Gewissen &ndash; die innere Stimme</h2>
        <p>Hast du dich schon mal nach einer fiesen Bemerkung schlecht gefuehlt, obwohl niemand geschimpft hat? Dieses Gefuehl kommt von deinem <strong>Gewissen</strong>.</p>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Dein Gewissen ist wie ein <strong>innerer Schiedsrichter</strong>. Es pfeift, wenn du etwas tust, das du eigentlich fuer falsch haeltst &ndash; und es nickt zufrieden, wenn du etwas Gutes getan hast. Den Schiedsrichter kannst du nicht ueberreden, er meldet sich einfach.
        </div>

        <div class="info-card">
          <h3>Was ist das Gewissen?</h3>
          <p>Das <strong>Gewissen</strong> ist die innere Stimme, die dir sagt, ob etwas richtig oder falsch ist. Man unterscheidet:</p>
          <ul>
            <li><strong>Gutes Gewissen:</strong> ein zufriedenes Gefuehl, wenn du nach deinen Werten gehandelt hast.</li>
            <li><strong>Schlechtes Gewissen:</strong> ein unangenehmes Gefuehl, wenn du gegen deine Werte gehandelt hast.</li>
          </ul>
        </div>

        <h3>Die Gewissens-Ampel</h3>
        <p>Man kann sich das Gewissen wie eine Ampel im Kopf vorstellen:</p>
        <svg viewBox="0 0 280 180" role="img" aria-label="Gewissen als Ampel" style="width:100%;max-width:300px;display:block;margin:1em auto;">
          <rect x="20" y="20" width="60" height="150" rx="14" fill="#1F2937"/>
          <circle cx="50" cy="55" r="18" fill="#DC2626"/>
          <circle cx="50" cy="95" r="18" fill="#F59E0B"/>
          <circle cx="50" cy="135" r="18" fill="#16A34A"/>
          <text x="100" y="60" font-size="13" fill="#991B1B">Stopp! Das fuehlt sich falsch an.</text>
          <text x="100" y="100" font-size="13" fill="#92400E">Achtung, denk nochmal nach.</text>
          <text x="100" y="140" font-size="13" fill="#166534">Alles gut, das war richtig.</text>
        </svg>

        <h3>Woher kommt das Gewissen?</h3>
        <p>Niemand wird mit einem fertigen Gewissen geboren. Es entsteht nach und nach durch:</p>
        <ul>
          <li><strong>Erziehung:</strong> Was Eltern, Lehrer und andere dir als richtig und falsch beibringen.</li>
          <li><strong>Erfahrungen:</strong> Was du selbst erlebst und wie es sich anfuehlt.</li>
          <li><strong>Werte:</strong> Was dir wichtig ist, zum Beispiel Ehrlichkeit, Fairness oder Mitgefuehl.</li>
        </ul>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Wenn du dein Gewissen verstehst, kannst du besser auf dich hoeren und Entscheidungen treffen, hinter denen du wirklich stehst &ndash; auch wenn andere etwas anderes von dir wollen.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Ein Gewissenskonflikt Schritt fuer Schritt',
      steps: [
        {
          label: 'Die Situation',
          html: `<p>Tom findet auf dem Schulhof ein Portemonnaie mit 20 Euro. Niemand hat es gesehen. Er koennte das Geld einfach behalten.</p>`
        },
        {
          label: 'Die innere Stimme meldet sich',
          html: `<p>Sofort fuehlt Tom ein Unbehagen. Eine Stimme in ihm sagt: "Das Geld gehoert jemand anderem." Das ist sein Gewissen, das sich meldet &ndash; wie ein Schiedsrichter, der pfeift.</p>`
        },
        {
          label: 'Das Abwaegen',
          html: `<p>Tom ueberlegt: "Mit 20 Euro koennte ich mir das neue Spiel kaufen. Aber wie wuerde ich mich fuehlen, wenn ich das Geld verliere?" Er stellt sich die Person vor, die das Portemonnaie sucht.</p>`
        },
        {
          label: 'Die Entscheidung und das Gefuehl danach',
          html: `<p>Tom gibt das Portemonnaie im Sekretariat ab. Er hat zwar kein neues Spiel &ndash; aber ein <strong>gutes Gewissen</strong>. Haette er das Geld behalten, haette ihn das schlechte Gefuehl wahrscheinlich noch lange begleitet.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'multiple-choice',
        question: 'Was beschreibt das <strong>Gewissen</strong> am besten?',
        options: [
          'Die Meinung deiner Freunde darueber, was cool ist.',
          'Eine Regel, die in der Schulordnung steht.',
          'Die innere Stimme, die dir sagt, ob etwas richtig oder falsch ist.',
          'Das Gefuehl, wenn man Hunger hat.'
        ],
        correct: 2,
        explanation: 'Genau! Das Gewissen ist die innere Stimme, die dir bei richtig und falsch hilft &ndash; unabhaengig davon, ob andere zuschauen.',
        wrongExplanations: {
          0: 'Die Meinung der Freunde kommt von aussen. Das Gewissen kommt von innen, aus dir selbst.',
          1: 'Eine Schulregel steht auf Papier. Das Gewissen ist ein inneres Gefuehl, keine geschriebene Regel.',
          3: 'Hunger ist ein koerperliches Beduerfnis. Das Gewissen geht um richtig und falsch.'
        }
      },
      {
        type: 'ordering',
        question: 'Bringe einen Gewissenskonflikt in die richtige Reihenfolge:',
        items: [
          'Man trifft eine Entscheidung.',
          'Man steht vor einer schwierigen Situation.',
          'Die innere Stimme (das Gewissen) meldet sich.',
          'Man waegt die Moeglichkeiten ab.',
          'Danach fuehlt man ein gutes oder schlechtes Gewissen.'
        ],
        correctOrder: [1, 2, 3, 0, 4]
      },
      {
        type: 'reflection',
        storageKey: 'L2E3',
        question: 'Erinnere dich an eine Situation, in der du ein gutes oder ein schlechtes Gewissen hattest. Was war passiert, und was hat deine innere Stimme dir gesagt?',
        placeholder: 'Ich hatte ein ... Gewissen, weil ...',
        minLength: 30,
        impulse: [
          'Viele haben ein schlechtes Gewissen, wenn sie jemanden angeschwindelt oder verletzt haben.',
          'Ein gutes Gewissen entsteht oft, wenn man jemandem geholfen hat, obwohl es anstrengend war.',
          'Dein Gewissen ist sehr persoenlich &ndash; was du fuehlst, ist richtig fuer dich.'
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 3,
    title: 'Das Heinz-Dilemma',
    explanation: {
      html: `
        <h2>Das Heinz-Dilemma</h2>
        <p>Es gibt eine sehr bekannte Geschichte, mit der man ueber richtig und falsch nachdenken kann. Sie wird das <strong>Heinz-Dilemma</strong> genannt. Forscher haben sie erfunden, um herauszufinden, wie Menschen schwierige Entscheidungen begruenden.</p>

        <div class="info-card">
          <h3>Die Geschichte</h3>
          <p>Heinz&rsquo; Frau ist schwer krank. Es gibt nur ein einziges Medikament, das sie retten kann. Der Apotheker, der es erfunden hat, verlangt dafuer sehr viel Geld &ndash; viel mehr, als die Herstellung kostet.</p>
          <p>Heinz hat nicht genug Geld. Er fragt ueberall nach, leiht sich Geld &ndash; aber er bekommt nur die Haelfte zusammen. Er bittet den Apotheker, das Medikament guenstiger zu verkaufen oder es spaeter zu bezahlen. Der Apotheker lehnt ab: "Ich habe es erfunden, und ich will damit Geld verdienen."</p>
          <p>In seiner Verzweiflung ueberlegt Heinz, nachts in die Apotheke einzubrechen und das Medikament zu stehlen, um seine Frau zu retten.</p>
        </div>

        <p><strong>Die grosse Frage:</strong> Darf Heinz das Medikament stehlen?</p>

        <div class="analogy-box">
          <strong>So kannst du es dir vorstellen:</strong> Es ist wie eine Waage. Auf der einen Seite liegt das Gesetz ("Stehlen ist verboten"). Auf der anderen Seite liegt das Leben seiner Frau. Welche Seite wiegt schwerer?
        </div>

        <svg viewBox="0 0 360 200" role="img" aria-label="Waage zwischen stehlen und nicht stehlen" style="width:100%;max-width:380px;display:block;margin:1em auto;">
          <line x1="180" y1="35" x2="180" y2="165" stroke="#6B7280" stroke-width="4"/>
          <rect x="150" y="165" width="60" height="14" rx="4" fill="#6B7280"/>
          <line x1="60" y1="55" x2="300" y2="55" stroke="#2563EB" stroke-width="4"/>
          <circle cx="180" cy="55" r="8" fill="#2563EB"/>
          <line x1="60" y1="55" x2="60" y2="95" stroke="#6B7280" stroke-width="2"/>
          <rect x="15" y="95" width="90" height="44" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
          <text x="60" y="122" text-anchor="middle" font-size="13" fill="#1F2937">stehlen</text>
          <line x1="300" y1="55" x2="300" y2="95" stroke="#6B7280" stroke-width="2"/>
          <rect x="255" y="95" width="90" height="44" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
          <text x="300" y="115" text-anchor="middle" font-size="11" fill="#1F2937">nicht</text>
          <text x="300" y="130" text-anchor="middle" font-size="11" fill="#1F2937">stehlen</text>
        </svg>

        <div class="warning-box">
          <strong>Wichtig:</strong> Stehlen ist verboten &ndash; das aendert die Geschichte nicht. Trotzdem lohnt es sich, ueber das <em>Warum</em> nachzudenken. Beim Heinz-Dilemma gibt es keine Loesung, die alle richtig finden. Es geht darum, gute Gruende zu finden und verschiedene Sichtweisen zu verstehen.
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Das Heinz-Dilemma uebt etwas Wichtiges: andere Menschen und ihre Gruende zu verstehen, auch wenn sie anders entscheiden als du. Genau das brauchst du im echten Leben staendig.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Pro und Contra abwaegen',
      steps: [
        {
          label: 'Argumente fuer das Stehlen',
          html: `<ul>
            <li>Ein Menschenleben ist wichtiger als Geld.</li>
            <li>Der Apotheker handelt unfair, weil er einen viel zu hohen Preis verlangt.</li>
            <li>Heinz handelt aus Liebe, nicht aus Gier.</li>
          </ul>`
        },
        {
          label: 'Argumente gegen das Stehlen',
          html: `<ul>
            <li>Stehlen ist verboten &ndash; auch in einer Notlage.</li>
            <li>Wenn jeder bei Problemen stiehlt, herrscht bald Chaos.</li>
            <li>Heinz koennte ins Gefaengnis kommen und seiner Frau dann gar nicht mehr helfen.</li>
          </ul>`
        },
        {
          label: 'Das Fazit',
          html: `<p>Beide Seiten haben starke Gruende. Genau deshalb ist es ein Dilemma. Es kommt nicht nur darauf an, <em>was</em> man entscheidet, sondern <strong>wie gut man es begruenden</strong> kann.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'multiple-choice',
        question: 'Warum ist das Heinz-Dilemma ein <strong>echtes Dilemma</strong>?',
        options: [
          'Weil Heinz nicht weiss, wo die Apotheke ist.',
          'Weil beide Moeglichkeiten (stehlen oder nicht stehlen) einen schlimmen Nachteil haben.',
          'Weil das Medikament schlecht schmeckt.',
          'Weil der Apotheker im Urlaub ist.'
        ],
        correct: 1,
        explanation: 'Richtig! Stiehlt Heinz, bricht er das Gesetz. Stiehlt er nicht, stirbt vielleicht seine Frau. Beide Wege haben ein schlimmes Ende &ndash; das macht es zum Dilemma.',
        wrongExplanations: {
          0: 'Wo die Apotheke ist, spielt keine Rolle. Es geht um die Entscheidung zwischen Gesetz und Leben.',
          2: 'Der Geschmack ist hier voellig egal.',
          3: 'Der Apotheker ist da &ndash; er lehnt nur ab, das Medikament guenstiger zu verkaufen.'
        }
      },
      {
        type: 'matching',
        question: 'Ordne jeder Person zu, was ihr in dieser Geschichte am wichtigsten ist:',
        pairs: [
          { left: 'Heinz', right: 'will das Leben seiner Frau retten' },
          { left: 'Die kranke Frau', right: 'moechte gesund werden und weiterleben' },
          { left: 'Der Apotheker', right: 'moechte mit seiner Erfindung Geld verdienen' },
          { left: 'Ein Polizist', right: 'achtet darauf, dass das Gesetz eingehalten wird' }
        ]
      },
      {
        type: 'reflection',
        storageKey: 'L3E3',
        question: 'Wie wuerdest <strong>du</strong> an Heinz&rsquo; Stelle entscheiden &ndash; das Medikament stehlen oder nicht? Begruende deine Entscheidung mit mindestens einem Argument.',
        placeholder: 'Ich wuerde ..., weil ...',
        minLength: 30,
        impulse: [
          'Es gibt keine einzig richtige Antwort &ndash; wichtig ist deine Begruendung.',
          'Ueberlege auch: Gibt es vielleicht einen dritten Weg, den Heinz noch nicht versucht hat?'
        ],
        perspectivesTitle: 'So koennten die Beteiligten denken:',
        perspectives: [
          { rolle: 'Heinz', text: 'Ich kann doch nicht zusehen, wie meine Frau stirbt. Ihr Leben ist mir wichtiger als alles andere.' },
          { rolle: 'Die Frau', text: 'Ich will leben &ndash; aber ich moechte auch nicht, dass mein Mann ins Gefaengnis kommt.' },
          { rolle: 'Der Apotheker', text: 'Ich habe jahrelang geforscht. Wenn ich alles verschenke, kann ich nichts Neues mehr erfinden.' },
          { rolle: 'Ein Polizist', text: 'Gesetze gelten fuer alle. Wenn jeder in Not stiehlt, kann ich niemanden mehr schuetzen.' }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 4,
    title: 'Wie Menschen über Richtig & Falsch denken',
    explanation: {
      html: `
        <h2>Wie Menschen ueber Richtig und Falsch denken</h2>
        <p>Wenn zwei Menschen sagen "Heinz darf nicht stehlen", koennen sie das aus ganz unterschiedlichen Gruenden meinen. Ein Forscher namens <strong>Lawrence Kohlberg</strong> hat herausgefunden: Es kommt gar nicht so sehr darauf an, <em>was</em> jemand entscheidet, sondern <strong>mit welchem Grund</strong>. Er hat diese Gruende in Stufen geordnet. Wir schauen uns drei einfache Ebenen an.</p>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Stell dir eine Treppe vor. Ganz unten denkt man nur an sich selbst. Mit jeder Stufe nach oben denkt man weiter &ndash; erst an die Regeln, dann an echte Gerechtigkeit fuer alle.
        </div>

        <h3>Die drei Denk-Ebenen</h3>
        <svg viewBox="0 0 420 230" role="img" aria-label="Treppe der drei Denk-Ebenen" style="width:100%;max-width:440px;display:block;margin:1em auto;">
          <rect x="10" y="165" width="170" height="55" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
          <text x="95" y="190" text-anchor="middle" font-size="13" fill="#1F2937">Ebene 1</text>
          <text x="95" y="208" text-anchor="middle" font-size="11" fill="#1F2937">Aerger vermeiden</text>
          <rect x="125" y="110" width="170" height="55" fill="#BFDBFE" stroke="#2563EB" stroke-width="2"/>
          <text x="210" y="135" text-anchor="middle" font-size="13" fill="#1F2937">Ebene 2</text>
          <text x="210" y="153" text-anchor="middle" font-size="11" fill="#1F2937">Regeln befolgen</text>
          <rect x="240" y="55" width="170" height="55" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/>
          <text x="325" y="80" text-anchor="middle" font-size="13" fill="#1F2937">Ebene 3</text>
          <text x="325" y="98" text-anchor="middle" font-size="11" fill="#1F2937">Gerechtigkeit</text>
        </svg>

        <div class="info-card">
          <h3>Ebene 1: Was bringt mir Aerger oder Vorteil?</h3>
          <p>Hier denkt man vor allem an sich selbst. Etwas ist "falsch", wenn man dafuer bestraft wird, und "richtig", wenn man einen Vorteil davon hat.</p>
          <p><em>Beispiel zum Heinz-Dilemma:</em> "Heinz darf nicht stehlen, sonst kommt er ins Gefaengnis."</p>
        </div>

        <div class="info-card">
          <h3>Ebene 2: Was erwarten die anderen und die Regeln?</h3>
          <p>Hier denkt man an die Gesellschaft: an Gesetze, Regeln und das, was andere von einem erwarten. Etwas ist richtig, wenn es den Regeln entspricht.</p>
          <p><em>Beispiel:</em> "Heinz darf nicht stehlen, weil Stehlen gegen das Gesetz verstoesst."</p>
        </div>

        <div class="info-card">
          <h3>Ebene 3: Was ist wirklich gerecht?</h3>
          <p>Hier denkt man am weitesten. Man fragt nach echten Werten wie dem Wert des Lebens &ndash; auch wenn das gegen eine Regel verstoesst.</p>
          <p><em>Beispiel:</em> "Heinz darf stehlen, weil ein Menschenleben wichtiger ist als das Eigentum des Apothekers."</p>
        </div>

        <div class="tip-box">
          <strong>Merke:</strong> Auf jeder Ebene kann man "ja" oder "nein" zum Stehlen sagen. Entscheidend ist nicht die Antwort, sondern wie weit jemand beim Begruenden denkt.
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Mit diesen drei Ebenen kannst du besser verstehen, <em>warum</em> Menschen so unterschiedlich ueber richtig und falsch denken &ndash; und auch deine eigenen Gruende einordnen.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Drei Schueler begruenden dieselbe Meinung',
      steps: [
        {
          label: 'Alle drei sagen: Heinz soll nicht stehlen',
          html: `<p>Spannend ist: Sie sind sich einig &ndash; aber ihre Gruende liegen auf ganz verschiedenen Ebenen.</p>`
        },
        {
          label: 'Ben (Ebene 1)',
          html: `<p>"Heinz soll es lassen, sonst wird er erwischt und muss ins Gefaengnis." &rarr; Ben denkt an die Strafe fuer sich. Das ist <strong>Ebene 1</strong>.</p>`
        },
        {
          label: 'Sophie (Ebene 2)',
          html: `<p>"Stehlen ist verboten. An Gesetze muss man sich halten, sonst funktioniert das Zusammenleben nicht." &rarr; Sophie denkt an die Regeln der Gesellschaft. Das ist <strong>Ebene 2</strong>.</p>`
        },
        {
          label: 'Mara (Ebene 3)',
          html: `<p>"Auch wenn das Leben wichtig ist &ndash; Heinz sollte zuerst alle ehrlichen Wege ausschoepfen, denn Diebstahl verletzt die Rechte des Apothekers." &rarr; Mara waegt verschiedene Werte gegeneinander ab. Das ist <strong>Ebene 3</strong>.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'ordering',
        question: 'Bringe die drei Denk-Ebenen vom einfachsten zum reifsten Denken in die richtige Reihenfolge:',
        items: [
          'Ich frage, was wirklich gerecht ist (z. B. der Wert des Lebens).',
          'Ich denke an die Strafe oder den Vorteil fuer mich.',
          'Ich befolge die Regeln und Gesetze der Gesellschaft.'
        ],
        correctOrder: [1, 2, 0]
      },
      {
        type: 'matching',
        question: 'Ordne jede Aussage der passenden Denk-Ebene zu:',
        pairs: [
          { left: '"Ich tue es nicht, sonst werde ich bestraft."', right: 'Ebene 1: Aerger vermeiden' },
          { left: '"Ich halte mich an die Regeln, das gehoert sich so."', right: 'Ebene 2: Regeln befolgen' },
          { left: '"Ich tue, was wirklich gerecht ist, auch wenn es schwer ist."', right: 'Ebene 3: Gerechtigkeit' }
        ]
      },
      {
        type: 'multiple-choice',
        question: 'Lisa sagt: "Man darf nicht abschreiben, weil das gegen die Schulregeln ist." Auf welcher Denk-Ebene begruendet sie?',
        options: [
          'Ebene 1 &ndash; sie denkt nur an eine Strafe fuer sich selbst.',
          'Ebene 2 &ndash; sie denkt an die Regeln der Gemeinschaft.',
          'Ebene 3 &ndash; sie denkt an echte Gerechtigkeit fuer alle.',
          'Auf gar keiner Ebene.'
        ],
        correct: 1,
        explanation: 'Richtig! Lisa begruendet mit den Regeln ("das ist verboten"). Das ist Ebene 2: Regeln und Erwartungen der Gemeinschaft.',
        wrongExplanations: {
          0: 'Auf Ebene 1 wuerde sie sagen "sonst werde ich bestraft". Lisa spricht aber von Regeln, nicht von ihrer eigenen Strafe.',
          2: 'Ebene 3 fragt nach echter Gerechtigkeit und Werten. Lisa nennt nur die Regel.',
          3: 'Doch &ndash; jede Begruendung laesst sich einer Ebene zuordnen. Diese gehoert zu Ebene 2.'
        }
      },
      {
        type: 'reflection',
        storageKey: 'L4E4',
        question: 'Denke an eine Regel, an die du dich haeltst (z. B. nicht zu spaet kommen, niemanden anzuluegen). Auf welcher Ebene begruendest du das fuer dich &ndash; und warum?',
        placeholder: 'Ich halte mich an ..., und mein Grund ist eher Ebene ..., weil ...',
        minLength: 30,
        impulse: [
          'Es ist voellig normal, je nach Situation auf verschiedenen Ebenen zu denken.',
          'Niemand ist immer auf Ebene 3 &ndash; oft mischt sich alles. Ehrlich nachzudenken ist schon viel wert.'
        ]
      }
    ]
  }
];
