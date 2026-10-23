// Modul 2: Familie & Familienformen
// Inhalte fuer Leonie (Klasse 8, Realschule BW, M-Niveau).
// Eigenstaendig verstaendlich, einfache Sprache, Alltagsanalogien.
// Inhalte komplett neu formuliert (kein Schulbuch-Material).

const LESSONS_FAMILIE = [
  // ---------------------------------------------------------------
  {
    id: 10,
    title: 'Was ist eigentlich Familie?',
    explanation: {
      html: `
        <h2>Was ist eigentlich Familie?</h2>
        <p>Wenn du das Wort "Familie" hörst, denkst du vielleicht an Mama, Papa und Geschwister. Aber Familie bedeutet für verschiedene Menschen ganz Verschiedenes &ndash; und das war früher schon so.</p>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Das Wort "Familie" ist wie ein Rucksack, in den über die Jahrhunderte immer wieder etwas Neues hineingepackt wurde. Früher steckten andere Dinge drin als heute.
        </div>

        <h3>Wie sich das Wort gewandelt hat</h3>
        <div class="info-card">
          <p><strong>Bei den alten Römern</strong> kommt das Wort her: "familia". Damit waren nicht nur Eltern und Kinder gemeint, sondern alle, die im Haus lebten &ndash; auch die Bediensteten (das Gesinde).</p>
          <p><strong>Im Mittelalter</strong> gehörten zur Familie weiterhin alle Menschen eines Haushalts, die zusammen lebten und arbeiteten.</p>
          <p><strong>Später</strong> verstand man unter Familie vor allem Eltern und ihre Kinder, die zusammenwohnen.</p>
          <p><strong>Heute</strong> gibt es viele verschiedene Familienformen &ndash; und alle sind Familie.</p>
        </div>

        <div class="info-card">
          <h3>Eine moderne Definition</h3>
          <p><strong>Familie</strong> sind Menschen, die miteinander verbunden sind &ndash; durch Verwandtschaft oder weil sie sich als Familie verstehen &ndash; und die füreinander sorgen und zusammenhalten.</p>
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Familien sehen heute sehr unterschiedlich aus. Wer das versteht, kann offener und respektvoller mit anderen umgehen &ndash; egal, in welcher Familie sie leben.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Drei sehr verschiedene Familien',
      steps: [
        {
          label: 'Familie 1',
          html: `<p>Jonas lebt mit seiner Mutter, seinem Vater und seiner kleinen Schwester in einer Wohnung. Eine klassische Familie aus Eltern und Kindern.</p>`
        },
        {
          label: 'Familie 2',
          html: `<p>Aylin lebt bei ihrer Mutter. Im selben Haus wohnen auch ihre Oma und ihr Onkel, die viel Zeit mit ihr verbringen. Mehrere Generationen kümmern sich um sie.</p>`
        },
        {
          label: 'Familie 3',
          html: `<p>Finn hat zwei Väter, die ihn adoptiert haben. Sie spielen, kochen und lernen zusammen mit ihm. Auch das ist eine Familie &ndash; weil sie füreinander da sind.</p>`
        },
        {
          label: 'Was alle gemeinsam haben',
          html: `<p>So unterschiedlich diese drei Familien aussehen &ndash; eines ist immer gleich: Die Menschen <strong>sorgen füreinander und halten zusammen</strong>. Genau das macht eine Familie aus.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'multiple-choice',
        question: 'Was passt am besten zu einer <strong>modernen Definition</strong> von Familie?',
        options: [
          'Familie sind nur Menschen, die genau gleich aussehen.',
          'Familie sind nur Vater, Mutter und leibliche Kinder &ndash; alles andere zählt nicht.',
          'Familie sind Menschen, die verbunden sind und füreinander sorgen &ndash; in ganz verschiedenen Formen.',
          'Familie sind alle Menschen, die in derselben Straße wohnen.'
        ],
        correct: 2,
        explanation: 'Richtig! Heute zählt vor allem, dass Menschen verbunden sind und füreinander da sind &ndash; nicht eine bestimmte feste Form.',
        wrongExplanations: {
          0: 'Aussehen hat mit Familie nichts zu tun. Familienmitglieder können ganz unterschiedlich aussehen.',
          1: 'Das ist zu eng. Auch Patchwork-, Regenbogen- oder Adoptivfamilien sind echte Familien.',
          3: 'Nachbarn in einer Straße sind nicht automatisch eine Familie. Es geht um Verbundenheit und Füreinander-Sorgen.'
        }
      },
      {
        type: 'ordering',
        question: 'Bringe die Bedeutung des Wortes "Familie" in die richtige zeitliche Reihenfolge &ndash; von früher bis heute:',
        items: [
          'Heute: viele verschiedene Familienformen, alle sind Familie.',
          'Bei den Römern: alle, die im Haus lebten, auch die Bediensteten.',
          'Später: vor allem Eltern und ihre Kinder.',
          'Im Mittelalter: alle Menschen eines Haushalts.'
        ],
        correctOrder: [1, 3, 2, 0]
      },
      {
        type: 'reflection',
        storageKey: 'L10E3',
        question: 'Was bedeutet "Familie" für dich persönlich? Wer gehört für dich dazu, und warum?',
        placeholder: 'Familie bedeutet für mich ...',
        minLength: 30,
        impulse: [
          'Für manche gehören auch enge Freunde oder Haustiere zur Familie.',
          'Es gibt kein falsches Verständnis von Familie &ndash; jede Familie ist anders, und das ist gut so.'
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 11,
    title: 'Kernfamilie & Großfamilie',
    explanation: {
      html: `
        <h2>Kernfamilie und Großfamilie</h2>
        <p>Zwei der bekanntesten Familienformen sind die Kernfamilie und die Großfamilie. Sie unterscheiden sich vor allem darin, <strong>wie viele Generationen</strong> zusammengehören.</p>

        <div class="info-card">
          <h3>Die Kernfamilie</h3>
          <p>Die <strong>Kernfamilie</strong> besteht aus Eltern und ihren Kindern &ndash; also aus zwei Generationen. Das ist die Form, an die viele zuerst denken.</p>
        </div>

        <div class="info-card">
          <h3>Die Großfamilie</h3>
          <p>In der <strong>Großfamilie</strong> leben mehrere Generationen eng zusammen oder ganz nah beieinander: zum Beispiel Großeltern, Eltern und Kinder &ndash; manchmal auch Onkel, Tanten und Cousinen.</p>
        </div>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Die Kernfamilie ist wie ein kleines Ruderboot &ndash; wenige Leute, alle nah beieinander. Die Großfamilie ist wie ein größeres Schiff &ndash; mehr Menschen helfen mit, aber es ist auch mehr los an Bord.
        </div>

        <svg viewBox="0 0 440 200" role="img" aria-label="Kernfamilie und Großfamilie im Vergleich" style="width:100%;max-width:460px;display:block;margin:1em auto;">
          <rect x="10" y="20" width="190" height="165" rx="10" fill="#F9FAFB" stroke="#2563EB" stroke-width="2"/>
          <text x="105" y="42" text-anchor="middle" font-size="13" fill="#2563EB" font-weight="bold">Kernfamilie</text>
          <circle cx="75" cy="95" r="17" fill="#93C5FD"/>
          <circle cx="135" cy="95" r="17" fill="#93C5FD"/>
          <circle cx="85" cy="145" r="11" fill="#FBBF24"/>
          <circle cx="125" cy="145" r="11" fill="#FBBF24"/>
          <text x="105" y="175" text-anchor="middle" font-size="10" fill="#6B7280">Eltern + Kinder</text>
          <rect x="240" y="20" width="190" height="165" rx="10" fill="#F9FAFB" stroke="#16A34A" stroke-width="2"/>
          <text x="335" y="42" text-anchor="middle" font-size="13" fill="#16A34A" font-weight="bold">Großfamilie</text>
          <circle cx="305" cy="70" r="14" fill="#9CA3AF"/>
          <circle cx="365" cy="70" r="14" fill="#9CA3AF"/>
          <circle cx="305" cy="112" r="14" fill="#93C5FD"/>
          <circle cx="365" cy="112" r="14" fill="#93C5FD"/>
          <circle cx="320" cy="150" r="10" fill="#FBBF24"/>
          <circle cx="350" cy="150" r="10" fill="#FBBF24"/>
          <text x="335" y="177" text-anchor="middle" font-size="10" fill="#6B7280">mehrere Generationen</text>
        </svg>
        <div class="reading-guide">
          <strong>So liest du das Bild:</strong> Graue Kreise sind Großeltern, blaue Kreise sind Eltern, gelbe (kleinere) Kreise sind Kinder.
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Beide Formen haben Vor- und Nachteile. In der Großfamilie gibt es mehr Menschen, die helfen &ndash; aber auch weniger Ruhe. In der Kernfamilie ist es ruhiger, aber man muss vieles allein schaffen.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Ein Nachmittag in beiden Familien',
      steps: [
        {
          label: 'In der Kernfamilie',
          html: `<p>Bei Mia sind nachmittags nur Mama und ihr kleiner Bruder zu Hause. Es ist ruhig, sie kann in Ruhe Hausaufgaben machen. Wenn Mama arbeiten muss, ist aber niemand da, der auf den Bruder aufpasst.</p>`
        },
        {
          label: 'In der Großfamilie',
          html: `<p>Bei Deniz wohnt die Oma im selben Haus. Wenn die Eltern arbeiten, kocht die Oma und hilft bei den Hausaufgaben. Dafür ist es oft lauter und voller, und manchmal wünscht sich Deniz mehr Ruhe.</p>`
        },
        {
          label: 'Das Fazit',
          html: `<p>Keine Form ist besser &ndash; sie sind nur unterschiedlich. Welche besser passt, hängt davon ab, was eine Familie braucht.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'matching',
        question: 'Ordne die Begriffe ihrer Erklärung zu:',
        pairs: [
          { left: 'Kernfamilie', right: 'Eltern und ihre Kinder (zwei Generationen)' },
          { left: 'Großfamilie', right: 'mehrere Generationen leben eng zusammen' },
          { left: 'Generation', right: 'eine Altersstufe in der Familie, z. B. die Großeltern' }
        ]
      },
      {
        type: 'multiple-choice',
        question: 'Bei Sara wohnen Oma, Opa, ihre Eltern und ihr Bruder alle zusammen in einem großen Haus. Welche Familienform ist das?',
        options: [
          'Eine Kernfamilie',
          'Eine Großfamilie',
          'Gar keine Familie',
          'Eine Schulklasse'
        ],
        correct: 1,
        explanation: 'Richtig! Weil mehrere Generationen (Großeltern, Eltern, Kinder) zusammenleben, ist das eine Großfamilie.',
        wrongExplanations: {
          0: 'Eine Kernfamilie wären nur Eltern und Kinder. Hier wohnen aber auch die Großeltern mit.',
          2: 'Doch, das ist sehr wohl eine Familie &ndash; sogar eine besonders große.',
          3: 'Eine Schulklasse ist keine Familie. Hier geht es um verwandte Menschen, die zusammenleben.'
        }
      },
      {
        type: 'reflection',
        storageKey: 'L11E3',
        question: 'Würdest du lieber in einer Kernfamilie oder in einer Großfamilie leben? Nenne einen Vorteil, der dir wichtig wäre.',
        placeholder: 'Ich würde lieber ..., weil ...',
        minLength: 30,
        impulse: [
          'In der Großfamilie ist mehr Hilfe da, aber weniger Ruhe.',
          'In der Kernfamilie ist es ruhiger, aber man muss vieles allein schaffen.',
          'Beide Antworten sind richtig &ndash; es kommt darauf an, was dir wichtig ist.'
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 12,
    title: 'Patchwork- & Stieffamilie',
    explanation: {
      html: `
        <h2>Patchwork- und Stieffamilie</h2>
        <p>Manchmal trennen sich Eltern und finden später neue Partner. Dann entstehen neue Familien aus Teilen früherer Familien.</p>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Eine <strong>Patchwork-Familie</strong> ist wie eine Patchwork-Decke: Sie besteht aus vielen verschiedenen Stoffstücken, die zu etwas Neuem, Buntem zusammengenäht werden. Jedes Stück war vorher Teil von etwas anderem &ndash; zusammen ergeben sie etwas Schönes.
        </div>

        <div class="info-card">
          <h3>Die wichtigsten Begriffe</h3>
          <ul>
            <li><strong>Patchwork-Familie:</strong> Eine Familie, in der ein neues Paar zusammenkommt und Kinder aus früheren Beziehungen mitbringt.</li>
            <li><strong>Stiefvater / Stiefmutter:</strong> Der neue Partner eines Elternteils &ndash; also nicht der leibliche Vater oder die leibliche Mutter.</li>
            <li><strong>Stiefgeschwister:</strong> Kinder, die durch die neue Beziehung der Eltern zu Geschwistern werden, aber nicht dieselben leiblichen Eltern haben.</li>
          </ul>
        </div>

        <svg viewBox="0 0 420 210" role="img" aria-label="Aufbau einer Patchwork-Familie" style="width:100%;max-width:440px;display:block;margin:1em auto;">
          <text x="210" y="25" text-anchor="middle" font-size="13" fill="#1F2937" font-weight="bold">Aus zwei wird eine neue Familie</text>
          <circle cx="150" cy="75" r="18" fill="#93C5FD"/>
          <text x="150" y="48" text-anchor="middle" font-size="11" fill="#1F2937">Mutter</text>
          <circle cx="270" cy="75" r="18" fill="#93C5FD"/>
          <text x="270" y="48" text-anchor="middle" font-size="11" fill="#1F2937">Stiefvater</text>
          <line x1="168" y1="75" x2="252" y2="75" stroke="#6B7280" stroke-width="2"/>
          <line x1="150" y1="93" x2="95" y2="150" stroke="#6B7280" stroke-width="2"/>
          <line x1="270" y1="93" x2="325" y2="150" stroke="#6B7280" stroke-width="2"/>
          <line x1="210" y1="80" x2="210" y2="150" stroke="#6B7280" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="95" cy="165" r="12" fill="#FBBF24"/>
          <text x="95" y="195" text-anchor="middle" font-size="10" fill="#6B7280">ihr Kind</text>
          <circle cx="325" cy="165" r="12" fill="#34D399"/>
          <text x="325" y="195" text-anchor="middle" font-size="10" fill="#6B7280">sein Kind</text>
          <circle cx="210" cy="165" r="12" fill="#F472B6"/>
          <text x="210" y="195" text-anchor="middle" font-size="10" fill="#6B7280">gemeinsames Kind</text>
        </svg>
        <div class="reading-guide">
          <strong>So liest du das Bild:</strong> Die durchgezogenen Linien zeigen, wer zu wem gehört. Die gelben und grünen Kinder kommen aus früheren Beziehungen, das rosa Kind ist neu dazugekommen &ndash; alle leben jetzt als eine Familie zusammen.
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Sehr viele Kinder wachsen heute in Patchwork-Familien auf. Wer die Begriffe kennt, versteht besser, wie unterschiedlich Familien aufgebaut sein können &ndash; und dass das völlig normal ist.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Emmas neue Familie',
      steps: [
        {
          label: 'Vorher',
          html: `<p>Emma lebte nach der Trennung ihrer Eltern bei ihrer Mutter. Ihr Vater wohnte in einer anderen Stadt.</p>`
        },
        {
          label: 'Etwas Neues entsteht',
          html: `<p>Emmas Mutter lernte Tom kennen und verliebte sich. Tom hat selbst einen Sohn, Leon. Nun ziehen alle zusammen.</p>`
        },
        {
          label: 'Die neuen Begriffe',
          html: `<p>Für Emma ist Tom jetzt ihr <strong>Stiefvater</strong>. Leon ist ihr <strong>Stiefbruder</strong>. Zusammen sind sie eine <strong>Patchwork-Familie</strong> &ndash; eine neue Familie aus Teilen von vorher.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'multiple-choice',
        question: 'Was ist eine <strong>Patchwork-Familie</strong>?',
        options: [
          'Eine Familie, die nur aus Großeltern besteht.',
          'Eine Familie, in der ein neues Paar zusammenkommt und Kinder aus früheren Beziehungen mitbringt.',
          'Eine Familie, in der niemand miteinander verwandt ist.',
          'Eine Familie, die in einem Patchwork-Haus wohnt.'
        ],
        correct: 1,
        explanation: 'Richtig! In einer Patchwork-Familie wird aus Teilen früherer Familien etwas Neues &ndash; wie bei einer Patchwork-Decke.',
        wrongExplanations: {
          0: 'Nur Großeltern wären keine Patchwork-Familie. Es geht um ein neues Paar mit mitgebrachten Kindern.',
          2: 'In einer Patchwork-Familie sind durchaus Menschen verwandt &ndash; nur eben aus verschiedenen früheren Familien.',
          3: 'Der Name kommt von der Patchwork-Decke als Bild, nicht von einem bestimmten Haus.'
        }
      },
      {
        type: 'matching',
        question: 'Ordne die Begriffe ihrer Erklärung zu:',
        pairs: [
          { left: 'Stiefvater', right: 'der neue Partner der Mutter, nicht der leibliche Vater' },
          { left: 'Stiefgeschwister', right: 'werden durch die neue Beziehung der Eltern zu Geschwistern' },
          { left: 'Patchwork-Familie', right: 'neue Familie aus Teilen früherer Familien' }
        ]
      },
      {
        type: 'reflection',
        storageKey: 'L12E3',
        question: 'Was könnte für ein Kind schön, was könnte schwierig sein, wenn eine neue Patchwork-Familie entsteht? Nenne je ein Beispiel.',
        placeholder: 'Schön könnte sein ... Schwierig könnte sein ...',
        minLength: 30,
        impulse: [
          'Schön: neue Geschwister, mehr Menschen, die für einen da sind.',
          'Schwierig: sich an neue Personen und Regeln gewöhnen, das eigene Zimmer teilen.',
          'Beides darf gleichzeitig stimmen &ndash; Gefühle dürfen gemischt sein.'
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 13,
    title: 'Regenbogenfamilie, Alleinerziehende & Adoption',
    explanation: {
      html: `
        <h2>Regenbogenfamilie, Alleinerziehende und Adoption</h2>
        <p>Familien sind bunt &ndash; im wahrsten Sinne des Wortes. Hier lernst du drei weitere Formen kennen.</p>

        <div class="info-card">
          <h3>Die Regenbogenfamilie</h3>
          <p>In einer <strong>Regenbogenfamilie</strong> sind die Eltern zwei Frauen oder zwei Männer. Der Regenbogen ist ein Zeichen für Vielfalt. Solche Familien können Kinder zum Beispiel durch Adoption bekommen.</p>
        </div>

        <div class="info-card">
          <h3>Alleinerziehende</h3>
          <p><strong>Alleinerziehend</strong> bedeutet, dass ein Elternteil &ndash; meist die Mutter oder der Vater &ndash; die Kinder allein großzieht. Das ist oft anstrengend, aber auch hier gibt es viel Liebe und Zusammenhalt.</p>
        </div>

        <div class="info-card">
          <h3>Adoption</h3>
          <p>Bei einer <strong>Adoption</strong> nehmen Erwachsene ein Kind als ihr eigenes an, das nicht ihr leibliches Kind ist. Wichtig: Adoptierte Kinder haben <strong>genau die gleichen Rechte</strong> wie leibliche Kinder. Vor dem Gesetz gibt es keinen Unterschied.</p>
        </div>

        <svg viewBox="0 0 440 190" role="img" aria-label="Regenbogenfamilie und Familie mit Alleinerziehender" style="width:100%;max-width:460px;display:block;margin:1em auto;">
          <rect x="10" y="15" width="190" height="160" rx="10" fill="#F9FAFB" stroke="#8B5CF6" stroke-width="2"/>
          <text x="105" y="37" text-anchor="middle" font-size="12" fill="#8B5CF6" font-weight="bold">Regenbogenfamilie</text>
          <circle cx="75" cy="85" r="17" fill="#A78BFA"/>
          <circle cx="135" cy="85" r="17" fill="#A78BFA"/>
          <circle cx="105" cy="138" r="11" fill="#FBBF24"/>
          <text x="105" y="166" text-anchor="middle" font-size="10" fill="#6B7280">zwei Eltern + Kind</text>
          <rect x="240" y="15" width="190" height="160" rx="10" fill="#F9FAFB" stroke="#16A34A" stroke-width="2"/>
          <text x="335" y="37" text-anchor="middle" font-size="12" fill="#16A34A" font-weight="bold">Alleinerziehend</text>
          <circle cx="335" cy="85" r="17" fill="#93C5FD"/>
          <circle cx="310" cy="138" r="11" fill="#FBBF24"/>
          <circle cx="360" cy="138" r="11" fill="#FBBF24"/>
          <text x="335" y="166" text-anchor="middle" font-size="10" fill="#6B7280">ein Elternteil + Kinder</text>
        </svg>

        <div class="warning-box">
          <strong>Wichtig:</strong> Es gibt nicht <em>die eine</em> richtige Familie. Jede Familienform ist gleich viel wert. Worauf es ankommt, ist nicht die Form, sondern dass die Menschen füreinander sorgen und sich lieben.
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Wer die Vielfalt von Familien kennt, begegnet anderen mit Respekt &ndash; und merkt: Auch die eigene Familie muss keiner Vorlage entsprechen, um eine gute Familie zu sein.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Drei Wege zu einer Familie',
      steps: [
        {
          label: 'Liam',
          html: `<p>Liam hat zwei Mütter. Sie haben ihn als Baby adoptiert. Für ihn ist das völlig normal &ndash; es sind einfach seine Eltern.</p>`
        },
        {
          label: 'Noah',
          html: `<p>Noah lebt allein mit seinem Vater. Sein Vater arbeitet und kümmert sich um alles. Manchmal hilft die Nachbarin. Sie sind ein starkes Team.</p>`
        },
        {
          label: 'Sara',
          html: `<p>Sara wurde adoptiert, als sie drei Jahre alt war. Vor dem Gesetz ist sie das vollwertige Kind ihrer Eltern &ndash; mit allen Rechten, genau wie ein leibliches Kind.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'matching',
        question: 'Ordne die Begriffe ihrer Erklärung zu:',
        pairs: [
          { left: 'Regenbogenfamilie', right: 'Familie mit zwei Müttern oder zwei Vätern' },
          { left: 'Alleinerziehend', right: 'ein Elternteil zieht die Kinder allein groß' },
          { left: 'Adoption', right: 'ein Kind wird rechtlich als eigenes Kind angenommen' }
        ]
      },
      {
        type: 'multiple-choice',
        question: 'Welche Aussage über <strong>adoptierte Kinder</strong> stimmt?',
        options: [
          'Sie haben weniger Rechte als leibliche Kinder.',
          'Sie haben genau die gleichen Rechte wie leibliche Kinder.',
          'Sie dürfen nicht in der Familie bleiben.',
          'Sie sind keine richtigen Familienmitglieder.'
        ],
        correct: 1,
        explanation: 'Richtig! Vor dem Gesetz sind adoptierte Kinder leiblichen Kindern völlig gleichgestellt &ndash; mit allen Rechten.',
        wrongExplanations: {
          0: 'Falsch &ndash; sie haben genau die gleichen Rechte, nicht weniger.',
          2: 'Das Gegenteil ist richtig: Sie gehören fest zur Familie.',
          3: 'Adoptierte Kinder sind vollwertige Familienmitglieder.'
        }
      },
      {
        type: 'reflection',
        storageKey: 'L13E3',
        question: 'Warum ist es wichtig, dass alle Familienformen mit dem gleichen Respekt behandelt werden? Schreibe deine Meinung auf.',
        placeholder: 'Ich finde, dass ...',
        minLength: 30,
        impulse: [
          'Kein Kind hat sich seine Familie ausgesucht &ndash; und jedes Kind verdient Respekt.',
          'Was eine Familie ausmacht, ist Liebe und Zusammenhalt, nicht die Form.'
        ],
        perspectivesTitle: 'So könnten verschiedene Kinder es erleben:',
        perspectives: [
          { rolle: 'Liam', text: 'Manchmal fragen mich Leute komisch nach meinen zwei Müttern. Dabei sind sie einfach meine Eltern.' },
          { rolle: 'Noah', text: 'Mein Papa schafft das allein super. Ich finde es blöd, wenn Leute denken, uns fehle etwas.' },
          { rolle: 'Sara', text: 'Ich bin adoptiert &ndash; aber das macht meine Familie kein bisschen weniger zu meiner Familie.' }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------
  {
    id: 14,
    title: 'Familienformen im Überblick',
    explanation: {
      html: `
        <h2>Familienformen im Überblick</h2>
        <p>Du hast jetzt viele Familienformen kennengelernt. In dieser Lektion bringst du alles noch einmal zusammen und festigst dein Wissen.</p>

        <div class="analogy-box">
          <strong>Analogie aus dem Alltag:</strong> Familienformen sind wie verschiedene Hausformen &ndash; Reihenhaus, Wohnung, Bauernhof. Sie sehen unterschiedlich aus, aber in jedem kann ein gutes Zuhause sein.
        </div>

        <div class="info-card">
          <h3>Alle Formen auf einen Blick</h3>
          <table class="icon-table">
            <tr><th>Form</th><th>Kurz erklärt</th></tr>
            <tr><td>Kernfamilie</td><td>Eltern und ihre Kinder</td></tr>
            <tr><td>Großfamilie</td><td>mehrere Generationen zusammen</td></tr>
            <tr><td>Patchwork-Familie</td><td>neue Familie aus Teilen früherer Familien</td></tr>
            <tr><td>Stieffamilie</td><td>mit Stiefelternteil und/oder Stiefgeschwistern</td></tr>
            <tr><td>Regenbogenfamilie</td><td>zwei Mütter oder zwei Väter</td></tr>
            <tr><td>Alleinerziehende</td><td>ein Elternteil zieht die Kinder allein groß</td></tr>
          </table>
        </div>

        <div class="tip-box">
          <strong>Merke:</strong> So unterschiedlich die Formen sind &ndash; was sie alle zu einer Familie macht, ist immer dasselbe: Die Menschen sorgen füreinander und halten zusammen.
        </div>

        <div class="why-context">
          <strong>Warum lernen wir das?</strong> Mit diesem Überblick erkennst du verschiedene Familien in deinem Umfeld wieder und kannst respektvoll darüber sprechen.
        </div>
      `
    },
    example: {
      title: 'Beispiel: Erkennst du die Familienformen wieder?',
      steps: [
        {
          label: 'Familie A',
          html: `<p>Mama, Papa, zwei Kinder. &rarr; Das ist eine <strong>Kernfamilie</strong>.</p>`
        },
        {
          label: 'Familie B',
          html: `<p>Mama lebt mit ihrem neuen Partner zusammen, jeder hat ein Kind aus einer früheren Beziehung mitgebracht. &rarr; Das ist eine <strong>Patchwork-Familie</strong>.</p>`
        },
        {
          label: 'Familie C',
          html: `<p>Zwei Väter haben ein Kind adoptiert. &rarr; Das ist eine <strong>Regenbogenfamilie</strong>.</p>`
        }
      ]
    },
    exercises: [
      {
        type: 'matching',
        question: 'Ordne jede Familienform ihrer Erklärung zu:',
        pairs: [
          { left: 'Kernfamilie', right: 'Eltern und ihre Kinder' },
          { left: 'Großfamilie', right: 'mehrere Generationen leben zusammen' },
          { left: 'Patchwork-Familie', right: 'neue Familie aus Teilen früherer Familien' },
          { left: 'Regenbogenfamilie', right: 'zwei Mütter oder zwei Väter' },
          { left: 'Alleinerziehende', right: 'ein Elternteil zieht die Kinder allein groß' }
        ]
      },
      {
        type: 'ordering',
        question: 'Bringe die Sätze in eine sinnvolle Reihenfolge, sodass ein guter Merksatz entsteht:',
        items: [
          'sorgen füreinander und halten zusammen.',
          'Familien sehen ganz unterschiedlich aus,',
          'aber in jeder Form gilt: Die Menschen'
        ],
        correctOrder: [1, 2, 0]
      },
      {
        type: 'reflection',
        storageKey: 'L14E3',
        question: 'Welche Familienform kennst du aus deinem eigenen Umfeld (zum Beispiel bei Freunden oder Verwandten)? Beschreibe sie kurz, ohne Namen zu nennen.',
        placeholder: 'Ich kenne eine ...',
        minLength: 30,
        impulse: [
          'Vielleicht fällt dir auf, dass es in deinem Umfeld mehrere verschiedene Formen gibt.',
          'Genau das zeigt: Vielfalt bei Familien ist heute ganz normal.'
        ]
      }
    ]
  }
];
