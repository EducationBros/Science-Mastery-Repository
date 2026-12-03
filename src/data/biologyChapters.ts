import { ChapterData } from '../types/curriculum';

export const BIOLOGY_CHAPTERS: ChapterData[] = [
  {
    number: 5,
    slug: 'life-processes',
    title: 'Life Processes',
    unitId: 'II',
    unitName: 'World of the Living',
    subjectArea: 'Biology',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Explains the four essential maintenance processes—Nutrition, Respiration, Transportation, and Excretion—that keep unicellular and multicellular organisms alive.',
      whyImportant:
        'Carries the highest chapter-level diagram and pathway weightage in Unit II (World of the Living), testing structure-to-function reasoning across organs.',
      realWorldConnection:
        'Muscle cramps during sprinting (lactic acid), double circulation keeping warm-blooded birds/mammals energetic, and artificial kidney dialysis.',
      keyTakeaway:
        'Multicellular organisms cannot rely on simple diffusion alone; specialised exchange surfaces (alveoli, villi, nephrons) and vascular transport systems maintain internal balance.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 5 (pp. 79–99)',
      coreConcepts: [
        {
          heading: '1. Nutrition (Autotrophic & Heterotrophic)',
          points: [
            '**Photosynthesis**: 6CO₂ + 12H₂O —Chlorophyll, Sunlight→ C₆H₁₂O₆ + 6O₂ + 6H₂O. Steps: (1) Absorption of light by chlorophyll, (2) Conversion to chemical energy & splitting water into H₂ and O₂, (3) Reduction of CO₂ to carbohydrates.',
            '**Desert plants (CAM adaptation)**: Take in CO₂ at night to form an intermediate, acted upon by sunlight during the day while stomata stay closed to save water.',
            '**Human Digestive Tract**: Mouth (**salivary amylase** converts starch → maltose); Stomach (**HCl** kills microbes & activates **pepsin** for proteins; **mucus** protects stomach lining); Liver (**bile** emulsifies fats & creates alkaline pH); Pancreas (**trypsin** for proteins, **lipase** for emulsified fats); Small intestine (**villi** absorb digested nutrients into blood).',
          ],
        },
        {
          heading: '2. Respiration (Breakdown of Glucose)',
          points: [
            'First step in **cytoplasm**: 6-carbon Glucose → 3-carbon **Pyruvate** + Energy (common to all organisms).',
            '**Aerobic (Mitochondria, +O₂)**: Pyruvate → 6CO₂ + H₂O + **38 ATP** (high energy).',
            '**Anaerobic in Yeast (No O₂)**: Pyruvate → Ethanol + CO₂ + Energy (fermentation).',
            '**Lack of O₂ in Muscle Cells**: Pyruvate → **Lactic acid** + Energy (causes cramps).',
            '**Human Breathing**: Rings of cartilage keep trachea from collapsing; **alveoli** provide thin, moist, richly vascularised surface for O₂/CO₂ diffusion; **haemoglobin** carries O₂ while CO₂ travels mostly dissolved in blood plasma.',
          ],
        },
        {
          heading: '3. Transportation & Excretion',
          points: [
            '**Double Circulation in Humans**: Blood passes through the heart **twice** per complete cycle—**pulmonary** (Right Ventricle → Lungs → Left Atrium) and **systemic** (Left Ventricle → Body → Right Atrium). Four chambers prevent mixing of oxygenated and deoxygenated blood, vital for high energy demands.',
            '**Vessels**: **Arteries** (thick elastic walls, high pressure, carry blood away from heart, no valves except semilunar); **Veins** (thinner walls, **valves** prevent backflow, carry blood toward heart); **Capillaries** (1-cell thick for exchange); **Platelets** clot blood at leaks.',
            '**Plants**: **Xylem** transports water/minerals unidirectionally (root pressure + **transpiration pull**); **Phloem** translocates sucrose/amino acids bidirectionally using **ATP**.',
            '**Excretion (Nephron)**: Bowman’s capsule + glomerulus filter nitrogenous wastes (urea/uric acid), glucose, amino acids, salts; tubular **selective reabsorption** recovers useful glucose, amino acids, salts, and regulated water.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Emulsification of Fats',
          statement:
            'Breaking large fat globules into tiny droplets by bile salts in the small intestine to increase surface area for pancreatic lipase action.',
          sourceRef: 'NCERT Ch. 5, p. 86',
        },
        {
          term: 'Translocation',
          statement:
            'Active transport of soluble products of photosynthesis (sucrose) and amino acids from leaves to other plant parts through phloem sieve tubes using ATP energy.',
          sourceRef: 'NCERT Ch. 5, p. 95',
        },
      ],
      comparisons: [
        {
          title: 'Xylem vs Phloem Transport',
          headers: ['Feature', 'Xylem', 'Phloem'],
          rows: [
            ['Substance carried', 'Water & dissolved minerals', 'Food (sucrose) & amino acids'],
            ['Direction of flow', 'Unidirectional (roots → shoots)', 'Bidirectional (upward & downward)'],
            ['Driving mechanism', 'Passive (transpiration pull & root pressure)', 'Active (requires ATP osmotic gradient)'],
          ],
        },
        {
          title: 'Arteries vs Veins',
          headers: ['Criterion', 'Arteries', 'Veins'],
          rows: [
            ['Wall thickness', 'Thick, elastic muscular walls', 'Comparatively thin walls'],
            ['Blood pressure & valves', 'High pressure; no internal valves', 'Low pressure; valves prevent backflow'],
            ['Direction', 'Away from heart (oxygenated except pulmonary artery)', 'Toward heart (deoxygenated except pulmonary vein)'],
          ],
        },
      ],
      everydayApplications: [
        'Haemodialysis filters urea out of blood across a semi-permeable membrane when both kidneys fail.',
        'Transpiration cools plant leaves on hot afternoons and pulls water to tall treetops.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Pulmonary artery carries oxygenated blood because all arteries carry oxygenated blood.',
          clarification:
            '**Artery = away from heart**. The pulmonary artery carries **deoxygenated** blood from the right ventricle to the lungs; the pulmonary vein carries **oxygenated** blood from lungs to left atrium.',
        },
        {
          misconception: 'Urine volume is fixed regardless of water intake.',
          clarification:
            'Water reabsorption along the nephron tubule varies according to excess water in the body and dissolved waste needing excretion.',
        },
      ],
    },
    diagram: {
      id: 'human-heart',
      title: 'Human Heart & Double Circulation Pathway',
      processExplanation:
        'Oxygenated blood from the lungs enters the left atrium, moves to the thick-walled left ventricle, and is pumped to the body; deoxygenated blood returns to the right atrium, moves to the right ventricle, and is pumped to the lungs.',
      sourceRef: 'NCERT Class X Science, Fig. 5.10, p. 92',
      labels: [
        { id: 1, name: 'Right Atrium', role: 'Receives deoxygenated blood from body via Vena Cava.' },
        { id: 2, name: 'Right Ventricle', role: 'Pumps deoxygenated blood to lungs via Pulmonary Artery.' },
        { id: 3, name: 'Left Atrium', role: 'Receives oxygenated blood from lungs via Pulmonary Veins.' },
        { id: 4, name: 'Left Ventricle (Thickest Wall)', role: 'Pumps oxygenated blood at high pressure to entire body via Aorta.' },
        { id: 5, name: 'Septum', role: 'Muscular partition preventing mixing of oxygenated and deoxygenated blood.' },
      ],
      indirectQuestion: {
        question:
          'Why does the left ventricle possess a markedly thicker muscular wall than the right ventricle and atria?',
        answer:
          'Atria only push blood into adjacent ventricles, and the right ventricle pumps blood a short distance to the lungs; the left ventricle must generate high pressure to pump blood throughout the entire body.',
      },
      difficultQuestion: {
        question:
          'If a child is born with a small hole in the interventricular septum, predict how blood oxygen delivery and cellular energy metabolism would be affected.',
        answer:
          'Oxygenated blood from the left side mixes with deoxygenated blood from the right side, lowering O₂ saturation supplied to body tissues, reducing aerobic ATP yield and causing fatigue/breathlessness.',
      },
    },
    formulaReactionSheet: {
      biologyPathways: [
        {
          title: 'Photosynthesis',
          pathway: '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O',
          keyAgents: 'Chlorophyll, Sunlight (guard cells regulate stomatal opening)',
          outcome: 'Glucose stored as starch; O₂ released as by-product from water.',
        },
        {
          title: 'Three Pathways of Glucose Breakdown',
          pathway: 'Glucose (6C) → Pyruvate (3C) → [Aerobic: CO₂+H₂O] / [Yeast: Ethanol+CO₂] / [Muscle O₂-lack: Lactic Acid]',
          keyAgents: 'Cytoplasm enzymes (step 1); Mitochondria (aerobic)',
          outcome: 'ATP synthesised for cellular work; lactic acid triggers cramps.',
        },
        {
          title: 'Nephron Urine Formation',
          pathway: 'Renal Artery → Glomerulus (Ultrafiltration) → Bowman’s Capsule → Tubule (Selective Reabsorption) → Collecting Duct',
          keyAgents: 'Nephrons (~1 million per kidney)',
          outcome: 'Reclaims glucose, amino acids, useful salts & water; excretes urea.',
        },
      ],
      memoryRule:
        'Heart Valves & Chambers: "RA → RV → Lungs → LA → LV → Body" (Right = Deoxygenated; Left = Oxygenated).',
    },
    practicals: [
      {
        title: 'Stomatal Mount Preparation & Demonstrating CO₂ Release During Respiration',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiments 9 & 10',
        objective: 'Observe stomata/guard cells in leaf epidermis and show germinating seeds release CO₂ during respiration.',
        apparatus: ['Fresh Tradescantia/Bryophyllum leaf peel', 'Safranin stain', 'Glycerine', 'Microscope', 'Conical flask', 'Germinating gram seeds', 'KOH tube', 'Bent delivery tube & beaker of water'],
        principle: 'Guard cells swell/shrink to open/close stomatal pores; KOH absorbs respired CO₂ creating partial vacuum.',
        variables: 'Light/hydration for stomata; live germinating seeds vs boiled seeds.',
        procedureSummary:
          'Mount stained lower epidermal peel in glycerine. Separately, seal germinating seeds in a flask containing a hanging KOH tube connected by bent tube to water.',
        expectedObservation:
          'Kidney-shaped guard cells with chloroplasts frame stomatal pores; water rises in the bent tube connected to germinating seeds.',
        inference: 'Stomata mediate gas exchange/transpiration; germinating seeds respire and release CO₂ absorbed by KOH.',
        precautions: [
          'Use glycerine so the leaf peel does not dry out under the microscope.',
          'Apply Vaseline around the rubber cork to keep the respiration flask strictly airtight.',
        ],
        practicalQuestion: {
          question: 'Why does water rise in the delivery tube only when KOH solution is suspended inside the flask?',
          answer: 'KOH absorbs the CO₂ released by germinating seeds as they consume O₂, lowering gas pressure inside the flask so atmospheric pressure pushes water up the tube.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Starch test uses iodine (blue-black); KOH absorbs CO₂ to prove CO₂ is essential for photosynthesis.',
        'Salivary amylase (mouth), Pepsin + HCl (stomach), Bile + Trypsin + Lipase (small intestine).',
        'Glucose → Pyruvate occurs in cytoplasm; aerobic breakdown in mitochondria yields maximum ATP.',
        'Double circulation separates oxygenated (left) and deoxygenated (right) blood.',
        'Nephron filters blood in glomerulus and selectively reabsorbs glucose, amino acids, salts, and water.',
      ],
      keywords: ['Peristalsis', 'Villi', 'Alveoli', 'Double Circulation', 'Transpiration', 'Nephron', 'Selective Reabsorption'],
      memoryTrick: 'S-P-B-T-L for digestion enzymes/juices: Salivary amylase → Pepsin → Bile → Trypsin → Lipase.',
      conceptConnection: 'ATP produced in cellular respiration powers nerve impulse transmission (Ch. 6) and active phloem translocation.',
    },
    numericals: [
      {
        id: 'ch5-num-1',
        tier: 'Board Standard',
        problem:
          'If a healthy human adult’s heart beats 72 times per minute and each left ventricular contraction pumps 70 mL of blood into the aorta, calculate the cardiac output per minute in litres.',
        expectedNumericValue: 5.04,
        expectedUnit: 'L/min',
        given: ['Heart rate = 72 beats/min', 'Stroke volume = 70 mL/beat'],
        formula: 'Cardiac Output = Heart Rate × Stroke Volume',
        substitution: '72 × 70 mL/min = 5040 mL/min',
        calculation: '5040 / 1000 = 5.04 L/min',
        finalAnswer: '5.04 L/min',
      },
    ],
    competencyBank: [
      {
        id: 'ch5-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Herbivores have a longer small intestine than carnivores. Explain why.',
        answer:
          'Plant cell walls contain cellulose, which takes longer to digest than meat, requiring an extended small intestine.',
        conceptTag: 'Nutrition Adaptations',
      },
      {
        id: 'ch5-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question: 'Why do fishes breathe much faster than terrestrial mammals?',
        answer:
          'The concentration of dissolved oxygen in water is far lower than oxygen concentration in air, so fishes must pump water rapidly past gills to meet oxygen needs.',
        conceptTag: 'Aquatic Respiration',
      },
      {
        id: 'ch5-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'Two potted variegated plants were destarched in the dark for 72 h. Plant A was placed under a bell jar with a watch-glass of KOH; Plant B was placed under an identical jar without KOH. Both were kept in sunlight for 4 h and tested with iodine. Predict and explain the iodine results.',
        answer:
          'Plant A leaves remain brown (no starch) because KOH absorbed CO₂, halting photosynthesis. Plant B green regions turn blue-black because photosynthesis occurred in the presence of CO₂.',
        conceptTag: 'Photosynthesis Variables',
      },
      {
        id: 'ch5-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Case-Based Challenge',
        question:
          'In a patient’s urinalysis, glucose was detected in urine even though glomerular filtration was normal. Identify which segment of the nephron is malfunctioning and explain which vital process failed.',
        answer:
          'The tubular part of the nephron (proximal/renal tubule) is malfunctioning, causing failure of **selective reabsorption**—normally 100% of filtered glucose is reabsorbed back into surrounding blood capillaries.',
        conceptTag: 'Nephron Structure & Function',
      },
    ],
    mcqDrill: [
      {
        id: 'ch5-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'Which enzyme present in pancreatic juice digests emulsified fats?',
        options: ['Pepsin', 'Trypsin', 'Lipase', 'Salivary amylase'],
        correctIndex: 2,
        explanation: 'Lipase breaks down emulsified fats into fatty acids and glycerol (NCERT p. 86).',
        conceptTag: 'Human Digestion',
      },
      {
        id: 'ch5-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'The breakdown of pyruvate into carbon dioxide, water, and energy takes place in the:',
        options: ['Cytoplasm', 'Mitochondria', 'Chloroplast', 'Nucleus'],
        correctIndex: 1,
        explanation: 'Aerobic breakdown of pyruvate occurs inside mitochondria (NCERT Exercise Q2 / p. 88).',
        conceptTag: 'Cellular Respiration',
      },
      {
        id: 'ch5-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Rings of cartilage are present in the human throat (trachea).',
        reason: 'They ensure that the air passage does not collapse when air pressure inside is low.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'C-shaped cartilaginous rings keep the trachea open during inhalation and exhalation.',
        conceptTag: 'Human Respiratory System',
      },
      {
        id: 'ch5-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Identify the correct blood vessel pairing:',
        options: [
          'Aorta: carries deoxygenated blood to lungs',
          'Pulmonary vein: carries oxygenated blood from lungs to left atrium',
          'Vena cava: carries oxygenated blood from heart to body',
          'Pulmonary artery: carries oxygenated blood to right atrium',
        ],
        correctIndex: 1,
        explanation: 'Pulmonary veins return oxygenated blood from lungs into the left atrium.',
        conceptTag: 'Double Circulation',
      },
      {
        id: 'ch5-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'During an experiment, a student observes that water rises inside a capillary tube attached to a sealed flask containing germinating seeds and a KOH vial. This happens because:',
        options: [
          'Seeds release O₂ which increases flask pressure.',
          'KOH absorbs CO₂ released by respiring seeds, creating a partial vacuum.',
          'Germinating seeds absorb water directly through the air.',
          'KOH releases hydrogen gas inside the flask.',
        ],
        correctIndex: 1,
        explanation: 'As seeds consume O₂ and emit CO₂, KOH traps the CO₂, lowering pressure and drawing water upward.',
        conceptTag: 'Respiration Experiment',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Board Question Papers (2018–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Glucose breakdown pathways flowchart; enzymes of digestion; double circulation significance; nephron selective reabsorption.',
          evidenceSource: 'Observed in CBSE 2019, 2020, 2022, 2023 & 2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Human heart chambers, Nephron structure, Open/Closed stomatal pore, Human alimentary canal.',
          evidenceSource: 'Observed in CBSE 2020, 2023 & SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Rare quantitative biology items (stroke volume/heartbeat or stomatal count comparisons).',
          evidenceSource: 'Inferred from competency case studies',
        },
        {
          category: 'Practical Questions',
          analysis: 'KOH bell-jar experiment (CO₂ needed for photosynthesis), stomata slide prep, germinating seeds KOH rise.',
          evidenceSource: 'Observed in CBSE Practical & Theory Papers',
        },
        {
          category: 'Competency Questions',
          analysis: 'Comparing 2-chambered (fish), 3-chambered (amphibians/reptiles), and 4-chambered hearts; urine composition abnormalities.',
          evidenceSource: 'Observed in CBSE 2023–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Fig. 5.8 (Glucose pathways), Fig. 5.10 (Heart), Fig. 5.14 (Nephron), Activities 5.1–5.2.',
          evidenceSource: 'Direct NCERT Ch. 5',
        },
      ],
      priorityFocus: [
        'Draw and label the 3-pathway glucose breakdown chart accurately (cytoplasm vs mitochondria vs yeast vs muscle).',
        'Know exact functions of bile salts, villi, alveoli, platelets, and Bowman’s capsule.',
      ],
    },
  },
  {
    number: 6,
    slug: 'control-and-coordination',
    title: 'Control and Coordination',
    unitId: 'II',
    unitName: 'World of the Living',
    subjectArea: 'Biology',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Explores how animals coordinate fast responses via neurons, reflex arcs, and the brain alongside slower long-term regulation by endocrine hormones, and how plants respond via tropisms and phytohormones.',
      whyImportant:
        'Links electrical signalling at synapses with chemical feedback loops (insulin, adrenaline, thyroxine) and directional plant growth.',
      realWorldConnection:
        'Pulling a hand instantly from a hot pan (spinal reflex), "fight-or-flight" adrenaline rush, iodised salt preventing goitre, and stems bending toward windows.',
      keyTakeaway:
        'Nervous impulses are rapid and targeted along neurons, whereas hormones act slower across the bloodstream to reach widespread target cells.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 6 (pp. 100–112)',
      coreConcepts: [
        {
          heading: 'Nervous System, Synapse & Reflex Arc',
          points: [
            '**Neuron flow**: Dendrite (receives stimulus) → Cell body → Axon → Nerve ending → **Synapse** (electrical impulse converts to chemical neurotransmitters across microscopic gap to trigger next neuron).',
            '**Reflex Arc**: Receptor (skin) → **Sensory neuron** → **Spinal cord** (relay neuron) → **Motor neuron** → **Effector** (muscle). Spinal cord processes immediate reflexes to save time before sending information to the brain.',
            '**Human Brain**: **Fore-brain** (cerebrum: thinking, memory, voluntary actions, sensory interpretation); **Mid-brain** & **Hind-brain** (**Pons**, **Medulla** for involuntary blood pressure/salivation/vomiting, **Cerebellum** for posture, balance, precision walking).',
          ],
        },
        {
          heading: 'Coordination in Plants',
          points: [
            '**Immediate movement (growth-independent)**: Touch-me-not (*Mimosa pudica*) folds leaves rapidly via change in water content (turgor) of cells.',
            '**Tropic movements (directional growth)**: **Phototropism** (light), **Geotropism** (gravity), **Hydrotropism** (water), **Chemotropism** (pollen tube growing toward ovule).',
            '**Plant Hormones**: **Auxin** (synthesised at shoot tip; diffuses to shady side stimulating cell elongation toward light); **Gibberellins** (stem growth); **Cytokinins** (promote cell division in fruits/seeds); **Abscisic acid** (inhibits growth, causes wilting of leaves).',
          ],
        },
        {
          heading: 'Endocrine System (Animal Hormones)',
          points: [
            '**Growth Hormone (Pituitary)**: Regulates growth; deficiency → dwarfism, excess → gigantism.',
            '**Thyroxine (Thyroid)**: Needs **iodine**; regulates carbohydrate, protein, and fat metabolism; deficiency → **goitre** (swollen neck).',
            '**Insulin (Pancreas)**: Lowers blood sugar; deficiency → **diabetes** (regulated by feedback mechanism).',
            '**Adrenaline (Adrenal glands)**: Prepares body for emergency ("fight or flight")—raises heart rate, breathing rate, and blood flow to skeletal muscles.',
            '**Testosterone (Testes) & Oestrogen (Ovaries)**: Regulate puberty changes and gamete development.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Synapse',
          statement:
            'The microscopic functional junction between the axon terminal of one neuron and the dendrite of the next neuron where electrical signals convert into chemical messengers.',
          sourceRef: 'NCERT Ch. 6, p. 101',
        },
        {
          term: 'Feedback Mechanism',
          statement:
            'Self-regulating biological mechanism controlling the timing and quantity of hormone secretion (e.g., high blood glucose stimulates pancreatic cells to secrete more insulin; falling sugar reduces secretion).',
          sourceRef: 'NCERT Ch. 6, p. 111',
        },
      ],
      comparisons: [
        {
          title: 'Nervous Control vs Hormonal Control',
          headers: ['Criterion', 'Nervous Control', 'Hormonal (Endocrine) Control'],
          rows: [
            ['Signal mode', 'Electrical impulses + synaptic neurotransmitters', 'Chemical messengers via bloodstream'],
            ['Speed & duration', 'Very fast, short-lived response', 'Slower onset, prolonged effect'],
            ['Reach', 'Specific cells connected by nerve fibres', 'All target cells across the entire body'],
          ],
        },
      ],
      everydayApplications: [
        'Use of iodised salt provides iodine essential for thyroxine synthesis and goitre prevention.',
        'Auxin-mediated phototropism explains why indoor potted plants bend toward sunlit windows.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Cerebrum maintains body balance while riding a bicycle.',
          clarification:
            'Walking in a straight line, riding a bicycle, and picking up a pencil involve precision and posture controlled by the **Cerebellum** (hind-brain), whereas thinking/memory belong to the **Fore-brain (Cerebrum)**.',
        },
        {
          misconception: 'Auxin destroys cells on the illuminated side of a stem.',
          clarification:
            'Auxin migrates to the **shaded side** and makes shaded-side cells grow **longer**, curving the shoot toward light.',
        },
      ],
    },
    diagram: {
      id: 'neuron-reflex',
      title: 'Reflex Arc Pathway & Neuron Signal Flow',
      processExplanation:
        'A stimulus detected by skin thermoreceptors travels along a sensory neuron to the spinal cord relay neuron, which immediately fires a motor neuron to contract the arm effector muscle.',
      sourceRef: 'NCERT Class X Science, Fig. 6.1 & 6.2, pp. 101–103',
      labels: [
        { id: 1, name: 'Receptor (Heat/Pain Sensor in Skin)', role: 'Detects external stimulus and initiates an electrical nerve impulse.' },
        { id: 2, name: 'Sensory Neuron', role: 'Conducts impulse from receptor toward the Central Nervous System (spinal cord).' },
        { id: 3, name: 'Relay Neuron (Spinal Cord)', role: 'Bridges sensory input directly to motor output for instant reflex response.' },
        { id: 4, name: 'Motor Neuron', role: 'Carries command impulse from spinal cord to the effector muscle.' },
        { id: 5, name: 'Effector (Arm Muscle)', role: 'Contracts rapidly to pull hand away from heat; brain is notified simultaneously.' },
      ],
      indirectQuestion: {
        question: 'Why does a signal across a synapse travel in only one direction—from axon terminal to dendrite?',
        answer:
          'Neurotransmitter chemicals are released only from the axon end of the pre-synaptic neuron and receptor sites exist only on the dendritic side of the next neuron.',
      },
      difficultQuestion: {
        question:
          'A person suffers an accident that damages the medulla oblongata while leaving the cerebrum intact. Which bodily functions are immediately endangered, and why?',
        answer:
          'Involuntary life-sustaining actions such as breathing rhythm, blood pressure regulation, salivation, and swallowing/vomiting are controlled by the medulla in the hind-brain; damage here can be fatal even with conscious thought intact.',
      },
    },
    formulaReactionSheet: {
      biologyPathways: [
        {
          title: 'Reflex Arc Route',
          pathway: 'Stimulus → Receptor → Sensory Neuron → Spinal Cord (Relay) → Motor Neuron → Effector → Response',
          keyAgents: 'Spinal cord + peripheral nerves',
          outcome: 'Rapid protective withdrawal before conscious pain perception.',
        },
        {
          title: 'Blood Sugar Feedback Loop',
          pathway: 'High Blood Glucose → Pancreas β-cells detect rise → Insulin secreted → Cells absorb glucose → Blood Glucose normalises → Insulin drops',
          keyAgents: 'Pancreas & Insulin',
          outcome: 'Homeostatic glucose balance.',
        },
      ],
      memoryRule:
        'Hind-brain Trio (P-M-C): Pons (respiration relay), Medulla (involuntary BP/salivation), Cerebellum (balance/posture).',
    },
    practicals: [
      {
        title: 'Demonstrating Phototropism & Geotropism in Germinating Seedlings',
        sourceRef: 'NCERT Class X Science Activity 6.2 (p. 107)',
        objective: 'Observe directional growth of shoots toward light and roots toward gravity.',
        apparatus: ['Conical flask with water', 'Wire mesh', '2–3 freshly germinated bean seeds', 'Cardboard box open on one side'],
        principle: 'Auxin redistribution triggers differential cell elongation in shoots (positively phototropic) and roots (positively geotropic).',
        variables: 'Direction of light window before and after turning flask 180°.',
        procedureSummary:
          'Place germinated seeds on wire mesh over water inside a one-side-open box facing a sunlit window for 3 days, then rotate the flask.',
        expectedObservation: 'Shoots bend toward the open light window while roots grow downward; after rotating, new shoot tips re-bend toward light.',
        inference: 'Shoots are positively phototropic and negatively geotropic; roots show the opposite response.',
        precautions: ['Keep water level touching mesh moisture without submerging seeds completely.'],
        practicalQuestion: {
          question: 'What happens if the tip of a growing coleoptile/shoot is cut off before unilateral light exposure?',
          answer: 'Because auxin is synthesised at the shoot tip, removing the tip stops phototropic bending toward light.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Neuron signal: Dendrite → Cell Body → Axon → Nerve ending → Synapse (chemical jump).',
        'Reflex arcs route through spinal cord for speed; thinking still registers in fore-brain.',
        'Fore-brain = thinking; Cerebellum = balance; Medulla = involuntary BP/salivation/vomiting.',
        'Plant hormones: Auxin (elongation), Gibberellin (stem), Cytokinin (division), Abscisic acid (inhibitor).',
        'Endocrine feedback keeps insulin, thyroxine (needs iodine), and adrenaline calibrated.',
      ],
      keywords: ['Synapse', 'Reflex Arc', 'Cerebellum', 'Medulla', 'Phototropism', 'Auxin', 'Feedback Mechanism'],
      memoryTrick: 'Growth Promoters = A-G-C (Auxin, Gibberellin, Cytokinin); Growth Stopper = ABA (Abscisic Acid).',
      conceptConnection: 'Endocrine puberty hormones (testosterone, oestrogen) initiate reproductive maturity covered in Ch. 7.',
    },
    numericals: [],
    competencyBank: [
      {
        id: 'ch6-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Real-Life Application',
        question: 'Why are some diabetic patients advised to take insulin injections?',
        answer:
          'Their pancreas produces insufficient insulin, causing dangerously elevated blood glucose; injected insulin promotes cellular uptake and lowers blood sugar.',
        conceptTag: 'Pancreas & Insulin',
      },
      {
        id: 'ch6-comp-2',
        level: 'Level 2 – Application',
        category: 'Cause & Effect',
        question: 'How do muscle cells change shape in response to a nervous impulse?',
        answer:
          'Special contractile proteins inside muscle cells alter both their shape and arrangement in response to electrical impulses, shortening the muscle fibre.',
        conceptTag: 'Animal Movement',
      },
      {
        id: 'ch6-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'Explain how the growth of a pea tendril around a wooden support is regulated by auxin.',
        answer:
          'When the tendril touches a support, auxin diffuses away from the side in contact toward the outer free side. Higher auxin makes the free side grow faster, causing the tendril to coil around the support.',
        conceptTag: 'Thigmotropism / Auxin',
      },
      {
        id: 'ch6-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Integrated Concept',
        question:
          'Compare how a *Mimosa pudica* (sensitive plant) folds its leaves on touch versus how a sunflower stem bends toward morning sunlight, highlighting speed, mechanism, and irreversibility.',
        answer:
          '*Mimosa* movement is nastic (growth-independent), rapid, and reversible—electrical-chemical signals trigger water loss from pulvinus cells, changing turgor shape. Sunflower bending is tropic (growth-dependent), slow, directional, and driven by auxin-induced cell elongation on the shaded side.',
        conceptTag: 'Nastic vs Tropic Movements',
      },
    ],
    mcqDrill: [
      {
        id: 'ch6-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'The gap between two neurons is called a:',
        options: ['Dendrite', 'Synapse', 'Axon', 'Impulse'],
        correctIndex: 1,
        explanation: 'NCERT Exercise Q1: The microscopic gap between axon ending and next dendrite is a synapse.',
        conceptTag: 'Neuron Structure',
      },
      {
        id: 'ch6-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'Which plant hormone is responsible for inhibiting growth and causing wilting of leaves?',
        options: ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic acid'],
        correctIndex: 3,
        explanation: 'Abscisic acid (ABA) acts as a growth inhibitor causing leaf wilting (NCERT p. 108).',
        conceptTag: 'Plant Hormones',
      },
      {
        id: 'ch6-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Iodised salt is recommended in daily diet.',
        reason: 'Iodine is essential for the thyroid gland to synthesise thyroxine hormone.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'Without dietary iodine, thyroxine cannot be produced, leading to goitre.',
        conceptTag: 'Endocrine Glands',
      },
      {
        id: 'ch6-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Match the brain part with its primary function: (i) Cerebrum, (ii) Cerebellum, (iii) Medulla.',
        options: [
          '(i)-Balance, (ii)-Thinking, (iii)-Blood pressure',
          '(i)-Thinking & memory, (ii)-Posture & balance, (iii)-Involuntary actions',
          '(i)-Involuntary actions, (ii)-Thinking, (iii)-Vision',
          '(i)-Posture, (ii)-Salivation, (iii)-Hearing',
        ],
        correctIndex: 1,
        explanation: 'Fore-brain (cerebrum) handles thinking; cerebellum handles balance; medulla regulates involuntary actions.',
        conceptTag: 'Human Brain',
      },
      {
        id: 'ch6-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'When a bright light shines on one side of a young shoot, it bends toward the light because:',
        options: [
          'Auxin concentrates on the illuminated side and slows cell division.',
          'Auxin diffuses toward the shady side and stimulates greater cell elongation there.',
          'Cytokinin evaporates from the sunny side.',
          'Roots push the stem sideways.',
        ],
        correctIndex: 1,
        explanation: 'Higher auxin on the shaded flank elongates those cells faster, curving the shoot toward light.',
        conceptTag: 'Phototropism',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2019–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Synapse neurotransmitter transmission; Cerebellum vs Medulla functions; Adrenaline emergency effects; Auxin phototropism.',
          evidenceSource: 'Observed in CBSE 2019, 2020, 2023 & 2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Structure of Neuron, Reflex Arc diagram, Human Brain regions, Endocrine glands locations.',
          evidenceSource: 'Observed in CBSE 2020, 2023 & SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Not applicable (conceptual & flow-based chapter).',
          evidenceSource: 'CBSE 086 Blueprint',
        },
        {
          category: 'Practical Questions',
          analysis: 'Activity 6.2 phototropism/geotropism setup and tropism predictions.',
          evidenceSource: 'Observed in Competency SQPs',
        },
        {
          category: 'Competency Questions',
          analysis: 'Hormonal disorder case studies (diabetes, goitre, dwarfism) and feedback loop reasoning.',
          evidenceSource: 'Observed in CBSE 2024 & 2025–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Table 6.1 (Endocrine glands & hormones), Section 6.1.1 (Reflex action), Section 6.2.2 (Plant hormones).',
          evidenceSource: 'Direct NCERT Ch. 6',
        },
      ],
      priorityFocus: [
        'Distinguish clearly between Cerebrum, Cerebellum, and Medulla in 1-mark and 3-mark answers.',
        'Include the role of chemical feedback mechanism whenever answering insulin/diabetes questions.',
      ],
    },
  },
  {
    number: 7,
    slug: 'how-do-organisms-reproduce',
    title: 'How Do Organisms Reproduce?',
    unitId: 'II',
    unitName: 'World of the Living',
    subjectArea: 'Biology',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Explains why DNA copying is the cornerstone of reproduction, compares asexual modes with sexual reproduction in flowering plants and humans, and addresses reproductive health.',
      whyImportant:
        'Illustrates how variation arises during DNA replication and gamete fusion, ensuring species survival across changing environments.',
      realWorldConnection:
        'Tissue culture in horticulture, vegetative propagation of sugarcane/roses, menstrual cycle physiology, and contraception/STI awareness.',
      keyTakeaway:
        'Asexual reproduction yields rapid, genetically uniform clones; sexual reproduction halves chromosome number via meiosis to double variation upon fertilisation.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 7 (pp. 113–127)',
      coreConcepts: [
        {
          heading: 'DNA Copying & Modes of Asexual Reproduction',
          points: [
            '**DNA Copying**: Produces two copies of DNA before cell division; slight biochemical inaccuracies generate **variation**, essential for species adaptation.',
            '**Fission**: Binary fission in *Amoeba* (any plane) & *Leishmania* (definite whip-like orientation); Multiple fission in *Plasmodium* (malaria parasite).',
            '**Fragmentation**: *Spirogyra* breaks into fragments upon maturation; **Regeneration**: *Planaria* & *Hydra* regrow complete bodies from specialised cells.',
            '**Budding**: *Hydra* & Yeast grow lateral buds; **Spore Formation**: *Rhizopus* (bread mould) produces thick-walled spores in sporangia.',
            '**Vegetative Propagation**: Roots, stems, or leaves (*Bryophyllum* leaf-margin buds) grow new plants—faster flowering/fruiting and preserves seedless varieties (banana, rose, jasmine).',
          ],
        },
        {
          heading: 'Sexual Reproduction in Flowering Plants',
          points: [
            '**Flower parts**: Sepals, Petals, **Stamen** (male: filament + anther producing pollen grains), **Pistil/Carpel** (female: stigma, style, ovary containing ovules with egg cell).',
            '**Pollination**: Transfer of pollen from anther to stigma (**Self-pollination** on same flower/plant vs **Cross-pollination** between different plants via wind, water, insects).',
            '**Double Fertilisation outcome**: Pollen tube travels down style to ovule; male germ cell fuses with egg → **Zygote** → Embryo; **Ovule** develops tough coat → **Seed**; **Ovary** ripens rapidly → **Fruit**.',
          ],
        },
        {
          heading: 'Human Reproduction & Reproductive Health',
          points: [
            '**Male System**: **Testes** (in scrotum at 2–3°C below body temp for sperm formation) produce sperms & testosterone; vas deferens; seminal vesicles & prostate add nutrient/transport fluid.',
            '**Female System**: **Ovaries** release one egg monthly & secrete oestrogen/progesterone; **Fallopian tube (oviduct)** is the site of **fertilisation**; **Uterus** implants embryo; **Placenta** (disc-like vascular tissue) transfers glucose/O₂ from mother and removes foetal waste.',
            '**If egg is unfertilised**: Thickened spongy uterine lining sheds as blood and mucus (**menstruation**, ~2–8 days).',
            '**Contraception**: Mechanical barriers (condoms — also block STDs like HIV-AIDS, syphilis, gonorrhoea), Hormonal pills (suppress ovulation), IUCDs like Copper-T (prevent implantation), Surgical (vasectomy in males, tubectomy in females).',
          ],
        },
      ],
      definitions: [
        {
          term: 'Placenta',
          statement:
            'A special disc-shaped tissue embedded in the uterine wall containing villi on the embryo’s side and blood spaces on the mother’s side for nutrient, oxygen, and waste exchange.',
          sourceRef: 'NCERT Ch. 7, p. 124',
        },
        {
          term: 'Germination',
          statement:
            'Activation of a seed’s embryo under suitable moisture, temperature, and air into a seedling (plumule → future shoot; radicle → future root).',
          sourceRef: 'NCERT Ch. 7, p. 121',
        },
      ],
      comparisons: [
        {
          title: 'Asexual vs Sexual Reproduction',
          headers: ['Feature', 'Asexual', 'Sexual'],
          rows: [
            ['Parents & Gametes', 'Single parent; no gamete fusion', 'Two gametes (usually two parents)'],
            ['Variation', 'Minimal (clones with minor DNA copy errors)', 'High (meiosis + genetic recombination)'],
            ['Evolutionary value', 'Rapid colonisation in stable habitats', 'Survival advantage when environment shifts'],
          ],
        },
      ],
      everydayApplications: [
        'Farmers propagate sugarcane, roses, and grapes vegetatively to preserve identical sweet/seedless traits.',
        'Condoms are the only barrier method that simultaneously prevents pregnancy and sexually transmitted bacterial/viral infections.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Fertilisation in human females occurs inside the uterus.',
          clarification:
            'Fertilisation occurs in the **oviduct (Fallopian tube)**; the resulting zygote divides into an embryo and then **implants** in the uterus.',
        },
        {
          misconception: 'Unisexual flowers cannot produce fruits.',
          clarification:
            'Unisexual **pistillate (female)** flowers (like papaya or watermelon) bear ovaries and produce fruits once cross-pollinated.',
        },
      ],
    },
    diagram: {
      id: 'flower-reproduction',
      title: 'Longitudinal Section of a Bisexual Flower & Pollination-Fertilisation',
      processExplanation:
        'Pollen grains land on the sticky stigma, germinate a pollen tube down the style through the micropyle into the ovule, where the male gamete fuses with the egg to form a zygote.',
      sourceRef: 'NCERT Class X Science, Fig. 7.7 & 7.8, pp. 120–121',
      labels: [
        { id: 1, name: 'Anther (Stamen)', role: 'Produces haploid pollen grains containing male germ-cells.' },
        { id: 2, name: 'Stigma', role: 'Sticky receptive tip of carpel where pollen grains land and germinate.' },
        { id: 3, name: 'Style & Pollen Tube', role: 'Elongated stalk guiding the pollen tube downward toward the ovary.' },
        { id: 4, name: 'Ovary', role: 'Swollen basal chamber containing ovules; ripens into the fruit after fertilisation.' },
        { id: 5, name: 'Ovule (with Egg Cell)', role: 'Site of fertilisation; develops a tough coat and transforms into the seed.' },
      ],
      indirectQuestion: {
        question: 'If the stamens of a bisexual flower are carefully removed before maturation, can the flower still form a fruit?',
        answer:
          'Yes—provided pollen from another flower reaches its stigma (cross-pollination), its intact pistil/ovary can still undergo fertilisation and develop into a fruit.',
      },
      difficultQuestion: {
        question:
          'Contrast the chromosome number in a human zygote, an ovum, and a somatic liver cell, explaining how sexual reproduction avoids doubling DNA every generation.',
        answer:
          'Gametes (sperm and ovum) undergo **meiosis** (reduction division) to carry half the chromosomes (n = 23). Upon fertilisation, sperm (23) + ovum (23) restore the diploid number (2n = 46) in the zygote, matching somatic liver cells (46) without doubling DNA across generations.',
      },
    },
    formulaReactionSheet: {
      biologyPathways: [
        {
          title: 'Plant Seed & Fruit Formation',
          pathway: 'Pollen on Stigma → Pollen Tube via Style → Ovule Fertilisation → Zygote → Embryo; Ovule → Seed; Ovary → Fruit',
          keyAgents: 'Male germ cell + Egg cell',
          outcome: 'Plumule (shoot) + Radicle (root) + Cotyledons (stored food).',
        },
        {
          title: 'Human Embryo Pathway',
          pathway: 'Ovary (Ovulation) → Oviduct (Fertilisation → Zygote) → Uterus (Implantation) → Placenta Nourishment',
          keyAgents: 'Oestrogen, Progesterone, Placental villi',
          outcome: '9-month gestation or menstruation if unfertilised.',
        },
      ],
      memoryRule:
        'Flower Post-Fertilisation Fate: "OVULE → SEED (both have L/E/D); OVARY → FRUIT".',
    },
    practicals: [
      {
        title: 'Studying Binary Fission in Amoeba, Budding in Yeast/Hydra, and Dicot Seed Structure',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiments 11 & 12',
        objective: 'Identify stages of asexual reproduction on prepared slides and locate embryo parts in soaked dicot seeds.',
        apparatus: ['Compound microscope', 'Permanent slides of Amoeba binary fission & Yeast budding', 'Soaked Bengal gram / kidney bean seeds', 'Needle & magnifying lens'],
        principle: 'Binary fission splits nucleus before cytoplasm; budding forms unequal outgrowths; dicot embryos contain radicle, plumule, and two cotyledons.',
        variables: 'Stages of nuclear vs cytoplasmic division.',
        procedureSummary: 'Focus slides under low then high power; split soaked gram seed coat gently to expose cotyledons, radicle, and plumule.',
        expectedObservation: 'Elongated dividing nucleus in Amoeba; chain of buds in Yeast; two fleshy cotyledons flanking leafy plumule and pointed radicle.',
        inference: 'Asexual fission/budding produce clonal offspring; cotyledons nourish the germinating embryo.',
        precautions: ['Keep soaked seeds moist and peel seed coat carefully without damaging the embryonic axis.'],
        practicalQuestion: {
          question: 'How does binary fission in Amoeba differ morphologically from budding in Yeast?',
          answer: 'In Amoeba, the parent cell divides roughly equally into two daughter cells losing parent identity; in Yeast, a small unequal bud grows on the parent cell and may form chains.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'DNA copying introduces slight variations crucial for long-term species survival.',
        'Asexual: Fission (Amoeba/Plasmodium), Fragmentation (Spirogyra), Regeneration (Planaria), Budding (Hydra/Yeast), Spores (Rhizopus), Vegetative (Bryophyllum).',
        'Flower: Ovule → Seed, Ovary → Fruit; Plumule → Shoot, Radicle → Root.',
        'Human fertilisation happens in oviduct; implantation in uterus; placenta exchanges nutrients/wastes.',
        'Barrier (condom) prevents both pregnancy and STIs; surgical (vasectomy/tubectomy) is permanent.',
      ],
      keywords: ['Variation', 'Vegetative Propagation', 'Double/Cross Pollination', 'Oviduct', 'Placenta', 'Menstruation', 'Copper-T'],
      memoryTrick: 'P-R Seed Rule: "Plumule goes UP (Plant shoot); Radicle goes DOWN (Root)".',
      conceptConnection: 'Meiosis and DNA variation in gametes directly set up Mendel’s inheritance patterns in Ch. 8 (Heredity).',
    },
    numericals: [],
    competencyBank: [
      {
        id: 'ch7-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why are testes located outside the abdominal cavity in the scrotum?',
        answer:
          'Sperm formation requires a temperature 2–3°C lower than normal internal body temperature, which the external scrotum provides.',
        conceptTag: 'Male Reproductive System',
      },
      {
        id: 'ch7-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question: 'Can Copper-T protect a woman from sexually transmitted diseases (STDs)? Justify.',
        answer:
          'No. Copper-T is an intrauterine device that prevents embryo implantation in the uterus; it does not prevent exchange of body fluids during intercourse, unlike condoms.',
        conceptTag: 'Contraceptive Methods',
      },
      {
        id: 'ch7-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'A farmer cuts a *Planaria* into three pieces and a *Spirogyra* filament into three pieces. Both grow into three individuals. Why is *Planaria*’s process not considered true fragmentation?',
        answer:
          '*Spirogyra* naturally breaks into fragments upon maturation (fragmentation in simple body plans). *Planaria* uses specialised regenerative stem cells to regrow lost complex organs when accidentally cut (regeneration), not as a normal routine mode of reproduction.',
        conceptTag: 'Fragmentation vs Regeneration',
      },
      {
        id: 'ch7-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Case-Based Challenge',
        question:
          'Both Fallopian tubes of a woman are blocked due to infection. Predict whether ovulation and menstruation will still occur, and explain why pregnancy cannot occur naturally.',
        answer:
          'Ovaries remain functional, so ovulation and hormonal cycling (including menstruation) continue normally. However, sperms cannot travel up the blocked oviducts to meet the released ovum, preventing fertilisation and natural pregnancy.',
        conceptTag: 'Oviduct Function & Fertility',
      },
    ],
    mcqDrill: [
      {
        id: 'ch7-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'Asexual reproduction takes place through budding in:',
        options: ['Amoeba', 'Yeast', 'Plasmodium', 'Leishmania'],
        correctIndex: 1,
        explanation: 'NCERT Exercise Q1: Yeast and Hydra reproduce asexually by budding.',
        conceptTag: 'Budding',
      },
      {
        id: 'ch7-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'In a flowering plant, after fertilisation the ovule and ovary respectively develop into:',
        options: ['Fruit and Seed', 'Seed and Fruit', 'Embryo and Cotyledon', 'Plumule and Radicle'],
        correctIndex: 1,
        explanation: 'Ovule becomes the seed while the ovary ripens into the fruit (NCERT p. 121).',
        conceptTag: 'Post-Fertilisation Changes',
      },
      {
        id: 'ch7-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'DNA copying during reproduction is accompanied by the creation of an additional cellular apparatus.',
        reason: 'A single DNA copy cannot control two separate daughter cells without dividing cellular machinery.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'Both DNA and cellular apparatus must duplicate so each daughter cell can sustain life (NCERT p. 114).',
        conceptTag: 'DNA Replication',
      },
      {
        id: 'ch7-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Which organism reproduces by multiple fission inside human red blood cells/liver?',
        options: ['Spirogyra', 'Plasmodium', 'Planaria', 'Rhizopus'],
        correctIndex: 1,
        explanation: '*Plasmodium* (malarial parasite) divides into many daughter cells simultaneously by multiple fission.',
        conceptTag: 'Fission',
      },
      {
        id: 'ch7-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'During pregnancy, maternal glucose and oxygen reach the developing foetus while foetal CO₂ and nitrogenous wastes pass into maternal blood across:',
        options: ['Vas deferens', 'Placenta', 'Seminal vesicle', 'Fallopian tube cilia'],
        correctIndex: 1,
        explanation: 'The disc-like placenta contains embryonic villi bathed in maternal blood spaces for bidirectional exchange.',
        conceptTag: 'Placenta Function',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Board Question Papers (2019–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Significance of DNA copying & variation; Vegetative propagation advantages; Contraceptive methods & STD prevention; Placenta role.',
          evidenceSource: 'Observed in CBSE 2019, 2020, 2023 & 2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Longitudinal section of Flower, Pollen germination on stigma, Human Female & Male reproductive systems, Binary fission in Amoeba.',
          evidenceSource: 'Observed in CBSE 2022, 2023 & SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Chromosome number comparisons (n=23 gamete vs 2n=46 zygote).',
          evidenceSource: 'Observed in 1–2 mark reasoning questions',
        },
        {
          category: 'Practical Questions',
          analysis: 'Binary fission vs budding slides; Dicot seed embryo identification (plumule/radicle).',
          evidenceSource: 'Observed in CBSE Lab Manual & Theory papers',
        },
        {
          category: 'Competency Questions',
          analysis: 'Effect of blocking vas deferens/oviducts; unisexual vs bisexual flower fruit formation.',
          evidenceSource: 'Observed in CBSE 2024–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Sections 7.2 (Asexual modes), 7.3.2 (Sexual reproduction in plants), 7.3.3 (Human system & contraception).',
          evidenceSource: 'Direct NCERT Ch. 7',
        },
      ],
      priorityFocus: [
        'Clearly label anther, stigma, style, ovary, and ovule; know post-fertilisation fate of every floral part.',
        'Always pair Barrier method (condom) with both pregnancy prevention and STI protection.',
      ],
    },
  },
  {
    number: 8,
    slug: 'heredity',
    title: 'Heredity',
    unitId: 'II',
    unitName: 'World of the Living',
    subjectArea: 'Biology',
    examStatus: 'Board Examination Eligible (Heredity Only · 2026–27)',
    formativeOnlyNotes:
      'Syllabus Eligibility Alert: Heredity (inherited traits, Mendel’s monohybrid & dihybrid crosses, laws of inheritance, sex determination) is 100% examinable in the 2027 Board Exam. Evolution topics (speciation, fossils, homologous/analogous organs, tracing evolutionary relationships) are Formative Assessment only.',
    bigPicture: {
      about:
        'Explains how traits pass from parents to offspring through genes on chromosomes, why F1 hybrids show dominant phenotypes while recessive traits reappear in F2, and how human sex is determined.',
      whyImportant:
        'Provides the mathematical logic of inheritance (3:1 monohybrid, 9:3:3:1 dihybrid ratios) and corrects myths about gender inheritance.',
      realWorldConnection:
        'Attached vs free earlobes, blood group genetics, crop breeding for yield + disease resistance, and XX/XY chromosome inheritance.',
      keyTakeaway:
        'Traits are governed by pairs of factors (genes); one copy comes from each parent, dominant alleles mask recessive ones in heterozygotes, and independent assortment mixes traits freely.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 8 (pp. 128–133, Heredity Section)',
      coreConcepts: [
        {
          heading: 'Accumulation of Variation & Mendel’s Pea Experiments',
          points: [
            '**Why Pea (*Pisum sativum*)?** Short life cycle, self-pollinating bisexual flowers easily cross-pollinated, and clear contrasting traits (Tall/Dwarf, Round/Wrinkled seeds, Yellow/Green seeds).',
            '**Monohybrid Cross (TT × tt)**: **F1 generation** all Tall (**Tt**, phenotype 100% Tall). Selfing Tt × Tt produces **F2 phenotypic ratio 3 Tall : 1 Dwarf** and **genotypic ratio 1 TT : 2 Tt : 1 tt**.',
            '**Dominant vs Recessive**: Only one copy of a dominant allele (T) expresses tallness; two copies of recessive allele (tt) are required for dwarfness.',
          ],
        },
        {
          heading: 'Dihybrid Cross & Gene Expression',
          points: [
            '**Dihybrid Cross (RRYY × rryy)**: Round-Yellow × Wrinkled-Green → **F1** all Round-Yellow (**RrYy**).',
            '**F2 Phenotypic Ratio**: **9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green**. Demonstrates **Independent Assortment**—seed shape and seed colour inherit independently.',
            '**How genes control traits**: A section of DNA (**gene**) provides information to make a specific **protein/enzyme**. Efficient enzyme → abundant plant hormone → tall plant; altered enzyme → less hormone → dwarf plant.',
          ],
        },
        {
          heading: 'Sex Determination in Humans',
          points: [
            'Humans have **23 pairs** of chromosomes: 22 pairs of autosomes + 1 pair of **sex chromosomes**.',
            'Females are **XX** (all ova carry one X chromosome). Males are **XY** (50% sperms carry X, 50% carry Y).',
            'If an X-carrying sperm fertilises the egg → **XX (girl)**; if a Y-carrying sperm fertilises the egg → **XY (boy)**. Thus the **father’s gamete** determines the biological sex of the child (50:50 probability).',
            '*(Note: In some reptiles like turtles/crocodiles, temperature of egg incubation determines sex; snails can change sex—showing sex determination is not always strictly genetic.)*',
          ],
        },
      ],
      definitions: [
        {
          term: 'Gene & Allele',
          statement:
            'A gene is a functional segment of DNA on a chromosome that codes for a specific protein controlling a trait; alleles are contrasting forms of the same gene (e.g., T and t).',
          sourceRef: 'NCERT Ch. 8, p. 131',
        },
        {
          term: 'Acquired vs Inherited Traits (Boundary)',
          statement:
            'Inherited traits reside in germ-cell DNA and pass to offspring (e.g., earlobe attachment, eye colour); traits acquired in non-reproductive somatic tissues do not alter germ-cell DNA.',
          sourceRef: 'NCERT Ch. 8, p. 129 & CBSE Heredity Scope',
        },
      ],
      comparisons: [
        {
          title: 'Monohybrid vs Dihybrid Cross (F2 Generation)',
          headers: ['Criterion', 'Monohybrid Cross (Tt × Tt)', 'Dihybrid Cross (RrYy × RrYy)'],
          rows: [
            ['Number of contrasting traits', 'One pair (e.g., height)', 'Two pairs (e.g., seed shape & colour)'],
            ['F2 Phenotypic Ratio', '3 : 1', '9 : 3 : 3 : 1'],
            ['F2 Genotypic Ratio', '1 TT : 2 Tt : 1 tt', '9 genotypes (1:2:1:2:4:2:1:2:1)'],
            ['Key Principle', 'Dominance & Segregation', 'Independent Assortment'],
          ],
        },
      ],
      everydayApplications: [
        'Genetic probability explains why a tall parent pair (Tt × Tt) can have a dwarf child (25% chance).',
        'Scientific understanding of XX/XY inheritance eliminates social stigma blaming mothers for a child’s gender.',
      ],
      frequentlyConfused: [
        {
          misconception: 'A dominant trait is always more common in a human population than a recessive trait.',
          clarification:
            'Dominance refers to expression in a heterozygote, not population frequency. For example, polydactyly (6 fingers) is dominant yet rare.',
        },
        {
          misconception: 'The entire Chapter 8 is deleted from the 2027 Board Exam.',
          clarification:
            'Incorrect! **Heredity** is fully in the 2027 Board Theory syllabus; only the **Evolution** subsections are formative-only.',
        },
      ],
    },
    diagram: {
      id: 'mendel-sex-determination',
      title: 'Human Sex Determination & Mendel F2 Inheritance Grid',
      processExplanation:
        'Maternal gametes uniformly donate an X chromosome while paternal gametes donate X or Y in equal 50% proportions, yielding a 1:1 probability of XX (female) or XY (male) offspring.',
      sourceRef: 'NCERT Class X Science, Fig. 8.5 & 8.6, pp. 131–132',
      labels: [
        { id: 1, name: 'Maternal Germ Cell (44 + XX)', role: 'Meiosis yields identical ova, every single one carrying 22 + X chromosomes.' },
        { id: 2, name: 'Paternal Germ Cell (44 + XY)', role: 'Meiosis yields two equal sperm types: 50% (22 + X) and 50% (22 + Y).' },
        { id: 3, name: 'Female Zygote (XX)', role: 'Formed when an X-sperm fertilises an X-ovum (50% probability).' },
        { id: 4, name: 'Male Zygote (XY)', role: 'Formed when a Y-sperm fertilises an X-ovum (50% probability).' },
        { id: 5, name: 'Punnett F2 Grid (3:1 / 9:3:3:1)', role: 'Visualises independent segregation of maternal and paternal alleles.' },
      ],
      indirectQuestion: {
        question:
          'If a couple already has three daughters, what is the probability that their fourth child will be a boy?',
        answer:
          'Still **50% (1/2)**. Each fertilisation is an independent event where the father’s sperm carries either X or Y with equal probability.',
      },
      difficultQuestion: {
        question:
          'In a Mendelian dihybrid cross between pure Round-Yellow (RRYY) and Wrinkled-Green (rryy) pea plants, 1,600 seeds are harvested in the F2 generation. How many seeds will show recombinant phenotypes (Round-Green + Wrinkled-Yellow), and why do these new combinations appear?',
        answer:
          'F2 ratio is 9:3:3:1 (16 parts). Recombinants = 3 + 3 = 6/16 of 1,600 = **600 seeds** (300 Round-Green + 300 Wrinkled-Yellow). They appear because alleles for seed shape (R/r) and seed colour (Y/y) assort independently during gamete formation.',
      },
    },
    formulaReactionSheet: {
      biologyPathways: [
        {
          title: 'Monohybrid Inheritance (F1 → F2)',
          pathway: 'P: TT × tt → F1: 100% Tt (Tall) → Selfing (Tt × Tt) → F2: 1 TT : 2 Tt : 1 tt (3 Tall : 1 Dwarf)',
          keyAgents: 'Paired alleles segregating during meiosis',
          outcome: 'Reappearance of hidden recessive trait in F2.',
        },
        {
          title: 'Protein-Hormone Gene Mechanism',
          pathway: 'Gene (DNA) → Specific Enzyme → Hormone Synthesis → Trait Expression (Tallness)',
          keyAgents: 'Ribosomal proteins & plant growth hormones',
          outcome: 'Explains biochemical basis of dominance.',
        },
      ],
      memoryRule:
        'Dihybrid F2 = 9:3:3:1 (Both Dominant = 9; One Dominant each = 3 & 3; Both Recessive = 1).',
    },
    practicals: [
      {
        title: 'Analysing Inherited Trait Ratios (Earlobes & Pea Cross Simulations)',
        sourceRef: 'NCERT Class X Science Activity 8.1 & 8.2 (pp. 129–130)',
        objective: 'Verify Mendelian probability ratios and distinguish free vs attached earlobes across family generations.',
        apparatus: ['Class survey sheet', 'Two-colour beads representing dominant (T) and recessive (t) alleles'],
        principle: 'Random pairing of equal maternal and paternal gametes approaches theoretical 3:1 or 1:2:1 ratios over large sample sizes.',
        variables: 'Sample size vs observed deviation from 3:1.',
        procedureSummary: 'Draw 1 bead each blindly from two bags containing 50 T + 50 t beads across 100 trials and tally TT, Tt, and tt.',
        expectedObservation: 'Large trials converge closely around 25% TT, 50% Tt, and 25% tt (75% dominant : 25% recessive).',
        inference: 'Random independent segregation explains Mendelian F2 distributions.',
        precautions: ['Replace beads after each draw to preserve 50:50 gamete probability.'],
        practicalQuestion: {
          question: 'Why did Mendel need to grow hundreds of pea plants rather than just 4 plants in F2?',
          answer: 'Small samples show chance deviations; large populations allow random gamete combinations to reflect the true 3:1 probability.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Each trait has two gene versions (one maternal, one paternal); dominant masks recessive in F1.',
        'Monohybrid F2: Phenotypic 3:1, Genotypic 1:2:1.',
        'Dihybrid F2: Phenotypic 9:3:3:1, proving Independent Assortment.',
        'DNA codes for proteins/enzymes that regulate hormone levels and physical traits.',
        'Human sex determination: Mother XX (always X), Father XY (50% X, 50% Y).',
      ],
      keywords: ['Dominant', 'Recessive', 'Genotype', 'Phenotype', 'Independent Assortment', 'Autosomes', 'Sex Chromosomes'],
      memoryTrick: 'Only the father has Y, so Y-vs-X sperm decides boy vs girl (50-50 every pregnancy).',
      conceptConnection: 'Meiosis during gamete formation (Ch. 7) physically separates homologous chromosome pairs bearing Mendel’s alleles.',
    },
    numericals: [
      {
        id: 'ch8-num-1',
        tier: 'Board Standard',
        problem:
          'In a Mendelian dihybrid cross (RrYy × RrYy), a total of 800 F2 seeds are collected. Calculate the expected number of Wrinkled-Yellow seeds.',
        expectedNumericValue: 150,
        expectedUnit: 'seeds',
        given: ['Total F2 seeds = 800', 'Dihybrid F2 ratio = 9 : 3 : 3 : 1 (Total parts = 16)', 'Wrinkled-Yellow fraction = 3 / 16'],
        formula: 'Count = (Fraction of phenotype) × Total offspring',
        substitution: 'Count = (3 / 16) × 800',
        calculation: '3 × (800 / 16) = 3 × 50 = 150',
        finalAnswer: '150 Wrinkled-Yellow seeds',
      },
    ],
    competencyBank: [
      {
        id: 'ch8-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why do asexual populations show very little variation compared to sexually reproducing species?',
        answer:
          'Asexual reproduction involves a single parent and relies solely on minor DNA-copying inaccuracies, whereas sexual reproduction combines DNA from two distinct individuals via meiosis and fertilisation.',
        conceptTag: 'Variation Sources',
      },
      {
        id: 'ch8-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question:
          'A man with blood group A marries a woman with blood group O and their daughter has blood group O. Is this information enough to tell which trait—blood group A or O—is dominant?',
        answer:
          'No (NCERT In-text Question). If A is dominant, the man could be heterozygous (IᴬIᴼ) giving O daughter (IᴼIᴼ). Even if O were dominant, both patterns could yield an O child depending on heterozygosity—we lack parental genotype certainty across multiple offspring.',
        conceptTag: 'Dominance Logic',
      },
      {
        id: 'ch8-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Data / Graph Interpretation',
        question:
          'In a cross between a Violet-flowered tall pea plant and a White-flowered dwarf pea plant, all F1 progeny bore Violet flowers, yet half of them were dwarf. Deduce the genotype of the tall violet parent (let V=violet, v=white; T=tall, t=dwarf).',
        answer:
          'All F1 are Violet → Violet parent is homozygous **VV**. Half F1 are dwarf (tt) → Violet tall parent must carry a recessive **t** allele, so its genotype is **VvTt**? Wait: since ALL F1 are Violet, genotype is **VVTt** (crossed with vvtt gives 100% Vv and 50% Tt + 50% tt).',
        conceptTag: 'Test-Cross Genotype Deduction',
      },
      {
        id: 'ch8-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Integrated Concept',
        question:
          'How do Mendel’s experiments prove that traits are inherited independently, and how does a DNA alteration lead to a recessive dwarf pea plant?',
        answer:
          'Crossing RRYY × rryy yields F1 RrYy, and selfing F1 produces Round-Green (3) and Wrinkled-Yellow (3) recombinants alongside parental combinations (9:3:3:1), proving shape and colour assort independently. Biochemically, if the tallness gene undergoes a mutation producing a less efficient enzyme, less growth hormone is made, resulting in a dwarf phenotype.',
        conceptTag: 'Independent Assortment & Gene Action',
      },
    ],
    mcqDrill: [
      {
        id: 'ch8-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'A Mendelian experiment consisted of breeding tall pea plants bearing violet flowers with short pea plants bearing white flowers. All F1 progeny bore violet flowers, but almost half were short. The genetic make-up of the tall parent is:',
        options: ['TTWW', 'TTww', 'TtWW', 'TtWw'],
        correctIndex: 2,
        explanation: 'NCERT Exercise Q1: All violet → homozygous WW; half short → heterozygous Tt; hence TtWW.',
        conceptTag: 'Genotype Deduction',
      },
      {
        id: 'ch8-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'What is the genotypic ratio obtained in the F2 generation of a monohybrid cross between TT and tt?',
        options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1'],
        correctIndex: 1,
        explanation: 'Phenotypic ratio is 3:1, whereas genotypic ratio is 1 TT : 2 Tt : 1 tt.',
        conceptTag: 'Monohybrid Cross',
      },
      {
        id: 'ch8-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'In human beings, the sex of the child is determined by the chromosomes inherited from the father.',
        reason: 'Human females possess XX sex chromosomes whereas males possess XY sex chromosomes.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'Every ovum contributes X, while sperm contributes either X (daughter) or Y (son).',
        conceptTag: 'Sex Determination',
      },
      {
        id: 'ch8-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Which topic is part of the 2027 CBSE Class 10 Board Theory Examination syllabus from Chapter 8?',
        options: [
          'Speciation and geographic isolation',
          'Homologous and analogous organs',
          'Mendel’s laws and human sex determination',
          'Carbon dating of fossils',
        ],
        correctIndex: 2,
        explanation: 'Per CBSE 2026–27 Curriculum (086), Heredity is in the Board syllabus while Evolution is formative-only.',
        conceptTag: '2027 Syllabus Eligibility',
      },
      {
        id: 'ch8-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'In a dihybrid cross (RrYy × RrYy), out of 320 F2 seeds produced, how many are expected to be Wrinkled-Green (rryy)?',
        options: ['180', '60', '20', '80'],
        correctIndex: 2,
        explanation: 'Wrinkled-Green is 1/16 of total F2 offspring: (1/16) × 320 = 20 seeds.',
        conceptTag: 'Dihybrid Ratio Calculation',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2022–2024 after Evolution deletion) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Monohybrid & dihybrid F2 ratios; Human sex determination flowchart; How genes control traits via enzymes/proteins.',
          evidenceSource: 'Observed in CBSE 2023 & 2024 Board Papers',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Sex determination cross (XX × XY) and Punnett square for F1/F2 crosses.',
          evidenceSource: 'Observed in CBSE 2023 & 2024–26 SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Predicting F2 plant counts from 3:1 or 9:3:3:1 ratios.',
          evidenceSource: 'Observed in Case-based 4-mark questions',
        },
        {
          category: 'Practical Questions',
          analysis: 'Mendelian cross ratio tables and trait inheritance surveys.',
          evidenceSource: 'Observed in Competency SQPs',
        },
        {
          category: 'Competency Questions',
          analysis: 'Deducing parent genotypes from F1/F2 phenotypic counts (including NCERT blood-group style puzzles).',
          evidenceSource: 'Observed in CBSE 2024 & 2025–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'All Heredity sections (pp. 128–133); Evolution sections strictly excluded from Board Theory.',
          evidenceSource: 'CBSE 2026–27 Curriculum (086)',
        },
      ],
      priorityFocus: [
        'Always write both Phenotypic (3:1 or 9:3:3:1) and Genotypic (1:2:1) ratios clearly in board answers.',
        'Never leave out "50% probability" and "father donates X or Y" in sex-determination answers.',
      ],
    },
  },
];
