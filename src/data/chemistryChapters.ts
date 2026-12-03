import { ChapterData } from '../types/curriculum';

export const CHEMISTRY_CHAPTERS: ChapterData[] = [
  {
    number: 1,
    slug: 'chemical-reactions-and-equations',
    title: 'Chemical Reactions and Equations',
    unitId: 'I',
    unitName: 'Chemical Substances – Nature and Behaviour',
    subjectArea: 'Chemistry',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Explains how substances rearrange atoms to form new products with distinct chemical properties, how to balance equations using conservation of mass, and how to classify reactions.',
      whyImportant:
        'Forms the symbolic and quantitative grammar for every chemistry chapter that follows—especially acids, metals, and carbon compounds.',
      realWorldConnection:
        'Respiration in cells, rusting of iron bridges, rancidity in packaged snacks, photographic decomposition of silver salts, and whitewashing walls.',
      keyTakeaway:
        'Atoms are neither created nor destroyed in a chemical reaction; every balanced equation reflects conservation of mass and observable energy or state changes.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 1 (pp. 1–16)',
      coreConcepts: [
        {
          heading: 'Indicators & Balancing of Chemical Equations',
          points: [
            'Observable signs of a chemical reaction: change in **state**, change in **colour**, **evolution of a gas**, and change in **temperature**.',
            'Law of Conservation of Mass: Total mass of elements in products equals total mass of elements in reactants (NCERT p. 3).',
            'Physical states are denoted as **(s)** solid, **(l)** liquid, **(g)** gas, and **(aq)** aqueous solution; conditions (heat Δ, catalyst, pressure) appear above/below the arrow.',
          ],
        },
        {
          heading: 'Five Core Reaction Types',
          points: [
            '**Combination**: Two or more reactants form a single product, e.g. CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat (exothermic slaking of lime).',
            '**Decomposition**: Single reactant breaks down via **Thermal** (heat), **Electrolytic** (electricity), or **Photolytic** (sunlight) energy—generally **endothermic**.',
            '**Displacement**: More reactive element displaces a less reactive element from its salt solution, e.g. Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s).',
            '**Double Displacement**: Exchange of ions between two aqueous compounds, often forming an insoluble **precipitate**, e.g. Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq).',
            '**Redox (Oxidation & Reduction)**: Gain of oxygen / loss of hydrogen is **oxidation**; loss of oxygen / gain of hydrogen is **reduction**.',
          ],
        },
        {
          heading: 'Effects of Oxidation in Everyday Life',
          points: [
            '**Corrosion**: Attack on metal surfaces by moisture, oxygen, or acids—reddish-brown rust (Fe₂O₃·xH₂O) on iron, black Ag₂S on silver, green basic copper carbonate on copper.',
            '**Rancidity**: Aerial oxidation of fats and oils causing foul smell and taste; prevented using **antioxidants**, airtight containers, refrigeration, or flushing chip bags with **nitrogen gas (N₂)**.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Balanced Chemical Equation',
          statement:
            'A chemical equation in which the number of atoms of each element remains identical on both the reactant side and the product side in accordance with the Law of Conservation of Mass.',
          sourceRef: 'NCERT Ch. 1, p. 3',
        },
        {
          term: 'Exothermic & Endothermic Reactions',
          statement:
            'Reactions that release heat along with product formation are exothermic (e.g., respiration, burning natural gas); reactions that absorb energy (heat, light, or electricity) are endothermic.',
          sourceRef: 'NCERT Ch. 1, pp. 7–10',
        },
        {
          term: 'Precipitation Reaction',
          statement:
            'Any reaction that produces an insoluble solid substance (precipitate) separating out from the aqueous solution.',
          sourceRef: 'NCERT Ch. 1, p. 11',
        },
      ],
      comparisons: [
        {
          title: 'Oxidation vs Reduction',
          headers: ['Criterion', 'Oxidation', 'Reduction'],
          rows: [
            ['Oxygen transfer', 'Gain of oxygen', 'Loss of oxygen'],
            ['Hydrogen transfer', 'Loss of hydrogen', 'Gain of hydrogen'],
            ['Agent role', 'Substance oxidised acts as Reducing Agent', 'Substance reduced acts as Oxidising Agent'],
            ['Example (CuO + H₂)', 'H₂ → H₂O (oxidised)', 'CuO → Cu (reduced)'],
          ],
        },
        {
          title: 'Displacement vs Double Displacement',
          headers: ['Feature', 'Displacement', 'Double Displacement'],
          rows: [
            ['Participants', 'One free element + one compound', 'Two ionic compounds in aqueous solution'],
            ['Mechanism', 'Higher-reactivity metal replaces lower one', 'Mutual exchange of cations and anions'],
            ['Typical sign', 'Colour change / metal deposit', 'White or coloured precipitate formation'],
          ],
        },
      ],
      everydayApplications: [
        'Whitewashing: Slaked lime Ca(OH)₂ reacts slowly with atmospheric CO₂ over 2–3 days to form a shiny layer of calcium carbonate (CaCO₃).',
        'Black-and-white photography uses photolytic decomposition of silver chloride (AgCl) and silver bromide (AgBr) in sunlight.',
        'Nitrogen flushing in snack packets displaces oxygen to inhibit lipid oxidation (rancidity).',
      ],
      frequentlyConfused: [
        {
          misconception: 'Oxidising agent gets oxidised.',
          clarification:
            'False. The **oxidising agent** oxidises the other substance and itself gets **reduced** (e.g. MnO₂ in MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂).',
        },
        {
          misconception: 'Respiration is endothermic because energy is used.',
          clarification:
            'Respiration is **exothermic**: glucose combines with oxygen in cells to release energy (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy).',
        },
      ],
    },
    diagram: {
      id: 'electrolysis-water',
      title: 'Electrolysis of Water (Activity 1.7)',
      processExplanation:
        'Passing direct electric current through water acidified with a few drops of dilute H₂SO₄ decomposes H₂O into hydrogen gas at the cathode and oxygen gas at the anode in a strict 2:1 volume ratio.',
      sourceRef: 'NCERT Class X Science, Fig. 1.6, p. 9',
      labels: [
        { id: 1, name: 'Plastic Mug & Rubber Stoppers', role: 'Holds acidified water and seals the two carbon electrodes cleanly.' },
        { id: 2, name: 'Anode (+ Graphitic Rod)', role: 'Positively charged electrode where O₂ gas bubbles collect (1 volume).' },
        { id: 3, name: 'Cathode (- Graphitic Rod)', role: 'Negatively charged electrode where H₂ gas bubbles collect (2 volumes).' },
        { id: 4, name: '6V DC Battery & Switch', role: 'Supplies electrical energy needed to drive the endothermic decomposition.' },
        { id: 5, name: 'Acidified Water (H₂O + dil. H₂SO₄)', role: 'Dilute acid increases ion concentration so pure water conducts electricity.' },
      ],
      indirectQuestion: {
        question:
          'Why does the gas collected in one inverted test tube occupy double the volume of the gas in the other test tube?',
        answer:
          'From 2H₂O(l) → 2H₂(g) + O₂(g), water contains hydrogen and oxygen atoms in a 2:1 molar ratio; therefore, H₂ gas evolved at the cathode has double the volume of O₂ evolved at the anode.',
      },
      difficultQuestion: {
        question:
          'If a student forgets to add dilute H₂SO₄ to distilled water and turns on the 6V switch, what happens and how would testing the gases later confirm identity?',
        answer:
          'Distilled water is a poor conductor of electricity due to negligible ions, so almost no decomposition occurs. Once acidified and electrolysed, a burning candle brought near the cathode gas burns with a pop sound (H₂), whereas the anode gas makes the flame glow brighter (O₂).',
      },
    },
    formulaReactionSheet: {
      chemistryEquations: [
        {
          name: 'Burning of Magnesium Ribbon',
          equation: '2Mg(s) + O₂(g) → 2MgO(s)',
          type: 'Combination & Oxidation',
          conditions: 'Ignition after cleaning with sandpaper',
          observation: 'Dazzling white flame; white powder of MgO forms.',
        },
        {
          name: 'Thermal Decomposition of Ferrous Sulphate',
          equation: '2FeSO₄(s) —Δ→ Fe₂O₃(s) + SO₂(g) + SO₃(g)',
          type: 'Thermal Decomposition',
          conditions: 'Strong heating in dry boiling tube',
          observation: 'Green crystals turn white then reddish-brown; pungent smell of burning sulphur.',
        },
        {
          name: 'Thermal Decomposition of Lead Nitrate',
          equation: '2Pb(NO₃)₂(s) —Δ→ 2PbO(s) + 4NO₂(g) + O₂(g)',
          type: 'Thermal Decomposition',
          conditions: 'Dry heating over burner flame',
          observation: 'Brown fumes of NO₂ evolved; yellow PbO residue remains.',
        },
        {
          name: 'Photolytic Decomposition of Silver Chloride',
          equation: '2AgCl(s) —Sunlight→ 2Ag(s) + Cl₂(g)',
          type: 'Photolytic Decomposition',
          conditions: 'Exposure to sunlight',
          observation: 'White AgCl turns grey due to formation of metallic silver.',
        },
        {
          name: 'Iron Nail in Copper Sulphate',
          equation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
          type: 'Displacement',
          conditions: 'Aqueous room temperature',
          observation: 'Blue solution fades to pale green; brownish copper coats the nail.',
        },
        {
          name: 'Barium Chloride + Sodium Sulphate',
          equation: 'Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)',
          type: 'Double Displacement (Precipitation)',
          conditions: 'Aqueous mixing',
          observation: 'Immediate insoluble white precipitate of BaSO₄.',
        },
      ],
      memoryRule:
        'OIL RIG for electron/oxygen clarity: Oxidation Is Loss of H / Gain of O; Reduction Is Gain of H / Loss of O.',
    },
    practicals: [
      {
        title: 'Performing & Classifying Reactions (CaO + H₂O; FeSO₄ Heating; Fe + CuSO₄; Na₂SO₄ + BaCl₂)',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiment 1',
        objective: 'Observe physical/chemical changes and classify reactions into combination, decomposition, displacement, and double displacement.',
        apparatus: ['Test tubes', 'Beaker', 'Test tube holder', 'Bunsen burner', 'Quicklime', 'Ferrous sulphate crystals', 'Iron nails', 'CuSO₄, BaCl₂ & Na₂SO₄ solutions'],
        principle: 'New substances form with characteristic heat exchange, colour change, gas evolution, or precipitation.',
        variables: 'Reactant pairs and external thermal energy.',
        procedureSummary:
          'Add water to CaO slowly; heat dry FeSO₄ crystals gently then strongly; immerse cleaned iron nail in CuSO₄ for 20 min; mix aqueous Na₂SO₄ and BaCl₂.',
        expectedObservation:
          'Beaker feels hot (CaO + H₂O); green FeSO₄ turns reddish-brown with pungent SO₂/SO₃; blue CuSO₄ turns pale green; white BaSO₄ precipitate settles.',
        inference: 'Demonstrates exothermic combination, thermal decomposition, metal displacement, and ionic precipitation.',
        precautions: [
          'Clean magnesium ribbon or iron nail with sandpaper to remove oxide layer before use.',
          'Point boiling tube mouth away from yourself and peers while heating FeSO₄ or Pb(NO₃)₂.',
          'Do not inhale SO₂ or NO₂ gases directly; waft gently only if instructed.',
        ],
        practicalQuestion: {
          question: 'Why must magnesium ribbon be rubbed with sandpaper prior to burning in air?',
          answer: 'To remove the protective layer of basic magnesium oxide/carbonate formed on its surface so pure Mg reacts readily with oxygen.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Balance equations to satisfy conservation of mass; never alter chemical subscripts.',
        'Combination = single product (usually exothermic); Decomposition = single reactant broken by heat/light/electricity (endothermic).',
        'Displacement requires a more reactive element; double displacement exchanges ions to yield a precipitate.',
        'Redox pairs oxidation and reduction simultaneously; oxidising agent itself gets reduced.',
        'Rusting (Fe₂O₃·xH₂O) and rancidity (lipid oxidation) are prevented by barrier coating and N₂/antioxidants.',
      ],
      keywords: ['Precipitation', 'Endothermic', 'Photolysis', 'Oxidising Agent', 'Rancidity', 'Corrosion'],
      memoryTrick: 'C-D-D-D-R: Combination, Decomposition, Displacement, Double Displacement, Redox.',
      conceptConnection: 'Thermal decomposition of CaCO₃ connects directly to limewater tests in Ch. 2 (Acids, Bases & Salts) and calcination in Ch. 3 (Metals).',
    },
    numericals: [
      {
        id: 'ch1-num-1',
        tier: 'Board Standard',
        problem:
          'In electrolysis of water, 18 mL of oxygen gas is collected at the anode. Calculate the volume of hydrogen gas collected at the cathode under identical temperature and pressure.',
        expectedNumericValue: 36,
        expectedUnit: 'mL',
        given: ['Volume of O₂ at anode = 18 mL', 'Balanced equation: 2H₂O(l) → 2H₂(g) + O₂(g)'],
        formula: 'Volume of H₂ : Volume of O₂ = 2 : 1',
        substitution: 'V(H₂) = 2 × V(O₂) = 2 × 18 mL',
        calculation: '2 × 18 = 36',
        finalAnswer: '36 mL of Hydrogen gas at the cathode',
      },
    ],
    competencyBank: [
      {
        id: 'ch1-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why is respiration considered an exothermic reaction according to NCERT?',
        answer:
          'During digestion, carbohydrates break down into glucose, which combines with oxygen in body cells (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy), releasing heat energy that keeps the body alive.',
        conceptTag: 'Exothermic Reactions',
      },
      {
        id: 'ch1-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question:
          'A shiny brown element X on heating in air becomes black in colour. Name element X and the black compound formed, and write the balanced equation.',
        answer:
          'Element X is Copper (Cu) and the black compound is Copper(II) oxide (CuO). Balanced equation: 2Cu(s) + O₂(g) —Δ→ 2CuO(s).',
        conceptTag: 'Oxidation of Metals',
      },
      {
        id: 'ch1-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'When potassium iodide solution is added to lead nitrate solution, a yellow precipitate forms. Identify the precipitate, name the reaction type, and write a balanced equation.',
        answer:
          'The yellow precipitate is Lead(II) iodide (PbI₂). Reaction type: Double displacement (precipitation). Balanced equation: Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq).',
        conceptTag: 'Double Displacement',
      },
      {
        id: 'ch1-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Case-Based Challenge',
        question:
          'A white salt A used in black-and-white photography turns grey on keeping in sunlight, releasing a greenish-yellow gas B. When heated strongly with manganese dioxide, concentrated HCl produces the same gas B. Identify A and B, classify both reactions, and identify the oxidising agent in the second reaction.',
        answer:
          'A is Silver chloride (AgCl) and B is Chlorine gas (Cl₂). Photolytic decomposition: 2AgCl(s) → 2Ag(s) + Cl₂(g). Second reaction: MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ (Redox reaction). Here MnO₂ is reduced to MnCl₂, so MnO₂ acts as the oxidising agent.',
        conceptTag: 'Photolysis & Redox Analysis',
      },
    ],
    mcqDrill: [
      {
        id: 'ch1-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'Which gas is flushed into bags of potato chips by manufacturers to prevent rancidity?',
        options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
        correctIndex: 1,
        explanation: 'Nitrogen (N₂) is unreactive and prevents aerial oxidation of fats and oils (NCERT Ch. 1, p. 13).',
        conceptTag: 'Rancidity Prevention',
      },
      {
        id: 'ch1-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'Which of the following correctly balances the thermal decomposition of lead nitrate?',
        options: [
          'Pb(NO₃)₂ → PbO + NO₂ + O₂',
          '2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂',
          '2Pb(NO₃)₂ → 2PbO + 2NO₂ + O₂',
          'Pb(NO₃)₂ → PbO + 2NO₂ + O₂',
        ],
        correctIndex: 1,
        explanation: 'Balancing Pb (2), N (4), and O (12 = 2 + 8 + 2) gives 2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂.',
        conceptTag: 'Balancing Equations',
      },
      {
        id: 'ch1-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Silver chloride turns grey when exposed to sunlight.',
        reason: 'Silver chloride undergoes thermal combination with atmospheric oxygen in sunlight.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 2,
        explanation: 'AgCl turns grey due to photolytic decomposition into Ag and Cl₂, not combination with oxygen.',
        conceptTag: 'Photolytic Decomposition',
      },
      {
        id: 'ch1-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'In the reaction MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, identify the correct pair of oxidised substance and oxidising agent:',
        options: [
          'Oxidised: MnO₂; Oxidising agent: HCl',
          'Oxidised: HCl; Oxidising agent: MnO₂',
          'Oxidised: MnCl₂; Oxidising agent: H₂O',
          'Oxidised: Cl₂; Oxidising agent: MnCl₂',
        ],
        correctIndex: 1,
        explanation: 'HCl loses hydrogen to become Cl₂ (oxidised), while MnO₂ loses oxygen to become MnCl₂ (reduced, hence oxidising agent).',
        conceptTag: 'Redox Identification',
      },
      {
        id: 'ch1-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'During electrolysis of acidified water, a student collects gas X at the cathode and gas Y at the anode. If 10 mL of Y is collected, what happens when a burning splinter is brought near X?',
        options: [
          'Gas X has volume 5 mL and extinguishes the splinter quietly.',
          'Gas X has volume 20 mL and burns with a pop sound.',
          'Gas X has volume 10 mL and turns limewater milky.',
          'Gas X has volume 20 mL and makes the flame glow brighter without sound.',
        ],
        correctIndex: 1,
        explanation: 'At the cathode, H₂ gas collects in double the volume of O₂ (2 × 10 = 20 mL) and burns with a characteristic pop sound.',
        conceptTag: 'Electrolysis of Water',
      },
    ],
    pyqTrends: {
      sourceSummary:
        'Observed across CBSE Class 10 Science Board Papers (2019–2024 Sets) and Official CBSE Sample Question Papers (2024–25 / 2025–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Thermal decomposition of FeSO₄ and Pb(NO₃)₂; identification of oxidising/reducing agents; double displacement precipitation.',
          evidenceSource: 'Observed in CBSE 2020, 2023 & 2024 Board Papers',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Electrolysis of water setup (anode vs cathode gas ratio 1:2) and heating of ferrous sulphate/lead nitrate.',
          evidenceSource: 'Observed in CBSE SQPs & 2023 Board Paper',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Stoichiometric volume ratio (2:1 H₂:O₂) in electrolysis and balancing coefficients.',
          evidenceSource: 'Observed in 1-mark & 2-mark objective questions',
        },
        {
          category: 'Practical Questions',
          analysis: 'Colour changes in Fe + CuSO₄ and precipitate colour of BaSO₄ and PbI₂.',
          evidenceSource: 'Observed in CBSE 2019 & 2023 Practical/Theory sets',
        },
        {
          category: 'Competency Questions',
          analysis: 'Unknown compound X/Y/Z identification from heating colour changes and gas tests.',
          evidenceSource: 'Inferred from CBSE 2024–25 & 2025–26 Competency SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Activities 1.1–1.11, especially CaO + H₂O slaking and AgCl/AgBr photolysis.',
          evidenceSource: 'Direct NCERT Ch. 1 alignment',
        },
      ],
      priorityFocus: [
        'Memorise exact colours of precipitates/oxides: CuO (black), PbO (yellow), Fe₂O₃ (reddish-brown), Ag (grey), PbI₂ (yellow), BaSO₄ (white).',
        'Practise identifying oxidising vs reducing agents in reactions involving MnO₂, CuO, and H₂S.',
      ],
    },
  },
  {
    number: 2,
    slug: 'acids-bases-and-salts',
    title: 'Acids, Bases and Salts',
    unitId: 'I',
    unitName: 'Chemical Substances – Nature and Behaviour',
    subjectArea: 'Chemistry',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Investigates how acids and bases behave in aqueous solutions via H⁺(aq)/H₃O⁺ and OH⁻ ions, quantifies strength on the pH scale, and explains industrial salt chemistry.',
      whyImportant:
        'Connects ionic reactions to daily chemistry—digestion, tooth decay, soil fertility, cleaning agents, and plastering.',
      realWorldConnection:
        'Antacids neutralising stomach HCl, bee sting relief with baking soda, bleaching powder disinfection, and Plaster of Paris in bone casts.',
      keyTakeaway:
        'Acidic and basic behaviour strictly requires water to dissociate ions; pH inversely tracks H⁺(aq) ion concentration.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 2 (pp. 17–36)',
      coreConcepts: [
        {
          heading: 'Indicators & Characteristic Reactions',
          points: [
            '**Natural indicators**: Litmus (acid → red, base → blue), Turmeric (base → reddish-brown), Red cabbage extract.',
            '**Synthetic indicators**: Phenolphthalein (colourless in acid, pink in base); Methyl orange (red in acid, yellow in base).',
            '**Olfactory indicators**: Onion, vanilla, clove oil lose odour in bases and retain it in acids.',
            'Metal + Acid → Salt + H₂(g) (pop test); Metal carbonate/hydrogencarbonate + Acid → Salt + H₂O + CO₂(g) (turns limewater milky via CaCO₃; excess CO₂ clears it via soluble Ca(HCO₃)₂).',
          ],
        },
        {
          heading: 'Role of Water & the pH Scale',
          points: [
            'Dry HCl gas does **not** turn dry blue litmus paper red because H⁺ ions cannot dissociate without water (HCl + H₂O → H₃O⁺ + Cl⁻).',
            'Diluting concentrated acid is **highly exothermic**: always add **acid slowly to water** with constant stirring, never water to acid.',
            '**pH Scale (0–14)**: pH = 7 neutral; pH < 7 acidic (higher H⁺); pH > 7 basic (higher OH⁻). Human blood/body works in pH **7.0–7.8**; acid rain has pH **< 5.6**; tooth enamel (calcium hydroxyapatite) corrodes below **pH 5.5**.',
          ],
        },
        {
          heading: 'Important NCERT Salts & Chlor-Alkali Process',
          points: [
            '**Chlor-Alkali Process**: Electrolysis of brine (aq. NaCl) yields **NaOH** (near cathode), **Cl₂** (anode), and **H₂** (cathode).',
            '**Bleaching Powder** Ca(OCl)₂ / CaOCl₂: Prepared by Cl₂ on dry slaked lime Ca(OH)₂; disinfects water and bleaches cotton/linen.',
            '**Baking Soda** NaHCO₃: Mild non-corrosive base; used in antacids, soda-acid fire extinguishers, and baking powder (NaHCO₃ + tartaric acid).',
            '**Washing Soda** Na₂CO₃·10H₂O: Recrystallisation of sodium carbonate; removes permanent hardness of water.',
            '**Plaster of Paris (POP)** CaSO₄·½H₂O: Heating gypsum (CaSO₄·2H₂O) at **373 K**; sets into hard gypsum mass when mixed with water.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Neutralisation Reaction',
          statement: 'Reaction between an acid and a base to produce a salt and water: H⁺(aq) + OH⁻(aq) → H₂O(l).',
          sourceRef: 'NCERT Ch. 2, p. 21',
        },
        {
          term: 'Water of Crystallisation',
          statement: 'The fixed number of water molecules chemically attached to one formula unit of a salt (e.g., CuSO₄·5H₂O blue crystals, Na₂CO₃·10H₂O, CaSO₄·2H₂O).',
          sourceRef: 'NCERT Ch. 2, p. 32',
        },
      ],
      comparisons: [
        {
          title: 'Baking Soda vs Washing Soda vs Plaster of Paris',
          headers: ['Common Name', 'Formula', 'Key Preparation', 'Primary Use'],
          rows: [
            ['Baking Soda', 'NaHCO₃', 'NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃', 'Antacid, baking powder, fire extinguisher'],
            ['Washing Soda', 'Na₂CO₃·10H₂O', 'Heating NaHCO₃ then recrystallising Na₂CO₃', 'Glass/soap industry, removing permanent water hardness'],
            ['Plaster of Paris', 'CaSO₄·½H₂O', 'Heating gypsum at 373 K', 'Fracture casts, smooth walls, statues'],
          ],
        },
      ],
      everydayApplications: [
        'Milk of magnesia [Mg(OH)₂] neutralises excess gastric HCl during indigestion.',
        'Nettle sting injects methanoic acid; rubbed with baking soda or dock plant leaf (basic) for relief.',
        'Farmers test acidic soil and treat it with quicklime (CaO), slaked lime [Ca(OH)₂], or chalk (CaCO₃).',
      ],
      frequentlyConfused: [
        {
          misconception: 'Glucose and alcohol solutions conduct electricity because they contain hydrogen.',
          clarification:
            'False. Glucose (C₆H₁₂O₆) and alcohol (C₂H₅OH) do **not** dissociate into H⁺ ions in water, so the bulb does not glow.',
        },
        {
          misconception: 'Baking soda and baking powder are identical.',
          clarification:
            'Baking soda is pure NaHCO₃; **baking powder** is a mixture of NaHCO₃ and a mild edible acid (tartaric acid) so bitter Na₂CO₃ is neutralised during baking.',
        },
      ],
    },
    diagram: {
      id: 'ph-chlor-alkali',
      title: 'Chlor-Alkali Membrane Cell & pH Spectrum',
      processExplanation:
        'Passing electric current through aqueous sodium chloride (brine) produces NaOH near the cathode, chlorine gas at the anode, and hydrogen gas at the cathode.',
      sourceRef: 'NCERT Class X Science, Fig. 2.8, p. 30',
      labels: [
        { id: 1, name: 'Brine Inlet (aq. NaCl)', role: 'Concentrated aqueous sodium chloride entering the electrolytic cell.' },
        { id: 2, name: 'Anode (+ Electrode)', role: 'Liberates Chlorine gas (Cl₂), used for PVC, disinfectants, and bleaching powder.' },
        { id: 3, name: 'Cathode (- Electrode)', role: 'Liberates Hydrogen gas (H₂), used for fuels, margarine, and ammonia.' },
        { id: 4, name: 'Ion-Exchange Membrane', role: 'Separates anode and cathode compartments while permitting Na⁺ passage.' },
        { id: 5, name: 'Brine + NaOH Outlet', role: 'Delivers Sodium Hydroxide solution used for soaps, paper, and degreasing.' },
      ],
      indirectQuestion: {
        question:
          'Why does a white solid residue of CaSO₄·2H₂O lose its setting property if gypsum is overheated well above 373 K?',
        answer:
          'Overheating above 373 K drives off all water of crystallisation to form anhydrous CaSO₄ (dead-burnt plaster), which does not rehydrate readily to set into gypsum.',
      },
      difficultQuestion: {
        question:
          'Gas A liberated at the anode in the chlor-alkali process reacts with dry slaked lime to form compound B used in textile bleaching. Identify A and B and write the balanced equation.',
        answer:
          'Gas A is Chlorine (Cl₂) and compound B is Bleaching powder (CaOCl₂ / Ca(OCl)₂). Equation: Ca(OH)₂(s) + Cl₂(g) → CaOCl₂(s) + H₂O(l).',
      },
    },
    formulaReactionSheet: {
      chemistryEquations: [
        {
          name: 'Zinc with Dilute Sulphuric Acid',
          equation: 'Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑',
          type: 'Metal + Acid',
          conditions: 'Room temperature',
          observation: 'Effervescence; gas burns with pop sound.',
        },
        {
          name: 'Zinc with Sodium Hydroxide',
          equation: 'Zn(s) + 2NaOH(aq) —Δ→ Na₂ZnO₂(aq) + H₂(g)↑',
          type: 'Amphoteric Metal + Strong Base',
          conditions: 'Warming',
          observation: 'Sodium zincate forms with evolution of H₂.',
        },
        {
          name: 'Limewater Test & Excess CO₂',
          equation: 'Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s)↓ + H₂O(l);  CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂(aq)',
          type: 'Non-metal oxide + Base',
          conditions: 'Passing CO₂ through freshly prepared limewater',
          observation: 'Turns milky first, then becomes clear on passing excess CO₂.',
        },
        {
          name: 'Chlor-Alkali Process',
          equation: '2NaCl(aq) + 2H₂O(l) —Electricity→ 2NaOH(aq) + Cl₂(g) + H₂(g)',
          type: 'Electrolytic Decomposition',
          conditions: 'Direct current through brine',
          observation: 'Cl₂ at anode, H₂ and NaOH at cathode.',
        },
        {
          name: 'Setting of Plaster of Paris',
          equation: 'CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O (Gypsum)',
          type: 'Hydration',
          conditions: 'Mixing with water at room temp',
          observation: 'Forms a hard solid mass in ~30 minutes.',
        },
      ],
      memoryRule:
        'Lower pH = Higher [H⁺]; remember "Acid Rain < 5.6, Tooth Decay < 5.5, Human Blood 7.0–7.8".',
    },
    practicals: [
      {
        title: 'Determining pH Using pH Paper / Universal Indicator & Studying HCl vs NaOH Reactions',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiments 2 & 3',
        objective: 'Find the pH of given samples and compare properties of dilute HCl and NaOH with litmus, Zn metal, and Na₂CO₃.',
        apparatus: ['pH paper strip & colour chart', 'Dropper', 'Test tubes', 'Dil. HCl', 'Dil. NaOH', 'Lemon juice', 'Baking soda solution', 'Distilled water'],
        principle: 'Universal indicator gives distinct colours across pH 1–14 proportional to H⁺ ion concentration.',
        variables: 'Sample identity and concentration.',
        procedureSummary: 'Place one drop of each test solution onto clean pH paper using a clean glass rod and match immediately with the standard chart.',
        expectedObservation: 'Dil. HCl turns red (~pH 1–2), lemon juice orange-red (~pH 2.2), distilled water green (pH 7), NaOH dark violet (~pH 14).',
        inference: 'Strong acids show low pH (1–3), weak acids 4–6, neutral 7, strong bases 12–14.',
        precautions: [
          'Wash the glass rod with distilled water between each sample to avoid cross-contamination.',
          'Always dilute concentrated acids by adding acid dropwise to water.',
        ],
        practicalQuestion: {
          question: 'Two solutions A and B have pH 4 and pH 1 respectively. Which has higher hydrogen ion concentration and by how many times?',
          answer: 'Solution B (pH 1) has higher [H⁺]; because each pH unit represents a 10-fold change, pH 1 is 10³ = 1000 times more acidic than pH 4.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Acids produce H⁺(aq)/H₃O⁺ only in water; bases produce OH⁻(aq).',
        'pH < 7 acidic, pH = 7 neutral, pH > 7 basic; lower pH means stronger acid.',
        'Carbonates/bicarbonates + Acid → Salt + H₂O + CO₂ (limewater milky).',
        'Chlor-alkali products: NaOH (alkali), Cl₂ (anode), H₂ (cathode).',
        'Salts of strong acid + strong base are neutral (pH 7); strong acid + weak base are acidic (pH < 7).',
      ],
      keywords: ['Hydronium ion', 'pH scale', 'Brine', 'Water of Crystallisation', 'Gypsum', 'Antacid'],
      memoryTrick: 'ANODE gets Chlorine (both have N-O-D / Negative Cl⁻ ion goes to Positive Anode); CATHODE gets H₂ (Cation H⁺ goes to Cathode).',
      conceptConnection: 'Amphoteric oxides (Al₂O₃, ZnO) and metal reactivity with acids continue directly into Chapter 3.',
    },
    numericals: [
      {
        id: 'ch2-num-1',
        tier: 'Board Standard',
        problem:
          'Four samples P, Q, R, S give pH values 2, 7, 9, and 13 respectively with universal indicator. Calculate the ratio of H⁺ concentration implied between P (pH 2) and Q (pH 7) if each 1-unit drop increases [H⁺] by factor 10.',
        expectedNumericValue: 100000,
        expectedUnit: 'times',
        given: ['pH(P) = 2', 'pH(Q) = 7', 'ΔpH = 7 − 2 = 5 units'],
        formula: '[H⁺]₁ / [H⁺]₂ = 10^(pH₂ − pH₁)',
        substitution: '10^(7 − 2) = 10⁵',
        calculation: '10 × 10 × 10 × 10 × 10 = 100,000',
        finalAnswer: '10⁵ (100,000 times higher [H⁺] in sample P than in sample Q)',
      },
    ],
    competencyBank: [
      {
        id: 'ch2-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why does curd or sour food kept in brass or copper vessels spoil and become unsafe to consume?',
        answer:
          'Curd contains lactic acid, which reacts with copper and zinc in brass to form toxic soluble metal salts that cause food poisoning.',
        conceptTag: 'Acid + Metal Reaction',
      },
      {
        id: 'ch2-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question:
          'A baker forgot to add an ingredient while making cake, causing the cake to taste bitter and fail to rise properly. Identify the missing additive and explain the chemistry.',
        answer:
          'Either tartaric acid (missing from baking powder) or baking powder itself was omitted. Without tartaric acid, heated NaHCO₃ leaves alkaline Na₂CO₃ (bitter taste); if baking soda itself was missed, no CO₂ gas evolved to make the cake spongy.',
        conceptTag: 'Baking Powder Chemistry',
      },
      {
        id: 'ch2-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Data / Graph Interpretation',
        question:
          'Analyse the salt pH table and identify the parent acid and parent base of Salt Y.',
        dataTable: {
          headers: ['Salt', 'pH of Aqueous Solution', 'Litmus Observation'],
          rows: [
            ['Salt X (NaCl)', '7.0', 'No change on red or blue'],
            ['Salt Y (NH₄Cl)', '5.2', 'Blue litmus turns red'],
            ['Salt Z (Na₂CO₃)', '10.6', 'Red litmus turns blue'],
          ],
        },
        answer:
          'Salt Y (NH₄Cl) has pH 5.2 (< 7), making it an acidic salt formed from a **strong acid (HCl)** and a **weak base (NH₄OH)**.',
        conceptTag: 'pH of Salts',
      },
      {
        id: 'ch2-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Integrated Concept',
        question:
          'Blue crystals of copper sulphate are heated strongly in a dry test tube until they turn white and water droplets appear at the cooler upper rim. Later, 2 drops of water are added back. Explain every observation with chemical formulas.',
        answer:
          'Blue hydrated CuSO₄·5H₂O loses its 5 molecules of water of crystallisation on heating to form white anhydrous CuSO₄ (CuSO₄·5H₂O —Δ→ CuSO₄ + 5H₂O). The lost water condenses on the cool rim. Adding water rehydrates anhydrous CuSO₄ back into blue CuSO₄·5H₂O.',
        conceptTag: 'Water of Crystallisation',
      },
    ],
    mcqDrill: [
      {
        id: 'ch2-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'At what pH value does tooth enamel begin to corrode in the human mouth?',
        options: ['Below 7.0', 'Below 5.5', 'Above 8.5', 'Exactly 6.8'],
        correctIndex: 1,
        explanation: 'Bacteria produce acids from degraded sugars; when mouth pH falls below 5.5, calcium hydroxyapatite corrodes (NCERT p. 27).',
        conceptTag: 'pH in Everyday Life',
      },
      {
        id: 'ch2-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'Which compound is formed when gypsum is heated carefully at 373 K?',
        options: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaOCl₂', 'Ca(OH)₂'],
        correctIndex: 1,
        explanation: 'Gypsum (CaSO₄·2H₂O) loses 1.5 molecules of water at 373 K to form Plaster of Paris (CaSO₄·½H₂O).',
        conceptTag: 'Plaster of Paris',
      },
      {
        id: 'ch2-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Dry HCl gas does not change the colour of dry blue litmus paper.',
        reason: 'Hydrogen ions in HCl are produced only in the presence of water.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'Ionisation to H₃O⁺ requires water; dry HCl molecules do not dissociate into H⁺ ions.',
        conceptTag: 'Role of Water in Acidity',
      },
      {
        id: 'ch2-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Match the natural source with its correct acid: (i) Vinegar, (ii) Tamarind, (iii) Ant sting, (iv) Tomato.',
        options: [
          '(i)-Acetic, (ii)-Tartaric, (iii)-Methanoic, (iv)-Oxalic',
          '(i)-Citric, (ii)-Oxalic, (iii)-Lactic, (iv)-Acetic',
          '(i)-Acetic, (ii)-Oxalic, (iii)-Citric, (iv)-Tartaric',
          '(i)-Methanoic, (ii)-Tartaric, (iii)-Acetic, (iv)-Lactic',
        ],
        correctIndex: 0,
        explanation: 'NCERT Table 2.3: Vinegar = Acetic acid; Tamarind = Tartaric acid; Ant sting = Methanoic acid; Tomato = Oxalic acid.',
        conceptTag: 'Naturally Occurring Acids',
      },
      {
        id: 'ch2-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'During the Chlor-Alkali process, a student tests the gas escaping from the anode with damp blue litmus paper. What is observed?',
        options: [
          'Litmus turns blue and stays blue because H₂ is basic.',
          'Litmus turns red and is then bleached white due to Cl₂.',
          'No change occurs because O₂ is neutral.',
          'Litmus turns pink due to NaOH vapour.',
        ],
        correctIndex: 1,
        explanation: 'Chlorine gas (Cl₂) liberated at the anode forms HCl/HOCl in moisture, turning blue litmus red and bleaching it.',
        conceptTag: 'Chlor-Alkali Process',
      },
    ],
    pyqTrends: {
      sourceSummary:
        'Observed across CBSE Board Question Papers (2018–2024) and Official CBSE Sample Question Papers (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Chlor-alkali products and uses; Plaster of Paris preparation & setting; dilution precaution.',
          evidenceSource: 'Observed in CBSE 2019, 2022, 2023 & 2024 papers',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Reaction of zinc granules with dil. H₂SO₄ (soap-bubble pop test) and Chlor-Alkali membrane cell.',
          evidenceSource: 'Observed in CBSE 2020 & SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Comparing relative [H⁺] strength from given pH tables (universal indicator matching).',
          evidenceSource: 'Observed in CBSE 2023 & 2024-25 SQP',
        },
        {
          category: 'Practical Questions',
          analysis: 'Dry HCl vs wet litmus test; passing CO₂ into limewater in limited vs excess amounts.',
          evidenceSource: 'Observed in CBSE Practical & Theory sets',
        },
        {
          category: 'Competency Questions',
          analysis: 'Identifying salts from parent acid/base strength and soil/tooth-decay pH case studies.',
          evidenceSource: 'Inferred from CBSE Competency SQPs (2024–26)',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Table 2.3 (Natural acids), Activities 2.8–2.9 (conductivity & dry HCl), Section 2.4.4 (Water of crystallisation).',
          evidenceSource: 'Direct NCERT Ch. 2 emphasis',
        },
      ],
      priorityFocus: [
        'Write exact water of crystallisation coefficients: Na₂CO₃·10H₂O, CuSO₄·5H₂O, CaSO₄·2H₂O, CaSO₄·½H₂O.',
        'Never confuse Chlor-Alkali anode (Cl₂) and cathode (H₂ + NaOH) outputs.',
      ],
    },
  },
  {
    number: 3,
    slug: 'metals-and-non-metals',
    title: 'Metals and Non-metals',
    unitId: 'I',
    unitName: 'Chemical Substances – Nature and Behaviour',
    subjectArea: 'Chemistry',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Compares physical and chemical properties of metals and non-metals, introduces ionic bonding via electron transfer, and traces how metals are extracted from ores and protected from corrosion.',
      whyImportant:
        'Explains reactivity-driven metallurgy (roasting, calcination, electrolytic reduction) and why ionic compounds have high melting points and conduct only when molten or aqueous.',
      realWorldConnection:
        'Thermit welding of railway tracks, galvanisation of steel, 22-carat gold alloys, anodising aluminium cookware, and battery electrolytes.',
      keyTakeaway:
        'Position in the reactivity series dictates both how a metal reacts with water/acids and which extraction method (electrolysis, carbon reduction, or roasting alone) isolates it.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 3 (pp. 37–57)',
      coreConcepts: [
        {
          heading: 'Physical Exceptions & Chemical Properties',
          points: [
            '**Key physical exceptions**: Mercury is liquid metal; Gallium & Caesium melt in the palm; Iodine is a lustrous non-metal; Diamond is hardest natural substance; Graphite conducts electricity; Na, K, Li are soft enough to cut with a knife.',
            '**Amphoteric oxides**: Metal oxides showing both acidic and basic behaviour—**Al₂O₃** and **ZnO** react with both HCl and NaOH to form salt and water.',
            '**Reactivity Series**: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au.',
            '**Aqua Regia**: Fresh 3:1 mixture of conc. HCl and conc. HNO₃ that dissolves gold and platinum.',
          ],
        },
        {
          heading: 'Ionic Compounds',
          points: [
            'Formed by complete transfer of valence electrons from a metal (forming cation) to a non-metal (forming anion), e.g., NaCl and MgCl₂.',
            '**Properties**: Hard brittle solids due to strong electrostatic forces; high melting/boiling points; soluble in water, insoluble in kerosene/petrol; conduct electricity in **molten** or **aqueous** state (free mobile ions), not as dry solids.',
          ],
        },
        {
          heading: 'Metallurgy (Occurrence & Extraction)',
          points: [
            '**Low reactivity (Hg, Cu)**: Roasting sulphide ores in excess air (e.g., 2HgS + 3O₂ → 2HgO + 2SO₂; 2HgO —Δ→ 2Hg + O₂).',
            '**Medium reactivity (Zn, Fe, Pb)**: **Roasting** (sulphide ores + excess O₂) or **Calcination** (carbonate ores heated in limited air) → oxide reduced with Carbon (or Al in **Thermit reaction**: Fe₂O₃ + 2Al → 2Fe(l) + Al₂O₃ + Heat).',
            '**High reactivity (K, Na, Ca, Mg, Al)**: **Electrolytic reduction** of molten chlorides/oxides because these metals have stronger affinity for oxygen than carbon.',
            '**Electrolytic Refining**: Impure metal = **Anode**; Pure thin strip = **Cathode**; Metal salt solution = **Electrolyte**; insoluble impurities settle below anode as **anode mud**.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Roasting vs Calcination',
          statement:
            'Roasting converts sulphide ores into oxides by heating strongly in excess air; Calcination converts carbonate ores into oxides by heating strongly in limited air.',
          sourceRef: 'NCERT Ch. 3, p. 51',
        },
        {
          term: 'Galvanisation & Alloying',
          statement:
            'Galvanisation coats steel/iron with a thin protective layer of zinc; an alloy is a homogeneous mixture of two or more metals, or a metal and a non-metal (e.g., Steel = Fe + C; Brass = Cu + Zn; Bronze = Cu + Sn; Solder = Pb + Sn).',
          sourceRef: 'NCERT Ch. 3, pp. 54–55',
        },
      ],
      comparisons: [
        {
          title: 'Extraction Strategy by Reactivity Tier',
          headers: ['Tier', 'Metals', 'Ore Type', 'Reduction Method'],
          rows: [
            ['Top of Series', 'K, Na, Ca, Mg, Al', 'Molten chlorides / oxides', 'Electrolytic reduction (metal at cathode)'],
            ['Middle of Series', 'Zn, Fe, Pb, Cu', 'Sulphides (Roast) / Carbonates (Calcine)', 'Reduction with Carbon or Displacement (Thermit)'],
            ['Bottom of Series', 'Hg, Ag, Au', 'Sulphides / Native state', 'Heating alone (auto-reduction) or physical mining'],
          ],
        },
      ],
      everydayApplications: [
        'Thermit reaction joins cracked railway tracks and heavy machine parts using molten iron.',
        '24-carat pure gold is too soft for jewellery, so it is alloyed with silver or copper to make 22-carat gold.',
        'Solder (Pb + Sn) has a low melting point for joining electrical wires.',
      ],
      frequentlyConfused: [
        {
          misconception: 'All metals evolve H₂ gas when placed in nitric acid (HNO₃).',
          clarification:
            'HNO₃ is a strong oxidising agent that oxidises H₂ to H₂O and gets reduced to nitrogen oxides (N₂O, NO, NO₂). Only **Mg and Mn** react with very dilute HNO₃ to evolve H₂.',
        },
        {
          misconception: 'Zinc protects iron from rusting only as long as the zinc coat has zero scratches.',
          clarification:
            'Even if scratched, zinc is more reactive than iron and undergoes preferential (sacrificial) oxidation.',
        },
      ],
    },
    diagram: {
      id: 'copper-refining',
      title: 'Electrolytic Refining of Copper',
      processExplanation:
        'Impure copper acts as the anode and dissolves as Cu²⁺ ions into acidified CuSO₄ electrolyte, depositing pure copper on the thin pure-copper cathode while noble impurities fall as anode mud.',
      sourceRef: 'NCERT Class X Science, Fig. 3.12, p. 52',
      labels: [
        { id: 1, name: 'Anode (Impure Copper Block)', role: 'Copper atoms oxidise to Cu²⁺(aq) and enter the solution; block thins over time.' },
        { id: 2, name: 'Cathode (Pure Copper Strip)', role: 'Cu²⁺ ions from electrolyte gain 2e⁻ and plate onto the strip as 99.9% pure Cu.' },
        { id: 3, name: 'Acidified CuSO₄ Electrolyte', role: 'Supplies mobile Cu²⁺ and SO₄²⁻ ions to carry current between electrodes.' },
        { id: 4, name: 'Anode Mud', role: 'Insoluble less-reactive impurities (Ag, Au, Pt) collecting directly beneath the anode.' },
        { id: 5, name: 'DC Power Supply', role: 'Drives oxidation at the positive anode and reduction at the negative cathode.' },
      ],
      indirectQuestion: {
        question:
          'Why does the concentration of Cu²⁺ ions in the acidified CuSO₄ electrolyte remain constant throughout electrolytic refining?',
        answer:
          'For every Cu²⁺ ion reduced and deposited onto the cathode, one copper atom from the impure anode dissolves into the solution as Cu²⁺, keeping ion concentration steady.',
      },
      difficultQuestion: {
        question:
          'If a student accidentally swaps the electrodes—connecting the impure copper block to the negative terminal and the pure thin strip to the positive terminal—predict the experimental outcome.',
        answer:
          'The pure thin strip (now anode) will dissolve into solution and thin out until destroyed, while copper deposits onto the already impure block (now cathode), ruining purification.',
      },
    },
    formulaReactionSheet: {
      chemistryEquations: [
        {
          name: 'Amphoteric Behaviour of Al₂O₃',
          equation: 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O;   Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O',
          type: 'Amphoteric Oxide Reaction',
          conditions: 'Aqueous acid / alkali',
          observation: 'Oxide dissolves in both acid and base forming soluble salts.',
        },
        {
          name: 'Roasting of Zinc Blende',
          equation: '2ZnS(s) + 3O₂(g) —Heat→ 2ZnO(s) + 2SO₂(g)',
          type: 'Roasting',
          conditions: 'Excess air',
          observation: 'SO₂ gas evolved; sulphide becomes zinc oxide.',
        },
        {
          name: 'Calcination of Calamine',
          equation: 'ZnCO₃(s) —Heat→ ZnO(s) + CO₂(g)',
          type: 'Calcination',
          conditions: 'Limited air',
          observation: 'CO₂ evolved leaving ZnO.',
        },
        {
          name: 'Thermit Reaction',
          equation: 'Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat',
          type: 'Exothermic Displacement',
          conditions: 'Ignition mixture',
          observation: 'Molten iron produced due to extreme heat.',
        },
      ],
      memoryRule:
        'Reactivity Order Mnemonic: "Kedar Nath Ca Mali Aloo Zara Feeka Pakata Hai (Cu Hg Ag Au)" — K Na Ca Mg Al Zn Fe Pb [H] Cu Hg Ag Au.',
    },
    practicals: [
      {
        title: 'Comparing Reactivity of Zn, Fe, Cu, and Al with Metal Salt Solutions',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiment 4',
        objective: 'Arrange Zn, Fe, Cu, and Al in decreasing order of reactivity using displacement reactions.',
        apparatus: ['Test tubes', 'Sandpaper', 'Strips of Al, Zn, Fe, Cu', 'Aqueous Al₂(SO₄)₃, ZnSO₄, FeSO₄, CuSO₄'],
        principle: 'A more reactive metal displaces a less reactive metal from its aqueous salt solution.',
        variables: 'Metal strip identity and aqueous salt solution.',
        procedureSummary: 'Place clean strips of each metal into fresh aqueous solutions of the four salts and observe colour/deposit changes after 20 minutes.',
        expectedObservation: 'Al displaces Zn, Fe, Cu; Zn displaces Fe, Cu; Fe displaces Cu only; Cu displaces none.',
        inference: 'Decreasing reactivity order: Al > Zn > Fe > Cu.',
        precautions: ['Rub metal strips with sandpaper to remove oxide coatings before immersion.', 'Use freshly prepared pale-green FeSO₄ solution.'],
        practicalQuestion: {
          question: 'Can copper sulphate solution be safely stored in an iron vessel? Give a reason.',
          answer: 'No. Iron is more reactive than copper and displaces Cu from CuSO₄, forming holes in the iron container.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Metals form basic/amphoteric oxides; non-metals form acidic/neutral oxides.',
        'Ionic compounds conduct only in molten/aqueous states and have high melting points.',
        'Roasting = Sulphides + excess O₂; Calcination = Carbonates in limited air.',
        'High-reactivity metals (K–Al) require molten electrolysis; middle metals use C or Al.',
        'Anode = Impure metal, Cathode = Pure strip in electrolytic refining.',
      ],
      keywords: ['Amphoteric', 'Ionic Bond', 'Roasting', 'Calcination', 'Thermit', 'Anode Mud', 'Galvanisation'],
      memoryTrick: 'ROAST = S in Sulphide needs O₂; CALCINE = C in Carbonate needs Limited air.',
      conceptConnection: 'Electrolytic reduction links directly to ionic conductivity in Ch. 2 and electrical circuits in Ch. 11.',
    },
    numericals: [
      {
        id: 'ch3-num-1',
        tier: 'Indirect',
        problem:
          'In an alloy sample of 22-carat gold weighing 44 g, calculate the mass of pure gold and the mass of alloying metal (copper/silver).',
        expectedNumericValue: 40.33,
        expectedUnit: 'g',
        given: ['Purity = 22 parts out of 24', 'Total alloy mass = 44 g'],
        formula: 'Mass of pure gold = (22 / 24) × Total mass',
        substitution: 'Mass of gold = (22 / 24) × 44 g',
        calculation: '(11 / 12) × 44 = 484 / 12 = 40.33 g; Alloying metal = 44 − 40.33 = 3.67 g',
        finalAnswer: '40.33 g pure gold and 3.67 g alloying metal',
      },
    ],
    competencyBank: [
      {
        id: 'ch3-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Real-Life Application',
        question: 'Why are sodium and potassium immersed in kerosene oil?',
        answer:
          'They react so vigorously with atmospheric oxygen and moisture that they catch fire immediately in open air.',
        conceptTag: 'Reactivity of Alkali Metals',
      },
      {
        id: 'ch3-comp-2',
        level: 'Level 2 – Application',
        category: 'Cause & Effect',
        question: 'Show the formation of MgCl₂ by electron transfer (dot structure description) and name the ions present.',
        answer:
          'Mg (2,8,2) loses 2 valence electrons to form Mg²⁺ (2,8). Two Cl atoms (2,8,7) each gain 1 electron to form two Cl⁻ (2,8,8) ions. Electrostatic attraction holds Mg²⁺ and 2Cl⁻ as MgCl₂.',
        conceptTag: 'Ionic Bonding',
      },
      {
        id: 'ch3-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'Four metals A, B, C, D are tested: A displaces Cu from CuSO₄; B reacts with cold water; C displaces Fe from FeSO₄ but not Zn; D does not react even with steam. Arrange A, B, C, D in decreasing order if A also displaces Zn.',
        answer:
          'B (cold water → alkali/alkaline earth) > A (displaces Zn) > C (between Zn and Fe) > D (below steam, like Cu/Ag). Order: B > A > C > D.',
        conceptTag: 'Reactivity Deduction',
      },
      {
        id: 'ch3-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Case-Based Challenge',
        question:
          'An ore on treatment with dilute HCl produces brisk effervescence of a gas that turns limewater milky. Another ore of zinc smells of rotten-egg/sulphur dioxide on heating in air. Identify both ores and outline the exact sequence of chemical equations to obtain metallic zinc from each.',
        answer:
          'First ore is Zinc carbonate (ZnCO₃, calamine); second is Zinc sulphide (ZnS, zinc blende). From ZnCO₃ (Calcination): ZnCO₃ —Δ→ ZnO + CO₂. From ZnS (Roasting): 2ZnS + 3O₂ —Δ→ 2ZnO + 2SO₂. Reduction: ZnO + C —Δ→ Zn + CO.',
        conceptTag: 'Metallurgy Pathway',
      },
    ],
    mcqDrill: [
      {
        id: 'ch3-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'Which pair of metals reacts with very dilute nitric acid (HNO₃) to evolve hydrogen gas?',
        options: ['Cu and Ag', 'Mg and Mn', 'Fe and Zn', 'Pb and Hg'],
        correctIndex: 1,
        explanation: 'Only Magnesium and Manganese evolve H₂ with very dilute HNO₃ (NCERT Ch. 3, p. 44).',
        conceptTag: 'Reaction with HNO₃',
      },
      {
        id: 'ch3-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'In the thermit reaction used to weld railway tracks, which substance acts as the reducing agent?',
        options: ['Fe₂O₃', 'Al', 'Al₂O₃', 'Fe'],
        correctIndex: 1,
        explanation: 'Aluminium reduces Fe₂O₃ to molten iron while itself getting oxidised to Al₂O₃.',
        conceptTag: 'Thermit Reaction',
      },
      {
        id: 'ch3-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Ionic compounds conduct electricity in the solid state.',
        reason: 'In the solid state, ions are held tightly in a rigid lattice and cannot move freely.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 3,
        explanation: 'Assertion is false (solid ionic compounds are insulators); Reason correctly explains why ions cannot move in solids.',
        conceptTag: 'Properties of Ionic Compounds',
      },
      {
        id: 'ch3-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Select the correct alloy composition pair:',
        options: [
          'Brass: Cu + Sn; Bronze: Cu + Zn',
          'Brass: Cu + Zn; Solder: Pb + Sn',
          'Stainless steel: Fe + Pb; Solder: Cu + Zn',
          'Bronze: Pb + Sn; Amalgam: Fe + Hg',
        ],
        correctIndex: 1,
        explanation: 'NCERT p. 54–55: Brass = Cu + Zn, Bronze = Cu + Sn, Solder = Pb + Sn.',
        conceptTag: 'Alloys',
      },
      {
        id: 'ch3-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'During electrolytic refining of copper, precious metals like gold and silver settle beneath the anode as anode mud because:',
        options: [
          'They react rapidly with H₂SO₄ to form insoluble sulphates.',
          'They are less reactive than copper and do not oxidise into ions at the operating voltage.',
          'They migrate from the cathode across the electrolyte.',
          'They are lighter than copper sulphate solution.',
        ],
        correctIndex: 1,
        explanation: 'Less-reactive impurities (Ag, Au) remain unoxidised while Cu dissolves, dropping directly beneath the anode.',
        conceptTag: 'Electrolytic Refining',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2019–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Roasting vs Calcination; Amphoteric oxides (Al₂O₃, ZnO); Electron-dot structures of NaCl, MgCl₂, Na₂O.',
          evidenceSource: 'Observed in CBSE 2019, 2020, 2023 & 2024 papers',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Electrolytic refining of copper and testing electrical conductivity of salt solutions.',
          evidenceSource: 'Observed in CBSE 2022 & SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Ionic formula prediction from electronic configurations (e.g., X=2,8,2 and Y=2,8,7).',
          evidenceSource: 'Observed across Board Sets',
        },
        {
          category: 'Practical Questions',
          analysis: 'Displacement table interpretation across Zn, Fe, Cu, Al.',
          evidenceSource: 'Observed in CBSE Practical & 3-mark questions',
        },
        {
          category: 'Competency Questions',
          analysis: 'Case-based metallurgy extraction flowcharts based on ore type and metal reactivity.',
          evidenceSource: 'Inferred from CBSE 2024–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Section 3.3 (Ionic properties), Section 3.4 (Extracting metals), Section 3.5 (Corrosion & Alloys).',
          evidenceSource: 'Direct NCERT Ch. 3',
        },
      ],
      priorityFocus: [
        'Always specify "molten" vs "aqueous" when explaining ionic conductivity and electrolysis of NaCl/Al₂O₃.',
        'Practise both equations for amphoteric oxides (with HCl and with NaOH).',
      ],
    },
  },
  {
    number: 4,
    slug: 'carbon-and-its-compounds',
    title: 'Carbon and its Compounds',
    unitId: 'I',
    unitName: 'Chemical Substances – Nature and Behaviour',
    subjectArea: 'Chemistry',
    examStatus: 'Board Examination Eligible (2026–27)',
    formativeOnlyNotes:
      'Syllabus Note: Periodic Classification of Elements (old NCERT Ch. 5) is Formative Assessment only and excluded from the 2027 Board Theory exam. Full Chapter 4 (Carbon & its Compounds) is 100% examinable.',
    bigPicture: {
      about:
        'Explains why carbon forms millions of covalent compounds via tetravalency and catenation, introduces homologous series and functional groups, and explores ethanol, ethanoic acid, and soaps.',
      whyImportant:
        'Bridge to all organic chemistry—hydrocarbon isomerism, IUPAC naming, combustion/oxidation/addition/substitution reactions, and micelle cleaning.',
      realWorldConnection:
        'Cooking fuels (LPG/methane), vegetable oil hydrogenation to vanaspati ghee, vinegar (5–8% ethanoic acid), and soap vs detergent action in hard water.',
      keyTakeaway:
        'Because carbon has 4 valence electrons, it neither loses nor gains 4 electrons; it achieves stability strictly by covalent sharing.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 4 (pp. 58–78)',
      coreConcepts: [
        {
          heading: 'Bonding in Carbon & Allotropes',
          points: [
            '**Why covalent?** Forming C⁴⁻ (6 protons holding 10 electrons) or C⁴⁺ (huge energy to remove 4e⁻) is energetically unfavourable, so carbon shares valence electrons.',
            '**Versatile nature**: (1) **Catenation**—self-linking of carbon atoms into chains/rings; (2) **Tetravalency**—ability to bond with 4 other atoms (C, H, O, N, S, Cl).',
            '**Allotropes**: Diamond (3D rigid tetrahedral, insulator), Graphite (hexagonal layers with 1 free e⁻ per C, conductor & lubricant), Buckminsterfullerene C₆₀ (football-shaped).',
          ],
        },
        {
          heading: 'Hydrocarbons, Isomers & Homologous Series',
          points: [
            '**Saturated (Alkanes, CₙH₂ₙ₊₂)**: Single C–C bonds; clean blue flame.',
            '**Unsaturated**: **Alkenes (CₙH₂ₙ)** with C=C double bond; **Alkynes (CₙH₂ₙ₋₂)** with C≡C triple bond; yellow sooty flame on incomplete combustion.',
            '**Structural Isomers**: Same molecular formula, different carbon skeletons (e.g., butane & isobutane C₄H₁₀).',
            '**Homologous Series**: Family with identical functional group; adjacent members differ by **–CH₂–** (molecular mass **14 u**); similar chemical properties, graded physical properties.',
            '**Functional Groups**: Halo (–Cl/–Br), Alcohol (–OH, suffix -ol), Aldehyde (–CHO, -al), Ketone (>C=O, -one), Carboxylic acid (–COOH, -oic acid).',
          ],
        },
        {
          heading: 'Chemical Properties, Ethanol, Ethanoic Acid & Soaps',
          points: [
            '**Combustion**: Produces CO₂ + H₂O + heat/light. **Oxidation**: Ethanol → Ethanoic acid with alkaline KMnO₄ or acidified K₂Cr₂O₇.',
            '**Addition**: Unsaturated vegetable oils + H₂ (Ni/Pd catalyst) → saturated fats. **Substitution**: CH₄ + Cl₂ —Sunlight→ CH₃Cl + HCl.',
            '**Ethanol (C₂H₅OH)**: Reacts with Na → C₂H₅ONa + H₂; Dehydrated with hot conc. H₂SO₄ at 443 K → Ethene (CH₂=CH₂) + H₂O.',
            '**Ethanoic Acid (CH₃COOH)**: 5–8% solution = vinegar; pure freezes at 290 K (**glacial acetic acid**). **Esterification** with ethanol (conc. H₂SO₄) → sweet-smelling ester (CH₃COOC₂H₅). **Saponification** = alkaline hydrolysis of ester back to alcohol + sodium carboxylate (soap).',
            '**Soaps vs Detergents**: Soaps (Na⁺/K⁺ salts of long-chain fatty acids) form insoluble **scum** with Ca²⁺/Mg²⁺ in hard water; detergents (sulphonate/ammonium salts) remain effective in hard water.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Homologous Series',
          statement:
            'A series of organic compounds in which the same functional group substitutes for hydrogen in a carbon chain, successive members differing by a –CH₂– unit.',
          sourceRef: 'NCERT Ch. 4, p. 66',
        },
        {
          term: 'Saponification',
          statement:
            'Reaction of an ester with an alkali (NaOH) to regenerate the parent alcohol and sodium salt of carboxylic acid, used in soap manufacturing.',
          sourceRef: 'NCERT Ch. 4, p. 73',
        },
      ],
      comparisons: [
        {
          title: 'Soaps vs Synthetic Detergents',
          headers: ['Feature', 'Soaps', 'Detergents'],
          rows: [
            ['Chemical nature', 'Na⁺/K⁺ salts of long-chain carboxylic acids', 'Na⁺ salts of sulphonic acids / ammonium salts'],
            ['Hard water performance', 'Forms insoluble white scum with Ca²⁺/Mg²⁺', 'No scum; effective in both soft and hard water'],
            ['Biodegradability', 'Generally biodegradable', 'Branched chains can be less biodegradable'],
          ],
        },
      ],
      everydayApplications: [
        'Cooking gas stoves have air inlets so saturated hydrocarbons undergo complete combustion with a blue non-sooty flame; blackened vessel bottoms signal blocked inlets.',
        'Denatured alcohol has methanol/dyes added to prevent misuse of industrial ethanol.',
        'Esters provide fruity fragrances in perfumes and flavouring agents.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Inside a soap micelle, the ionic head points inward toward the oil droplet.',
          clarification:
            'Opposite! The **hydrophobic hydrocarbon tail** dissolves inside the oily dirt droplet, while the **hydrophilic ionic head** faces outward toward water.',
        },
        {
          misconception: 'Ethene and ethyne have the same number of hydrogen atoms.',
          clarification:
            'Ethene is C₂H₄ (double bond); Ethyne is C₂H₂ (triple bond); Ethane is C₂H₆ (single bond).',
        },
      ],
    },
    diagram: {
      id: 'soap-micelle',
      title: 'Structure of a Soap Micelle Around an Oil Droplet',
      processExplanation:
        'Soap molecules aggregate into spherical micelles in water so hydrophobic hydrocarbon tails trap the oily dirt inside while hydrophilic ionic heads interact with surrounding water, suspending the oil as an emulsion.',
      sourceRef: 'NCERT Class X Science, Fig. 4.12, p. 75',
      labels: [
        { id: 1, name: 'Hydrophobic Hydrocarbon Tail', role: 'Non-polar long carbon chain soluble in grease/oil, pointing inward.' },
        { id: 2, name: 'Hydrophilic Ionic Head (–COO⁻ Na⁺)', role: 'Polar carboxylate end soluble in water, forming the outer shell.' },
        { id: 3, name: 'Oily Dirt / Grease Droplet', role: 'Trapped in the hydrophobic core of the micelle and lifted off fabric.' },
        { id: 4, name: 'Surrounding Water Medium', role: 'Rinses away the negatively charged micelles without letting droplets coalesce.' },
        { id: 5, name: 'Na⁺ Counter-ions', role: 'Maintain electrical balance in aqueous solution around the anionic shell.' },
      ],
      indirectQuestion: {
        question: 'Why does a micelle NOT form in pure ethanol instead of water?',
        answer:
          'Hydrocarbon tails dissolve freely in ethanol just as well as in oil, so soap molecules disperse individually without needing to shelter their tails inside a spherical micelle.',
      },
      difficultQuestion: {
        question:
          'When soap is agitated in borewell water containing dissolved MgCl₂, lather does not form easily and a curdy white solid appears. Explain the chemical cause and why a sulphonate detergent solves this.',
        answer:
          'Mg²⁺ ions react with carboxylate ions of soap to precipitate insoluble magnesium salts (scum), wasting soap. Sulphonate detergents form water-soluble calcium and magnesium salts, so no scum forms and lather develops readily.',
      },
    },
    formulaReactionSheet: {
      chemistryEquations: [
        {
          name: 'Oxidation of Ethanol to Ethanoic Acid',
          equation: 'CH₃CH₂OH —Alk. KMnO₄ + Δ / Acidified K₂Cr₂O₇→ CH₃COOH',
          type: 'Oxidation',
          conditions: 'Warming with oxidising agent',
          observation: 'Purple KMnO₄ decolourises initially until ethanol is oxidised.',
        },
        {
          name: 'Dehydration of Ethanol',
          equation: 'CH₃CH₂OH —Hot conc. H₂SO₄ (443 K)→ CH₂=CH₂ + H₂O',
          type: 'Dehydration',
          conditions: 'Conc. H₂SO₄ acts as dehydrating agent',
          observation: 'Ethene gas forms.',
        },
        {
          name: 'Hydrogenation of Unsaturated Hydrocarbon',
          equation: 'R₂C=CR₂ + H₂ —Ni or Pd catalyst→ R₂HC–CHR₂',
          type: 'Addition Reaction',
          conditions: 'Ni/Pd catalyst + heat',
          observation: 'Converts liquid vegetable oil into solid fat.',
        },
        {
          name: 'Esterification',
          equation: 'CH₃COOH + C₂H₅OH ⇌[Conc. H₂SO₄] CH₃COOC₂H₅ + H₂O',
          type: 'Esterification',
          conditions: 'Warm water bath + conc. H₂SO₄',
          observation: 'Fruity-smelling ethyl ethanoate ester forms.',
        },
        {
          name: 'Ethanoic Acid + Sodium Carbonate',
          equation: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑',
          type: 'Acid + Carbonate',
          conditions: 'Room temperature',
          observation: 'Brisk effervescence of CO₂ (distinguishes acid from ethanol).',
        },
      ],
      memoryRule:
        'Homologue Mass Jump: Every next member adds one –CH₂– unit = 12 + 2(1) = 14 u.',
    },
    practicals: [
      {
        title: 'Properties of Ethanoic Acid & Comparative Cleaning Capacity of Soap in Soft vs Hard Water',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiments 7 & 8',
        objective: 'Examine odour, solubility, litmus test, NaHCO₃ reaction of acetic acid, and foam length of soap in distilled vs hard water.',
        apparatus: ['Test tubes', 'Dropper', 'Glacial acetic acid', 'NaHCO₃', 'Fresh limewater', 'Soap solution', 'Distilled water', 'CaCl₂/MgSO₄ solution'],
        principle: '–COOH imparts acidic behaviour releasing CO₂ with bicarbonates; Ca²⁺/Mg²⁺ ions precipitate soap anions.',
        variables: 'Water hardness vs foam height after equal shaking.',
        procedureSummary:
          'Test CH₃COOH with blue litmus and pinch of NaHCO₃ (pass gas into limewater). Shake equal soap volumes in distilled water and CaCl₂ water for 1 min and measure lather.',
        expectedObservation: 'Acetic acid smells like vinegar, turns blue litmus red, gives CO₂ with NaHCO₃. Distilled water forms rich persistent foam; hard water forms curdy white scum.',
        inference: 'Ethanoic acid is a weak organic acid; soap fails in hard water due to scum precipitation.',
        precautions: ['Shake both soap test tubes with equal strokes for fair comparison.', 'Handle conc. H₂SO₄ during esterification only under supervision in a water bath.'],
        practicalQuestion: {
          question: 'How can you distinguish ethanol from ethanoic acid experimentally in one quick test?',
          answer: 'Add solid NaHCO₃ (or Na₂CO₃) to each: ethanoic acid produces brisk effervescence of CO₂ turning limewater milky, whereas ethanol shows no reaction.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Carbon shares 4 electrons (covalent); catenation + tetravalency create vast carbon chains.',
        'Alkanes (CₙH₂ₙ₊₂), Alkenes (CₙH₂ₙ), Alkynes (CₙH₂ₙ₋₂); adjacent homologues differ by –CH₂– (14 u).',
        'Ethanol + hot conc. H₂SO₄ → Ethene; Ethanol + alk. KMnO₄ → Ethanoic acid.',
        'Acid + Alcohol → Ester (fruity); Ester + NaOH → Soap + Alcohol (Saponification).',
        'Micelle: hydrophobic tail inside oil, hydrophilic ionic head toward water.',
      ],
      keywords: ['Catenation', 'Tetravalency', 'Isomerism', 'Homologous Series', 'Esterification', 'Micelle'],
      memoryTrick: 'Saturated = Single (Alkane, +2); Double = Alkene (×2); Triple = Alkyne (-2).',
      conceptConnection: 'Saturated vs unsaturated fatty acid chains explain nutrition choices in Ch. 5 (Life Processes).',
    },
    numericals: [
      {
        id: 'ch4-num-1',
        tier: 'Basic',
        problem:
          'Calculate the molecular mass difference between the 2nd member (C₂H₅OH) and 4th member (C₄H₉OH) of the alcohol homologous series.',
        expectedNumericValue: 28,
        expectedUnit: 'u',
        given: ['2nd member: C₂H₅OH', '4th member: C₄H₉OH', 'Difference = 2 steps of –CH₂–'],
        formula: 'ΔM = n × Mass(CH₂), where Mass(CH₂) = 12 + 2(1) = 14 u',
        substitution: 'ΔM = 2 × 14 u',
        calculation: '2 × 14 = 28',
        finalAnswer: '28 u',
      },
    ],
    competencyBank: [
      {
        id: 'ch4-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why do covalent carbon compounds generally have low melting and boiling points and fail to conduct electricity?',
        answer:
          'Intermolecular forces between covalent molecules are weak (requiring little thermal energy to separate), and sharing electrons produces no free ions to carry electric charge.',
        conceptTag: 'Covalent Properties',
      },
      {
        id: 'ch4-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question: 'During cooking, the bottom of a stainless-steel vessel suddenly turns black with soot. Identify the cause and remedy.',
        answer:
          'Air holes of the gas burner are clogged, limiting oxygen supply and causing incomplete combustion of fuel. Cleaning the air vents restores complete combustion (blue flame).',
        conceptTag: 'Combustion of Hydrocarbons',
      },
      {
        id: 'ch4-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'An organic compound A (C₂H₆O) is warmed with alkaline KMnO₄ to give compound B (C₂H₄O₂). When A and B are heated with a few drops of conc. H₂SO₄, a sweet-smelling compound C forms. Identify A, B, C and write the equation forming C.',
        answer:
          'A = Ethanol (CH₃CH₂OH), B = Ethanoic acid (CH₃COOH), C = Ethyl ethanoate (CH₃COOC₂H₅). Equation: CH₃COOH + C₂H₅OH ⇌[Conc. H₂SO₄] CH₃COOC₂H₅ + H₂O.',
        conceptTag: 'Ethanol–Ethanoic–Ester Chain',
      },
      {
        id: 'ch4-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Integrated Concept',
        question:
          'A hydrocarbon P decolourises bromine water and has molecular mass 28 u. Identify P, write its reaction with H₂ in presence of Ni catalyst to form Q, and show how Q reacts with Cl₂ in diffused sunlight.',
        answer:
          'P has mass 28 u and is unsaturated → Ethene (C₂H₄: 24 + 4 = 28 u). Addition: C₂H₄ + H₂ —Ni→ C₂H₆ (Q = Ethane). Substitution: C₂H₆ + Cl₂ —Sunlight→ C₂H₅Cl + HCl.',
        conceptTag: 'Addition & Substitution Reactions',
      },
    ],
    mcqDrill: [
      {
        id: 'ch4-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'How many covalent bonds are present in a molecule of ethane (C₂H₆)?',
        options: ['6 covalent bonds', '7 covalent bonds', '8 covalent bonds', '9 covalent bonds'],
        correctIndex: 1,
        explanation: 'Ethane has 1 C–C bond and 6 C–H bonds, making 7 single covalent bonds total (NCERT Exercise Q2).',
        conceptTag: 'Covalent Bonding',
      },
      {
        id: 'ch4-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'What is the role of concentrated H₂SO₄ in converting ethanol to ethene at 443 K?',
        options: ['Oxidising agent', 'Reducing agent', 'Dehydrating agent', 'Neutralising agent'],
        correctIndex: 2,
        explanation: 'Hot concentrated sulphuric acid removes a water molecule from ethanol (NCERT p. 72).',
        conceptTag: 'Dehydration of Ethanol',
      },
      {
        id: 'ch4-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Detergents are more effective than soaps for washing clothes in hard water.',
        reason: 'Detergents do not form insoluble precipitates with calcium and magnesium ions present in hard water.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'Ca²⁺ and Mg²⁺ salts of detergents stay soluble, preventing scum formation.',
        conceptTag: 'Soaps and Detergents',
      },
      {
        id: 'ch4-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Which pair belongs to the SAME homologous series?',
        options: ['CH₃OH and CH₃COOH', 'C₃H₆ and C₄H₈', 'C₂H₆ and C₂H₄', 'CH₃CHO and CH₃COCH₃'],
        correctIndex: 1,
        explanation: 'C₃H₆ (propene) and C₄H₈ (butene) both fit the alkene general formula CₙH₂ₙ and differ by –CH₂–.',
        conceptTag: 'Homologous Series',
      },
      {
        id: 'ch4-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'When an ester CH₃COOC₂H₅ is heated with aqueous NaOH, the products formed are:',
        options: [
          'Ethanoic acid and ethane',
          'Sodium ethanoate and ethanol',
          'Methanol and sodium methanoate',
          'Ethene and sodium carbonate',
        ],
        correctIndex: 1,
        explanation: 'Saponification splits ethyl ethanoate in NaOH into CH₃COONa (sodium ethanoate) and C₂H₅OH (ethanol).',
        conceptTag: 'Saponification',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2019–2024) and Official CBSE SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Catenation & tetravalency; homologous series definition; structural isomers of butane/pentane; esterification vs saponification.',
          evidenceSource: 'Observed in CBSE 2019, 2020, 2023 & 2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Electron-dot structures (CH₄, CO₂, N₂, S₈, C₂H₄) and Soap Micelle diagram.',
          evidenceSource: 'Observed in CBSE 2022, 2023 & SQP',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Identifying formula/mass difference (14 u) in homologous series and counting covalent bonds.',
          evidenceSource: 'Observed in 1-mark MCQs',
        },
        {
          category: 'Practical Questions',
          analysis: 'Distinguishing ethanol vs ethanoic acid using NaHCO₃; foam test of soap in hard vs soft water.',
          evidenceSource: 'Observed in CBSE Practical/Theory sets',
        },
        {
          category: 'Competency Questions',
          analysis: 'Multi-step organic conversion chains (Compound A → B → Ester C).',
          evidenceSource: 'Observed in CBSE 2023, 2024 & 2025–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Sections 4.2.3–4.2.5 (Homologous series, Nomenclature), Section 4.4 (Ethanol & Ethanoic acid), Section 4.5 (Soaps).',
          evidenceSource: 'Direct NCERT Ch. 4',
        },
      ],
      priorityFocus: [
        'Practise drawing electron-dot structures for CO₂, N₂, S₈, and ethyne without missing shared pairs.',
        'Master the A → B → C conversion triangle linking Ethanol, Ethanoic acid, Ethene, and Ester.',
      ],
    },
  },
];
