export interface Tool {
  id: string;
  slug: string;
  name: string; // for compatibility
  name_en: string;
  name_fr: string;
  description_en: string;
  description_fr: string;
  category: 'Game' | 'Music' | 'Utility';
  icon: string;
  article_en: string;
  article_fr: string;
  engineUrl?: string;
}

export const tools: Tool[] = [
  {
    id: '1',
    slug: 'circle-precision-challenge',
    name: 'Precision Trainer',
    name_en: 'Circle Precision Trainer',
    name_fr: 'Entraîneur de Précision',
    description_en: 'Test and optimize your hand-eye coordination by targeting the exact center of expanding circles.',
    description_fr: 'Testez et optimisez votre coordination œil-main en ciblant le centre exact des cercles en expansion.',
    category: 'Game',
    icon: 'Target',
    engineUrl: '/engines/game/circle-precision/index.html',
    article_en: `
      <h2>The Science of Core Precision Pointing</h2>
      <p>Precision Trainer is more than just a quick mini-game; it is a standardized tactical assessment of user's spatial mechanics, micro-correction capabilities, and raw latency response. In modern high-tier competitive gaming and rapid cybernetic interfacing, every millisecond dictates output superiority.</p>
      <h3>Why Accuracy Matters</h3>
      <p>Accuracy profiling relies on visual tracking loops. By consistently testing your target focus on expanding and contracting canvas anchors, you enhance custom motor reflexes and strengthen cortical prediction algorithms inside your visual system.</p>
      <p>Our custom software measures coordinate offsets with sub-pixel alignment reporting. Use this daily to calibration-tune your physical peripherals, optimize dpi values, and lock in the ultimate state of cognitive focus before launching any production or competitive session.</p>
    `,
    article_fr: `
      <h2>La Science du Pointage de Précision</h2>
      <p>L'Entraîneur de Précision est bien plus qu'un simple mini-jeu ; il s'agit d'une évaluation tactique standardisée de votre mécanique spatiale, de vos capacités de micro-correction et de vos temps de réaction. Dans l'arène du haut niveau et des interfaces cybernétiques rapides, chaque milliseconde dicte la supériorité des performances.</p>
      <h3>Pourquoi la Précision est Importante</h3>
      <p>Le profilage de l'exactitude repose sur des boucles de suivi dynamique. En testant régulièrement votre capacité à cliquer au centre des ancres géométriques, vous améliorez vos réflexes moteurs et renforcez les prédictions corticales de votre système visuel.</p>
      <p>Notre moteur de jeu mesure les écarts de coordonnées au sous-pixel près. Utilisez cet entraîneur quotidiennement pour calibrer vos périphériques physiques (souris, écran tactile), optimiser vos réglages DPI et atteindre un état de concentration cognitive suprême.</p>
    `
  },
  {
    id: '2',
    slug: 'midi-chord-generator',
    name: 'MIDI Chord Generator',
    name_en: 'MIDI Chord Generator Pro',
    name_fr: 'Générateur d\'Accord MIDI Pro',
    description_en: 'Instantly construct harmonically rich chord progressions and scale configurations for music production.',
    description_fr: 'Générez instantanément des suites d\'accords harmoniques et des gammes musicales pour vos productions.',
    category: 'Music',
    icon: 'Music',
    engineUrl: '/engines/music/midi-chord-generator/index.html',
    article_en: `
      <h2>Automated Harmony Crafting</h2>
      <p>Music production requires constant momentum. Our advanced MIDI chord engine helps music designers and studio composers bypass standard blocks by constructing modal architectures automatically.</p>
      <h3>Infinite Chord Architecture</h3>
      <p>Using pure circle-of-fifths algorithms together with multi-octave voicings, this tool suggests relative chords that fit custom musical scales perfectly. Explore Aeolian, Dorian, Lydian, and Phrygian configurations at a single click. Download standard files instantly and drop them straight into your choice DAW.</p>
      <p>With clean key signatures and customizable velocity variations, the MIDI generator turns complex audio engineering concepts into visual, drag-and-drop elements that fit right into any modern lo-fi, trap, or cinematic composition pipeline.</p>
    `,
    article_fr: `
      <h2>Création Harmonique Automatisée</h2>
      <p>La production musicale exige un élan créatif continu. Notre puissant moteur d'accords MIDI aide les compositeurs et designers sonores à surmonter le syndrome de la page blanche en échafaudant des structures modales de manière fluide et intuitive.</p>
      <h3>Architecture d'Accords Infinie</h3>
      <p>Grâce à des algorithmes de modulation basés sur le cycle des quintes et des voicings riches sur plusieurs octaves, cet outil propose des enchaînements d'accords parfaitement adaptés à vos configurations. Explorez les modes éolien, dorien, lydien et phrygien en un seul clic, et téléchargez les fichiers MIDI correspondants directement dans votre logiciel de création (DAW).</p>
      <p>Avec des signatures de clés d'une pureté absolue, ce générateur transforme des notions complexes de théorie musicale en éléments visuels simples, dynamisant ainsi votre flux de travail pour le hip-hop, la lo-fi, l'électro ou la musique de film.</p>
    `
  },
  {
    id: '3',
    slug: 'reaction-time-sniper',
    name: 'Reaction Time Sniper',
    name_en: 'Reaction Reflex Sniper',
    name_fr: 'Sniper de Temps de Réaction',
    description_en: 'Measure your instinctual visual reflex speeds. Benchmark against professional esports parameters.',
    description_fr: 'Mesurez votre vitesse de réflexe visuel. Comparez vos résultats aux paramètres des joueurs pro.',
    category: 'Game',
    icon: 'Zap',
    engineUrl: '/engines/game/reaction-sniper/index.html',
    article_en: `
      <h2>Neurotransmitters and Speed Benchmarks</h2>
      <p>The standard visual response window for adult humans hovers around 210ms to 250ms. High-speed training loops can lower this to sub-150ms ranges. Use Reaction Sniper to monitor your tactical alertness profile across continuous intervals.</p>
      <h3>Fine-Tuning Your Physics</h3>
      <p>External elements like visual display delay, input latency, and nutrition play measurable parts in visual processing. This benchmark tool uses lightweight hooks to record responses immediately, giving you a stable laboratory environment to analyze what variables maximize your peak reaction efficiency.</p>
      <p>Save your sessions, track average variance, and watch your neuro-visual acceleration profile sharpen with regular exercise.</p>
    `,
    article_fr: `
      <h2>Neurotransmetteurs et Mesures de Vitesse</h2>
      <p>Le temps de réaction moyen d'un être humain face à un stimulus visuel se situe entre 210ms et 250ms. Les athlètes d'e-sport de haut niveau atteignent régulièrement des vitesses inférieures à 150ms. Utilisez le Sniper de Réaction pour suivre l'état de votre vigilance cognitive au fil de la journée.</p>
      <h3>Optimisation de l'Environnement Physique</h3>
      <p>Des facteurs externes comme la latence de votre affichage (taux de rafraîchissement en Hz), le décalage d'entrée de votre clavier/souris et votre fatigue globale altèrent votre réactivité. Cet outil vous offre un cadre de test d'une neutralité scientifique absolue pour isoler vos performances maximales.</p>
      <p>Sauvegardez vos sessions de test, observez l'évolution de vos moyennes et accélérez votre réponse neuro-visuelle grâce à une pratique régulière.</p>
    `
  }
];
