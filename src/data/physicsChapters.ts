import { ChapterData } from '../types/curriculum';

export const PHYSICS_CHAPTERS: ChapterData[] = [
  {
    number: 9,
    slug: 'light-reflection-and-refraction',
    title: 'Light – Reflection and Refraction',
    unitId: 'III',
    unitName: 'Natural Phenomena',
    subjectArea: 'Physics',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Governs how light bounces off plane and spherical mirrors (reflection) and bends when passing between transparent media or through spherical lenses (refraction), quantified via New Cartesian sign conventions.',
      whyImportant:
        'Highest-yield numerical + ray-diagram chapter in Unit III; builds the optics foundation for Chapter 10 (Human Eye).',
      realWorldConnection:
        'Dentist concave mirrors, vehicle rear-view convex mirrors, solar cookers, camera/microscope lenses, and apparent depth of swimming pools.',
      keyTakeaway:
        'Always lock the New Cartesian Sign Convention first: light enters from the left, distances opposite to incident light are negative, and focal length signs uniquely identify mirror/lens type.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 9 (pp. 134–160)',
      coreConcepts: [
        {
          heading: 'Laws of Reflection & Spherical Mirrors',
          points: [
            '**Laws of Reflection**: (1) ∠i = ∠r; (2) Incident ray, normal, and reflected ray lie in the same plane. Valid for all reflecting surfaces (plane & curved).',
            '**Principal Focus (F)**: Concave mirror converges parallel rays (**real focus, f < 0**); Convex mirror diverges parallel rays appearing from behind (**virtual focus, f > 0**); **R = 2f** for small apertures.',
            '**Concave Mirror Cases**: Beyond C → between F & C (real, inverted, diminished); At C → at C (same size); Between C & F → beyond C (magnified); Between P & F → behind mirror (virtual, erect, magnified — used by dentists & shaving mirrors).',
            '**Convex Mirror**: Always forms a **virtual, erect, diminished** image between P and F behind the mirror—giving a wider field of view for rear-view mirrors.',
          ],
        },
        {
          heading: 'Refraction, Snell’s Law & Refractive Index',
          points: [
            '**Refraction**: Bending of light due to change in speed across media. Rarer → Denser bends **toward normal**; Denser → Rarer bends **away from normal**.',
            '**Snell’s Law**: sin i / sin r = constant = n₂₁ (refractive index of medium 2 w.r.t. medium 1).',
            '**Absolute Refractive Index**: n = c / v (where c = 3 × 10⁸ m/s in vacuum). Diamond has highest common n = **2.42**; water n = 1.33; crown glass n = 1.52.',
            'Through a parallel-sided glass slab, emergent ray is parallel to incident ray but shifted sideways (**lateral displacement**).',
          ],
        },
        {
          heading: 'Spherical Lenses & Power of a Lens',
          points: [
            '**Convex (Converging) Lens (f > 0)**: Forms real inverted images for u beyond F, and a virtual erect magnified image when object is between F₁ and optical centre O (magnifying glass).',
            '**Concave (Diverging) Lens (f < 0)**: Always forms a **virtual, erect, diminished** image on the same side as the object.',
            '**New Cartesian Sign Convention**: Origin at Pole (mirror) or Optical Centre O (lens); object always placed on the **left** (`u < 0`); heights above principal axis are `+`, below are `−`.',
          ],
        },
      ],
      definitions: [
        {
          term: '1 Dioptre (Power of a Lens)',
          statement:
            'The power of a lens whose focal length is 1 metre (P = 1 / f in metres). Convex lens has positive power; concave lens has negative power.',
          sourceRef: 'NCERT Ch. 9, p. 157',
        },
        {
          term: 'Absolute Refractive Index',
          statement:
            'Ratio of speed of light in vacuum/air (c) to the speed of light in the given transparent medium (v): n_m = c / v.',
          sourceRef: 'NCERT Ch. 9, p. 148',
        },
      ],
      comparisons: [
        {
          title: 'Mirror Formula vs Lens Formula (Sign Contrast)',
          headers: ['Quantity', 'Spherical Mirrors', 'Spherical Lenses'],
          rows: [
            ['Relation', '1/v + 1/u = 1/f', '1/v − 1/u = 1/f'],
            ['Magnification (m)', 'm = h′/h = −v/u', 'm = h′/h = +v/u'],
            ['Converging sign', 'Concave Mirror: f < 0', 'Convex Lens: f > 0'],
            ['Diverging sign', 'Convex Mirror: f > 0', 'Concave Lens: f < 0'],
          ],
        },
      ],
      everydayApplications: [
        'Concave mirrors act as reflectors in car headlights (bulb placed at Focus F gives powerful parallel beam).',
        'Convex mirrors serve as rear-view mirrors on vehicles because images are always erect with a wide field of view.',
        'Opticians prescribe combined lens powers additively: P_total = P₁ + P₂.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Concave always means negative magnification and virtual image is impossible.',
          clarification:
            'A concave mirror forms a **virtual, erect, magnified** image (m > +1) when the object lies between P and F. Meanwhile, a **concave lens** always gives virtual, erect, diminished images (0 < m < +1).',
        },
        {
          misconception: 'Using focal length in centimetres directly in P = 1/f.',
          clarification:
            'Never! Convert f to **metres** first (`P = 1 / f(m)` or `P = 100 / f(cm)`), otherwise Dioptre value is wrong by factor 100.',
        },
      ],
    },
    diagram: {
      id: 'ray-optics-simulator',
      title: 'Interactive Concave/Convex Mirror & Lens Ray Optics Lab',
      processExplanation:
        'Tracing any two standard rays (parallel ray passing through F, ray through F emerging parallel, or ray through C/O undeviated) locates image position, nature, and magnification.',
      sourceRef: 'NCERT Class X Science, Figs. 9.7 & 9.16, pp. 140 & 152',
      labels: [
        { id: 1, name: 'Pole (P) / Optical Centre (O)', role: 'Origin for all New Cartesian coordinate measurements.' },
        { id: 2, name: 'Principal Focus (F / F₂)', role: 'Point where rays parallel to principal axis converge or appear to diverge.' },
        { id: 3, name: 'Centre of Curvature (C / 2F)', role: 'Located at distance R = 2f; produces real inverted same-size image.' },
        { id: 4, name: 'Incident Object (AB)', role: 'Placed to the left (u < 0); upright height h > 0.' },
        { id: 5, name: 'Formed Image (A′B′)', role: 'Real & inverted (m < 0) or Virtual & erect (m > 0) depending on u vs f.' },
      ],
      indirectQuestion: {
        question:
          'A spherical mirror and a thin spherical lens each have a focal length of −15 cm. Identify the type of mirror and lens.',
        answer:
          'Both are **concave** (NCERT Exercise Q2): a concave mirror has negative focal length (focus in front) and a concave lens also has negative focal length.',
      },
      difficultQuestion: {
        question:
          'Half of a convex lens is covered with black opaque paper. Will this lens still produce a complete image of a distant tree? Explain what changes in the image.',
        answer:
          'Yes, a **complete inverted image** still forms at F₂ because rays from every point of the tree still pass through the uncovered half of the lens. However, **brightness/intensity drops** to roughly half because fewer light rays are refracted.',
      },
    },
    formulaReactionSheet: {
      physicsFormulas: [
        {
          name: 'Mirror Formula',
          formula: '1/v + 1/u = 1/f',
          variables: 'u = object distance, v = image distance, f = focal length (= R/2)',
          siUnit: 'metre (m) or consistent cm',
          conditions: 'Paraxial rays, small aperture, New Cartesian signs applied',
          commonMistake: 'Forgetting the minus sign on u or mixing up + in mirror vs − in lens formula.',
        },
        {
          name: 'Lens Formula',
          formula: '1/v − 1/u = 1/f',
          variables: 'u = object distance, v = image distance, f = focal length',
          siUnit: 'metre (m)',
          conditions: 'Thin spherical lens in air',
          commonMistake: 'Swapping 1/v − 1/u to 1/u − 1/v.',
        },
        {
          name: 'Linear Magnification',
          formula: 'm = h′/h = −v/u (Mirror)   |   m = h′/h = +v/u (Lens)',
          variables: 'h = object height, h′ = image height',
          siUnit: 'Dimensionless ratio',
          conditions: 'm < 0 → Real & inverted; m > 0 → Virtual & erect; |m| > 1 → Magnified',
          commonMistake: 'Omitting the negative sign in mirror magnification m = −v/u.',
        },
        {
          name: 'Power of a Lens',
          formula: 'P = 1 / f(in m) = 100 / f(in cm)',
          variables: 'P = optical power, f = focal length',
          siUnit: 'Dioptre (D = m⁻¹)',
          conditions: 'f must be in metres; powers in contact add: P = P₁ + P₂',
          commonMistake: 'Forgetting to convert cm to m before computing 1/f.',
        },
        {
          name: 'Refractive Index & Snell’s Law',
          formula: 'n₂₁ = sin i / sin r = v₁ / v₂;   n_m = c / v_m',
          variables: 'c = 3 × 10⁸ m/s, v = speed in medium',
          siUnit: 'Dimensionless',
          conditions: 'Monochromatic light crossing media interface',
          commonMistake: 'Writing v₂ / v₁ instead of v₁ / v₂ for n₂₁.',
        },
      ],
      memoryRule:
        'Mirror = Plus (1/v + 1/u) with Minus Magnification (−v/u); Lens = Minus (1/v − 1/u) with Plus Magnification (+v/u).',
    },
    practicals: [
      {
        title: 'Determining Focal Length of a Concave Mirror & Convex Lens (Distant Object Method) and Tracing Glass Slab Refraction',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiments 13 & 14',
        objective: 'Find focal length by focusing a distant object onto a screen, and trace lateral displacement through a rectangular glass slab.',
        apparatus: ['Concave mirror / Convex lens', 'V-stand', 'White screen', 'Metre scale', 'Rectangular glass slab', 'Drawing board & pins', 'Protractor'],
        principle: 'Rays from an object at infinity arrive parallel and focus cleanly at the focal plane; glass slab bends ray toward then away from normal equally.',
        variables: 'Angle of incidence (30°, 45°, 60°) vs angle of refraction and emergence.',
        procedureSummary:
          'Focus a distant sunlit tree/building sharply onto screen and measure mirror/lens-to-screen distance. For glass slab, fix two pins on incident line, view through opposite face, align two more pins, and measure ∠i, ∠r, ∠e.',
        expectedObservation: 'Sharp inverted image forms at f; ∠i ≈ ∠e and emergent ray is laterally shifted parallel to incident ray.',
        inference: 'Distance equals focal length; sin i / sin r remains constant (~1.5 for glass).',
        precautions: [
          'Keep pins strictly vertical and at least 5 cm apart for accurate angle tracing.',
          'Measure from the centre of the lens/mirror holder base to the screen.',
        ],
        practicalQuestion: {
          question: 'How does lateral displacement change if the thickness of the glass slab is doubled at the same angle of incidence?',
          answer: 'Lateral displacement increases (roughly doubles) because the tilted refracted ray travels twice the path length inside the denser glass.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'R = 2f; concave mirror f < 0, convex mirror f > 0; convex lens f > 0, concave lens f < 0.',
        'Mirror: 1/v + 1/u = 1/f and m = −v/u; Lens: 1/v − 1/u = 1/f and m = +v/u.',
        'Real image: inverted (m < 0), can be caught on screen. Virtual image: erect (m > 0).',
        'Snell’s law: n₂₁ = sin i / sin r = v₁ / v₂; absolute n = c / v.',
        'Power P = 1 / f(m) in Dioptre (D); convex +D, concave −D.',
      ],
      keywords: ['Pole', 'Optical Centre', 'New Cartesian Sign', 'Refractive Index', 'Lateral Displacement', 'Dioptre'],
      memoryTrick: 'Sign check before calculating: "u is ALWAYS negative; Concave = Negative f (mirror or lens), Convex = Positive f".',
      conceptConnection: 'Convex lens image formation onto a screen is the exact physics of the human eye lens projecting onto the retina (Ch. 10).',
    },
    numericals: [
      {
        id: 'ch9-num-1',
        tier: 'Basic',
        problem:
          'Light enters from air into glass having refractive index 1.50. What is the speed of light in glass? (c = 3 × 10⁸ m/s)',
        expectedNumericValue: 2,
        expectedUnit: '× 10⁸ m/s',
        given: ['n_g = 1.50', 'c = 3 × 10⁸ m/s'],
        formula: 'n_g = c / v_g  ⇒  v_g = c / n_g',
        substitution: 'v_g = (3 × 10⁸) / 1.50',
        calculation: '3 / 1.50 = 2.0',
        finalAnswer: '2 × 10⁸ m/s',
      },
      {
        id: 'ch9-num-2',
        tier: 'Board Standard',
        problem:
          'An object 4 cm tall is placed 30 cm in front of a convex lens of focal length +20 cm. Find the image position (v) and magnification (m).',
        expectedNumericValue: 60,
        expectedUnit: 'cm',
        given: ['h = +4 cm', 'u = −30 cm (sign convention)', 'f = +20 cm (convex lens)'],
        formula: '1/v − 1/u = 1/f  and  m = v / u',
        substitution: '1/v = 1/f + 1/u = 1/20 + 1/(−30)',
        calculation: '1/v = (3 − 2)/60 = +1/60 ⇒ v = +60 cm; m = 60/(−30) = −2; h′ = m·h = −8 cm',
        finalAnswer: 'v = +60 cm (real, inverted, 8 cm tall on opposite side); m = −2',
      },
      {
        id: 'ch9-num-3',
        tier: 'Indirect',
        problem:
          'A concave mirror produces a 3 times magnified real image of an object placed at 10 cm in front of it. Calculate the image distance (v) and focal length (f).',
        expectedNumericValue: -7.5,
        expectedUnit: 'cm',
        given: ['m = −3 (real & inverted)', 'u = −10 cm'],
        formula: 'm = −v / u  and  1/f = 1/v + 1/u',
        substitution: '−3 = −v / (−10) ⇒ v = −30 cm;  1/f = 1/(−30) + 1/(−10)',
        calculation: '1/f = (−1 − 3)/30 = −4/30 ⇒ f = −7.5 cm',
        finalAnswer: 'v = −30 cm (in front of mirror); f = −7.5 cm',
      },
    ],
    competencyBank: [
      {
        id: 'ch9-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Real-Life Application',
        question: 'Why do we prefer a convex mirror as a rear-view mirror in vehicles?',
        answer:
          'It always forms an erect (though diminished) image of traffic behind and curves outward to give a much wider field of view than a plane mirror.',
        conceptTag: 'Convex Mirror Applications',
      },
      {
        id: 'ch9-comp-2',
        level: 'Level 2 – Application',
        category: 'Data / Graph Interpretation',
        question:
          'Refractive indices of Kerosene, Turpentine, and Water are 1.44, 1.47, and 1.33 respectively. In which medium does light travel fastest, and toward which side does a ray bend when passing from Water into Turpentine?',
        answer:
          'Light travels fastest in **Water** (lowest n = 1.33, since v = c/n). Passing from Water (optically rarer, 1.33) into Turpentine (optically denser, 1.47), light slows down and bends **toward the normal**.',
        conceptTag: 'Refractive Index & Speed',
      },
      {
        id: 'ch9-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'A student wants to project a candle flame image onto a screen 80 cm in front of a mirror by keeping the flame 20 cm from the mirror’s pole. Which mirror should be used, what is its magnification, and what is its focal length?',
        answer:
          'Only a **concave mirror** forms real images on a screen. Here u = −20 cm, v = −80 cm. Magnification m = −(−80)/(−20) = **−4** (real, inverted, 4× magnified). 1/f = −1/80 − 1/20 = −5/80 ⇒ **f = −16 cm**.',
        conceptTag: 'Mirror Selection & Formula',
      },
      {
        id: 'ch9-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Integrated Concept',
        question:
          'Two thin lenses of power +3.5 D and −1.5 D are placed in contact. Find the net power and focal length of the combination, and determine where an object must be placed to obtain a virtual erect magnified image using this combined lens.',
        answer:
          'P_net = P₁ + P₂ = +3.5 − 1.5 = **+2.0 D** (converging convex combination). Focal length f = 1/P = 1/2.0 = **+0.50 m = +50 cm**. To obtain a virtual, erect, magnified image, place the object between optical centre O and F₁, i.e. at distance **< 50 cm** from the lens.',
        conceptTag: 'Lens Combination & Ray Cases',
      },
    ],
    mcqDrill: [
      {
        id: 'ch9-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'Where should an object be placed in front of a convex lens to get a real image of the same size as the object?',
        options: ['At principal focus F₁', 'At twice the focal length (2F₁)', 'At infinity', 'Between O and F₁'],
        correctIndex: 1,
        explanation: 'NCERT Exercise Q3: Object at 2F₁ forms a real, inverted, same-sized image at 2F₂.',
        conceptTag: 'Convex Lens Image Positions',
      },
      {
        id: 'ch9-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'A doctor prescribes a corrective lens of power −2.5 D. What is its focal length and nature?',
        options: ['+40 cm, Convex', '−40 cm, Concave', '−25 cm, Concave', '+0.4 m, Convex'],
        correctIndex: 1,
        explanation: 'f = 1/P = 1/(−2.5) = −0.4 m = −40 cm; negative sign denotes a concave (diverging) lens.',
        conceptTag: 'Power of a Lens',
      },
      {
        id: 'ch9-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'A ray of light incident normally (∠i = 0°) on a glass slab passes straight without bending.',
        reason: 'When ∠i = 0°, Snell’s law sin i / sin r = n forces ∠r = 0°, though speed still changes inside glass.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'Normal incidence gives sin 0° = 0 ⇒ ∠r = 0° (no deviation), even though light slows from c to c/n.',
        conceptTag: 'Snell’s Law Edge Case',
      },
      {
        id: 'ch9-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'A magnification value of m = +0.5 for a mirror uniquely identifies:',
        options: [
          'Concave mirror forming virtual magnified image',
          'Convex mirror forming virtual diminished image',
          'Concave mirror forming real diminished image',
          'Plane mirror forming equal-sized virtual image',
        ],
        correctIndex: 1,
        explanation: '+ sign = virtual & erect; |m| < 1 = diminished. Only a convex mirror always yields 0 < m < +1.',
        conceptTag: 'Magnification Sign Analysis',
      },
      {
        id: 'ch9-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'When light passes from Medium A to Medium B, the speed decreases from 2.4 × 10⁸ m/s to 1.8 × 10⁸ m/s. What is the refractive index of Medium B with respect to Medium A?',
        options: ['0.75', '1.33', '1.50', '1.67'],
        correctIndex: 1,
        explanation: 'n_BA = v_A / v_B = (2.4 × 10⁸) / (1.8 × 10⁸) = 4/3 ≈ 1.33.',
        conceptTag: 'Relative Refractive Index',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2018–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Mirror & lens sign convention; Power in Dioptres; Refractive index vs speed; Ray diagrams for concave mirror & convex lens.',
          evidenceSource: 'Observed in every CBSE Board Paper 2019–2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Concave mirror (between P & F, between C & F); Convex lens (between O & F₁, beyond 2F₁); Glass slab lateral shift.',
          evidenceSource: 'Observed in CBSE 2020, 2023 & 2024 papers',
        },
        {
          category: 'Numerical Patterns',
          analysis: '3-mark and 5-mark numericals combining 1/v ± 1/u = 1/f with m = h′/h and nature of image.',
          evidenceSource: 'Observed in CBSE 2019, 2023 & 2024–26 SQPs',
        },
        {
          category: 'Practical Questions',
          analysis: 'Distant object focal length setup; tracing emergent ray through rectangular glass slab.',
          evidenceSource: 'Observed in CBSE Practical & Theory sets',
        },
        {
          category: 'Competency Questions',
          analysis: 'Deducing mirror/lens type solely from magnification values (e.g. m = −1, +1/3, +2) or covered-lens brightness.',
          evidenceSource: 'Observed in CBSE 2024 & 2025–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Tables 9.1–9.4 (Image cases & refractive indices), Section 9.3.8 (Power of a Lens).',
          evidenceSource: 'Direct NCERT Ch. 9',
        },
      ],
      priorityFocus: [
        'Always write sign conventions explicitly in Given before substituting into mirror/lens formulas.',
        'Draw arrow heads on EVERY incident and reflected/refracted ray in board exam diagrams.',
      ],
    },
  },
  {
    number: 10,
    slug: 'the-human-eye-and-the-colourful-world',
    title: 'The Human Eye and the Colourful World',
    unitId: 'III',
    unitName: 'Natural Phenomena',
    subjectArea: 'Physics',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Applies optical refraction to the biological human eye (accommodation and vision defects) and explains prism dispersion, rainbows, atmospheric refraction, and scattering of light.',
      whyImportant:
        'Connects ray optics directly to everyday sky phenomena—blue sky, twinkling stars, early sunrise/delayed sunset, and spectacle prescription numericals.',
      realWorldConnection:
        'Reading glasses vs distance spectacles, danger signals painted red, Tyndall beams in misty forests, and rainbow formation after showers.',
      keyTakeaway:
        'Violet bends most and scatters most (shortest wavelength); Red bends least and scatters least (longest wavelength), explaining both prism dispersion and crimson sunsets.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 10 (pp. 161–170)',
      coreConcepts: [
        {
          heading: 'Structure of Human Eye & Power of Accommodation',
          points: [
            '**Cornea**: Transparent front bulge where **most refraction** of entering light occurs.',
            '**Iris & Pupil**: Iris (coloured muscular diaphragm) adjusts pupil size to regulate light entering.',
            '**Crystalline Lens & Ciliary Muscles**: Fine-adjusts focal length (**accommodation**). Relaxed ciliary muscles → thin lens → far vision (∞); contracted ciliary muscles → thicker, more curved lens → near vision (**near point = 25 cm**).',
            '**Retina**: Light-sensitive screen containing rods & cones; sends electrical signals via **optic nerve** to brain.',
            '**Cataract**: Milky/cloudy crystalline lens in old age causing partial or complete vision loss, corrected via surgery.',
          ],
        },
        {
          heading: 'Defects of Vision & Correction',
          points: [
            '**Myopia (Near-sightedness)**: Sees near objects clearly, distant objects blurry; image forms **in front of retina** (excessive lens curvature or elongated eyeball). Corrected by **Concave (diverging) lens** of suitable negative power.',
            '**Hypermetropia (Far-sightedness)**: Sees distant objects clearly, near objects blurry; image forms **behind retina** (too long focal length or short eyeball). Corrected by **Convex (converging) lens** of positive power.',
            '**Presbyopia**: Age-related weakening of ciliary muscles and stiffening eye lens; often needs **bifocal lenses** (upper concave for distance, lower convex for reading).',
          ],
        },
        {
          heading: 'Prism Dispersion, Atmospheric Refraction & Scattering',
          points: [
            '**Prism Dispersion**: White light splits into **VIBGYOR** because different wavelengths travel at different speeds in glass—**Violet deviates most**, **Red deviates least** (Newton’s double-prism recombination restores white light).',
            '**Rainbow**: Natural spectrum formed by **refraction + dispersion**, **internal reflection**, and **refraction** inside tiny water droplets opposite the Sun.',
            '**Atmospheric Refraction**: Causes **twinkling of stars** (varying refractive index of air layers shifts apparent point-source brightness; planets appear as extended discs so variations average out), **stars appearing slightly higher**, and **advanced sunrise / delayed sunset (~2 min each = 4 min total)**. *(Note: Colour of sunrise/sunset is scattering, NOT refraction!)*',
            '**Scattering (Tyndall Effect)**: Fine air particles scatter shorter blue wavelengths strongly (**clear sky appears blue**; outer space looks **black** due to zero atmosphere). Longer-wavelength **red** scatters least, so danger signals and setting-sun light reach our eyes through thick mist/air.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Power of Accommodation',
          statement:
            'The ability of the eye lens to adjust its focal length with the help of ciliary muscles to focus both nearby and distant objects sharply onto the retina.',
          sourceRef: 'NCERT Ch. 10, p. 162',
        },
        {
          term: 'Least Distance of Distinct Vision (Near Point)',
          statement:
            'The minimum distance (25 cm for a normal young adult eye) at which objects can be seen most distinctly without strain.',
          sourceRef: 'NCERT Ch. 10, p. 162',
        },
      ],
      comparisons: [
        {
          title: 'Myopia vs Hypermetropia',
          headers: ['Criterion', 'Myopia (Near-sightedness)', 'Hypermetropia (Far-sightedness)'],
          rows: [
            ['Clear vs Blurry', 'Near clear; Far blurry', 'Far clear; Near blurry'],
            ['Image position', 'In front of retina', 'Behind retina'],
            ['Anatomical causes', 'High lens curvature / elongated eyeball', 'Large focal length / too small eyeball'],
            ['Corrective lens', 'Concave lens (− Power)', 'Convex lens (+ Power)'],
          ],
        },
      ],
      everydayApplications: [
        'Red tail-lights and railway danger signals remain visible through fog/smoke because red scatters the least.',
        'At very high altitudes (astronauts), the sky appears dark/black because there are negligible air molecules to scatter sunlight.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Sunrise/sunset reddish colour and 2-minute early sunrise share the same cause.',
          clarification:
            'Early sunrise / delayed sunset (~2 min) and star twinkling are caused by **atmospheric refraction**; the **blue sky** and **reddish sun** are caused by **scattering of light**.',
        },
        {
          misconception: 'A glass prism creates new colours inside white light.',
          clarification:
            'White light already contains all 7 colours; the prism merely separates them because each colour refracts by a slightly different angle.',
        },
      ],
    },
    diagram: {
      id: 'human-eye-defects',
      title: 'Human Eye, Myopia & Hypermetropia Ray Correction',
      processExplanation:
        'A normal eye focuses parallel rays onto the retina; a myopic eye focuses them prematurely in front of the retina (fixed by a concave lens diverging rays back onto the retina), while a hypermetropic eye focuses near rays behind the retina (fixed by a convex lens).',
      sourceRef: 'NCERT Class X Science, Figs. 10.1–10.3, pp. 161–164',
      labels: [
        { id: 1, name: 'Cornea', role: 'Transparent front membrane performing the majority of light refraction into the eye.' },
        { id: 2, name: 'Iris & Pupil', role: 'Muscular iris varies pupil aperture to regulate entering light intensity.' },
        { id: 3, name: 'Crystalline Lens & Ciliary Muscles', role: 'Adjusts focal length to focus near (25 cm) or distant (∞) objects.' },
        { id: 4, name: 'Retina', role: 'Light-sensitive inner layer where real, inverted image forms.' },
        { id: 5, name: 'Optic Nerve', role: 'Transmits visual electrical impulses from retina to the brain.' },
      ],
      indirectQuestion: {
        question:
          'A student sitting on the last bench cannot read the blackboard clearly, though they read their textbook comfortably. Name the defect and explain how a spectacle lens restores clarity.',
        answer:
          'The student has **Myopia (near-sightedness)**. A **concave lens** of focal length equal to their far point diverges parallel rays from the distant blackboard so they appear to come from the student’s far point, shifting the focus back onto the retina.',
      },
      difficultQuestion: {
        question:
          'The far point of a myopic person is 80 cm in front of the eye. Calculate the exact nature and power of the lens required to enable clear distant vision, and verify whether this lens also shifts their near point.',
        answer:
          'Object at ∞ (`u = −∞`), image at far point (`v = −80 cm = −0.8 m`). Lens formula: `1/f = 1/v − 1/u = 1/(−0.8) − 0 = −1.25 m⁻¹`. Thus **Power P = −1.25 D** (Concave lens). When viewing a very close object, the person must accommodate slightly more unless spectacles are removed for reading.',
      },
    },
    formulaReactionSheet: {
      physicsFormulas: [
        {
          name: 'Myopia Correction Power',
          formula: 'f = −(Far Point in m);   P = 1 / f = −1 / (Far Point in m)',
          variables: 'u = −∞, v = −(far point)',
          siUnit: 'Dioptre (D, negative)',
          conditions: 'Distance vision correction to infinity',
          commonMistake: 'Leaving far point in centimetres instead of metres.',
        },
        {
          name: 'Hypermetropia Correction Power',
          formula: '1/f = 1/v − 1/u, with u = −0.25 m and v = −(Near Point in m)',
          variables: 'Normal near point = 25 cm = 0.25 m',
          siUnit: 'Dioptre (D, positive)',
          conditions: 'Restoring near reading vision to 25 cm',
          commonMistake: 'Using positive signs for u or v; both object and virtual image are in front of the eye lens (negative).',
        },
      ],
      memoryRule:
        'Myopia = Minus (Concave); Hypermetropia = + (Convex). Dispersion = "Violet Bends Most, Red Bends Least".',
    },
    practicals: [
      {
        title: 'Tracing the Path of Light Rays Through a Triangular Glass Prism',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiment 15',
        objective: 'Measure angle of incidence (i), emergence (e), prism angle (A), and angle of deviation (D) to verify ∠i + ∠e = ∠A + ∠D.',
        apparatus: ['Equilateral glass prism', 'Drawing board', 'White sheet', 'Pins', 'Protractor & scale'],
        principle: 'Light bends toward the base twice—upon entering air→glass and exiting glass→air.',
        variables: 'Angle of incidence (35°, 40°, 45°, 50°, 55°) vs angle of deviation D.',
        procedureSummary: 'Trace prism outline ABC, draw incident ray at ∠i, align two pins, sight through opposite face AC, plant two emergent pins, extend both rays backward to measure ∠D.',
        expectedObservation: 'Angle of deviation D first decreases with increasing i, reaches a minimum, then rises; ∠i + ∠e = ∠A + ∠D holds within ±1°.',
        inference: 'Prism deviates light toward its thick base; emergent ray bends non-parallel to incident ray.',
        precautions: ['Use identical sharp pins planted vertically.', 'Keep prism fixed firmly within its traced triangle outline.'],
        practicalQuestion: {
          question: 'Why does a triangular glass prism disperse white light whereas a rectangular glass slab produces no visible spectrum?',
          answer: 'In a parallel slab, dispersion at the first face is cancelled by opposite parallel faces emerging laterally shifted together; in a prism, non-parallel inclined faces amplify angular separation between colours.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Cornea does maximum refraction; ciliary muscles adjust eye lens focal length (accommodation; near point 25 cm).',
        'Myopia = focus in front of retina → Concave (−D). Hypermetropia = focus behind retina → Convex (+D).',
        'Prism: Violet bends most, Red bends least; Newton’s inverted second prism recombines white light.',
        'Atmospheric refraction: twinkling stars, apparent star height, ~4 min extra daylight (2 min sunrise + 2 min sunset).',
        'Scattering: short blue scatters most (blue sky); long red scatters least (danger signs, red sunset).',
      ],
      keywords: ['Accommodation', 'Retina', 'Myopia', 'Hypermetropia', 'Dispersion', 'Atmospheric Refraction', 'Tyndall Effect'],
      memoryTrick: 'Refraction = Twinkle & Time (4 min); Scattering = Sky & Sunset colour.',
      conceptConnection: 'Corrective power formulas in Ch. 10 are direct applications of P = 1/f and 1/v − 1/u = 1/f from Ch. 9.',
    },
    numericals: [
      {
        id: 'ch10-num-1',
        tier: 'Board Standard',
        problem:
          'The near point of a hypermetropic eye is 1 m. What is the power of the lens required to correct this defect? Assume the near point of a normal eye is 25 cm.',
        expectedNumericValue: 3,
        expectedUnit: 'D',
        given: ['u = −25 cm = −0.25 m', 'v = −1 m (virtual image at defective near point)'],
        formula: '1/f = 1/v − 1/u  and  P = 1/f(m)',
        substitution: '1/f = 1/(−1) − 1/(−0.25) = −1 + 4',
        calculation: '1/f = +3 m⁻¹ ⇒ f = +1/3 m = +33.3 cm; P = +3.0 D',
        finalAnswer: '+3.0 D (Convex lens)',
      },
    ],
    competencyBank: [
      {
        id: 'ch10-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why do stars twinkle while planets do not?',
        answer:
          'Stars are distant point-sized light sources, so fluctuating refractive index of Earth’s atmosphere shifts both apparent position and brightness continuously. Planets are much closer extended collections of point sources whose individual fluctuations average out to zero.',
        conceptTag: 'Atmospheric Refraction',
      },
      {
        id: 'ch10-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question: 'Why does the sky appear dark instead of blue to an astronaut orbiting Earth?',
        answer:
          'At orbital altitudes there is no atmosphere containing fine gas molecules to scatter sunlight; without scattered light entering the eyes, the sky appears black.',
        conceptTag: 'Scattering of Light',
      },
      {
        id: 'ch10-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Data / Graph Interpretation',
        question:
          'A person wears spectacles with +1.5 D for reading newspapers and −0.5 D in the upper portion for driving. Name the vision condition and explain why two different powers are required.',
        answer:
          'The person has **Presbyopia** combined with mild myopia/hypermetropia (requiring **bifocal lenses**). Ciliary muscles have weakened and the crystalline lens lost flexibility with age, narrowing accommodation range so distant focus needs −0.5 D (concave) while near reading needs +1.5 D (convex).',
        conceptTag: 'Presbyopia & Bifocals',
      },
      {
        id: 'ch10-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Case-Based Challenge',
        question:
          'Sunlight passes through a narrow slit onto an equilateral prism P₁, forming a spectrum on a screen. An identical inverted prism P₂ is placed immediately behind P₁. Predict what appears on the screen and explain the principle.',
        answer:
          'A beam of **white light** reappears on the screen (Newton’s recombination experiment). Prism P₁ disperses white light into VIBGYOR, and inverted prism P₂ introduces equal and opposite angular deviation for each wavelength, recombining all seven colours back into white light.',
        conceptTag: 'Prism Recombination',
      },
    ],
    mcqDrill: [
      {
        id: 'ch10-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'The human eye forms the image of an object at its:',
        options: ['Cornea', 'Iris', 'Pupil', 'Retina'],
        correctIndex: 3,
        explanation: 'NCERT Exercise Q2: A real, inverted image is formed on the light-sensitive retina.',
        conceptTag: 'Human Eye Anatomy',
      },
      {
        id: 'ch10-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'A person needs a lens of power −5.5 D for correcting distant vision. What is the focal length of this lens?',
        options: ['+0.18 m', '−0.18 m', '+5.5 m', '−0.55 m'],
        correctIndex: 1,
        explanation: 'NCERT Exercise Q5: f = 1/P = 1/(−5.5) = −0.1818 m ≈ −0.18 m.',
        conceptTag: 'Myopia Numerical',
      },
      {
        id: 'ch10-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Danger signals are painted red in colour.',
        reason: 'Red light has the shortest wavelength and is scattered the most by fog and smoke.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 2,
        explanation: 'Red light has the LONGEST visible wavelength and is scattered the LEAST, travelling furthest through fog.',
        conceptTag: 'Scattering of Light',
      },
      {
        id: 'ch10-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Which phenomenon is directly responsible for the ~2-minute early appearance of the Sun before actual sunrise?',
        options: ['Dispersion of sunlight', 'Tyndall scattering', 'Atmospheric refraction', 'Total internal reflection'],
        correctIndex: 2,
        explanation: 'Density gradient of Earth’s atmosphere bends solar rays downward around the horizon (NCERT p. 168).',
        conceptTag: 'Atmospheric Refraction',
      },
      {
        id: 'ch10-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'A ray diagram of an eye shows parallel rays from a distant tree converging at a point inside the vitreous humour BEFORE reaching the retina. Identify the defect and corrective lens:',
        options: [
          'Hypermetropia; Convex lens',
          'Myopia; Concave lens',
          'Cataract; Plane glass',
          'Presbyopia; Cylindrical lens',
        ],
        correctIndex: 1,
        explanation: 'Image forming in front of the retina for distant objects is Myopia, corrected with a diverging concave lens.',
        conceptTag: 'Defect Ray Diagram',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2019–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Myopia & Hypermetropia causes + ray diagrams; Tyndall effect & blue sky; Twinkling of stars vs planets; Prism dispersion.',
          evidenceSource: 'Observed in CBSE 2019, 2020, 2023 & 2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Myopia defect + concave correction; Hypermetropia defect + convex correction; Glass prism dispersion & recombination; Rainbow droplet.',
          evidenceSource: 'Observed in CBSE 2020, 2023 & SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Calculating corrective lens power (Dioptres) from given far point or near point.',
          evidenceSource: 'Observed in CBSE 2022, 2023 & 2024–26 SQPs',
        },
        {
          category: 'Practical Questions',
          analysis: 'Prism pin-tracing experiment (∠i + ∠e = ∠A + ∠D) and minimum deviation curve.',
          evidenceSource: 'Observed in CBSE Lab Manual & Theory papers',
        },
        {
          category: 'Competency Questions',
          analysis: 'Distinguishing refraction phenomena vs scattering phenomena in case-based scenarios.',
          evidenceSource: 'Inferred from CBSE 2024–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Sections 10.2 (Defects of vision), 10.4 (Dispersion), 10.5 (Atmospheric refraction), 10.6 (Scattering).',
          evidenceSource: 'Direct NCERT Ch. 10',
        },
      ],
      priorityFocus: [
        'Draw all three ray diagrams for defects cleanly: (a) Far/Near point of defective eye, (b) Defect, (c) Correction with lens.',
        'Keep "Refraction = Twinkling / Advanced Sunrise" strictly separate from "Scattering = Blue Sky / Red Danger Signals".',
      ],
    },
  },
  {
    number: 11,
    slug: 'electricity',
    title: 'Electricity',
    unitId: 'IV',
    unitName: 'Effects of Current',
    subjectArea: 'Physics',
    examStatus: 'Board Examination Eligible (2026–27)',
    bigPicture: {
      about:
        'Quantifies electric charge, current, potential difference, Ohm’s law, resistivity, series/parallel resistor networks, Joule’s heating law, and electric power/commercial energy billing.',
      whyImportant:
        'Core numerical powerhouse of Physics Unit IV—tests algebraic circuit reduction, V–I graph slopes, and unit conversions (kWh ↔ Joules).',
      realWorldConnection:
        'Household parallel wiring (independent switches + constant 220 V), electric iron/toaster nichrome heating elements, tungsten bulbs, and safety fuses.',
      keyTakeaway:
        'In series, current I is identical and voltages divide; in parallel, voltage V is identical and currents divide, lowering total resistance below the smallest branch.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 11 (pp. 171–194)',
      coreConcepts: [
        {
          heading: 'Current, Potential Difference & Ohm’s Law',
          points: [
            '**Charge & Current**: Q = n·e (e = 1.6 × 10⁻¹⁹ C; **1 C ≈ 6.25 × 10¹⁸ electrons**); **I = Q / t** (SI unit **Ampere A**; measured by low-resistance **Ammeter in series**).',
            '**Potential Difference**: **V = W / Q** (SI unit **Volt V = J/C**; measured by high-resistance **Voltmeter in parallel**).',
            '**Ohm’s Law**: At constant temperature, V ∝ I ⇒ **V = I·R** (SI unit of R is **Ohm Ω**). Slope of V–I graph (V on y-axis, I on x-axis) gives **R**; slope of I–V graph gives **1/R**.',
            '**Factors affecting Resistance**: R = **ρ · (l / A)**. Resistivity **ρ** (SI unit **Ω·m**) depends ONLY on **material & temperature**, never on wire length or thickness.',
          ],
        },
        {
          heading: 'Resistors in Series vs Parallel',
          points: [
            '**Series**: Current I same; V = V₁ + V₂ + V₃; **R_s = R₁ + R₂ + R₃** (total R exceeds largest individual resistor).',
            '**Parallel**: Potential difference V same; I = I₁ + I₂ + I₃; **1/R_p = 1/R₁ + 1/R₂ + 1/R₃** (total R is smaller than the smallest resistor).',
            '**Why domestic circuits are parallel**: (1) Every appliance receives full 220 V, (2) Fault in one branch does not break others, (3) Separate switches operate independently, (4) Lower net resistance.',
          ],
        },
        {
          heading: 'Joule’s Heating & Electric Power',
          points: [
            '**Joule’s Law of Heating**: **H = I²Rt = VIt = (V²/R)t** (Joules). Heat is proportional to I², R, and time t.',
            '**Practical heating devices**: Use alloys like **Nichrome** (high resistivity, does not oxidise readily at high temperatures). Fuse wire uses low melting point **lead-tin alloy** placed in **series** with live wire. Bulb filaments use **Tungsten** (m.p. 3380°C) filled with inert N₂/Ar.',
            '**Electric Power**: **P = VI = I²R = V²/R** (SI unit **Watt W**). Commercial energy unit: **1 kWh (1 unit) = 3.6 × 10⁶ J**.',
          ],
        },
      ],
      definitions: [
        {
          term: '1 Ohm',
          statement:
            'Resistance of a conductor if a potential difference of 1 V across its ends drives a current of 1 A through it (1 Ω = 1 V / 1 A).',
          sourceRef: 'NCERT Ch. 11, p. 176',
        },
        {
          term: '1 Kilowatt-hour (kWh)',
          statement:
            'Commercial unit of electrical energy equal to energy consumed by a 1000 W appliance operating for 1 hour: 1 kWh = 1000 J/s × 3600 s = 3.6 × 10⁶ J.',
          sourceRef: 'NCERT Ch. 11, p. 191',
        },
      ],
      comparisons: [
        {
          title: 'Series vs Parallel Circuits',
          headers: ['Property', 'Series Combination', 'Parallel Combination'],
          rows: [
            ['Current (I)', 'Identical through every resistor', 'Splits inversely with resistance (I = V/R)'],
            ['Voltage (V)', 'Divides proportionally (V = IR)', 'Identical across every branch'],
            ['Equivalent R', 'R_s = R₁ + R₂ + ... (Increases)', '1/R_p = 1/R₁ + 1/R₂ + ... (Decreases)'],
            ['Domestic suitability', 'Unsuitable (one failure stops all)', 'Standard for household wiring'],
          ],
        },
      ],
      everydayApplications: [
        'Electric fuse melts and breaks the circuit before overload or short-circuit damages appliances.',
        'Copper and aluminium are used for transmission lines due to very low electrical resistivity.',
      ],
      frequentlyConfused: [
        {
          misconception: 'Doubling the length of a wire always doubles its resistivity ρ.',
          clarification:
            'Resistivity **ρ** is a material property—it stays unchanged! Resistance **R** becomes **4 times** when a wire is **stretched** to double length (since area halves simultaneously: R′ = ρ(2l)/(A/2) = 4R).',
        },
        {
          misconception: 'Use P = I²R to compare bulbs rated for the same voltage in parallel.',
          clarification:
            'At constant voltage V (parallel mains), use **P = V²/R** (higher power rating = lower resistance). At constant current I (series), use **P = I²R** (higher resistance dissipates more heat).',
        },
      ],
    },
    diagram: {
      id: 'ohms-law-circuit',
      title: 'Interactive Ohm’s Law Circuit, Series/Parallel & V–I Graph Lab',
      processExplanation:
        'Adjusting battery voltage V and resistances R₁, R₂ in Series or Parallel shows real-time ammeter current, voltmeter reading, equivalent resistance, and the linear V–I slope confirming Ohm’s law.',
      sourceRef: 'NCERT Class X Science, Figs. 11.2, 11.6 & 11.7, pp. 176–184',
      labels: [
        { id: 1, name: 'Ammeter (A) in Series', role: 'Low-resistance instrument measuring total circuit current in Amperes.' },
        { id: 2, name: 'Voltmeter (V) in Parallel', role: 'High-resistance instrument measuring potential difference across resistor(s) in Volts.' },
        { id: 3, name: 'Resistors R₁ & R₂', role: 'Oppose charge flow; combine as R₁+R₂ in series or R₁R₂/(R₁+R₂) in parallel.' },
        { id: 4, name: 'Rheostat / Variable DC Supply', role: 'Varies applied potential difference V to record multiple V–I pairs.' },
        { id: 5, name: 'V–I Graph Slope', role: 'Straight line through origin confirms V ∝ I; Slope ΔV/ΔI equals Resistance R.' },
      ],
      indirectQuestion: {
        question:
          'On a single V–I graph (V on vertical axis, I on horizontal axis), Line A is steeper than Line B. If A and B represent the same two resistors connected in Series and Parallel, which line is Series?',
        answer:
          'Slope on a V–I graph (ΔV / ΔI) equals Resistance R. Because Series combination has higher resistance than Parallel, the **steeper Line A represents Series** and Line B represents Parallel.',
      },
      difficultQuestion: {
        question:
          'Two identical bulbs rated 100 W, 220 V are connected first in series and then in parallel across a 220 V supply. Calculate the ratio of total power consumed in series to parallel.',
        answer:
          'Each bulb resistance R = V²/P = 220² / 100 = 484 Ω. In series: R_s = 2R ⇒ P_s = V²/(2R) = 50 W. In parallel: R_p = R/2 ⇒ P_p = V²/(R/2) = 200 W. Ratio **P_s : P_p = 50 : 200 = 1 : 4**.',
      },
    },
    formulaReactionSheet: {
      physicsFormulas: [
        {
          name: 'Current & Quantised Charge',
          formula: 'I = Q / t = (n · e) / t',
          variables: 'e = 1.6 × 10⁻¹⁹ C, t in seconds',
          siUnit: 'Ampere (A = C/s)',
          conditions: 'Time MUST be in seconds',
          commonMistake: 'Leaving time in minutes or hours.',
        },
        {
          name: 'Ohm’s Law & Resistivity',
          formula: 'V = I · R;   R = ρ · (l / A)',
          variables: 'ρ = resistivity (Ω·m), l = length (m), A = cross-section area (m²)',
          siUnit: 'R in Ohm (Ω), ρ in Ω·m',
          conditions: 'Constant temperature & metallic ohmic conductor',
          commonMistake: 'Using diameter instead of radius r in A = πr², or cm² instead of m² (1 cm² = 10⁻⁴ m²).',
        },
        {
          name: 'Series & Parallel Resistance',
          formula: 'R_s = R₁ + R₂ + ...;   1/R_p = 1/R₁ + 1/R₂ + ...',
          variables: 'Individual branch resistances',
          siUnit: 'Ohm (Ω)',
          conditions: 'Same I in series; same V in parallel',
          commonMistake: 'Forgetting to take the reciprocal at the end of 1/R_p calculation!',
        },
        {
          name: 'Joule Heating, Power & kWh',
          formula: 'H = I²Rt = VIt;   P = VI = I²R = V²/R;   E(kWh) = P(kW) × t(h)',
          variables: 'V (V), I (A), R (Ω), t (s or h)',
          siUnit: 'H in Joule (J), P in Watt (W), Commercial E in kWh',
          conditions: '1 kWh = 3.6 × 10⁶ J',
          commonMistake: 'Mixing W and kW when computing commercial electricity bills.',
        },
      ],
      memoryRule:
        'Check axes on V–I graphs! V on y-axis → Slope = R. If I is on y-axis → Slope = 1/R!',
    },
    practicals: [
      {
        title: 'Verifying Ohm’s Law (V–I Graph) and Equivalent Resistance in Series & Parallel',
        sourceRef: 'NCERT Science Lab Manual, Class X, Experiments 16 & 17',
        objective: 'Determine resistance of a wire from V–I plot and verify R_s = R₁ + R₂ and 1/R_p = 1/R₁ + 1/R₂.',
        apparatus: ['Nichrome resistance wire / two known resistors', 'Ammeter', 'Voltmeter', 'Battery eliminator', 'Rheostat', 'Plug key', 'Connecting wires'],
        principle: 'V/I remains constant if temperature of the resistor stays steady.',
        variables: 'Applied voltage V vs resulting steady current I.',
        procedureSummary:
          'Connect ammeter in series and voltmeter across resistor. Adjust rheostat to take 5 readings while opening key between readings so wire does not overheat. Plot V vs I.',
        expectedObservation: 'V/I stays constant across readings; V–I graph is a straight line passing through the origin.',
        inference: 'Current is directly proportional to potential difference; slope equals resistance.',
        precautions: [
          'Keep plug key closed only while taking readings to prevent heating from raising R.',
          'Check zero error and correct +/− terminal polarity of Ammeter and Voltmeter.',
        ],
        practicalQuestion: {
          question: 'Why must an ammeter always be connected in series and have very low resistance?',
          answer: 'In series it measures the full current flowing through the component; very low internal resistance ensures it does not appreciably reduce the circuit current.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'I = Q/t (A); V = W/Q (V); V = IR (Ω); R = ρl/A (ρ depends only on material & temp).',
        'Series: I same, R_s = R₁ + R₂. Parallel: V same, 1/R_p = 1/R₁ + 1/R₂.',
        'Ammeter in series (low R); Voltmeter in parallel (high R).',
        'H = I²Rt; Power P = VI = I²R = V²/R; 1 kWh = 3.6 × 10⁶ J.',
        'Fuse (low m.p.) in series on live wire; Heating elements use high-resistivity Nichrome.',
      ],
      keywords: ['Ohm’s Law', 'Resistivity', 'Rheostat', 'Equivalent Resistance', 'Joule Heating', 'Kilowatt-hour'],
      memoryTrick: 'VIR Triangle: Cover V → I×R; Cover I → V/R; Cover R → V/I.',
      conceptConnection: 'Electric current flowing through a conductor creates the magnetic field studied immediately in Ch. 12.',
    },
    numericals: [
      {
        id: 'ch11-num-1',
        tier: 'Basic',
        problem:
          'How much work is done in moving a charge of 4 C across two points having a potential difference of 12 V?',
        expectedNumericValue: 48,
        expectedUnit: 'J',
        given: ['Charge Q = 4 C', 'Potential difference V = 12 V'],
        formula: 'V = W / Q  ⇒  W = V × Q',
        substitution: 'W = 12 V × 4 C',
        calculation: '12 × 4 = 48',
        finalAnswer: '48 J',
      },
      {
        id: 'ch11-num-2',
        tier: 'Board Standard',
        problem:
          'Two resistors of 4 Ω and 6 Ω are connected in parallel across a 12 V battery. Calculate the equivalent resistance and total current drawn from the battery.',
        expectedNumericValue: 5,
        expectedUnit: 'A',
        given: ['R₁ = 4 Ω', 'R₂ = 6 Ω', 'V = 12 V'],
        formula: '1/R_p = 1/R₁ + 1/R₂  and  I = V / R_p',
        substitution: '1/R_p = 1/4 + 1/6 = (3 + 2)/12 = 5/12 Ω⁻¹',
        calculation: 'R_p = 12/5 = 2.4 Ω;  I = 12 / 2.4 = 5.0 A',
        finalAnswer: 'R_p = 2.4 Ω; Total current I = 5 A',
      },
      {
        id: 'ch11-num-3',
        tier: 'Multi-Step',
        problem:
          'An electric heater rated 1000 W operates for 2 hours daily for 30 days. Calculate the total electrical energy consumed in kWh and the monthly cost at ₹6 per unit.',
        expectedNumericValue: 360,
        expectedUnit: '₹',
        given: ['Power P = 1000 W = 1 kW', 'Daily time = 2 h', 'Days = 30 ⇒ Total t = 60 h', 'Tariff = ₹6 / kWh'],
        formula: 'Energy E = P(kW) × t(h);  Cost = E × Rate',
        substitution: 'E = 1 kW × 60 h = 60 kWh;  Cost = 60 × 6',
        calculation: '60 × 6 = 360',
        finalAnswer: '60 kWh (60 units); Monthly cost = ₹360',
      },
    ],
    competencyBank: [
      {
        id: 'ch11-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why are coils of electric toasters and electric irons made of an alloy rather than a pure metal?',
        answer:
          'Alloys (like nichrome) have much higher resistivity than their constituent pure metals and do not oxidise (burn) easily at high red-hot temperatures.',
        conceptTag: 'Heating Alloys',
      },
      {
        id: 'ch11-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question:
          'A copper wire of resistance 5 Ω is stretched uniformly until its length becomes double its original length. Calculate its new resistance.',
        answer:
          'Volume remains constant (`A₁l₁ = A₂l₂`). When `l₂ = 2l₁`, area halves (`A₂ = A₁/2`). Thus `R₂ = ρ(2l₁)/(A₁/2) = 4 · ρl₁/A₁ = 4 × 5 = 20 Ω`.',
        conceptTag: 'Resistance & Stretching',
      },
      {
        id: 'ch11-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Data / Graph Interpretation',
        question: 'Analyse the V–I reading table of a metallic conductor and compute its resistance R.',
        dataTable: {
          headers: ['Potential Difference V (Volts)', 'Current I (Amperes)'],
          rows: [
            ['1.6', '0.5'],
            ['3.2', '1.0'],
            ['4.8', '1.5'],
            ['6.4', '2.0'],
          ],
        },
        answer:
          'From every pair, `R = V / I = 1.6 / 0.5 = 3.2 / 1.0 = 4.8 / 1.5 = 6.4 / 2.0 = 3.2 Ω`. The constant ratio confirms Ohm’s law with R = 3.2 Ω.',
        conceptTag: 'V–I Data Table',
      },
      {
        id: 'ch11-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Case-Based Challenge',
        question:
          'How can three resistors of 2 Ω, 3 Ω, and 6 Ω be connected to yield a total resistance of (a) 4 Ω and (b) 1 Ω? Show full calculations.',
        answer:
          '(a) For **4 Ω**: Connect 3 Ω and 6 Ω in **parallel** (`1/R_p = 1/3 + 1/6 = 3/6 ⇒ R_p = 2 Ω`), then connect this combination in **series** with the 2 Ω resistor (`R_total = 2 + 2 = 4 Ω`). (b) For **1 Ω**: Connect all three in **parallel** (`1/R_p = 1/2 + 1/3 + 1/6 = 6/6 = 1 ⇒ R_p = 1 Ω`).',
        conceptTag: 'Mixed Resistor Networks',
      },
    ],
    mcqDrill: [
      {
        id: 'ch11-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'Which of the following terms does NOT represent electrical power in a circuit?',
        options: ['I²R', 'IR²', 'VI', 'V²/R'],
        correctIndex: 1,
        explanation: 'NCERT Exercise Q2: Power P = VI = I²R = V²/R; IR² is dimensionally incorrect.',
        conceptTag: 'Electric Power Formulas',
      },
      {
        id: 'ch11-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'A piece of wire of resistance R is cut into five equal parts and connected in parallel. If the equivalent resistance is R′, the ratio R / R′ is:',
        options: ['1/25', '1/5', '5', '25'],
        correctIndex: 3,
        explanation: 'NCERT Exercise Q1: Each part has resistance R/5; 5 parallel branches give R′ = (R/5)/5 = R/25, so R/R′ = 25.',
        conceptTag: 'Parallel Resistor Logic',
      },
      {
        id: 'ch11-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'Tungsten is used exclusively for making filaments of incandescent electric bulbs.',
        reason: 'Tungsten has a very high melting point (3380°C) and high resistivity without melting when white-hot.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: 'High melting point prevents tungsten from melting while radiating light at extreme temperatures.',
        conceptTag: 'Heating Effect Applications',
      },
      {
        id: 'ch11-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'An electric kettle rated 2 kW operates on a 220 V domestic line fitted with a 5 A fuse. What happens when it is switched on?',
        options: [
          'The kettle operates safely at 4.5 A.',
          'The kettle draws ~9.09 A and the 5 A fuse melts to break the circuit.',
          'The voltage drops to 110 V automatically.',
          'The fuse doubles the kettle’s resistance.',
        ],
        correctIndex: 1,
        explanation: 'I = P/V = 2000/220 ≈ 9.09 A > 5 A fuse rating, so the fuse melts to prevent fire/overload.',
        conceptTag: 'Fuse Rating Calculation',
      },
      {
        id: 'ch11-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'Two resistors R₁ and R₂ give equivalent resistance 9 Ω in series and 2 Ω in parallel. What are the values of R₁ and R₂?',
        options: ['4 Ω and 5 Ω', '3 Ω and 6 Ω', '2 Ω and 7 Ω', '1 Ω and 8 Ω'],
        correctIndex: 1,
        explanation: '3 + 6 = 9 Ω (series) and (3×6)/(3+6) = 18/9 = 2 Ω (parallel).',
        conceptTag: 'Combined Series-Parallel',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Class 10 Board Papers (2018–2024) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Ohm’s law & V–I graphs; Resistivity vs Resistance (wire stretching); Series/parallel derivation & domestic parallel advantages; Joule’s heating.',
          evidenceSource: 'Observed in every CBSE Board Paper 2019–2024',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Ohm’s law schematic circuit (correct Ammeter/Voltmeter polarity); Mixed series-parallel resistor circuits.',
          evidenceSource: 'Observed in CBSE 2020, 2023 & 2024',
        },
        {
          category: 'Numerical Patterns',
          analysis: '5-mark circuit combination numericals + commercial electricity bill (kWh) + power-rating fuse selection.',
          evidenceSource: 'Observed in CBSE 2019, 2022, 2023 & 2024–26 SQPs',
        },
        {
          category: 'Practical Questions',
          analysis: 'Calculating R from V–I plot slope and verifying R_s / R_p.',
          evidenceSource: 'Observed in CBSE Lab Manual & Theory papers',
        },
        {
          category: 'Competency Questions',
          analysis: 'Comparing two V–I lines to decide Series vs Parallel or Thick vs Thin wire; 2-bulb series vs parallel brightness comparison.',
          evidenceSource: 'Observed in CBSE 2024 & 2025–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Examples 11.1–11.13 (all solved NCERT numericals), Table 11.2 (Resistivity), Section 11.7–11.8 (Heating & Power).',
          evidenceSource: 'Direct NCERT Ch. 11',
        },
      ],
      priorityFocus: [
        'Solve every NCERT in-text example (11.1 to 11.13) and end-exercise circuit problem.',
        'Always verify whether a wire is "cut" (same A, lower l) or "stretched" (l doubles AND A halves → 4R).',
      ],
    },
  },
  {
    number: 12,
    slug: 'magnetic-effects-of-electric-current',
    title: 'Magnetic Effects of Electric Current',
    unitId: 'IV',
    unitName: 'Effects of Current',
    subjectArea: 'Physics',
    examStatus: 'Board Examination Eligible (2026–27 · Partial Formative Demarcation)',
    formativeOnlyNotes:
      'Syllabus Eligibility Alert (CBSE 2026–27 Code 086): Magnetic field, field lines, field due to straight conductor/circular loop/solenoid, Force on current-carrying conductor (Fleming’s Left-Hand Rule), AC vs DC advantages, and Domestic electric circuits (live/neutral/earth, overloading, short-circuit, fuse) ARE IN THE BOARD SYLLABUS. Electric Motor, Electromagnetic Induction (Fleming’s Right-Hand Rule), and Electric Generator are Formative Assessment only.',
    bigPicture: {
      about:
        'Explores how electric currents generate magnetic fields in straight wires, circular loops, and solenoids, how magnetic fields exert forces on currents, and how household AC circuits operate safely.',
      whyImportant:
        'Develops 3D directional reasoning (Right-Hand Thumb Rule & Fleming’s Left-Hand Rule) and connects physics to domestic electrical safety.',
      realWorldConnection:
        'MRI/speakers, electromagnets in cranes, 220 V / 50 Hz Indian household AC supply, green earthing wire preventing electric shocks, and MCB/fuse protection.',
      keyTakeaway:
        'Moving charges create magnetic fields; two magnetic field lines never intersect; and a current perpendicular to a magnetic field experiences maximum mechanical force.',
    },
    masterNotes: {
      ncertChapterRef: 'NCERT Class X Science, Chapter 12 (pp. 195–207)',
      coreConcepts: [
        {
          heading: 'Magnetic Field Lines & Current-Carrying Conductors',
          points: [
            '**Field Lines**: Emerge from **North pole** and enter **South pole** outside a magnet (and run S → N inside, forming closed continuous curves). Closer spacing = stronger field. **Two field lines NEVER intersect** (otherwise a compass at the intersection would point in two directions simultaneously, which is impossible).',
            '**Straight Conductor (Right-Hand Thumb Rule)**: Hold wire in right hand with thumb along current I → curled fingers show concentric magnetic field direction (**B ∝ I** and **B ∝ 1/r**).',
            '**Circular Loop**: Concentric circles expand toward centre becoming nearly straight perpendicular lines; n turns multiply field strength by **n**.',
            '**Solenoid**: Long coil of many circular turns of insulated copper wire; field inside is **uniform, parallel straight lines** identical to a bar magnet. Inserting a **soft iron core** creates a strong **electromagnet**.',
          ],
        },
        {
          heading: 'Force on a Current-Carrying Conductor',
          points: [
            'A current-carrying conductor placed in an external magnetic field experiences a force (reversed by reversing either current or magnetic field). Force is **maximum** when current and field are **perpendicular (90°)**, and zero when parallel.',
            '**Fleming’s Left-Hand Rule**: Stretch **Thumb, Forefinger, and Middle finger** of the **left hand** mutually perpendicular: **F**orefinger = **F**ield (N→S), **M**iddle finger = **C**urrent (+→−), **Thumb** = **M**otion / Force.',
            '*(Formative-Only Note: Electric Motor, Electromagnetic Induction, and Electric Generator are excluded from the 2027 Board Theory exam.)*',
          ],
        },
        {
          heading: 'AC vs DC & Domestic Electric Circuits',
          points: [
            '**DC (Direct Current)**: Flows in one direction only (cells/batteries). **AC (Alternating Current)**: Reverses direction periodically—Indian mains AC is **220 V, 50 Hz** (reverses direction **100 times per second**, every 1/100 s). Advantage of AC: long-distance transmission with much lower energy loss.',
            '**Three Household Wires**: **Live wire (Red)** at 220 V; **Neutral wire (Black)** at 0 V; **Earth wire (Green)** connected to a buried metal plate providing a low-resistance path so metallic appliance bodies never shock users.',
            '**Circuit Hazards**: **Short-circuit** (live & neutral touch directly due to damaged insulation → sudden huge current); **Overloading** (too many high-power appliances on one socket or voltage hike); prevented by **Electric Fuse / MCB** connected in **series on the Live wire**.',
          ],
        },
      ],
      definitions: [
        {
          term: 'Right-Hand Thumb Rule (Maxwell’s Corkscrew Rule)',
          statement:
            'Imagine holding a current-carrying straight conductor in your right hand such that the thumb points in the direction of current; then the fingers wrap around the conductor in the direction of magnetic field lines.',
          sourceRef: 'NCERT Ch. 12, p. 199',
        },
        {
          term: 'Solenoid & Electromagnet',
          statement:
            'A coil of many circular turns of insulated copper wire wrapped closely in the shape of a cylinder is a solenoid; a strong magnetic field produced inside a solenoid can magnetise a piece of soft iron placed inside to form an electromagnet.',
          sourceRef: 'NCERT Ch. 12, p. 201',
        },
      ],
      comparisons: [
        {
          title: 'Direct Current (DC) vs Alternating Current (AC)',
          headers: ['Criterion', 'DC', 'AC'],
          rows: [
            ['Direction', 'Unidirectional (constant polarity)', 'Reverses direction periodically (50 Hz = 100 reversals/s in India)'],
            ['Common Sources', 'Dry cells, batteries, solar cells', 'Power stations (mains 220 V)'],
            ['Long-distance transmission', 'High energy loss', 'Transmitted long distances with low energy loss'],
          ],
        },
      ],
      everydayApplications: [
        'Green earth wire protects users of metallic geysers, irons, and refrigerators from fatal electric shocks if insulation leaks onto the metal casing.',
        'Two separate domestic circuits exist in homes: **15 A** (geysers, AC, heaters) and **5 A** (bulbs, fans).',
      ],
      frequentlyConfused: [
        {
          misconception: 'A moving neutron or stationary electron experiences a magnetic force in a magnetic field.',
          clarification:
            'Neutrons carry zero charge and stationary charges produce no current—only **moving charges (or currents)** experience magnetic force when not parallel to B.',
        },
        {
          misconception: 'Inside a bar magnet or solenoid, field lines travel from North to South.',
          clarification:
            'Outside the magnet/solenoid: **North → South**. **Inside** the magnet/solenoid: **South → North**, forming unbroken closed loops.',
        },
      ],
    },
    diagram: {
      id: 'magnetic-solenoid-lhr',
      title: 'Current-Carrying Solenoid & Fleming’s Left-Hand Rule Visualizer',
      processExplanation:
        'Current flowing through a coiled solenoid creates uniform parallel field lines inside (South → North) and bar-magnet-like poles outside; Fleming’s Left-Hand Rule predicts the orthogonal force on any perpendicular current segment.',
      sourceRef: 'NCERT Class X Science, Figs. 12.10 & 12.13, pp. 201–203',
      labels: [
        { id: 1, name: 'Insulated Copper Solenoid Turns', role: 'Carries steady DC current; strength scales with current I and turn density.' },
        { id: 2, name: 'Uniform Interior Field Lines', role: 'Parallel, equally spaced lines indicating identical magnetic field strength throughout the core.' },
        { id: 3, name: 'North Pole End (Anticlockwise Current)', role: 'End from which external magnetic field lines emerge.' },
        { id: 4, name: 'South Pole End (Clockwise Current)', role: 'End into which external magnetic field lines enter.' },
        { id: 5, name: 'Fleming’s Left-Hand Triad (F–B–I)', role: 'Thumb = Force/Motion, Forefinger = Field (N→S), Middle = Current.' },
      ],
      indirectQuestion: {
        question:
          'When looking face-on at one end of a current-carrying solenoid, the current flows clockwise. Which magnetic pole does that face represent, and how can you verify it with a bar magnet?',
        answer:
          'Clockwise current face behaves as a **South pole** (Clock Rule). Bringing the North pole of a freely suspended bar magnet near that face causes **attraction**, whereas a South pole is repelled.',
      },
      difficultQuestion: {
        question:
          'An electron enters a uniform magnetic field at right angles, moving horizontally from West to East while the magnetic field points vertically downward. Determine the direction of magnetic force on the electron.',
        answer:
          'Remember **conventional current** flows opposite to negatively charged electrons! Since electrons move East, conventional current points **West**. Applying Fleming’s Left-Hand Rule: Forefinger = Downward (Field), Middle finger = West (Conventional Current) ⇒ Thumb points **North**. Thus the electron deflects **North**.',
      },
    },
    formulaReactionSheet: {
      physicsFormulas: [
        {
          name: 'Straight Wire Field Dependencies',
          formula: 'B ∝ I   and   B ∝ 1 / r',
          variables: 'I = current, r = perpendicular distance from wire',
          siUnit: 'Qualitative / proportional analysis in Class 10',
          conditions: 'Doubling current doubles B; doubling distance halves B',
          commonMistake: 'Confusing direction when current goes downward vs upward.',
        },
        {
          name: 'Solenoid Field Strength',
          formula: 'B_solenoid ∝ n · I (strengthened by soft iron core)',
          variables: 'n = turns per unit length, I = current',
          siUnit: 'Qualitative analysis',
          conditions: 'Uniform inside core away from ends',
          commonMistake: 'Using steel instead of soft iron for temporary electromagnets (steel retains permanent magnetism).',
        },
        {
          name: 'Indian AC Mains Specification',
          formula: 'V_rms = 220 V,  f = 50 Hz  ⇒  Reversals/sec = 2f = 100 s⁻¹',
          variables: 'f = AC frequency',
          siUnit: 'Volt (V), Hertz (Hz)',
          conditions: '1 complete AC cycle reverses current direction twice',
          commonMistake: 'Writing 50 reversals per second instead of 100 reversals per second at 50 Hz.',
        },
      ],
      memoryRule:
        'FBI Left-Hand Rule: Thumb = Force (Motion), Forefinger = B (Field), Middle = I (Current). Note: Conventional current = opposite to electron flow!',
    },
    practicals: [
      {
        title: 'Plotting Magnetic Field Lines Around a Bar Magnet & Straight Current Conductor',
        sourceRef: 'NCERT Class X Science Activities 12.2, 12.3 & 12.5 (pp. 196–199)',
        objective: 'Visualise closed field loops using iron filings/compass and confirm Right-Hand Thumb Rule reversal when battery polarity flips.',
        apparatus: ['Bar magnet', 'Magnetic compass', 'Iron filings', 'Cardboard sheet', 'Thick copper wire', 'DC battery & rheostat'],
        principle: 'Compass needle aligns tangent to magnetic field lines; reversing current flips compass deflection.',
        variables: 'Current direction & magnitude vs compass needle deflection.',
        procedureSummary:
          'Sprinkle iron filings evenly around bar magnet and tap gently; separately pass vertical copper wire through horizontal cardboard with compass placed around it and reverse battery terminals.',
        expectedObservation: 'Filings form curved loops denser near poles; compass needles align tangentially along concentric circles and flip 180° when current reverses.',
        inference: 'Magnetic field strength is strongest near poles/conductor and direction obeys Right-Hand Thumb Rule.',
        precautions: ['Keep other magnets and iron objects away from the compass table.', 'Tap cardboard gently so filings align along actual field lines.'],
        practicalQuestion: {
          question: 'Why do iron filings crowd most densely near the two ends of a bar magnet?',
          answer: 'Magnetic field strength is highest near the poles, where field lines are most closely spaced.',
        },
      },
    ],
    recap30Sec: {
      essentialPoints: [
        'Field lines run N → S outside, S → N inside, never intersect, and crowding = field strength.',
        'Right-Hand Thumb Rule gives concentric B around straight wire (B ∝ I, 1/r).',
        'Solenoid interior has uniform parallel field; soft iron core creates electromagnet.',
        'Fleming’s Left-Hand Rule gives Force direction; conventional current is opposite to electron flow.',
        'Domestic AC: 220 V, 50 Hz (100 reversals/s); Live (Red), Neutral (Black), Earth (Green); Fuse in series on Live wire.',
      ],
      keywords: ['Magnetic Field Lines', 'Right-Hand Thumb Rule', 'Solenoid', 'Fleming Left-Hand Rule', 'Earth Wire', 'Overloading'],
      memoryTrick: 'Syllabus Boundary: "Lines, Loop, Solenoid, Left-Hand, Domestic = YES; Motor, EMI, Generator = Formative Only".',
      conceptConnection: 'Electric fuse Joule heating (I²Rt from Ch. 11) directly protects domestic parallel circuits in Ch. 12.',
    },
    numericals: [
      {
        id: 'ch12-num-1',
        tier: 'Board Standard',
        problem:
          'An electric oven of 2 kW power rating is operated in a domestic electric circuit (220 V) that has a current rating of 5 A. What result do you expect? Support quantitatively.',
        expectedNumericValue: 9.09,
        expectedUnit: 'A',
        given: ['Power P = 2 kW = 2000 W', 'Supply V = 220 V', 'Circuit rating = 5 A'],
        formula: 'I = P / V',
        substitution: 'I = 2000 W / 220 V',
        calculation: '2000 / 220 = 9.09 A',
        finalAnswer: '9.09 A (> 5 A limit) — Overloading occurs and the fuse blows to cut off supply.',
      },
    ],
    competencyBank: [
      {
        id: 'ch12-comp-1',
        level: 'Level 1 – Foundation',
        category: 'Cause & Effect',
        question: 'Why don’t two magnetic field lines intersect each other?',
        answer:
          'If they intersected, a compass needle placed at the intersection point would have to point in two different directions at the same time, which is physically impossible.',
        conceptTag: 'Properties of Field Lines',
      },
      {
        id: 'ch12-comp-2',
        level: 'Level 2 – Application',
        category: 'Real-Life Application',
        question: 'What is the function of an earth wire, and why is it essential to earth metallic appliances?',
        answer:
          'The green earth wire connects the metal body of an appliance to a buried metal plate. If the live wire accidentally touches the metal casing, current drains safely into the earth at zero potential instead of shocking the user, and high current blows the fuse.',
        conceptTag: 'Domestic Safety',
      },
      {
        id: 'ch12-comp-3',
        level: 'Level 3 – Analytical',
        category: 'Experimental Interpretation',
        question:
          'A horizontal overhead power line carries current from East to West. Using the Right-Hand Thumb Rule, find the direction of the magnetic field at a point directly BELOW it and directly ABOVE it.',
        answer:
          'Point right thumb West (East → West): directly **below** the wire, curled fingers point **South**; directly **above** the wire, fingers point **North**.',
        conceptTag: 'Right-Hand Thumb Rule',
      },
      {
        id: 'ch12-comp-4',
        level: 'Level 4 – Advanced Board Challenge',
        category: 'Integrated Concept',
        question:
          'An alpha particle (positively charged) projected toward West is deflected toward North by a magnetic field. Determine the direction of the magnetic field, and predict how a beta particle (electron) projected in the exact same Westward direction would deflect.',
        answer:
          'Alpha particle moving West = conventional current **West**; Force = **North** (Thumb). By Fleming’s Left-Hand Rule (Middle = West, Thumb = North), Forefinger (Field) points **Upward (out of page)**. An electron moving West has conventional current **East**; in the same Upward field, it deflects **South**.',
        conceptTag: 'Fleming Left-Hand Rule (3D)',
      },
    ],
    mcqDrill: [
      {
        id: 'ch12-q1',
        slotLabel: 'Q1 · Direct NCERT Concept',
        question: 'The magnetic field inside a long straight solenoid carrying current:',
        options: [
          'Is zero along the central axis',
          'Decreases sharply toward the middle',
          'Increases as we move toward its ends',
          'Is the same (uniform) at all points inside',
        ],
        correctIndex: 3,
        explanation: 'NCERT Exercise Q4: Parallel, equally spaced field lines inside a solenoid indicate a uniform field.',
        conceptTag: 'Solenoid Magnetic Field',
      },
      {
        id: 'ch12-q2',
        slotLabel: 'Q2 · Principle, Formula or Reaction',
        question: 'In India, the AC domestic power supply has a frequency of 50 Hz. How many times does the current reverse its direction in 1 second?',
        options: ['25 times', '50 times', '100 times', '200 times'],
        correctIndex: 2,
        explanation: 'Each full AC cycle reverses direction twice, so 50 Hz = 50 × 2 = 100 reversals per second.',
        conceptTag: 'AC Frequency',
      },
      {
        id: 'ch12-q3',
        slotLabel: 'Q3 · Assertion & Reason',
        question: 'Evaluate the following Assertion and Reason:',
        assertion: 'A current-carrying copper wire experiences maximum force when placed perpendicular to a magnetic field.',
        reason: 'When the wire is placed parallel to the magnetic field lines, the force acting on it is zero.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 1,
        explanation: 'Both statements are true facts from NCERT Activity 12.7, though R states the parallel zero-force condition rather than explaining why 90° is maximum.',
        conceptTag: 'Magnetic Force Condition',
      },
      {
        id: 'ch12-q4',
        slotLabel: 'Q4 · Statement / Matching',
        question: 'Which topic from NCERT older editions of Magnetic Effects of Electric Current is Formative-Only (excluded from 2027 Board Theory)?',
        options: [
          'Domestic electric circuits and earthing',
          'Fleming’s Left-Hand Rule',
          'Electromagnetic Induction and Electric Generator',
          'Right-Hand Thumb Rule for straight wire',
        ],
        correctIndex: 2,
        explanation: 'Per CBSE 2026–27 syllabus (086), Electric Motor, EMI, and Electric Generator are formative-only.',
        conceptTag: '2027 Syllabus Scope',
      },
      {
        id: 'ch12-q5',
        slotLabel: 'Q5 · Indirect, Diagram or Case-Based',
        question:
          'A positively-charged proton beam travels vertically downward into a magnetic field pointing horizontally from South to North. In which direction is the beam deflected?',
        options: ['East', 'West', 'North', 'South'],
        correctIndex: 0,
        explanation: 'Using Fleming’s Left-Hand Rule: Forefinger = North (Field), Middle = Downward (positive proton = conventional current) ⇒ Thumb points **East**.',
        conceptTag: 'Fleming’s Left-Hand Rule',
      },
    ],
    pyqTrends: {
      sourceSummary: 'Observed across CBSE Board Papers (2022–2024 post-rationalisation) and Official SQPs (2024–26).',
      rows: [
        {
          category: 'Repeated Concepts',
          analysis: 'Non-intersection of field lines; Solenoid field & electromagnet; Fleming’s Left-Hand Rule; Short-circuit vs Overloading; Earthing.',
          evidenceSource: 'Observed in CBSE 2023 & 2024 Board Papers',
        },
        {
          category: 'Important Diagrams',
          analysis: 'Solenoid magnetic field lines; Concentric circles around straight conductor; Domestic electric circuit schematic.',
          evidenceSource: 'Observed in CBSE 2023 & 2024–26 SQPs',
        },
        {
          category: 'Numerical Patterns',
          analysis: 'Overloading checks via I = P/V compared against fuse rating (5 A / 15 A).',
          evidenceSource: 'Observed in CBSE 2023 & SQPs',
        },
        {
          category: 'Practical Questions',
          analysis: 'Compass deflection reversal when current reverses; Activity 12.7 aluminium-rod kicking experiment.',
          evidenceSource: 'Observed in Competency SQPs',
        },
        {
          category: 'Competency Questions',
          analysis: '3D directional deflection of electrons/alpha particles entering perpendicular magnetic fields.',
          evidenceSource: 'Observed in CBSE 2024 & 2025–26 SQPs',
        },
        {
          category: 'Important NCERT Topics',
          analysis: 'Sections 12.1–12.3 & 12.6 (Domestic Circuits); Motor/EMI/Generator strictly formative-only.',
          evidenceSource: 'CBSE 2026–27 Curriculum (086)',
        },
      ],
      priorityFocus: [
        'Always convert electron/beta-particle motion to opposite direction before applying Fleming’s Left-Hand Rule.',
        'Include Red (Live), Black (Neutral), Green (Earth), and parallel socket wiring in Domestic Circuit answers.',
      ],
    },
  },
];
