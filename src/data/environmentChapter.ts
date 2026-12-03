import { ChapterData } from '../types/curriculum';

export const ENVIRONMENT_CHAPTER: ChapterData = {
  number: 13,
  slug: 'our-environment',
  title: 'Our Environment',
  unitId: 'V',
  unitName: 'Natural Resources',
  subjectArea: 'Environmental Science',
  examStatus: 'Board Examination Eligible (2026–27 · 5 Marks Unit V)',
  bigPicture: {
    about:
      'Examines ecosystem components, unidirectional 10% energy flow across food chains and webs, biological magnification of non-biodegradable toxins, ozone layer chemistry, and solid waste management.',
    whyImportant:
      'Accounts for the entire 5 marks of Unit V (Natural Resources)—high-scoring, reasoning-focused questions on food-web disruption, 10% energy math, and ozone depletion.',
    realWorldConnection:
      'DDT biomagnification in birds and humans, Montreal Protocol phasing out CFCs, kulhad/paper vs plastic disposables, and household wet-vs-dry waste segregation.',
    keyTakeaway:
      'Energy flow in an ecosystem is strictly **unidirectional** with only ~10% passed up each trophic level, whereas persistent toxins **concentrate upward** (biomagnification).',
  },
  masterNotes: {
    ncertChapterRef: 'NCERT Class X Science, Chapter 13 (pp. 208–216)',
    coreConcepts: [
      {
        heading: 'Ecosystem Components, Food Chains & Food Webs',
        points: [
          '**Ecosystem**: Functional unit of interacting **biotic** (plants, animals, decomposers) and **abiotic** (temperature, rainfall, wind, soil, minerals) components. Natural (forest, pond, lake) vs Artificial/Man-made (aquarium, crop field—requires manual cleaning since natural decomposers are insufficient).',
          '**Trophic Levels**: T₁ Producers (autotrophs) → T₂ Primary consumers (herbivores) → T₃ Secondary consumers (small carnivores) → T₄ Tertiary consumers (top carnivores). **Decomposers** (bacteria & fungi) recycle dead matter into soil nutrients.',
          '**Food Web**: Interconnected network of food chains providing alternative feeding paths and ecosystem stability.',
        ],
      },
      {
        heading: '10% Law & Biological Magnification',
        points: [
          'Green plants capture only about **1%** of solar energy falling on leaves.',
          '**Lindeman’s 10% Law**: On average, only **10%** of organic energy at one trophic level passes to the next consumer level; ~90% is lost as heat, respiration, digestion, and life processes. Hence food chains rarely exceed **3–4 trophic levels**.',
          '**Unidirectional Energy Flow**: Energy captured by autotrophs does not revert back to solar input, nor does herbivore energy return to plants.',
          '**Biological Magnification**: Non-biodegradable pesticides/chemicals (like DDT) wash into soil/water, resist breakdown, and accumulate in progressively higher concentrations at each trophic level—**highest in humans** (top of food chains).',
        ],
      },
      {
        heading: 'Ozone Layer & Waste Management',
        points: [
          '**Ozone (O₃)**: At ground level it is a deadly poison; in the upper **stratosphere** it shields Earth from harmful **UV radiation** (which causes skin cancer in humans).',
          '**Formation**: UV splits O₂ → O + O; free atomic O combines with O₂ → **O₃**.',
          '**Depletion & Montreal Protocol**: **CFCs** (chlorofluorocarbons from refrigerants/aerosol sprays) triggered ozone thinning in the 1980s. The **1987 UNEP Montreal Protocol** froze CFC production globally.',
          '**Biodegradable vs Non-biodegradable**: Enzyme-specific breakdown separates biological wastes (paper, vegetable peels) from persistent synthetic plastics.',
        ],
      },
    ],
    definitions: [
      {
        term: 'Biological Magnification',
        statement:
          'Progressive increase in concentration of harmful non-biodegradable chemicals (such as pesticides) at each successive trophic level along a food chain.',
        sourceRef: 'NCERT Ch. 13, p. 212',
      },
      {
        term: '10% Law of Energy Transfer',
        statement:
          'Only about 10% of the energy available in one trophic level is converted into body mass and transferred to the next higher trophic level.',
        sourceRef: 'NCERT Ch. 13, p. 210',
      },
    ],
    comparisons: [
      {
        title: 'Biodegradable vs Non-Biodegradable Wastes',
        headers: ['Feature', 'Biodegradable', 'Non-Biodegradable'],
        rows: [
          ['Decomposer action', 'Broken down by microbial enzymes', 'Inert to biological enzymes; persist for centuries'],
          ['Examples', 'Fruit peels, paper, cotton, sewage', 'Plastics, DDT, glass, synthetic polymers'],
          ['Environmental risk', 'Temporary foul odour/vectors if uncollected', 'Biomagnification, soil choking, microplastic hazard'],
        ],
      },
    ],
    everydayApplications: [
      'Segregating biodegradable kitchen waste for composting reduces landfill methane and returns mineral nutrients to soil.',
      'Switching from CFC coolants to ozone-safe refrigerants helped halt stratospheric ozone thinning.',
    ],
    frequentlyConfused: [
      {
        misconception: 'Green plants pass 10% of incident sunlight energy to herbivores.',
        clarification:
          'Plants capture only **~1% of sunlight** falling on their leaves! Then **10%** of *that stored chemical energy* passes from producers (T₁) to herbivores (T₂).',
      },
      {
        misconception: 'Ozone depletion and global warming are the exact same phenomenon.',
        clarification:
          'Stratospheric ozone blocks **UV radiation** and is damaged mainly by **CFCs**; global warming traps infrared heat via greenhouse gases (CO₂, CH₄).',
      },
    ],
  },
  diagram: {
    id: 'trophic-energy-pyramid',
    title: '10% Energy Flow Pyramid & Biomagnification Gradient',
    processExplanation:
      'Available energy shrinks by 90% at every upward trophic transfer (1% solar capture → 10% → 10% → 10%), while persistent non-biodegradable pesticides amplify upward to peak in apex predators.',
    sourceRef: 'NCERT Class X Science, Fig. 13.1 & 13.2, pp. 210–211',
    labels: [
      { id: 1, name: 'Producers (T₁ · Autotrophs)', role: 'Capture ~1% of sunlight energy via photosynthesis to form base biomass.' },
      { id: 2, name: 'Primary Consumers (T₂ · Herbivores)', role: 'Receive 10% of T₁ energy; 90% spent in plant respiration/heat.' },
      { id: 3, name: 'Secondary Consumers (T₃ · Small Carnivores)', role: 'Receive 10% of T₂ energy; toxin concentration rises further.' },
      { id: 4, name: 'Tertiary Consumers (T₄ · Top Carnivores)', role: 'Receive minimal energy (0.1% of T₁), limiting chains to 3–4 steps; peak biomagnification.' },
      { id: 5, name: 'Decomposers (Bacteria & Fungi)', role: 'Break down dead remains across all trophic levels to replenish inorganic soil nutrients.' },
    ],
    indirectQuestion: {
      question:
        'If all carnivores (frogs/snakes) are completely removed from a grassland food chain (Grass → Grasshopper → Frog → Snake), predict the immediate and delayed ecological effects.',
      answer:
        'Without frogs, grasshopper population explodes rapidly and overgrazes grass, eventually leading to grass depletion and starvation collapse of the grasshoppers themselves.',
    },
    difficultQuestion: {
      question:
        'In an ecosystem receiving 50,000 J of solar radiation on green leaves, calculate the energy available to the hawk in the food chain: Plants → Mice → Snakes → Hawks, and state the energy lost at the Mice → Snakes step.',
      answer:
        'Plants capture 1% of solar energy: `0.01 × 50,000 = 500 J` (T₁). Mice (T₂) receive 10% of 500 = `50 J`. Snakes (T₃) receive 10% of 50 = `5 J` (so `50 − 5 = 45 J` is lost at Mice→Snakes). Hawks (T₄) receive 10% of 5 = **0.5 J**.',
    },
  },
  formulaReactionSheet: {
    chemistryEquations: [
      {
        name: 'Stratospheric Ozone Formation',
        equation: 'O₂ —UV→ O + O;   O + O₂ → O₃ (Ozone)',
        type: 'Photochemical Synthesis',
        conditions: 'High-energy UV radiation in stratosphere',
        observation: 'Protective UV-absorbing ozone layer maintained in equilibrium.',
      },
    ],
    biologyPathways: [
      {
        title: '10% Trophic Transfer Chain',
        pathway: 'Sun (100%) —[1% captured]→ Producers (E) —[10%]→ Herbivores (0.1E) —[10%]→ Secondary (0.01E) —[10%]→ Tertiary (0.001E)',
        keyAgents: 'Photosynthesis + cellular respiration loss',
        outcome: 'Explains upright energy pyramid and 3–4 step food chain cap.',
      },
    ],
    memoryRule:
      '1% from Sun to Leaf; 10% from Trophic Level to Trophic Level! Energy shrinks upward; Toxins grow upward.',
  },
  practicals: [
    {
      title: 'Maintaining a Balanced Aquarium Ecosystem & Local Biodegradable Waste Audit',
      sourceRef: 'NCERT Class X Science Activities 13.1 & 13.5 (pp. 208, 214)',
      objective: 'Observe producer-consumer-decomposer interdependence in a closed aquatic setup and classify domestic solid wastes.',
      apparatus: ['Glass jar/aquarium', 'Aquatic plants (Hydrilla)', 'Small fish', 'Aerator/fish food', 'Domestic waste sample log'],
      principle: 'Natural ecosystems self-sustain via nutrient recycling by decomposers; artificial aquaria lack adequate natural scavengers/decomposers.',
      variables: 'Presence vs absence of aquatic plants & periodic cleaning.',
      procedureSummary:
        'Set up aquatic plants + fish in aerated jar and log water clarity/oxygenation; audit kitchen vs packaged waste over 7 days and test composting.',
      expectedObservation: 'Without periodic cleaning, uneaten food and fish waste turn water cloudy due to insufficient decomposers compared to a natural pond.',
      inference: 'Decomposers are mandatory recyclers of ecosystems; kitchen waste composts cleanly while plastics remain intact.',
      precautions: ['Do not overcrowd fish or overfeed in classroom aquaria.', 'Wash hands thoroughly after sorting waste samples.'],
      practicalQuestion: {
        question: 'Why does a natural pond not need weekly cleaning like a home aquarium?',
        answer: 'A natural pond contains diverse microbes, fungi, and bottom-dwelling decomposers plus balanced producer-consumer ratios that continuously recycle waste nutrients.',
      },
    },
  ],
  recap30Sec: {
    essentialPoints: [
      'Ecosystem = Biotic + Abiotic; Decomposers recycle nutrients back to producers.',
      'Plants trap ~1% solar energy; only 10% transfers up each trophic level (unidirectional).',
      'Food chains stay short (3–4 levels) because very little usable energy remains at level 4.',
      'Non-biodegradable toxins (DDT) undergo biomagnification—highest concentration in humans.',
      'Stratospheric O₃ (O₂ + UV → O + O; O + O₂ → O₃) shields UV; damaged by CFCs (1987 Montreal Protocol).',
    ],
    keywords: ['Trophic Level', '10% Law', 'Food Web', 'Biomagnification', 'Decomposers', 'Ozone', 'CFCs', 'Montreal Protocol'],
    memoryTrick: 'Pesticides go UP (Biomagnify), Energy goes DOWN (10% Rule), Sun goes IN ONCE (Unidirectional).',
    conceptConnection: 'Synthetic polymers from Ch. 4 explain why plastics resist microbial enzymes and become non-biodegradable.',
  },
  numericals: [
    {
      id: 'ch13-num-1',
      tier: 'Board Standard',
      problem:
        'In the food chain Grass → Deer → Lion, if 200 J of energy is available to the Lion, how much energy was available at the Producer (Grass) level? Also compute the solar energy falling on the grass if plants capture 1% of incident sunlight.',
      expectedNumericValue: 20000,
      expectedUnit: 'J (at Grass)',
      given: ['Energy at Lion (T₃) = 200 J', '10% energy transfer between trophic levels', '1% solar capture by plants'],
      formula: 'E(T₂) = 10 × E(T₃);   E(T₁) = 10 × E(T₂);   E_solar = 100 × E(T₁)',
      substitution: 'E(Deer) = 10 × 200 = 2,000 J;  E(Grass) = 10 × 2,000 = 20,000 J',
      calculation: 'E_solar = 100 × 20,000 = 2,000,000 J (2 × 10⁶ J)',
      finalAnswer: '20,000 J at Grass level (2,000,000 J incident solar energy)',
    },
  ],
  competencyBank: [
    {
      id: 'ch13-comp-1',
      level: 'Level 1 – Foundation',
      category: 'Cause & Effect',
      question: 'Why are bacteria and fungi called decomposers, and what happens if they vanish from an ecosystem?',
      answer:
        'They secrete enzymes to break down complex organic dead remains into simple inorganic substances. Without them, dead bodies/wastes would pile up and mineral nutrient replenishment for plants would halt.',
      conceptTag: 'Role of Decomposers',
    },
    {
      id: 'ch13-comp-2',
      level: 'Level 2 – Application',
      category: 'Real-Life Application',
      question: 'Why did replacing plastic cups with earthen kulhads on Indian trains prove environmentally problematic at large scale?',
      answer:
        'Although kulhads are biodegradable, manufacturing millions daily stripped vast quantities of fertile topsoil from agricultural land.',
      conceptTag: 'Sustainable Disposables',
    },
    {
      id: 'ch13-comp-3',
      level: 'Level 3 – Analytical',
      category: 'Data / Graph Interpretation',
      question:
        'DDT concentrations in an aquatic food chain were measured as: Water 0.000003 ppm, Zooplankton 0.04 ppm, Small Fish 0.5 ppm, Large Fish 2.0 ppm, Fish-eating Bird 25 ppm. Explain the sharp rise at each step.',
      answer:
        'DDT is non-biodegradable and fat-soluble; organisms cannot metabolise or excrete it. As each predator consumes large biomass from the trophic level below, DDT accumulates cumulatively—a phenomenon called **biological magnification**.',
      conceptTag: 'Biomagnification Data',
    },
    {
      id: 'ch13-comp-4',
      level: 'Level 4 – Advanced Board Challenge',
      category: 'Integrated Concept',
      question:
        'Explain why energy flow in a biosphere is strictly unidirectional whereas nutrient flow is cyclic, and show how ozone chemistry shifts from protective in the stratosphere to toxic at ground level.',
      answer:
        'Energy lost as metabolic heat at every trophic transfer dissipates into the environment and cannot be re-harvested by plants, forcing continuous solar input (unidirectional). Conversely, decomposers mineralise C, N, and minerals from dead biomass back into soil for reuse by producers (cyclic). In the stratosphere, O₃ absorbs harmful UV-B rays, whereas at troposphere ground level O₃ is a strong oxidising pollutant damaging lung tissue.',
      conceptTag: 'Energy vs Nutrient Cycling & Ozone',
    },
  ],
  mcqDrill: [
    {
      id: 'ch13-q1',
      slotLabel: 'Q1 · Direct NCERT Concept',
      question: 'Which of the following groups contain ONLY biodegradable items?',
      options: [
        'Grass, flowers, and leather',
        'Grass, wood, and plastic',
        'Fruit-peels, cake, and lime-juice',
        'Both (a) and (c)',
      ],
      correctIndex: 3,
      explanation: 'NCERT Exercise Q1: Grass, flowers, leather, fruit-peels, cake, and lime-juice are all biological and biodegradable (plastic is not).',
      conceptTag: 'Biodegradable Materials',
    },
    {
      id: 'ch13-q2',
      slotLabel: 'Q2 · Principle, Formula or Reaction',
      question: 'In a food chain, if 10,000 J of energy is available to producers, how much energy reaches the tertiary consumer (4th trophic level)?',
      options: ['1,000 J', '100 J', '10 J', '1 J'],
      correctIndex: 2,
      explanation: 'T₁ = 10,000 J → T₂ = 1,000 J → T₃ = 100 J → T₄ = 10 J (10% law).',
      conceptTag: '10% Energy Law',
    },
    {
      id: 'ch13-q3',
      slotLabel: 'Q3 · Assertion & Reason',
      question: 'Evaluate the following Assertion and Reason:',
      assertion: 'Food chains generally consist of only three or four trophic levels.',
      reason: 'Only about 10% of energy is transferred to the next trophic level, leaving negligible usable energy beyond four steps.',
      options: [
        'Both A and R are true, and R is the correct explanation of A.',
        'Both A and R are true, but R is not the correct explanation of A.',
        'A is true, but R is false.',
        'A is false, but R is true.',
      ],
      correctIndex: 0,
      explanation: '90% loss at each step restricts viable food chain length to 3–4 levels (NCERT p. 210).',
      conceptTag: 'Trophic Chain Length',
    },
    {
      id: 'ch13-q4',
      slotLabel: 'Q4 · Statement / Matching',
      question: 'Which international agreement of 1987 aimed to freeze CFC production at 1986 levels?',
      options: ['Kyoto Protocol', 'Montreal Protocol', 'Paris Agreement', 'Basel Convention'],
      correctIndex: 1,
      explanation: 'NCERT p. 213: United Nations Environment Programme (UNEP) forged the Montreal Protocol in 1987.',
      conceptTag: 'Ozone Protection',
    },
    {
      id: 'ch13-q5',
      slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
      question:
        'A pond receives runoff containing persistent non-biodegradable insecticide. Which organism in the chain Algae → Crustacean → Small Fish → Kingfisher bird will show the HIGHEST insecticide concentration per kg tissue?',
      options: ['Algae', 'Crustacean', 'Small Fish', 'Kingfisher bird'],
      correctIndex: 3,
      explanation: 'Due to biological magnification, the apex predator (Kingfisher bird) accumulates the highest toxin concentration.',
      conceptTag: 'Biomagnification',
    },
  ],
  pyqTrends: {
    sourceSummary: 'Observed across CBSE Class 10 Board Papers (2019–2024) and Official SQPs (2024–26).',
    rows: [
      {
        category: 'Repeated Concepts',
        analysis: '10% energy law calculations; Biological magnification; Ozone formation & CFC depletion; Role of decomposers.',
        evidenceSource: 'Observed in CBSE 2019, 2020, 2023 & 2024',
      },
      {
        category: 'Important Diagrams',
        analysis: 'Trophic pyramid / Energy flow diagram (10% flow) and food-web arrows.',
        evidenceSource: 'Observed in CBSE 2023 & SQPs',
      },
      {
        category: 'Numerical Patterns',
        analysis: 'Forward and backward energy calculation across 3–4 trophic levels (watching 1% solar capture trap!).',
        evidenceSource: 'Observed in CBSE 2020, 2023 & 2024–26 SQPs',
      },
      {
        category: 'Practical Questions',
        analysis: 'Why aquaria need cleaning compared to natural ponds; waste segregation.',
        evidenceSource: 'Observed in CBSE Competency Questions',
      },
      {
        category: 'Competency Questions',
        analysis: 'Predicting population ripple effects if one trophic organism is wiped out; evaluating eco-friendly packaging.',
        evidenceSource: 'Observed in CBSE 2024 & 2025–26 SQPs',
      },
      {
        category: 'Important NCERT Topics',
        analysis: 'All sections of Ch. 13 (pp. 208–216)—high marks-to-pages return for 5-mark Unit V.',
        evidenceSource: 'Direct NCERT Ch. 13',
      },
    ],
    priorityFocus: [
      'Always read carefully whether the starting number is "Incident Solar Energy" (use 1% first!) or "Energy at Producers" (use 10%).',
      'Write both UV equations for ozone formation (`O₂ → O + O` and `O + O₂ → O₃`).',
    ],
  },
};
