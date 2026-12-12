// Comprehensive Class 8 CBSE Detailed Notes & 1-Page Handwritten Revision Data (Chapters 0-20)
const studyPacks = [];

// 0: Proportional Reasoning
studyPacks[0] = {
  subject: 'Mathematics',
  book: 'Ganita Prakash · Part 1 (Ch. 7)',
  overview: 'Covers ratios, equivalent ratios, unit rates, direct and inverse proportion, map scales, proportional division, and real-world comparison problems such as population density and mixtures.',
  sections: [
    {
      h: '1. Ratio & Equivalent Ratios',
      bullets: [
        'A ratio compares two quantities of the SAME kind and in the SAME unit by division, written as a : b (read "a is to b"), where b ≠ 0.',
        'Order matters strictly: 3 : 5 is NOT the same as 5 : 3. Always convert mixed units (e.g., cm to m, paise to rupees, minutes to hours) before forming a ratio.',
        'Simplest (lowest) form: Divide both terms by their HCF (Highest Common Factor). Example: 18 : 24 → divide by 6 → 3 : 4.',
        'Equivalent ratios: Multiplying or dividing both terms of a : b by the same non-zero number keeps the ratio unchanged (e.g., 2 : 3 = 4 : 6 = 10 : 15).'
      ]
    },
    {
      h: '2. Proportion & Cross-Multiplication Rule',
      bullets: [
        'Four quantities a, b, c, d are in proportion if a : b = c : d (written a : b :: c : d).',
        'Here a and d are called extremes, while b and c are called means.',
        'Fundamental Property: Product of extremes = Product of means → a × d = b × c. Use this to test proportion or solve for a missing term x.',
        'Unit Rate (Unitary Method): First find the value of 1 unit (Total ÷ Quantity), then multiply to get the required quantity.'
      ]
    },
    {
      h: '3. Direct vs. Inverse Proportion',
      table: {
        headers: ['Feature', 'Direct Proportion', 'Inverse Proportion'],
        rows: [
          ['Behaviour', 'As x increases, y increases at the same rate', 'As x increases, y decreases proportionally'],
          ['Constant Rule', 'y / x = k (quotient is constant)', 'x × y = k (product is constant)'],
          ['Equation', 'y = kx  or  x₁/y₁ = x₂/y₂', 'xy = k  or  x₁y₁ = x₂y₂'],
          ['Graph Shape', 'Straight line passing through origin (0, 0)', 'Downward curved hyperbola (never touches axes)'],
          ['Examples', 'Notebooks & cost, distance & time at fixed speed', 'Workers & days to finish work, speed & travel time']
        ]
      }
    },
    {
      h: '4. Applications: Sharing, Map Scales & Density',
      bullets: [
        'Sharing in a ratio a : b: Total parts = a + b. First share = (a / (a + b)) × Total; Second share = (b / (a + b)) × Total.',
        'Map Scale (1 : N): 1 cm on map = N cm in reality. Divide by 100,000 to convert cm into km (since 1 km = 1,00,000 cm).',
        'Fixed-fee trap: If a taxi charges ₹50 base fare + ₹12/km, total fare is NOT directly proportional to distance because of the fixed ₹50 fee (graph does not start at origin).',
        'Population Density = Population ÷ Area. Used to compare crowding fairly between cities of different sizes.'
      ]
    }
  ],
  formulas: [
    'Ratio: a : b = a / b  (same units only!)',
    'Proportion Test: a/b = c/d  ⇔  a × d = b × c',
    'Direct Proportion: y / x = k  ⇒  x₁ / y₁ = x₂ / y₂',
    'Inverse Proportion: x × y = k  ⇒  x₁ × y₁ = x₂ × y₂',
    'Share in ratio a : b = [a / (a + b)] × Total',
    '1 km = 1,000 m = 1,00,000 cm   |   1 acre = 43,560 sq ft'
  ],
  examples: [
    { q: 'Divide ₹1,400 between Aarav and Diya in the ratio 3 : 4.', a: 'Total parts = 3 + 4 = 7. Value of 1 part = 1400 ÷ 7 = ₹200. Aarav gets 3 × 200 = ₹600; Diya gets 4 × 200 = ₹800. Check: 600 + 800 = 1400.' },
    { q: 'On a map with scale 1 : 50,000, two towns are 6 cm apart. Find actual distance in km.', a: 'Actual distance = 6 × 50,000 cm = 3,00,000 cm. Since 1 km = 1,00,000 cm, distance = 3,00,000 ÷ 1,00,000 = 3 km.' },
    { q: 'If 6 workers paint a school hall in 10 days, how many days will 15 workers take?', a: 'More workers ⇒ fewer days (inverse proportion). x₁y₁ = x₂y₂ ⇒ 6 × 10 = 15 × d ⇒ d = 60 ÷ 15 = 4 days.' }
  ],
  tips: [
    'Always convert units FIRST (e.g., 2 m to 200 cm before comparing with 50 cm).',
    'Ask "If one doubles, does the other double or halve?" before picking direct vs. inverse formula.',
    'Check if a fixed starting charge exists—if yes, it is NOT direct proportion.'
  ],
  rev: {
    tagline: 'Compare → Scale → Check Direct vs Inverse!',
    core: [
      'Ratio a:b = a/b (MUST have same units, no unit in final answer!).',
      'Equivalent ratios: multiply/divide both terms by same non-zero number.',
      'Proportion a:b :: c:d ⇔ ad = bc (Extremes = Means).',
      'Direct: x↑ y↑ ⇒ y/x = k (line through origin (0,0)).',
      'Inverse: x↑ y↓ ⇒ x·y = k (e.g. workers vs days, speed vs time).',
      'Sharing total T in a:b ⇒ parts = a+b; shares = aT/(a+b), bT/(a+b).'
    ],
    formulas: [
      'Unit Rate = Total ÷ Qty',
      'Direct: x₁/y₁ = x₂/y₂',
      'Inverse: x₁y₁ = x₂y₂',
      'Map: 1 km = 1,00,000 cm',
      'Density = Pop ÷ Area',
      '1 acre = 43,560 sq ft'
    ],
    miniExample: 'Ex: 30 L mix has milk:water = 3:2 (18 L milk, 12 L water). To make 1:1, add 6 L water! | 5 workers → 12 days ⇒ 10 workers → (5×12)/10 = 6 days.',
    traps: [
      'Fixed base charge (₹50 + ₹10/km) ≠ direct proportion!',
      'Never compare km with m or ₹ with paise without converting.',
      'Order matters: 2:5 ≠ 5:2.'
    ],
    recall: [
      'Simplify 12:20 → 3:5',
      '4 kg = ₹280 ⇒ 1 kg = ₹70',
      'Graph of direct prop? Straight line thru (0,0)',
      '1:50000 map, 4 cm = 2 km'
    ]
  }
};

// 1: Fractions in Disguise
studyPacks[1] = {
  subject: 'Mathematics',
  book: 'Ganita Prakash · Part 2 (Ch. 1)',
  overview: 'Connects fractions, decimals, and percentages as different forms of rational numbers, and applies them to profit & loss, discounts, successive percentage change, simple interest, and compound interest.',
  sections: [
    {
      h: '1. Fractions, Decimals & Percentages — Three Forms, One Value',
      bullets: [
        'Percent ("per centum") means "per hundred". Thus x% = x / 100.',
        'Fraction → Percent: Multiply by 100% (e.g., 3/8 = 3/8 × 100% = 37.5%).',
        'Percent → Fraction: Divide by 100 and reduce to lowest terms (e.g., 45% = 45/100 = 9/20).',
        'Terminating vs. Non-terminating Recurring Decimals: When a fraction is in lowest form p/q, its decimal terminates ONLY IF the prime factors of denominator q are exclusively 2 and/or 5 (e.g., 1/8 = 0.125 terminates; 1/6 = 0.1666... repeats).'
      ]
    },
    {
      h: '2. Percentage Change & Successive Changes',
      bullets: [
        'Percentage Increase / Decrease is ALWAYS calculated on the ORIGINAL value: Change % = (Change ÷ Original) × 100%.',
        'Multiplier Method (fastest for exams): +r% means multiply by (1 + r/100); −r% means multiply by (1 − r/100).',
        'Successive Percentage Changes MULTIPLY—never simply add or subtract! Example: +20% followed by −20% gives 1.20 × 0.80 = 0.96 → a net 4% DECREASE, not 0%.'
      ]
    },
    {
      h: '3. Profit, Loss, Marked Price & Discount',
      table: {
        headers: ['Term', 'Meaning', 'Formula'],
        rows: [
          ['Profit (SP > CP)', 'Gain made on selling', 'Profit = SP − CP;  Profit % = (Profit / CP) × 100'],
          ['Loss (CP > SP)', 'Loss incurred on selling', 'Loss = CP − SP;  Loss % = (Loss / CP) × 100'],
          ['Discount', 'Reduction given on Marked Price (MP)', 'Discount = MP − SP;  Discount % = (Discount / MP) × 100'],
          ['Tax / GST', 'Added ON TOP of sale price', 'Bill = Sale Price × (1 + GST%/100)']
        ]
      }
    },
    {
      h: '4. Simple Interest (SI) vs. Compound Interest (CI)',
      bullets: [
        'Simple Interest is charged ONLY on the original principal P every year: SI = (P × R × T) / 100; Amount A = P + SI.',
        'Compound Interest adds each year’s interest back to the principal, so you earn "interest on interest".',
        'Annual Compounding Formula: A = P (1 + R/100)ᵀ and CI = A − P.',
        'For T = 1 year (compounded annually), SI = CI. From year 2 onwards, CI > SI and grows exponentially.'
      ]
    }
  ],
  formulas: [
    'Percentage = (Part / Whole) × 100%',
    'Change % = (Change / Original) × 100%   |   New = Old × (1 ± r/100)',
    'Profit % = (Profit / CP) × 100   |   Loss % = (Loss / CP) × 100',
    'Discount % = (Discount / MP) × 100   |   SP = MP × (1 − d/100)',
    'Simple Interest: SI = (P × R × T) / 100   |   A = P + SI',
    'Compound Interest (annual): A = P(1 + R/100)ᵀ   |   CI = A − P'
  ],
  examples: [
    { q: 'A shopkeeper marks up goods by 35% and then gives a 30% discount. Find net profit or loss %.', a: 'Let CP = ₹100. MP = 100 × 1.35 = ₹135. SP = 135 × 0.70 = ₹94.50. Since SP < CP, Loss = 100 − 94.50 = ₹5.50 → 5.5% loss.' },
    { q: 'Find the compound interest on ₹5,000 for 2 years at 10% per annum compounded annually.', a: 'A = 5000 × (1 + 10/100)² = 5000 × 1.1 × 1.1 = ₹6,050. CI = A − P = 6050 − 5000 = ₹1,050. (Notice SI would be ₹1,000; extra ₹50 is interest on year-1 interest.)' },
    { q: 'Check whether 7/40 and 5/12 produce terminating decimals.', a: '40 = 2³ × 5 (only 2 and 5) ⇒ 7/40 = 0.175 terminates. 12 = 2² × 3 (has factor 3) ⇒ 5/12 = 0.4166... is non-terminating recurring.' }
  ],
  tips: [
    'Profit % and Loss % ALWAYS use CP in the denominator; Discount % ALWAYS uses MP.',
    'Watch out for "finding original CP from SP": if SP = ₹120 at 20% profit, CP = 120 ÷ 1.20 = ₹100 (NOT 120 − 20% of 120!).',
    'Memorise handy benchmarks: 1/8 = 12.5%, 3/8 = 37.5%, 1/3 = 33.33%, 2/3 = 66.67%, 1/20 = 5%.'
  ],
  rev: {
    tagline: 'Fractions = Decimals = % (Same Value, Different Disguise!)',
    core: [
      'Terminating decimal ⇔ reduced denominator has ONLY prime factors 2 & 5.',
      'Benchmark table: 1/4=25%, 1/5=20%, 1/8=12.5%, 3/8=37.5%, 1/3=33.3̄%, 2/3=66.6̄%.',
      'Multiplier magic: +20% ⇒ ×1.20 | −15% ⇒ ×0.85 (use for successive changes!).',
      'Profit/Loss % ALWAYS on CP; Discount % ALWAYS on Marked Price (MP).',
      'SI grows linearly (same interest/yr); CI grows exponentially (interest on interest).',
      'Decline/Depreciation uses minus sign: A = P(1 − r/100)ᵀ.'
    ],
    formulas: [
      'Profit% = (SP−CP)/CP × 100',
      'SP = MP × (1 − d/100)',
      'SI = PRT / 100',
      'CI Amt: A = P(1 + R/100)ᵀ',
      'CI = A − P',
      'Net %: (1±a/100)(1±b/100)'
    ],
    miniExample: 'Ex: ₹100 → +20% → ₹120 → −20% → ₹96 (4% net loss!). | CI on ₹1000 @10% for 2 yrs: 1000×1.1² = ₹1210 ⇒ CI = ₹210.',
    traps: [
      '+20% then −20% is −4%, NEVER 0%!',
      'Never calculate Profit% on SP unless explicitly asked.',
      'To reverse +20%, divide by 1.2 (don’t subtract 20%!).'
    ],
    recall: [
      '0.375 = 3/8 = 37.5%',
      '1/6 terminates? No (has factor 3)',
      '100 people, 99 lefties → 50 leave to hit 98%',
      'Year 1: SI = CI (annual)'
    ]
  }
};

// 2: Baudhayana-Pythagoras Theorem
studyPacks[2] = {
  subject: 'Mathematics',
  book: 'Ganita Prakash · Part 2 (Ch. 2)',
  overview: 'Explores the Baudhayana Sulbasutra and Pythagoras theorem relating squares on the sides of right-angled triangles, Baudhayana triples, converse test, square constructions, and 2D/3D geometric applications.',
  sections: [
    {
      h: '1. Statement of the Baudhayana-Pythagoras Theorem',
      bullets: [
        'In any right-angled triangle, the square on the hypotenuse (longest side, opposite the 90° angle) equals the sum of the squares on the other two perpendicular sides (legs).',
        'Formula: a² + b² = c², where c is the hypotenuse and a, b are legs.',
        'Historical note: Indian mathematician Baudhayana stated this in the Sulbasutras (~800 BCE) in terms of the diagonal of a rectangle: "The diagonal of a rectangle produces both areas which its length and breadth produce separately."',
        'Because c² = a² + b² and both a², b² > 0, the hypotenuse is ALWAYS strictly longer than either leg.'
      ]
    },
    {
      h: '2. Converse of the Theorem & Baudhayana Triples',
      bullets: [
        'Converse: If three positive lengths a, b, c (with c largest) satisfy a² + b² = c², then the triangle MUST be right-angled opposite side c.',
        'Baudhayana (Pythagorean) Triple: Three positive integers (a, b, c) satisfying a² + b² = c².',
        'Primitive Triple: A triple whose HCF(a, b, c) = 1. Multiplying a primitive triple by any integer k gives a scaled (non-primitive) triple, e.g., 2 × (3, 4, 5) = (6, 8, 10).',
        'Must-know Primitive Triples: (3, 4, 5), (5, 12, 13), (7, 24, 25), (8, 15, 17), (9, 40, 41), (12, 35, 37).'
      ]
    },
    {
      h: '3. Geometric Constructions & Key Applications',
      bullets: [
        'Doubling/Scaling Square Areas: A square built on the diagonal of a side-s square has side s√2 and area 2s² (double!). Legs s and s√2 give hypotenuse s√3 (triple area); legs s and 2s give s√5 (fivefold area).',
        'Diagonal of a Rectangle (l × b): d = √(l² + b²).',
        'Rhombus Side from Diagonals (d₁, d₂): Diagonals bisect each other at 90°, so side = √((d₁/2)² + (d₂/2)²).',
        'Equilateral Triangle of side s: Altitude h = (√3 / 2)s; Area = (√3 / 4)s².',
        '3D Cuboid Space Diagonal (l, b, h): Apply the theorem twice → D = √(l² + b² + h²).'
      ]
    }
  ],
  formulas: [
    'Baudhayana-Pythagoras: a² + b² = c²   |   c = √(a² + b²)   |   a = √(c² − b²)',
    'Diagonal of Square (side s): d = s√2',
    'Diagonal of Rectangle (l × b): d = √(l² + b²)',
    'Rhombus Side: s = √((d₁/2)² + (d₂/2)²)',
    'Equilateral Triangle (side s): Altitude = (√3/2)s  |  Area = (√3/4)s²',
    'Cuboid Longest Diagonal: D = √(l² + b² + h²)'
  ],
  examples: [
    { q: 'The diagonals of a rhombus measure 24 cm and 70 cm. Find the length of each side.', a: 'Diagonals of a rhombus bisect at 90°. Half-diagonals are 12 cm and 35 cm. Side = √(12² + 35²) = √(144 + 1225) = √1369 = 37 cm.' },
    { q: 'A cuboid measures 3 cm × 4 cm × 12 cm. Find its longest interior diagonal.', a: 'First find base face diagonal: √(3² + 4²) = 5 cm. Now apply theorem with height 12 cm: D = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.' },
    { q: 'Check if sides 9 cm, 40 cm, and 41 cm form a right-angled triangle.', a: 'Largest side c = 41 ⇒ c² = 1681. Sum of squares of other two: 9² + 40² = 81 + 1600 = 1681. Since 9² + 40² = 41², YES, it is right-angled.' }
  ],
  tips: [
    'NEVER add side lengths directly (a + b ≠ c)—always SQUARE first, then add/subtract, then take the square root!',
    'Identify the 90° angle first so you never put a leg in place of the hypotenuse c.',
    'Keep exact radical answers like 5√2 cm or 9√3 cm² unless a decimal estimate is asked.'
  ],
  rev: {
    tagline: 'Square the Legs → Add → Root = Hypotenuse!',
    core: [
      'Right Δ only! Hypotenuse c is ALWAYS opposite 90° and is the longest side.',
      'Converse: If largest² = sum of other two², then Δ is right-angled.',
      'Primitive Triples (HCF=1): (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41).',
      'Scaling: multiply any triple by k (e.g., ×3 ⇒ 9,12,15) to make new triples.',
      'Square Area Trick: diagonal of side s is s√2 (area 2s²); legs s & 2s give s√5 (area 5s²).',
      'Rhombus diagonals cut at 90° → use half-diagonals as legs!'
    ],
    formulas: [
      'a² + b² = c²',
      'Missing leg = √(c² − b²)',
      'Square diag = s√2',
      'Rect diag = √(l² + b²)',
      'Eq Δ Area = (√3/4)s²',
      'Cuboid diag = √(l²+b²+h²)'
    ],
    miniExample: 'Ex: Rhombus diag 24 & 70 → halves 12 & 35 → side = √(144+1225) = 37. | Cuboid 3×4×12 → √(9+16+144) = 13.',
    traps: [
      'NEVER write √(a² + b²) = a + b!',
      'Always convert all sides to the same unit before squaring.',
      'In Converse, ALWAYS test the LONGEST side as c.'
    ],
    recall: [
      'Legs 9, 12 → Hyp = 15',
      'Hyp 13, leg 5 → Leg = 12',
      'Rect 6×8 → Diag = 10',
      'Eq Δ side 6 → Area = 9√3'
    ]
  }
};

// 3: Particulate Nature of Matter
studyPacks[3] = {
  subject: 'Science',
  book: 'Curiosity · Class 8 (Ch. 7)',
  overview: 'Explains the particulate model of matter: inter-particle spaces, continuous motion, forces of attraction, comparison of solids, liquids and gases, diffusion, and physical changes of state.',
  sections: [
    {
      h: '1. What is Matter? Core Postulates of the Particle Model',
      bullets: [
        'Matter is anything that has mass and occupies space (volume). Emotions, light, and heat are NOT matter.',
        'All matter is made of extremely tiny particles (atoms/molecules) invisible to the naked eye.',
        'Three key properties of particles: (1) They have SPACES between them (proved when salt/sugar dissolves in water without raising the water level noticeably). (2) They are in CONTINUOUS MOTION (proved by diffusion of perfume or ink). (3) They ATTRACT each other (strongest in solids, weakest in gases).'
      ]
    },
    {
      h: '2. Solids, Liquids & Gases Compared',
      table: {
        headers: ['Property', 'Solid', 'Liquid', 'Gas'],
        rows: [
          ['Particle Packing', 'Tightly packed, fixed orderly positions', 'Close, but free to slide past each other', 'Very far apart, random arrangement'],
          ['Inter-particle Force', 'Very strong', 'Moderate', 'Negligible / very weak'],
          ['Motion', 'Vibrate about fixed positions only', 'Move & glide freely within liquid', 'Rapid, random motion in all directions'],
          ['Shape & Volume', 'Fixed shape, fixed volume', 'Takes container shape, fixed volume', 'No fixed shape, fills entire container'],
          ['Compressibility', 'Virtually incompressible', 'Almost incompressible', 'Highly compressible (large gaps)']
        ]
      }
    },
    {
      h: '3. Diffusion, Heating & Changes of State',
      bullets: [
        'Diffusion: Spontaneous intermixing of particles of two substances due to their own random motion (fastest in gases, slower in liquids, negligible in solids).',
        'Effect of Temperature: Heating supplies kinetic energy, making particles move faster → diffusion speeds up (hot food smells stronger from afar than cold food!).',
        'Changes of State are PHYSICAL changes (chemical identity stays the same): Melting (solid → liquid), Freezing (liquid → solid), Evaporation/Boiling (liquid → gas), Condensation (gas → liquid), Sublimation (solid → gas directly, e.g., camphor).',
        'Granular Solids Trick: Heaps of salt, sand, or flour can be poured and take a container’s shape, yet each individual grain is a rigid SOLID with fixed shape and volume.'
      ]
    }
  ],
  formulas: [
    'Heating ↑  ⇒  Particle Kinetic Energy ↑  ⇒  Motion & Diffusion ↑',
    'Attraction Strength: Solid > Liquid > Gas',
    'Inter-particle Space: Gas > Liquid > Solid',
    'Evaporation occurs at ALL temperatures below boiling point (surface phenomenon).'
  ],
  examples: [
    { q: 'Why does sugar disappear in water without significantly increasing the water level?', a: 'Sugar breaks into tiny particles that fit into the inter-particle spaces already present between water particles.' },
    { q: 'Why can a syringe filled with air be pressed easily, while one filled with water or chalk cannot?', a: 'Gas particles have huge empty spaces between them, allowing high compression. Liquid and solid particles are already closely packed.' }
  ],
  tips: [
    'Always link macroscopic properties (shape, pouring, compressibility) back to particle spacing, motion, and attraction.',
    'Do not confuse particle motion (microscopic vibration/diffusion) with moving the whole object.',
    'Melting/boiling never creates a new substance—ice, water, and steam are all H₂O.'
  ],
  rev: {
    tagline: 'Spaces • Motion • Attraction — Everything Explains Matter!',
    core: [
      'Matter = Mass + Volume. Made of tiny particles with: (1) Spaces (2) Motion (3) Attraction.',
      'SOLID: tight packing, strong force, vibrate in place, fixed shape & vol.',
      'LIQUID: close but mobile (slide past), moderate force, fixed vol, no fixed shape.',
      'GAS: huge gaps, tiny force, fast random motion, highly compressible, fills container.',
      'Diffusion = self-mixing via random motion (Gas >> Liquid >> Solid). Heat speeds it up!',
      'State changes (melt/freeze/evaporate/condense) = PHYSICAL changes (same substance).'
    ],
    formulas: [
      'Force: Solid > Liquid > Gas',
      'Space: Gas > Liquid > Solid',
      'Temp ↑ ⇒ Motion ↑ ⇒ Diffusion ↑',
      'Solid→Liq (Melt) | Liq→Gas (Evap)',
      'Gas→Liq (Condense) | Liq→Sol (Freeze)'
    ],
    miniExample: 'Why are flour/grains solids even though they pour? Each single grain has its own fixed shape & volume; the heap shifts only because grains slide over each other!',
    traps: [
      'Salt dissolving proves inter-particle SPACES, not chemical reaction.',
      'Evaporation happens below boiling point too (at surface).',
      'Heating speeds up particles—it does NOT make particles themselves grow bigger!'
    ],
    recall: [
      'Perfume spreads by? Diffusion',
      'Why gas compressible? Large spaces',
      'Melting changes chemical identity? No',
      'Particle motion in solid? Vibrate only'
    ]
  }
};

// 4: Elements, Compounds and Mixtures
studyPacks[4] = {
  subject: 'Science',
  book: 'Curiosity · Class 8 (Ch. 8)',
  overview: 'Distinguishes pure substances (elements and compounds) from mixtures (homogeneous and heterogeneous), explains chemical formulas, metals/non-metals/minerals, and physical separation methods.',
  sections: [
    {
      h: '1. Pure Substances: Elements vs. Compounds',
      bullets: [
        'Pure Substance: Contains only ONE kind of particle throughout with fixed composition and sharp properties.',
        'Element: Simplest pure substance made of ONLY ONE type of atom; cannot be broken down chemically into simpler substances (e.g., Oxygen O₂, Iron Fe, Gold Au, Carbon C).',
        'Compound: Pure substance formed when two or more different elements combine CHEMICALLY in a FIXED proportion by mass (e.g., Water H₂O, Carbon dioxide CO₂, Common salt NaCl).',
        'Key Rule: A compound has COMPLETELY NEW properties different from its constituent elements (e.g., Hydrogen burns, Oxygen supports burning, yet Water puts out fire!).'
      ]
    },
    {
      h: '2. Mixtures: Homogeneous vs. Heterogeneous',
      bullets: [
        'Mixture: Physical combination of two or more substances in ANY (variable) proportion; components keep their original properties and can be separated physically.',
        'Homogeneous Mixture: Uniform composition throughout; components cannot be seen separately (e.g., air, sugar water, salt solution, brass alloy).',
        'Heterogeneous Mixture: Non-uniform composition with visible distinct parts (e.g., muddy water, sand + iron filings, oil + water, salad).'
      ]
    },
    {
      h: '3. Compounds vs. Mixtures — Must-Know Table',
      table: {
        headers: ['Basis', 'Compound', 'Mixture'],
        rows: [
          ['Combination', 'Chemical bonding', 'Physical mixing only'],
          ['Composition', 'Strictly fixed proportion', 'Variable proportion'],
          ['Properties', 'Brand new properties', 'Retains properties of components'],
          ['Separation', 'Only by chemical/electrochemical means', 'Easy physical methods (filter, magnet, distil)'],
          ['Examples', 'Pure water (H₂O), Sugar, CO₂', 'Air, Seawater, Soil, Iron + Sulphur mix']
        ]
      }
    },
    {
      h: '4. Chemical Formulas, Separation Techniques & Minerals',
      bullets: [
        'Chemical Formula shows the symbols and exact atom ratio of elements in a compound (e.g., H₂O = 2 Hydrogen : 1 Oxygen; CO₂ = 1 Carbon : 2 Oxygen).',
        'Physical Separation Methods: Filtration (insoluble solid + liquid, e.g., sand & water), Magnetic separation (iron filings + sand), Evaporation (dissolved salt + water), Decantation/Separating funnel (oil + water).',
        'Native Minerals: Some elements like Gold (Au) occur naturally in pure form, so gold is classified as both a metal (element) and a native mineral.'
      ]
    }
  ],
  formulas: [
    'Pure Substances = Elements + Compounds',
    'Water = H₂O  |  Carbon Dioxide = CO₂  |  Common Salt = NaCl',
    'Air = Homogeneous Mixture (N₂ ~78%, O₂ ~21%, others ~1%)',
    'Iron + Sulphur (mixed) = Mixture  |  Heated → Iron Sulphide (FeS) = Compound'
  ],
  examples: [
    { q: 'Why is air classified as a mixture and not a compound?', a: 'Air has variable composition (humidity and CO₂ vary by place), its gases retain their individual properties (O₂ still supports breathing), and components can be separated physically.' },
    { q: 'Why cannot an element also be a compound?', a: 'An element contains only one kind of atom, whereas a compound must contain atoms of at least two different elements chemically bonded together.' }
  ],
  tips: [
    'Don’t assume "pure" in daily life (like "pure milk" or "pure air") means chemically pure—both milk and air are MIXTURES!',
    'In exam questions comparing Iron + Sulphur mix vs. Iron Sulphide: a magnet attracts iron from the mixture, NOT from the compound.',
    'Always state BOTH "fixed proportion" AND "chemical combination" when defining a compound.'
  ],
  rev: {
    tagline: 'Element (1 Atom Type) • Compound (Bonded) • Mixture (Just Mixed!)',
    core: [
      'Pure Substance = fixed composition → Elements OR Compounds.',
      'Element: 1 kind of atom only (O₂, Fe, Au, C). Cannot split further chemically.',
      'Compound: 2+ elements CHEMICALLY bonded in FIXED ratio → BRAND NEW properties! (H₂O puts out fire!).',
      'Mixture: 2+ substances PHYSICALLY mixed in ANY ratio → keeps original properties.',
      'Homogeneous = uniform (salt water, air, alloys) | Heterogeneous = visible layers/parts (muddy water, sand+iron).',
      'Gold = both Metal (element) & naturally occurring Native Mineral.'
    ],
    formulas: [
      'Pure = Element + Compound',
      'H₂O = 2H : 1O (Compound)',
      'Sand+Water → Filtration',
      'Iron+Sand → Magnet',
      'Salt+Water → Evaporation',
      'Oil+Water → Decantation'
    ],
    miniExample: 'Iron + Sulphur powder = Mixture (magnet pulls iron out!). Heat it → Iron Sulphide (FeS) = Compound (magnet FAILS, new black solid!).',
    traps: [
      '"Pure milk" & "pure air" are MIXTURES in Science, NOT pure substances!',
      'Water is a compound, NOT a mixture of H₂ and O₂.',
      'Chemical formula applies to compounds/elements, never mixtures.'
    ],
    recall: [
      'Distilled water? Compound',
      'Air? Homogeneous mixture',
      'Muddy water? Heterogeneous mixture',
      'Can mixture ratio vary? Yes!'
    ]
  }
};

// 5: Solutes, Solvents and Solutions
studyPacks[5] = {
  subject: 'Science',
  book: 'Curiosity · Class 8 (Ch. 9)',
  overview: 'Covers solutes, solvents, concentration, saturated vs. unsaturated solutions, solubility and temperature effects, crystallisation, and density (mass/volume, water displacement, floating & sinking).',
  sections: [
    {
      h: '1. Solutions: Solute, Solvent & Concentration',
      bullets: [
        'A solution is a homogeneous mixture made of a SOLUTE (substance that dissolves, usually smaller amount) + SOLVENT (medium that dissolves it, usually larger amount, e.g., water = universal solvent).',
        'Dilute solution: Small amount of solute per unit solvent. Concentrated solution: Large amount of solute per unit solvent.',
        'Unsaturated Solution: Can still dissolve more solute at that temperature.',
        'Saturated Solution: Holds the MAXIMUM possible solute at a given temperature—any extra solute settles undissolved at the bottom.'
      ]
    },
    {
      h: '2. Solubility, Dissolving Rate & Crystallisation',
      bullets: [
        'Solubility is the maximum mass of solute that dissolves in a fixed amount (usually 100 g) of solvent at a specific temperature.',
        'CRITICAL DISTINCTION: Stirring and crushing solute into fine powder increase the SPEED (rate) of dissolving, NOT the maximum solubility!',
        'Effect of Temperature: For most solids (like sugar or copper sulphate), heating INCREASES solubility. For gases in water, heating DECREASES solubility.',
        'Crystallisation: When a hot saturated solution cools down, solubility drops and excess dissolved solid separates out as pure geometric crystals.'
      ]
    },
    {
      h: '3. Density, Volume Measurement & Floating/Sinking',
      bullets: [
        'Density = Mass ÷ Volume (D = m / V). Common units: g/cm³ (or g/mL) and kg/m³. Remember: 1 mL = 1 cm³ and 1 g/cm³ = 1,000 kg/m³.',
        'Density is a MATERIAL property: cutting or reshaping a piece of clay or iron does NOT change its density because mass and volume stay proportional.',
        'Irregular Solid Volume (Water Displacement): Submerge the solid in a measuring cylinder → Volume of solid = Final water level − Initial water level.',
        'Floating & Sinking Rule: Water density ≈ 1 g/cm³. Objects with average density < 1 g/cm³ FLOAT (oil, unpeeled orange with air pockets); density > 1 g/cm³ SINKS (iron, peeled orange).',
        'Temperature & Density: Heating expands most liquids/solids (volume ↑, mass same) ⇒ density DECREASES.'
      ]
    }
  ],
  formulas: [
    'Density: D = m / V   |   Mass: m = D × V   |   Volume: V = m / D',
    'Water Displacement: V_solid = V_final − V_initial',
    'Unit Conversions: 1 mL = 1 cm³   |   1 L = 1,000 mL   |   1 g/cm³ = 1,000 kg/m³',
    'Float Rule: D_object < D_fluid ⇒ FLOATS   |   D_object > D_fluid ⇒ SINKS'
  ],
  examples: [
    { q: 'An iron block has mass 600 g and density 7.9 g/cm³. Find its volume.', a: 'V = m / D = 600 / 7.9 ≈ 75.95 cm³.' },
    { q: 'Why does an unpeeled orange float in water, while a peeled orange sinks?', a: 'The spongy peel traps tiny air spaces, making the unpeeled orange’s AVERAGE density less than water (1 g/cm³). Removing the peel removes those air pockets, raising its density above 1 g/cm³ so it sinks.' },
    { q: 'A solid of mass 140 g and density 4 g/cm³ is dropped into 50 mL of water. Find the new water level.', a: 'Volume of solid = m / D = 140 / 4 = 35 cm³ = 35 mL. New water level = 50 + 35 = 85 mL.' }
  ],
  tips: [
    'Never say "concentrated = saturated"—a solution can be concentrated yet still unsaturated!',
    'Stirring only makes dissolving FASTER; it does NOT dissolve more solute past saturation.',
    'Always write units (g/cm³ or kg/m³) with every density calculation.'
  ],
  rev: {
    tagline: 'Solute + Solvent = Solution  |  Density = Mass ÷ Volume!',
    core: [
      'Solution = Homogeneous mix of Solute (dissolves) + Solvent (dissolves it).',
      'Unsaturated: dissolves more | Saturated: FULL at that temp (extra settles down).',
      'Stirring / powdering speeds up DISSOLVING RATE, NOT max solubility!',
      'Warm saturated solution cools → solubility drops → CRYSTALS form!',
      'Density D = m/V is a MATERIAL property (reshaping clay keeps D constant!).',
      'D < Water (1 g/cm³) ⇒ FLOATS (oil, unpeeled orange) | D > 1 ⇒ SINKS (iron, peeled orange).'
    ],
    formulas: [
      'D = m ÷ V',
      'm = D × V  |  V = m ÷ D',
      'V_obj = V_final − V_initial',
      '1 mL = 1 cm³',
      '1 g/cm³ = 1000 kg/m³',
      'Heat ↑ ⇒ Vol ↑ ⇒ Density ↓'
    ],
    miniExample: 'Ex: 120 g block in 40 cm³ ⇒ D = 120/40 = 3 g/cm³ (sinks!). | 600 g iron (D=7.9) ⇒ V = 600/7.9 ≈ 75.95 cm³.',
    traps: [
      'Concentrated ≠ Saturated! Always specify temperature for saturation.',
      'Stirring does NOT increase solubility limit!',
      'Water expands on heating ⇒ density decreases (hot water rises).'
    ],
    recall: [
      'Solute in salt water? Salt',
      'Recover dissolved salt? Evaporation',
      'Oil floats on water? Oil less dense',
      'Reshape 120g clay → D changes? No!'
    ]
  }
};

// 6: Light: Mirrors and Lenses
studyPacks[6] = {
  subject: 'Science',
  book: 'Curiosity · Class 8 (Ch. 10)',
  overview: 'Covers rectilinear propagation, laws of reflection, plane mirror image properties, spherical mirrors (concave & convex), lenses (convex & concave), real vs. virtual images, and refraction.',
  sections: [
    {
      h: '1. Laws of Reflection & Plane Mirrors',
      bullets: [
        'Light travels in straight lines in a uniform transparent medium (rectilinear propagation).',
        'Normal: Imaginary line drawn PERPENDICULAR (90°) to the mirror surface at the point of incidence.',
        'Law 1: Angle of incidence (∠i) = Angle of reflection (∠r). Both angles are ALWAYS measured from the NORMAL, not the mirror surface!',
        'Law 2: The incident ray, reflected ray, and the normal at the point of incidence all lie in the same plane.',
        'Plane Mirror Image (5 properties): (1) Virtual (cannot catch on screen), (2) Erect (upright), (3) Same size as object, (4) Same distance behind mirror as object is in front, (5) Laterally inverted (left ↔ right reversed, like AMBULANCE).'
      ]
    },
    {
      h: '2. Spherical Mirrors vs. Lenses — Quick Comparison',
      table: {
        headers: ['Optical Device', 'Shape / Action on Parallel Rays', 'Image Types & Daily Uses'],
        rows: [
          ['Concave Mirror', 'Curves inward; CONVERGING mirror', 'Real & inverted (far) OR virtual, erect & magnified (very close). Uses: dentist mirror, shaving mirror, torch reflectors.'],
          ['Convex Mirror', 'Bulges outward; DIVERGING mirror', 'ALWAYS virtual, erect & diminished with WIDE field of view. Uses: vehicle rear-view/side mirrors, road-turn mirrors.'],
          ['Convex Lens', 'Thicker at middle; CONVERGING lens', 'Real & inverted (beyond focus) OR virtual, erect & magnified (close). Uses: magnifying glass, camera, human eye.'],
          ['Concave Lens', 'Thinner at middle; DIVERGING lens', 'ALWAYS virtual, erect & diminished. Uses: peepholes, correcting nearsightedness (myopia).']
        ]
      }
    },
    {
      h: '3. Real vs. Virtual Images & Refraction',
      bullets: [
        'Real Image: Rays actually meet; ALWAYS inverted; CAN be projected onto a screen (e.g., cinema projector, distant object through convex lens).',
        'Virtual Image: Rays only appear to come from behind; ALWAYS erect; CANNOT be caught on a screen (e.g., plane mirror, convex mirror, magnifying glass held close).',
        'Refraction: Bending of light when it passes obliquely from one transparent medium to another (e.g., air ↔ water) because light speed changes. This makes a pencil in a glass of water look bent/broken.'
      ]
    }
  ],
  formulas: [
    'Law of Reflection: ∠i = ∠r  (measured from Normal!)',
    'Glancing Angle (with mirror) = 90° − ∠i',
    'Angle between Incident & Reflected Ray = ∠i + ∠r = 2∠i',
    'Plane Mirror: Object–Image Distance = 2 × (Object–Mirror Distance)'
  ],
  examples: [
    { q: 'An incident ray makes an angle of 35° with a plane mirror. Find ∠i, ∠r, and angle between incident and reflected rays.', a: 'Normal is at 90° to mirror, so ∠i = 90° − 35° = 55°. By law of reflection, ∠r = 55°. Angle between incident and reflected rays = 55° + 55° = 110°.' },
    { q: 'An object moves 30 cm closer to a stationary plane mirror. How does object–image separation change?', a: 'The image also moves 30 cm closer to the mirror, so the separation between object and image decreases by 30 + 30 = 60 cm.' }
  ],
  tips: [
    'READ CAREFULLY whether the given angle is with the NORMAL or with the MIRROR SURFACE!',
    'Don’t mix up mirrors and lenses: CONCAVE mirror converges, while CONVEX lens converges!',
    'Always put arrows on light rays in ray diagrams and draw the normal as a dashed perpendicular line.'
  ],
  rev: {
    tagline: '∠i = ∠r (From Normal!) • Mirrors Reflect • Lenses Refract!',
    core: [
      'Laws: (1) ∠i = ∠r (measured from NORMAL, not mirror!). (2) Incident, reflected & normal in 1 plane.',
      'Plane Mirror Image: Virtual, Erect, Same size, Same distance behind, Laterally inverted.',
      'CONCAVE Mirror = Converging (dentist, headlight, shaving) | CONVEX Mirror = Diverging, wide view (rear-view).',
      'CONVEX Lens (thick centre) = Converging (magnifying glass) | CONCAVE Lens (thin centre) = Diverging.',
      'Real Image = Inverted, CAN form on screen | Virtual Image = Erect, CANNOT form on screen.',
      'Refraction = light bends across media (pencil looks bent in water glass).'
    ],
    formulas: [
      '∠i = ∠r (from Normal)',
      '∠ with mirror = 90° − ∠i',
      'Between rays = 2 × ∠i',
      'Obj↔Img dist = 2 × Obj↔Mirror',
      'Move x closer ⇒ gap drops 2x'
    ],
    miniExample: 'Ex: Ray makes 30° with mirror ⇒ ∠i = 90−30 = 60° ⇒ ∠r = 60° ⇒ angle between rays = 120°. | Move 10 cm toward mirror ⇒ image gets 20 cm closer!',
    traps: [
      'Concave MIRROR converges, but Convex LENS converges — don’t swap!',
      'Never use angle with mirror directly as ∠i!',
      'Convex mirror & Concave lens ALWAYS give virtual, erect, diminished images.'
    ],
    recall: [
      'Virtual image on screen? No!',
      'Side mirror of car? Convex mirror',
      'Converging lens? Convex lens',
      'Left-right swap? Lateral inversion'
    ]
  }
};

// 7: World Geography
studyPacks[7] = {
  subject: 'Social Science',
  book: 'Exploring Society · Part 2 (Ch. 1)',
  overview: 'Examines Earth’s continents and oceans, maps and projection distortions, latitude and longitude, major landforms (mountains, plateaus, plains, deserts), weather vs. climate, and human-environment interaction.',
  sections: [
    {
      h: '1. Continents, Oceans & Map Basics',
      bullets: [
        'Seven Continents (largest to smallest by area): Asia, Africa, North America, South America, Antarctica, Europe, Australia.',
        'Five Oceans (largest to smallest): Pacific Ocean, Atlantic Ocean, Indian Ocean (named after India; drives Indian monsoons & vital trade routes), Southern Ocean, Arctic Ocean.',
        'Why flat maps distort Earth: Flattening a curved 3D globe onto a 2D paper inevitably distorts some combination of area, shape, distance, or direction.',
        'Latitude (parallels): Angular distance North/South of the Equator (0°); strongly affects climate zones. Longitude (meridians): Angular distance East/West of the Prime Meridian (0° Greenwich); determines local time.'
      ]
    },
    {
      h: '2. Major Landforms & Human Settlement',
      table: {
        headers: ['Landform', 'Key Features', 'Impact on Human Life'],
        rows: [
          ['Mountains', 'High elevation, steep slopes, cooler climate', 'Tourism, hydroelectricity, forests; harder transport & sparse population'],
          ['Plateaus', 'Elevated flat-topped tablelands', 'Rich in minerals & mining (e.g., Deccan, Chota Nagpur); livestock & cities'],
          ['Plains', 'Low, flat, fertile alluvial soil near rivers', 'Densely populated; intensive agriculture, easy roads/railways & industry'],
          ['Deserts', 'Very low rainfall, extreme temperatures', 'Sparse population; nomadic herding, oasis farming, solar energy']
        ]
      }
    },
    {
      h: '3. Weather vs. Climate & Environmental Challenges',
      bullets: [
        'Weather is the short-term (hour-to-hour / day-to-day) atmospheric state of a place; Climate is the long-term average weather pattern observed over ~30+ years.',
        'Altitude Effect: Higher elevation is generally cooler (temperature drops as altitude rises, even near the Equator).',
        'Key Landform Terms: Island (land surrounded by water on all sides); Peninsula (land surrounded by water on three sides, e.g., Peninsular India).',
        'Environmental Pressures: Deforestation, water scarcity, and pollution threaten biodiversity and climate stability; conservation, afforestation, and sustainable land use are essential.'
      ]
    }
  ],
  formulas: [
    '7 Continents: Asia > Africa > N. America > S. America > Antarctica > Europe > Australia',
    '5 Oceans: Pacific > Atlantic > Indian > Southern > Arctic',
    'Latitude = N/S of Equator (Climate)   |   Longitude = E/W of Prime Meridian (Time)',
    'Altitude ↑  ⇒  Temperature ↓'
  ],
  examples: [
    { q: 'Why are river plains among the most densely populated regions in the world?', a: 'River plains offer flat terrain for building houses and transport networks, fertile alluvial soil for high crop yields, and reliable freshwater for drinking, irrigation, and industry.' },
    { q: 'Explain why two places with similar rainfall can still have very different population densities.', a: 'Beyond rainfall, steep terrain/slope, soil fertility, accessibility, transport infrastructure, and job opportunities heavily influence where people choose to settle.' }
  ],
  tips: [
    'Never confuse Weather (short-term) with Climate (long-term average)—examiners test this frequently.',
    'When answering settlement questions, cite at least 3 concrete factors: water, flat fertile land, and transport/economic access.',
    'Always mention map distortion when comparing a globe with a flat world map.'
  ],
  rev: {
    tagline: 'Continents • Oceans • Landforms • Climate = How Earth Shapes Life!',
    core: [
      '7 Continents (big→small): Asia, Africa, N.America, S.America, Antarctica, Europe, Australia.',
      '5 Oceans: Pacific (largest), Atlantic, Indian (monsoons & trade), Southern, Arctic.',
      'Flat maps ALWAYS distort area, shape, distance or direction (globe is accurate!).',
      'Latitude (N/S of Equator) → Climate zones | Longitude (E/W of Prime Meridian) → Time.',
      'Plains = fertile + flat + dense pop | Mountains = cool + steep + sparse | Plateaus = minerals.',
      'Weather = short-term (today) vs Climate = long-term average (30+ yrs).'
    ],
    formulas: [
      'Altitude ↑ ⇒ Temp ↓',
      'Island = water on 4 sides',
      'Peninsula = water on 3 sides',
      'Equator = 0° Latitude',
      'Prime Meridian = 0° Longitude'
    ],
    miniExample: 'Indian vs Pacific Ocean: Indian Ocean drives India’s monsoons & East-West sea trade; Pacific is the largest ocean shaping global rainfall & trade.',
    traps: [
      'Do NOT swap Latitude (horizontal lines, N/S) & Longitude (vertical lines, E/W)!',
      'Weather ≠ Climate — "rainy today" is weather, "monsoon region" is climate.',
      'High rainfall alone doesn’t mean dense population if slope/soil is poor.'
    ],
    recall: [
      'Smallest continent? Australia',
      'Largest ocean? Pacific',
      'Elevated flat land? Plateau',
      'Why settle near rivers? Water, soil, transport'
    ]
  }
};

// 8: India's Long Road to Independence
studyPacks[8] = {
  subject: 'Social Science',
  book: 'Exploring Society · Part 2 (Ch. 2)',
  overview: 'Traces India’s freedom struggle against British colonial rule from early political awakening (1885) through Swadeshi (1905), Non-Cooperation, Civil Disobedience (1930), Quit India (1942), and Independence (15 August 1947).',
  sections: [
    {
      h: '1. Colonial Rule & Rise of Nationalism',
      bullets: [
        'Colonialism meant economic exploitation, heavy taxes, deindustrialisation of Indian crafts, and denial of political self-rule (Swaraj).',
        'Shared grievances, railways, print media, and national associations united diverse regions, languages, and social groups against colonial rule.',
        '1885 — Founding of the Indian National Congress (INC): Created an all-India platform to voice Indian demands and build constitutional & mass political action.'
      ]
    },
    {
      h: '2. Major Milestones & Mass Movements Timeline',
      table: {
        headers: ['Year', 'Movement / Event', 'Method & Significance'],
        rows: [
          ['1885', 'Indian National Congress founded', 'Organised national political representation across India.'],
          ['1905', 'Partition of Bengal → Swadeshi & Boycott', 'Promoted Indian-made goods (Swadeshi) and boycotted British goods & institutions for economic self-reliance.'],
          ['1920–22', 'Non-Cooperation Movement', 'Peaceful withdrawal of cooperation from British courts, schools, titles, and foreign cloth.'],
          ['1930', 'Civil Disobedience & Dandi Salt March', 'Mahatma Gandhi marched to Dandi to make salt, peacefully breaking the unjust colonial salt monopoly law.'],
          ['1942', 'Quit India Movement', 'Mass demand ("Do or Die") for immediate end to British colonial rule across the country.'],
          ['15 Aug 1947', 'Independence of India', 'End of colonial rule; pledge to build a democratic, just, and united nation.']
        ]
      }
    },
    {
      h: '3. Comparing Resistance Methods & Constitutional Values Today',
      bullets: [
        'Boycott vs. Non-Cooperation vs. Civil Disobedience: Boycott rejects specific foreign goods/institutions; Non-Cooperation refuses to participate in colonial administration; Civil Disobedience goes further by deliberately, peacefully breaking unjust colonial laws.',
        'Leaders shared the goal of self-rule (Swaraj) though they differed on tactics (moderates, assertive nationalists, revolutionaries, Gandhian satyagraha).',
        'Upholding Independence Today: Citizens honour the freedom struggle by respecting constitutional rights & duties, rejecting discrimination, protecting unity, and contributing peacefully to society.'
      ]
    }
  ],
  formulas: [
    'Chronology Anchor: 1885 (INC) → 1905 (Bengal Partition/Swadeshi) → 1920 (Non-Cooperation) → 1930 (Dandi March) → 1942 (Quit India) → 15 Aug 1947 (Independence)',
    'Swadeshi = Own country’s goods   |   Swaraj = Self-rule'
  ],
  examples: [
    { q: 'Distinguish between Boycott and Civil Disobedience as methods of resistance.', a: 'Boycott aimed to weaken colonial authority economically and socially by refusing foreign goods, schools, and offices. Civil Disobedience actively and peacefully broke specific unjust laws (such as making salt at Dandi in 1930) while accepting arrest.' },
    { q: 'How did diverse regions and groups unite during India’s freedom struggle?', a: 'Common economic hardship under colonial rule, expanding newspapers and communications, mass movements led by national organisations, and shared symbols like khadi and salt united Indians across regions.' }
  ],
  tips: [
    'Always structure history answers as: Cause → Method/Action → Impact/Significance.',
    'Memorise the exact 6-year timeline (1885, 1905, 1920, 1930, 1942, 1947) for quick 1-mark and 3-mark accuracy.',
    'Do not mix up Non-Cooperation (withdrawing support) with Civil Disobedience (openly breaking unjust laws).'
  ],
  rev: {
    tagline: '1885 → 1905 → 1920 → 1930 → 1942 → 1947: Road to Swaraj!',
    core: [
      'Colonialism = foreign rule + economic drain + no self-rule → sparked unity across India.',
      '1885: INC founded — first all-India political platform.',
      '1905: Bengal Partition → Swadeshi (buy Indian) + Boycott (reject British goods).',
      '1920: Non-Cooperation — peaceful withdrawal from British schools, courts, titles.',
      '1930: Civil Disobedience & Dandi March — peacefully broke unjust colonial Salt Law.',
      '1942: Quit India ("Do or Die") → 15 Aug 1947: Independence & pledge to serve India.'
    ],
    formulas: [
      '1885 = INC Founded',
      '1905 = Bengal Partition & Swadeshi',
      '1920 = Non-Cooperation',
      '1930 = Dandi Salt March',
      '1942 = Quit India',
      '15 Aug 1947 = Independence!'
    ],
    miniExample: 'Compare: Boycott = refuse British goods/schools | Non-Cooperation = stop helping colonial rule | Civil Disobedience = openly & peacefully BREAK unjust laws (like Salt Law)!',
    traps: [
      'Dandi March = 1930 (Civil Disobedience), NOT Non-Cooperation!',
      'Quit India = 1942, NOT 1947!',
      'Freedom leaders shared Swaraj goal even when they differed on methods.'
    ],
    recall: [
      'Swadeshi means? Promote Indian goods',
      'Law broken at Dandi? Salt Law',
      'Self-rule term? Swaraj',
      'How uphold freedom today? Duties & equality'
    ]
  }
};

// 9: Role of the Judiciary
studyPacks[9] = {
  subject: 'Social Science',
  book: 'Exploring Society · Part 2 (Ch. 4)',
  overview: 'Explains the functions of courts, India’s three-tier integrated judicial hierarchy, independence of the judiciary, rule of law, appeals, judicial review, access to justice, and reducing case backlogs.',
  sections: [
    {
      h: '1. Core Functions of the Judiciary',
      bullets: [
        'Dispute Resolution: Settles conflicts fairly between citizens, between citizens and government, between states, or between Centre and states.',
        'Interpreting Laws & Judicial Review: Clarifies what laws mean and checks whether any law or government action violates the Constitution.',
        'Protecting Fundamental Rights: Citizens can approach High Courts or the Supreme Court directly if their constitutional rights are violated.',
        'Rule of Law: Everyone—rich or poor, citizen or government official—is equally subject to the same law.'
      ]
    },
    {
      h: '2. Three-Tier Integrated Court Structure in India',
      table: {
        headers: ['Court Level', 'Jurisdiction', 'Key Role'],
        rows: [
          ['Supreme Court of India', 'Apex (Highest) court of the entire country (New Delhi)', 'Final court of appeal; guardian of the Constitution; decisions bind all courts in India.'],
          ['High Courts', 'Highest court at the State / UT level', 'Hears appeals from lower courts; enforces Fundamental Rights within the state.'],
          ['Subordinate / District Courts', 'District & local level (Civil & Criminal courts)', 'First point of contact for most ordinary citizens’ cases.']
        ]
      }
    },
    {
      h: '3. Judicial Independence, Appeals & Pending Cases',
      bullets: [
        'Judicial Independence: Judges must decide cases strictly by law and evidence, free from political, financial, or outside pressure (separation of powers protects this).',
        'Note: Independence does NOT mean judges are above the law—judges remain bound by the Constitution and legal accountability.',
        'Appellate System: If a party believes a lower court’s judgment is unfair or mistaken, they can file an APPEAL to a higher court to review the decision.',
        'Access to Justice & Reducing Delays: Millions of pending cases slow justice ("justice delayed is justice denied"). Practical fixes include filling judge vacancies, digital e-filing, better court infrastructure, free legal aid for the poor, and Alternative Dispute Resolution (Lok Adalats / mediation).'
      ]
    }
  ],
  formulas: [
    'Hierarchy: Subordinate / District Courts  →  High Courts  →  Supreme Court of India',
    'Rule of Law = No one is above the law',
    'Judicial Review = Courts checking if a law follows the Constitution'
  ],
  examples: [
    { q: 'Why is an independent judiciary essential in a democracy?', a: 'Without independence, powerful officials or politicians could pressure courts to ignore constitutional rights. Independence ensures impartial verdicts based strictly on law and evidence.' },
    { q: 'Suggest practical steps to reduce pending cases in Indian courts.', a: 'Increase judge strength and court infrastructure, expand digital e-filing and virtual hearings, streamline scheduling, provide legal aid, and settle suitable disputes through Lok Adalats and mediation.' }
  ],
  tips: [
    'Always mention ALL THREE tiers in exact order: Supreme Court → High Courts → Subordinate Courts.',
    'Distinguish Judicial Review (testing constitutionality of laws) from Appeal (challenging a lower court’s verdict).',
    'Connect "Access to Justice" to why free legal aid and timely trials matter for ordinary citizens.'
  ],
  rev: {
    tagline: 'Interpret Law • Settle Disputes • Protect Rights — Independent & Fair!',
    core: [
      '3 Main Jobs: (1) Resolve disputes (2) Interpret laws & Judicial Review (3) Protect Fundamental Rights.',
      'Integrated 3-Tier Pyramid: Supreme Court (Apex) → High Courts (State) → Subordinate/District Courts.',
      'Rule of Law: EVERY citizen & official is equal before law (no one above law).',
      'Judicial Independence: Judges decide freely on evidence & law, free from govt/outside pressure.',
      'Appeal: Request a higher court to review a lower court’s judgment.',
      'Pending Cases Fix: More judges, e-filing, Lok Adalats/mediation, legal aid, better infrastructure.'
    ],
    formulas: [
      'Top: Supreme Court of India',
      'Mid: State High Courts',
      'Base: Subordinate / District Courts',
      'Judicial Review = Check vs Constitution',
      'Impartiality = No bias or favour'
    ],
    miniExample: 'Mock-court rule: In an unequal-pay or polluted-river case → check evidence + applicable law → order fair remedy (equal pay / clean water & pollution control)!',
    traps: [
      'Judicial Independence ≠ freedom from legal accountability! Judges follow the Constitution.',
      'Don’t confuse Appeal (lower→higher court review) with Judicial Review (law vs Constitution).',
      'High Court is highest at STATE level; Supreme Court is highest in INDIA.'
    ],
    recall: [
      'Highest court of India? Supreme Court',
      'Define appeal? Higher court review request',
      'Who protects Fundamental Rights? Judiciary',
      'Why delays hurt? Limits access to justice'
    ]
  }
};

// 10: Dynamics of Population
studyPacks[10] = {
  subject: 'Social Science',
  book: 'Exploring Society · Part 2 (Ch. 6)',
  overview: 'Studies demography, census, population distribution and density, components of population change (births, deaths, migration), age structure, demographic dividend, and ageing populations (India vs. Japan).',
  sections: [
    {
      h: '1. Demography, Census & Population Density',
      bullets: [
        'Demography is the scientific study of human population—its size, distribution, density, age/sex composition, and changes over time.',
        'Census: Official, periodic count of a country’s entire population and socio-economic data (used by governments to plan schools, hospitals, roads, and welfare schemes).',
        'Population Density = Total Population ÷ Total Land Area (measured in people per km²).',
        'Factors affecting distribution: Physical (fertile plains, water availability, mild climate) and Human (jobs, industry, education, transport, safety).'
      ]
    },
    {
      h: '2. How Population Changes: Births, Deaths & Migration',
      bullets: [
        'Birth Rate: Live births per 1,000 people per year. Death Rate: Deaths per 1,000 people per year.',
        'Natural Increase (Natural Change) = Births − Deaths.',
        'Migration: Movement of people across regions. Immigration = moving INTO a place; Emigration = moving OUT of a place. Net Migration = Immigration − Emigration.',
        'Total Population Change = Natural Change + Net Migration = (Births − Deaths) + (Immigration − Emigration).'
      ]
    },
    {
      h: '3. Age Structure, Demographic Dividend & Rapid Growth vs. Decline',
      table: {
        headers: ['Concept / Pattern', 'Meaning', 'Opportunities & Challenges'],
        rows: [
          ['Age Structure', 'Share of children (0–14), working-age (15–59/64), and elderly (60+/65+)', 'Shows dependency ratio and future demand for schools vs. healthcare/pensions.'],
          ['Demographic Dividend', 'Economic boost possible when a large share of population is working-age (e.g., India)', 'Realised ONLY with strong investments in education, health, skills, and jobs!'],
          ['Rapid Growth', 'High births + falling deaths', 'Puts heavy pressure on housing, clean water, schools, jobs, and environment.'],
          ['Sustained Low Fertility / Ageing', 'Very low birth rate + long life expectancy (e.g., Japan)', 'Shrinking workforce, labour shortages, rising elderly care & pension costs.']
        ]
      }
    }
  ],
  formulas: [
    'Population Density = Total Population ÷ Land Area (people/km²)',
    'Natural Change = Births − Deaths',
    'Net Migration = Immigration − Emigration',
    'Total Population Change = (Births − Deaths) + Net Migration',
    'Birth / Death Rate (per 1,000) = (Events ÷ Total Population) × 1,000'
  ],
  examples: [
    { q: 'Town A has 8,000 people in 20 km²; Town B has 12,000 people in 40 km². Which is denser and by how much?', a: 'Density of A = 8000 / 20 = 400 people/km². Density of B = 12000 / 40 = 300 people/km². Town A is denser by 100 people/km².' },
    { q: 'How can a country actually realise its demographic dividend?', a: 'A large working-age population is only a potential. To turn it into real economic growth, the country must invest in quality education, healthcare, vocational skills, and decent employment.' }
  ],
  tips: [
    'Always remember: Demographic Dividend is NOT automatic—mention education, health, skills, and jobs!',
    'Don’t confuse Immigration (INto a country) with Emigration (EXit from a country) — remember I = In, E = Exit.',
    'Always write "people/km²" as the unit for population density.'
  ],
  rev: {
    tagline: 'Density • Births/Deaths • Migration • Age Structure = Demography!',
    core: [
      'Demography = study of population size, density, age structure & change.',
      'Census = official population count → helps govt plan schools, hospitals & jobs.',
      '3 Drivers of Change: Births (+), Deaths (−), Migration (In − Out).',
      'Age Structure: Children (0–14) | Working-age (15–64) | Elderly (65+).',
      'Demographic Dividend (e.g. India): growth potential from large working-age group — needs Health + Education + Skills + Jobs!',
      'Rapid Growth = pressure on services & jobs | Low Fertility/Ageing (e.g. Japan) = labour shortage + high elderly care/pensions.'
    ],
    formulas: [
      'Density = Pop ÷ Area (people/km²)',
      'Natural Change = Births − Deaths',
      'Net Migration = Immig − Emig',
      'Total Δ = (B − D) + Net Mig',
      'Rate/1000 = (Events/Pop)×1000'
    ],
    miniExample: 'Ex: 10,000 people in 50 km² ⇒ Density = 200 people/km². | Births 500, Deaths 200, Net Mig −50 ⇒ Total change = +250 people.',
    traps: [
      'Immigration = IN (I→In) | Emigration = EXIT (E→Exit) — never swap!',
      'Demographic dividend is a POTENTIAL, NOT guaranteed without jobs & skills.',
      'Compare India (younger, growing workforce) vs Japan (low fertility, ageing).'
    ],
    recall: [
      'Official population count? Census',
      '6000 people in 30 km²? 200/km²',
      'Births minus deaths? Natural increase',
      'Why ageing tough? Care & pension load'
    ]
  }
};

// 11: Spectacular Wonders
studyPacks[11] = {
  subject: 'English',
  book: 'Poorvi · Class 8',
  overview: 'A descriptive nonfiction lesson showcasing India’s extraordinary natural wonders (such as Lonar Crater Lake and other rare geological/ecological marvels), highlighting factual precision, vivid imagery, and conservation.',
  sections: [
    {
      h: '1. Chapter Theme & Core Message',
      bullets: [
        'Celebrates the astonishing natural diversity and rare geological/ecological wonders found across India.',
        'Highlights marvels like Lonar Crater Lake (Maharashtra)—unusual for its meteor-impact crater origin and unique alkaline/saline water chemistry.',
        'Encourages scientific curiosity, wonder, and active conservation of fragile natural heritage through responsible tourism.'
      ]
    },
    {
      h: '2. Writer’s Craft & Language Techniques',
      bullets: [
        'Introductory Questions: Opening with intriguing questions hooks the reader immediately and sparks curiosity.',
        'Facts + Imagery Balance: Precise geographical locations, origins, and measurements build factual accuracy, while sensory adjectives and vivid imagery help readers picture each place.',
        'Clear Nonfiction Structure: Organised cleanly by (1) Name & Location → (2) Distinctive Physical Features → (3) Scientific/Cultural Significance & Conservation.'
      ]
    },
    {
      h: '3. Conservation & Responsible Tourism',
      bullets: [
        'Why conserve natural wonders? Many rare landforms and ecosystems took thousands/millions of years to form and cannot be replaced once damaged.',
        'Responsible Tourism Practices: Carry back waste (no littering/plastic), respect local wildlife and signs, avoid damaging rock formations/water bodies, and support local communities.'
      ]
    }
  ],
  formulas: [
    'Descriptive Nonfiction Formula: Hook/Topic Sentence → Exact Location & Fact → Sensory Imagery → Significance/Conservation',
    'Key Devices: Vivid Adjectives • Sensory Imagery • Rhetorical Questions • Factual Comparison'
  ],
  examples: [
    { q: 'What makes Lonar Crater Lake unusual, and why should visitors protect it?', a: 'Lonar Crater Lake is rare because it was formed by a meteorite impact in basaltic rock and possesses unusual alkaline-saline water chemistry supporting unique microorganisms. Visitors must avoid polluting or disturbing its fragile ecosystem so this geological heritage survives.' },
    { q: 'How do facts and imagery serve different roles in descriptive writing?', a: 'Precise facts establish credibility and accurate information (where it is and how it formed), while sensory imagery appeals to sight, sound, and feel so the reader vividly experiences the wonder.' }
  ],
  tips: [
    'In exam answers, NEVER write vague praise like "it is very nice and beautiful"—use exact location names, origins, and sensory details.',
    'When asked about the writer’s purpose, mention BOTH sparking curiosity AND inspiring appreciation/conservation of nature.'
  ],
  rev: {
    tagline: 'Facts + Vivid Imagery + Conservation = Spectacular Nonfiction!',
    core: [
      'Genre: Descriptive Nonfiction — showcases India’s rare natural wonders.',
      'Spotlight: Lonar Crater Lake — meteorite impact crater + rare alkaline/saline water chemistry.',
      'Writer’s Purpose: Spark curiosity, celebrate natural diversity & inspire conservation.',
      'Introductory questions hook readers; vivid adjectives & imagery paint mental pictures.',
      'Facts = accuracy & evidence | Imagery = appeals to senses & creates wonder.',
      'Responsible Tourism: Zero litter/plastic, protect fragile habitats, follow local rules.'
    ],
    formulas: [
      'Organise Description:',
      '1. Name & Exact Location',
      '2. Unique Features (Facts + Imagery)',
      '3. Origin / Why Rare',
      '4. Conservation & Significance'
    ],
    miniExample: 'Model Answer Tip: State fact ("formed by meteor impact") + effect ("draws curiosity") + action ("avoid waste & damage to preserve ecosystem").',
    traps: [
      'Avoid vague words ("good/nice") — use concrete descriptive adjectives!',
      'Always separate verifiable FACT from personal OPINION/IMPRESSION.',
      'Connect headings to how they guide readers through nonfiction.'
    ],
    recall: [
      'What is imagery? Sensory language',
      'Why conserve? Protect irreplaceable heritage',
      'Purpose of adjectives? Describe nouns',
      'Summary = concise main ideas'
    ]
  }
};

// 12: The Cherry Tree
studyPacks[12] = {
  subject: 'English',
  book: 'Poorvi · Class 8 (Ruskin Bond)',
  overview: 'Ruskin Bond’s heartwarming story of six-year-old Rakesh planting a cherry seed with his grandfather’s guidance—exploring patience, resilience, responsibility, and the deep bond between humans and nature.',
  sections: [
    {
      h: '1. Story Summary & Plot Progression',
      bullets: [
        'Beginning: Six-year-old Rakesh buys sour-sweet cherries on his way home from Mussoorie bazaar and, on Grandfather’s advice ("Nothing is lucky if you put it away—put it to some use"), plants the seed in the garden.',
        'Growth & Setbacks: A tiny cherry twig sprouts next spring. It survives fierce challenges—a goat eats all its leaves, a grass-cutter’s scythe slices it in two, and monsoon caterpillars nibble it—yet it stubbornly regrows.',
        'Climax & Resolution: After four years, the tree grows taller than Rakesh, bursts into pale pink blossoms, and bears cherries for birds and Rakesh alike. Lying beneath its shade, Rakesh touches the bark and wonders, "Is this what it feels to be God?"'
      ]
    },
    {
      h: '2. Characters & Relationship',
      bullets: [
        'Rakesh (Protagonist): Curious, patient, observant, and caring. Learns responsibility by tending the plant through seasons instead of giving up after setbacks.',
        'Grandfather: Wise, gentle mentor who teaches through experience rather than lectures. Shares stories and encourages Rakesh’s love for nature.',
        'Their Bond: Built on shared quiet moments, encouragement, and watching living things grow together.'
      ]
    },
    {
      h: '3. Themes & Symbolism',
      bullets: [
        'Patience & Perseverance: Meaningful growth takes time and survives hardships.',
        'Symbolism of the Cherry Tree: Represents hope, resilience, nurturing care, and the quiet miracle of life.',
        '"What it feels to be God": Expresses pure awe and wonder—not arrogance—at helping nurture a living tree from a tiny seed into a shelter for birds, bees, and shade.'
      ]
    }
  ],
  formulas: [
    'Author: Ruskin Bond   |   Setting: Himalayan foothills (Mussoorie)',
    'Protagonist: Rakesh   |   Mentor: Grandfather',
    'Core Themes: Patience • Resilience • Care for Nature • Intergenerational Bond'
  ],
  examples: [
    { q: 'Why does Rakesh ask, "Is this what it feels to be God?" at the end of the story?', a: 'Rakesh feels deep awe and joy upon realizing that a single seed he planted and cared for has grown into a flourishing tree providing blossoms, fruit, shade, and a home for birds. It reflects wonder at creating and sustaining life.' },
    { q: 'How do the setbacks faced by the cherry tree strengthen the story’s theme?', a: 'Being eaten by a goat and cut by a scythe test the tree’s survival and Rakesh’s patience; its steady regrowth proves that resilience and persistent care overcome obstacles.' }
  ],
  tips: [
    'Always support character sketches with specific story events (e.g., encircling the sapling with pebbles to protect it).',
    'Never misinterpret Rakesh’s closing question as pride—explain it as humble wonder at nurturing life.'
  ],
  rev: {
    tagline: 'One Tiny Seed + Years of Patience = Wonder of Growing Life!',
    core: [
      'Author: Ruskin Bond | Characters: Rakesh (6→10 yrs) & wise Grandfather.',
      'Grandfather’s Lesson: "Nothing is lucky if you put it away; put it to use" → plant the seed!',
      'Setbacks Survived: (1) Goat eats leaves (2) Scythe cuts stem in two (3) Caterpillars & harsh seasons.',
      'Resolution: After 4 years → pink blossoms, cherries, birds, bees & cool shade!',
      'Tree Symbolism: Hope, resilience, patience & silent miracle of nature.',
      '"Feels to be God?" = Pure awe & wonder at nurturing a living tree (NOT pride!).'
    ],
    formulas: [
      'Plot Arc:',
      'Plant Seed → Sprouts → Obstacles',
      '→ Persistent Care → Full Tree!',
      'Themes: Patience + Care + Resilience',
      'Bond: Mentor Grandfather & Rakesh'
    ],
    miniExample: 'Exam 3-Marker: State theme (Patience & Care) + cite 2 setbacks (goat & grass-cutter’s scythe) + link to ending (Rakesh cherishes the single tree he helped grow).',
    traps: [
      'Quote actions as evidence in character sketches (pebbles around sapling, watering).',
      'Don’t confuse Plot (sequence of events) with Theme (central lesson/idea).',
      'Rakesh’s closing line expresses AWE, not arrogance!'
    ],
    recall: [
      'Who encourages Rakesh? Grandfather',
      'Tree symbolises? Growth & hope',
      'Protagonist = central character',
      'Main lesson? Patience & persistent care'
    ]
  }
};

// 13: Harvest Hymn
studyPacks[13] = {
  subject: 'English',
  book: 'Poorvi · Class 8 (Sarojini Naidu)',
  overview: 'Sarojini Naidu’s lyrical choral poem celebrating the Indian harvest through collective voices (men, women, and all together) offering praise, music, and gratitude to divine forces of nature.',
  sections: [
    {
      h: '1. Poet, Form & Structure',
      bullets: [
        'Poet: Sarojini Naidu ("Nightingale of India").',
        'Form: A HYMN—a formal song of praise, devotion, and thanksgiving.',
        'Choral / Collective Structure: Sung by Men’s Voices, Women’s Voices, and All Voices together, creating a festive community celebration rather than a lone individual voice.'
      ]
    },
    {
      h: '2. Central Ideas & Voices in the Poem',
      bullets: [
        'Gratitude to Nature’s Forces: Praises Surya (the Sun/light), Varuna (rain/water), Prithvi (Mother Earth), and the Supreme Creator whose gifts make crops ripen.',
        'Human Effort + Divine Blessing: The community offers the fruits of its hard labour ("tribute") as grateful recognition that harvest comes from both human toil and nature’s generosity.',
        'Joyful Community Spirit: Music (cymbals, flutes, drums), garlands, and shared singing bind the entire village together in harmony.'
      ]
    },
    {
      h: '3. Poetic Devices to Identify in Exams',
      table: {
        headers: ['Poetic Device', 'Meaning', 'Effect in "Harvest Hymn"'],
        rows: [
          ['Imagery', 'Words appealing to sight, sound, touch', 'Brings golden grain, bright sunlight, and festive music vividly alive.'],
          ['Personification', 'Giving human traits to nature/forces', 'Addresses Earth, Sun, and Rain as generous, nurturing beings.'],
          ['Repetition & Refrain', 'Repeating lines or invocatory phrases', 'Creates musical rhythm like a real temple/village hymn.'],
          ['Alliteration', 'Repeating starting consonant sounds', 'Enhances lyrical, song-like flow.'],
          ['Tone', 'Poet’s/speakers’ attitude', 'Reverent, joyful, celebratory, and deeply grateful.']
        ]
      }
    }
  ],
  formulas: [
    'Poet: Sarojini Naidu   |   Genre: Choral Hymn (Song of Praise)',
    'Voices: Men’s Voices + Women’s Voices + All Voices (Community Unity)',
    'Core Theme: Gratitude for Harvest = Divine Gifts of Nature + Human Labour'
  ],
  examples: [
    { q: 'Why does the poem take the form of a hymn sung by collective voices?', a: 'A hymn expresses sacred gratitude and praise, while collective voices (men, women, and all together) show that farming and harvest belong to the entire community, uniting everyone in shared joy and thanksgiving.' },
    { q: 'How does Sarojini Naidu build a celebratory harvest atmosphere?', a: 'Through vivid sensory imagery of abundant grain, musical instruments, rhythmic refrains, and united voices praising the Sun, Rain, and Earth.' }
  ],
  tips: [
    'When asked about a poetic device, ALWAYS do 2 steps: (1) NAME the device + (2) EXPLAIN its effect—don’t just paraphrase the line!',
    'Spell "Sarojini Naidu" and "Hymn" accurately for easy full marks.'
  ],
  rev: {
    tagline: 'Choral Song of Praise: Nature’s Blessings + Human Labour = Harvest!',
    core: [
      'Poet: Sarojini Naidu | Form: HYMN (song of praise & thanksgiving).',
      'Speakers: Men’s Voices, Women’s Voices & All Voices → celebrates community unity!',
      'Praises nature’s forces: Sun (light/warmth), Rain (water), Mother Earth (fertility) & Creator.',
      'Labour as Tribute: Harvest succeeds through BOTH hard human toil AND divine gifts of nature.',
      'Atmosphere: Joyful, reverent, musical (garlands, instruments, abundant crops).',
      'Poetic Devices: Imagery (senses), Personification (nature as givers), Repetition/Refrain (hymn rhythm), Alliteration.'
    ],
    formulas: [
      'Hymn = Song of Praise',
      'Tone = Grateful & Celebratory',
      'Metaphor = Direct comparison',
      'Simile = Uses "like" or "as"',
      'Device Q = Name + Effect!'
    ],
    miniExample: 'Exam Tip: Why collective singing? Because sowing, reaping, and enjoying harvest unite the whole village in shared gratitude and celebration.',
    traps: [
      'Never just summarise lines when asked for a poetic device—state the device + its effect!',
      'Don’t confuse Simile (like/as) with Metaphor (implicit comparison).',
      'Focus on BOTH human effort AND nature’s blessings.'
    ],
    recall: [
      'Poet of Harvest Hymn? Sarojini Naidu',
      'Define hymn? Song of praise',
      'Human traits to nature? Personification',
      'Group of lines in poem? Stanza'
    ]
  }
};

// 14: Waiting for the Rain
studyPacks[14] = {
  subject: 'English',
  book: 'Poorvi · Class 8',
  overview: 'A sensitive story about Velu, a hardworking farmer enduring a severe drought, highlighting farmers’ dependence on monsoon rainfall, why farmland needs rest just like people, and sustainable living.',
  sections: [
    {
      h: '1. Story Overview & Setting',
      bullets: [
        'Setting: Parched, drought-hit rural farmland under scorching skies where delayed monsoon rains create deep anxiety and uncertainty.',
        'Conflict: Velu has worked tirelessly on his land season after season, yet the rains fail to arrive, leaving his fields dry and unploughed.',
        'Turning Point / Resolution: Through his encounter with a wise elderly woman, Velu realizes a profound truth—the earth itself has worked nonstop and needs a season of REST to recover its strength, just as hardworking people do.'
      ]
    },
    {
      h: '2. Character of Velu & Key Insights',
      bullets: [
        'Velu: Hardworking, determined, practical, and deeply connected to his land. Instead of remaining bitter or passive, he seeks answers, listens humbly, and gains wisdom.',
        'Farmland Needs Rest (Sustainable Agriculture): Continuous intensive cropping drains soil nutrients and moisture. Periodic rest (fallowing/recovery) restores soil fertility and long-term ecosystem health.',
        'Human Dependence on Nature: Reminds readers that modern life still depends fundamentally on farmers, soil health, and timely rainfall.'
      ]
    },
    {
      h: '3. Literary Elements for Exams',
      bullets: [
        'Setting Creates Suspense: Endless cloudless skies and cracked soil build emotional tension and high stakes around every character’s choices.',
        'Dialogue Reveals Perspective: Conversations turn Velu’s frustration into empathy for the tired earth.',
        'Justifying a Theme: Always link the theme (patience, sustainable care for land, humility before nature) to specific events and character actions.'
      ]
    }
  ],
  formulas: [
    'Central Character: Velu (determined, observant farmer)',
    'Core Conflict: Severe drought & delayed monsoon threatening livelihood',
    'Core Message: Land needs rest like people → Sustainable care protects long-term fertility'
  ],
  examples: [
    { q: 'Support the idea that farmland needs rest, just like people do.', a: 'Just as overworked humans grow exhausted and fall ill without rest, continuously farmed soil loses nutrients and structure. Allowing land periodic recovery preserves fertility and ensures healthy harvests in future seasons.' },
    { q: 'What can we infer about Velu’s character from his response to the drought?', a: 'Velu is hardworking, practical, and reflective—rather than giving up in despair, he actively seeks explanations for the delayed rains and learns a lasting lesson about respecting nature’s rhythms.' }
  ],
  tips: [
    'Connect the story’s drought setting directly to agricultural dependence and uncertainty.',
    'Link "rest for the soil" to real-world sustainable farming when answering higher-order (Think & Reflect) questions.'
  ],
  rev: {
    tagline: 'Drought • Velu’s Determination • Even the Earth Needs Rest!',
    core: [
      'Protagonist: Velu — dedicated, practical, reflective farmer facing harsh drought.',
      'Setting: Dry, cracked fields waiting anxiously for delayed monsoon → builds suspense & high stakes.',
      'Central Conflict: Crops depend on rain; delayed monsoon brings crop stress & uncertainty.',
      'Big Realisation: Like tired humans, overworked farmland needs REST to restore soil fertility!',
      'Theme: Humility before nature, patience in hardship & sustainable care for farmland.',
      'Answer Rule: Always support interpretations with Velu’s actions & story events.'
    ],
    formulas: [
      'Setting = Time + Place',
      'Plot = Connected sequence of events',
      'Conflict = Drought vs Livelihood',
      'Resolution = Acceptance & wisdom',
      'Soil Rest ⇒ Sustainable Farming!'
    ],
    miniExample: 'Think & Reflect Link: Rested soil regains nutrients & moisture → prevents long-term land exhaustion → supports sustainable living for farmers & society.',
    traps: [
      'Don’t write generic essays about rain—tie answers to VELU and farmland needing rest!',
      'Distinguish Narrator (storyteller voice) from Dialogue (character speech).',
      'Connect setting directly to why characters feel uncertainty.'
    ],
    recall: [
      'Why rain vital? Supports crop growth',
      'Delayed rain causes? Crop stress & uncertainty',
      'Suspense = uncertainty about outcome',
      'Theme = central idea of story'
    ]
  }
};

// 15: मत बाँधो (Hindi)
studyPacks[15] = {
  subject: 'Hindi',
  book: 'मल्हार · कक्षा 8 (कविता)',
  overview: 'यह कविता कल्पना, सपनों, सृजनशीलता और विचारों की स्वतंत्रता का संदेश देती है। सुगंध, बीज और सपनों जैसे प्रतीकों के माध्यम से कवयित्री बताती हैं कि बंधनों से मुक्त कल्पना ही नए विचारों और जीवन के विकास की प्रेरणा बनती है।',
  sections: [
    {
      h: '1. कविता का केंद्रीय भाव व संदेश',
      bullets: [
        'मुख्य विचार: मनुष्य के सपनों, कल्पना और सृजनशील सोच को संकीर्ण बंधनों में नहीं बाँधना चाहिए।',
        'प्रतीकों का महत्व: "सुगंध" (विचारों का सहज विस्तार), "बीज" (नव-निर्माण व संभावना) और "सपने" (उज्ज्वल भविष्य की आकांक्षा) कविता के सजीव प्रतीक हैं।',
        'शीर्षक की सार्थकता: "मत बाँधो" सीधा और प्रभावशाली आग्रह है जो कविता के पूरे भाव—स्वतंत्रता और मुक्त उड़ान—को एक साथ प्रकट करता है।'
      ]
    },
    {
      h: '2. काव्य-सौंदर्य व प्रमुख व्याकरण बिंदु',
      table: {
        headers: ['तत्व', 'अर्थ / पहचान', 'परीक्षा में कैसे लिखें'],
        rows: [
          ['भावार्थ', 'कविता की पंक्तियों का सरल और स्पष्ट अर्थ', 'पहले प्रसंग बताएँ, फिर सरल हिंदी में भाव लिखें।'],
          ['प्रतीक (Symbol)', 'किसी गहरे विचार का संकेत देने वाला शब्द', 'सुगंध/बीज/सपनों का सीधा अर्थ व छिपा भाव दोनों लिखें।'],
          ['उपमा अलंकार', 'समानता के आधार पर तुलना (सा, से, सी, सम)', 'उदाहरण के साथ तुलना स्पष्ट करें।'],
          ['रूपक अलंकार', 'एक वस्तु पर दूसरी का सीधा आरोप', 'बिना "जैसा/सा" के अभेद रूप स्पष्ट करें।'],
          ['लय व ध्वनि', 'कविता में गति, तुक और संगीतात्मकता', 'इससे कविता प्रभावशाली और स्मरणीय बनती है।']
        ]
      }
    },
    {
      h: '3. उत्तर लिखने की सही विधि',
      bullets: [
        'भावार्थ वाले प्रश्न में शब्दशः अनुवाद न करें, बल्कि कवयित्री के मूल भाव को अपने सरल शब्दों में व्यक्त करें।',
        'प्रतीक या संदेश के उत्तर में पाठ से कम-से-कम एक उदाहरण अवश्य जोड़ें और अंत में जीवन-उपयोगी निष्कर्ष लिखें।',
        'व्याकरण अभ्यास: पाठ के कठिन शब्दों के पर्यायवाची, विलोम, संज्ञा, विशेषण और क्रिया रूप अलग से दोहराएँ।'
      ]
    }
  ],
  formulas: [
    'उत्तर सूत्र: मुख्य भाव  +  कविता का प्रतीक/उदाहरण  +  निष्कर्ष/संदेश',
    'भावार्थ = कविता का सरल समग्र अर्थ   |   शब्दार्थ = किसी एक शब्द का अर्थ',
    'पर्यायवाची = समान अर्थ   |   विलोम = विपरीत अर्थ   |   विशेषण = संज्ञा की विशेषता'
  ],
  examples: [
    { q: 'कवयित्री सपनों को बंधन से मुक्त रखने की बात क्यों करती हैं?', a: 'कवयित्री मानती हैं कि स्वतंत्र कल्पना ही नए विचारों, सृजनशीलता और बड़ी उपलब्धियों को जन्म देती है। यदि सपनों को डर या संकीर्ण सीमाओं में बाँध दिया जाए, तो मनुष्य का विकास रुक जाता है।' },
    { q: 'कविता में सुगंध और बीज के प्रतीकों से क्या भाव व्यक्त होता है?', a: 'जिस प्रकार सुगंध हवा में स्वतंत्र फैलती है और बीज उचित अवसर पाकर विशाल वृक्ष बनता है, उसी प्रकार मुक्त विचार और सपने समाज में सकारात्मक परिवर्तन व प्रगति लाते हैं।' }
  ],
  tips: [
    'भावार्थ और शब्दार्थ में अंतर हमेशा याद रखें—भावार्थ पूरे पद का विचार है, शब्दार्थ केवल एक शब्द का अर्थ।',
    'दीर्घ उत्तर में शीर्षक "मत बाँधो" को सीधे मुख्य संदेश से जोड़कर लिखें।'
  ],
  rev: {
    tagline: 'मुक्त सपने • सजीव प्रतीक • स्वतंत्र कल्पना = "मत बाँधो"!',
    core: [
      'केंद्रीय भाव: सपनों, कल्पना और विचारों को बंधनों में मत बाँधो—स्वतंत्र सोच ही विकास की कुंजी है।',
      'प्रतीक: सुगंध (मुक्त विस्तार) • बीज (संभावना व विकास) • सपने (उच्च आकांक्षाएँ)।',
      'शीर्षक की सार्थकता: "मत बाँधो" सीधे कविता के मूल संदेश (स्वतंत्रता) को दर्शाता है।',
      'भावार्थ = पंक्तियों का सरल समग्र अर्थ | शब्दार्थ = एक शब्द का अर्थ।',
      'अलंकार: उपमा (समानता से तुलना) | रूपक (सीधा आरोप)।',
      'सारांश नियम: मुख्य विचार अपने सरल शब्दों में संक्षेप में लिखें।'
    ],
    formulas: [
      'उत्तर = मुख्य भाव + उदाहरण + संदेश',
      'संज्ञा = नाम बताने वाला शब्द',
      'विशेषण = संज्ञा की विशेषता',
      'क्रिया = कार्य या अवस्था',
      'पर्यायवाची = समान | विलोम = विपरीत'
    ],
    miniExample: 'आदर्श उत्तर: सपनों को मुक्त रखने से स्वतंत्र कल्पना जागती है, जो नए विचारों और महान उपलब्धियों की प्रेरणा देती है—जैसे खुला बीज अंकुरित होकर बढ़ता है।',
    traps: [
      'भावार्थ लिखते समय केवल शब्दार्थ मत लिख देना!',
      'प्रतीक वाले प्रश्न में उसका छिपा अर्थ (संदेश) अवश्य समझाएँ।',
      'शुद्ध वर्तनी (सृजन, स्वतंत्रता, प्रतीक, शीर्षक) का ध्यान रखें।'
    ],
    recall: [
      'प्रतीक क्या है? किसी विचार का संकेत',
      'लय क्या है? ध्वनि व गति का क्रम',
      'रूपक? सीधा आरोप',
      'मुख्य भाव कैसे पहचानें? बार-बार आने वाले विचार से'
    ]
  }
};

// 16: नए मेहमान (Hindi)
studyPacks[16] = {
  subject: 'Hindi',
  book: 'मल्हार · कक्षा 8 (एकांकी / नाटक)',
  overview: 'यह रोचक और हास्यपूर्ण एकांकी महानगरों के छोटे घरों, भीषण गर्मी, सीमित सुविधाओं और बिन बुलाए नए मेहमानों के अचानक आ जाने से उत्पन्न सामाजिक परिस्थितियों व पारिवारिक उलझन को सजीव संवादों द्वारा दर्शाता है।',
  sections: [
    {
      h: '1. नाटक की कथावस्तु व परिवेश',
      bullets: [
        'परिवेश (Setting): भीषण गर्मी की रात, छोटा-सा शहरी मकान, सीमित जगह और बुनियादी सुविधाओं की कमी।',
        'मुख्य घटना: जब परिवार पहले ही गर्मी और स्वास्थ्य की परेशानी से जूझ रहा होता है, तभी अचानक नए मेहमान आ जाते हैं। इससे घर में हास्य, उलझन और विवशता की स्थिति बनती है।',
        'कथानक व मंच-निर्देश: नाटक अभिनय के लिए लिखा जाता है। इसमें पात्रों की बातचीत (संवाद) और कोष्ठक में दिए अभिनय संकेत (मंच-निर्देश) कहानी को आगे बढ़ाते हैं।'
      ]
    },
    {
      h: '2. प्रमुख पात्र व संवादों की भूमिका',
      bullets: [
        'रेवती (गृहिणी): व्यावहारिक, संवेदनशील और घर की व्यवस्था के प्रति चिंतित। वह अपने स्वास्थ्य, सीमित स्थान, भीषण गर्मी और अतिरिक्त घरेलू काम के कारण मेहमानों के आने से परेशान है।',
        'विश्वनाथ (गृहस्वामी): आतिथ्य-भाव और सामाजिक मर्यादा निभाने का प्रयास करते हैं, यद्यपि वे भी परिस्थितियों की कठिनाई महसूस करते हैं।',
        'संवाद और हास्य: चुस्त, स्वाभाविक संवाद एक तरफ पात्रों के स्वभाव को उभारते हैं और दूसरी तरफ रोज़मर्रा के तनाव में हल्का-फुल्का हास्य और सामाजिक व्यंग्य पैदा करते हैं।'
      ]
    },
    {
      h: '3. नाटक संबंधी प्रमुख साहित्यिक बिंदु',
      table: {
        headers: ['तत्व', 'परिभाषा / महत्व'],
        rows: [
          ['नाटक / एकांकी', 'अभिनय (मंचन) के लिए लिखी गई एक-अंक वाली रचना'],
          ['संवाद', 'पात्रों की आपसी बातचीत — चरित्र और कथा दोनों का विकास करती है'],
          ['मंच-निर्देश', 'पात्रों के हाव-भाव, प्रवेश-प्रस्थान और मंच व्यवस्था के निर्देश'],
          ['विनोद बनाम व्यंग्य', 'विनोद केवल मनोरंजन है; व्यंग्य हँसी के साथ सामाजिक समस्या की ओर संकेत करता है'],
          ['पात्र-चित्रण', 'पात्र के गुण उसके व्यवहार और संवादों के उदाहरण देकर लिखें']
        ]
      }
    }
  ],
  formulas: [
    'पात्र-चित्रण सूत्र: गुण का नाम  +  पाठ का संवाद/व्यवहार  +  परिस्थिति से संबंध',
    'परिवेश = समय (भीषण गर्मी की रात) + स्थान (सीमित शहरी घर)',
    'कथानक = घटनाओं का क्रमिक विकास'
  ],
  examples: [
    { q: 'रेवती नए मेहमानों के आगमन से क्यों चिंतित है?', a: 'भीषण गर्मी, अपने अस्वस्थ होने, घर में सीमित जगह व सुविधाओं की कमी और अतिरिक्त घरेलू काम व ठहरने की व्यवस्था की चिंता के कारण रेवती परेशान हो जाती है।' },
    { q: 'भीषण गर्मी के वर्णन से परिवार की परिस्थितियाँ कैसे स्पष्ट होती हैं?', a: 'गर्मी का सजीव वर्णन दिखाता है कि छोटा घर, खुली हवा व संसाधनों की कमी और बढ़ती महंगाई मध्यमवर्गीय शहरी परिवार की विवशता और परेशानी को कितना बढ़ा देती है।' }
  ],
  tips: [
    'नाटक के प्रश्नों में पात्र का नाम और उसका संवाद/व्यवहार उदाहरण के रूप में ज़रूर लिखें।',
    'विनोद (हँसी-मज़ाक) और व्यंग्य (सामाजिक टिप्पणी) का अंतर स्पष्ट रखें।'
  ],
  rev: {
    tagline: 'भीषण गर्मी • छोटा घर • सजीव संवाद • हास्य व व्यंग्य = "नए मेहमान"!',
    core: [
      'विधा: एकांकी / नाटक (अभिनय के लिए लिखी रचना)।',
      'परिवेश: भीषण गर्मी की रात + छोटा शहरी मकान + सीमित सुविधाएँ।',
      'रेवती की चिंता: खराब स्वास्थ्य + ठहरने की जगह की कमी + अतिरिक्त घरेलू काम।',
      'संवादों की शक्ति: पात्रों का स्वभाव उभारते हैं और रोचक हास्य रचते हैं।',
      'हास्य का उद्देश्य: मनोरंजन के साथ शहरी मध्यमवर्ग की वास्तविक कठिनाई दिखाना।',
      'शीर्षक की सार्थकता: पूरी कथा अचानक आए "नए मेहमानों" और उनसे बनी स्थिति के इर्द-गिर्द घूमती है।'
    ],
    formulas: [
      'संवाद = पात्रों की बातचीत',
      'मंच-निर्देश = अभिनय संबंधी संकेत',
      'कथानक = घटनाओं का क्रम',
      'परिवेश = समय और स्थान',
      'विनोद = मनोरंजन | व्यंग्य = सामाजिक संकेत'
    ],
    miniExample: 'पात्र-चित्रण ट्रिक: रेवती व्यावहारिक व कर्तव्यनिष्ठ है—सीमित साधनों में भी अतिथि सत्कार की चिंता उसके जिम्मेदार स्वभाव को दिखाती है।',
    traps: [
      'केवल "रेवती गुस्सा है" मत लिखें—स्वास्थ्य, गर्मी और सीमित स्थान तीनों कारण लिखें!',
      'मंच-निर्देश और संवाद को आपस में न मिलाएँ।',
      'सारांश में केवल मुख्य घटनाक्रम लिखें, लंबे संवाद न उतारें।'
    ],
    recall: [
      'नाटक क्या है? अभिनय हेतु रचना',
      'हास्य रस? हँसी का भाव',
      'चरित्र कैसे पहचानें? कार्य व संवाद से',
      'मुख्य पात्र? कथा का प्रमुख पात्र'
    ]
  }
};

// 17: मञ्जुलमञ्जूषा सुन्दरसुरभाषा (Sanskrit Ch. 7)
studyPacks[17] = {
  subject: 'Sanskrit',
  book: 'दीपकम् · कक्षा 8 (सप्तमः पाठः)',
  overview: 'यह पाठ संस्कृत भाषा की मधुरता, समृद्ध शब्द-सम्पदा, नवरसों से युक्त साहित्य-परम्परा और विविध भारतीय भाषाओं के साथ उसके गहरे सम्बन्ध का गुणगान करता है।',
  sections: [
    {
      h: '1. पाठ का मुख्य सार व भावार्थ',
      bullets: [
        'शीर्षक का अर्थ: "मञ्जुलमञ्जूषा" = सुंदर पिटारा/संदूक; "सुन्दरसुरभाषा" = सुंदर देववाणी (संस्कृत भाषा)।',
        'संस्कृत की विशेषताएँ: संस्कृत अत्यंत मधुर, वैज्ञानिक व्याकरण वाली और प्राचीन ज्ञान-विज्ञान व नवरस-समृद्ध साहित्य से परिपूर्ण भाषा है।',
        'विविध भाषाओं से सम्बन्ध: संस्कृत अनेक भारतीय भाषाओं की जननी/पोषिका है और देश को सांस्कृतिक एकता के सूत्र में बाँधती है।'
      ]
    },
    {
      h: '2. प्रमुख शब्दार्थ (Word Meanings)',
      table: {
        headers: ['संस्कृत पद', 'हिंदी अर्थ', 'संस्कृत पद', 'हिंदी अर्थ'],
        rows: [
          ['मञ्जुल', 'मनोहर / सुंदर', 'मञ्जूषा', 'पिटारा / संदूक'],
          ['सुरभाषा', 'देवभाषा (संस्कृत)', 'भाषा', 'बोली / वाणी'],
          ['नवरसैः', 'नौ रसों से', 'विराजते', 'सुशोभित होती है'],
          ['अन्वयः', 'पदों का अर्थपूर्ण क्रम', 'सन्धिः', 'दो वर्णों का मेल']
        ]
      }
    },
    {
      h: '3. संस्कृत व्याकरण व प्रश्ननिर्माण नियम',
      bullets: [
        'वचन (तीन): एकवचन (एक), द्विवचन (दो), बहुवचन (दो से अधिक)।',
        'लिङ्ग (तीन): पुल्लिङ्ग, स्त्रीलिङ्ग, नपुंसकलिङ्ग।',
        'धातु व विभक्ति: क्रिया के मूल रूप को धातु कहते हैं (जैसे पठ्, गम्)। विभक्ति वाक्य में शब्दों का कारक-सम्बन्ध बताती है।',
        'प्रश्ननिर्माण अभ्यास: स्थान के लिए "कुत्र" (कहाँ), कर्ता के लिए "कः / का / किम्", और स्त्रीलिङ्ग बहुवचन कर्म के लिए "काः" जैसे प्रश्नवाचक पदों का सही प्रयोग करें।'
      ]
    }
  ],
  formulas: [
    'पदच्छेद  →  अन्वय (अर्थपूर्ण क्रम)  →  शब्दार्थ  →  सरल हिंदी भावार्थ',
    'वचन = 3 (एक, द्वि, बहु)   |   लिङ्ग = 3 (पुं, स्त्री, नपुं)',
    'प्रश्ननिर्माण: स्थान = कुत्र   |   क्यों = किमर्थम्   |   कौन/किसे = कः / काः / किम्'
  ],
  examples: [
    { q: 'संस्कृतभाषायाः साहित्यपरम्परा कीदृशी विराजते?', a: 'संस्कृतभाषायाः साहित्यपरम्परा नवरसैः समृद्धा विराजते। (नौ रसों से समृद्ध संस्कृत साहित्य परंपरा सुशोभित होती है।)' },
    { q: 'अन्वय और विभक्ति श्लोक समझने में कैसे सहायक हैं?', a: 'अन्वय पद्य के शब्दों को गद्य के अर्थपूर्ण क्रम में रखता है, और विभक्ति प्रत्येक शब्द का कर्ता, कर्म या सम्बन्ध स्पष्ट करती है।' }
  ],
  tips: [
    'संस्कृत उत्तर लिखते समय विसर्ग (ः) और हलन्त (्) का विशेष ध्यान रखें—इन्हीं पर अंक कटते हैं।',
    'श्लोक के प्रश्न में पहले अन्वय मन में बैठाएँ, अर्थ अपने आप निकल आएगा।'
  ],
  rev: {
    tagline: 'मधुर देववाणी • नवरस-समृद्ध साहित्य • व्याकरण आधार = पाठ 7!',
    core: [
      'शीर्षक अर्थ: मञ्जुल (मनोहर) + मञ्जूषा (पिटारा) + सुरभाषा (देववाणी संस्कृत)।',
      'पाठ का संदेश: संस्कृत अत्यंत मधुर, वैज्ञानिक और नवरस-समृद्ध साहित्य वाली महान भाषा है।',
      'अन्वय = श्लोक के पदों का अर्थपूर्ण वाक्य-क्रम (अर्थ समझने की सबसे आसान चाबी!)।',
      'धातु = क्रिया का मूल रूप | विभक्ति = वाक्य में शब्दों का आपसी सम्बन्ध।',
      'सन्धि = दो निकटवर्ती वर्णों का मेल।',
      'प्रश्ननिर्माण: स्थान के लिए "कुत्र", कर्म (स्त्री. बहु.) के लिए "काः" लगाएँ।'
    ],
    formulas: [
      'वचन = 3 (एक / द्वि / बहु)',
      'लिङ्ग = 3 (पुं / स्त्री / नपुं)',
      'संज्ञा = नाम बताने वाला शब्द',
      'मञ्जुल = मनोहर | सुन्दर = सुंदर',
      'नवरसैः समृद्धा साहित्यपरम्परा'
    ],
    miniExample: 'अभ्यास उत्तर: संस्कृतभाषायाः साहित्यपरम्परा नवरसैः समृद्धा विराजते। (प्रश्न में विभक्ति देखकर उसी विभक्ति में उत्तर लिखें!)',
    traps: [
      'संस्कृत शब्दों में विसर्ग (ः) और हलन्त (्) भूलना सबसे बड़ी गलती है!',
      'द्विवचन केवल "दो" के लिए होता है; दो से अधिक पर बहुवचन।',
      'प्रश्ननिर्माण के अंत में प्रश्नवाचक चिह्न (?) ज़रूर लगाएँ।'
    ],
    recall: [
      'मञ्जुल का अर्थ? मनोहर',
      'धातु क्या है? क्रिया का मूल रूप',
      'अन्वय क्या है? पदों का अर्थपूर्ण क्रम',
      'सन्धि क्या है? वर्णों का मेल'
    ]
  }
};

// 18: पश्यत कोणमैशान्यं भारतस्य मनोहरम् (Sanskrit Ch. 8)
studyPacks[18] = {
  subject: 'Sanskrit',
  book: 'दीपकम् · कक्षा 8 (अष्टमः पाठः)',
  overview: 'यह पाठ भारत के मनोहर ईशान्य कोण (उत्तर-पूर्वी राज्यों — सप्तभगिन्यः) की अद्भुत प्राकृतिक सुंदरता, पर्वतों, नदियों, वनों, लोकनृत्यों और सांस्कृतिक विविधता का सजीव वर्णन करता है।',
  sections: [
    {
      h: '1. पाठ का सार: ईशान्य भारत का सौन्दर्य',
      bullets: [
        'शीर्षक का अर्थ: "पश्यत" (देखो) + "कोणम् ऐशान्यम्" (उत्तर-पूर्व दिशा का कोना) + "भारतस्य मनोहरम्" (भारत का मन को हरने वाला सुंदर भाग)।',
        'प्राकृतिक वैभव: उत्तर-पूर्व भारत हरे-भरे पर्वतों, कलकल बहती नदियों, सघन वनों और समृद्ध जैव-विविधता से सजा हुआ है।',
        'सांस्कृतिक विविधता व एकता: विविध जनजातियाँ, रंग-बिरंगे परिधान, लोकनृत्य, पर्व और भाषाएँ "अनेकता में एकता" को जीवंत बनाती हैं।'
      ]
    },
    {
      h: '2. प्रमुख शब्दार्थ (Word Meanings)',
      table: {
        headers: ['संस्कृत शब्द', 'हिंदी अर्थ', 'संस्कृत शब्द', 'हिंदी अर्थ'],
        rows: [
          ['ईशान्यम्', 'उत्तर-पूर्व दिशा', 'पश्यत', 'देखो (लोट् लकार बहु.)'],
          ['मनोहरम्', 'मन को हरने वाला / आकर्षक', 'भारतस्य', 'भारत का (षष्ठी एकवचन)'],
          ['पर्वतः', 'पहाड़', 'वनम्', 'जंगल / वन'],
          ['नदी', 'नदी / सरिता', 'प्रकृतिः', 'प्रकृति / स्वभाव']
        ]
      }
    },
    {
      h: '3. व्याकरण विशेष: षष्ठी विभक्ति व विशेषण-विशेष्य',
      bullets: [
        'षष्ठी विभक्ति (सम्बन्ध कारक — का/के/की): "भारतस्य" = भारत का। इसी प्रकार देशस्य (देश का), प्रकृतेः (प्रकृति की)।',
        'विशेषण-विशेष्य सम्बन्ध: संस्कृत में विशेषण का लिङ्ग, विभक्ति और वचन वही होता है जो उसके विशेष्य (संज्ञा) का होता है (जैसे "मनोहरम् कोणम्" / "सुन्दरम् वनम्")।',
        'संधि ध्यान दें: कोणमैशान्यम् = कोणम् + ऐशान्यम्।'
      ]
    }
  ],
  formulas: [
    'कोणमैशान्यम् = कोणम् + ऐशान्यम् (उत्तर-पूर्व कोना)',
    'भारतस्य = भारत + षष्ठी विभक्ति एकवचन ("भारत का")',
    'विशेषण नियम: विशेषण और विशेष्य का लिङ्ग, वचन व विभक्ति समान होते हैं!'
  ],
  examples: [
    { q: '"भारतस्य मनोहरम्" में विभक्ति और विशेषण स्पष्ट कीजिए।', a: '"भारतस्य" में षष्ठी विभक्ति एकवचन (सम्बन्ध कारक) है जिसका अर्थ "भारत का" है। "मनोहरम्" विशेषण है जो उत्तर-पूर्वी क्षेत्र के सौन्दर्य की विशेषता बताता है।' },
    { q: 'उत्तर-पूर्व भारत की प्रमुख प्राकृतिक और सांस्कृतिक विशेषताएँ क्या हैं?', a: 'यहाँ ऊँचे पर्वत, सुंदर नदियाँ, घने वन तथा समृद्ध वनस्पति है; साथ ही अनेक जनजातियों की लोक-संस्कृति, त्योहार और नृत्य भारत की एकता को सुंदर बनाते हैं।' }
  ],
  tips: [
    '"ईशान्य" का अर्थ "उत्तर-पूर्व" (North-East) होता है—दिशा का नाम बिल्कुल सही याद रखें।',
    'पश्यत (देखो) दृश् धातु का रूप है, इसे शब्दार्थ और क्रिया-पहचान दोनों के लिए याद करें।'
  ],
  rev: {
    tagline: 'ईशान्य = उत्तर-पूर्व भारत • पर्वत, नदियाँ, वन व सप्तभगिन्यः!',
    core: [
      'शीर्षक अर्थ: भारत के मनमोहक उत्तर-पूर्व (ईशान्य) कोण को देखो!',
      'प्राकृतिक सौन्दर्य: हरे-भरे पर्वत, पावन नदियाँ, घने वन और समृद्ध प्रकृति।',
      'सांस्कृतिक गौरव: विविध लोकनृत्य, त्योहार, वेशभूषा व भाषाएँ = अनेकता में एकता।',
      'व्याकरण कुंजी: "भारतस्य" में षष्ठी विभक्ति एकवचन (का/के/की = भारत का)।',
      'विशेषण की भूमिका: संज्ञा (स्थान/प्रकृति) की सुंदरता व विशेषता स्पष्ट करता है।',
      'संधि-विच्छेद: कोणमैशान्यम् = कोणम् + ऐशान्यम्।'
    ],
    formulas: [
      'ईशान्यम् = उत्तर-पूर्व दिशा',
      'पश्यत = देखो (लोट् लकार)',
      'मनोहरम् = आकर्षक / सुंदर',
      'भारतस्य = षष्ठी एकवचन (भारत का)',
      'पर्वतः=पहाड़ | वनम्=जंगल'
    ],
    miniExample: 'विशेषण-विशेष्य ट्रिक: "मनोहरम् कोणम्" — दोनों में नपुंसकलिङ्ग द्वितीया एकवचन! प्रश्न के लिङ्ग-वचन से उत्तर मिलाएँ।',
    traps: [
      'ईशान्य = उत्तर-पूर्व (North-East), इसे उत्तर-पश्चिम मत लिखना!',
      'भारतस्य में षष्ठी विभक्ति है, सप्तमी नहीं!',
      'विशेषण हमेशा अपने विशेष्य (संज्ञा) की विशेषता बताता है।'
    ],
    recall: [
      'ईशान्य का अर्थ? उत्तर-पूर्व',
      'भारतस्य में विभक्ति? षष्ठी',
      'पश्यत का अर्थ? देखो',
      'वनम् का अर्थ? जंगल'
    ]
  }
};

// 19: कोऽरुक्? कोऽरुक्? कोऽरुक्? (Sanskrit Ch. 9)
studyPacks[19] = {
  subject: 'Sanskrit',
  book: 'दीपकम् · कक्षा 8 (नवमः पाठः)',
  overview: 'आयुर्वेदाचार्य वाग्भट और एक जिज्ञासु पक्षी के प्रसिद्ध प्रसंग के माध्यम से यह पाठ सिखाता है कि निरोग (रोगरहित) रहने का सच्चा सूत्र है—हितभुक्, मितभुक् और ऋतुभुक् (लाभकारी, संतुलित और मौसम के अनुकूल आहार व दिनचर्या)।',
  sections: [
    {
      h: '1. पाठ की कथा व अमर संदेश',
      bullets: [
        'प्रसंग: एक पक्षी बार-बार तीन बार प्रश्न पूछता है—"कोऽरुक्? कोऽरुक्? कोऽरुक्?" (कौन रोगरहित है?)। तीन बार पूछना इस प्रश्न के गहरे महत्त्व को दर्शाता है।',
        'आचार्य वाग्भट का सूत्र-उत्तर: "हितभुक्, मितभुक्, ऋतुभुक्" — अर्थात् जो व्यक्ति स्वास्थ्यकर, उचित मात्रा में और ऋतु के अनुकूल भोजन करता है, वही सदैव निरोग रहता है।',
        'मुख्य शिक्षा: केवल दवाइयों से नहीं, बल्कि संतुलित आहार, स्वच्छता, पर्याप्त निद्रा और नियमित दिनचर्या से उत्तम आरोग्य (स्वास्थ्य) मिलता है।'
      ]
    },
    {
      h: '2. तीन स्वर्णिम सूत्र व प्रमुख शब्दार्थ',
      table: {
        headers: ['संस्कृत शब्द', 'सटीक अर्थ', 'व्यावहारिक संदेश'],
        rows: [
          ['कोऽरुक् (कः + अरुक्)', 'कौन रोगरहित (स्वस्थ) है?', 'विसर्ग + पूर्वरूप संधि (ऽ = अवग्रह चिह्न)'],
          ['हितभुक्', 'हितकर / स्वास्थ्यकर भोजन करने वाला', 'पौष्टिक, ताज़ा और शरीर के अनुकूल आहार लें।'],
          ['मितभुक्', 'सीमित / उचित मात्रा में खाने वाला', 'भूख से अधिक न खाएँ; संतुलन रखें।'],
          ['ऋतुभुक्', 'मौसम के अनुकूल भोजन करने वाला', 'गर्मी, वर्षा व सर्दी के अनुसार खान-पान बदलें।'],
          ['आरोग्यम्', 'स्वास्थ्य / निरोगता', 'स्वच्छता, निद्रा और दिनचर्या से सुरक्षित रहता है।']
        ]
      }
    },
    {
      h: '3. महत्वपूर्ण व्याकरण व संधि',
      bullets: [
        'संधि-विच्छेद: कोऽरुक् = कः + अरुक् (विसर्ग का ओ तथा पूर्व रूप से "अ" के स्थान पर अवग्रह "ऽ" लगा है)।',
        'हित और मित का सम्बन्ध: "हित" भोजन की गुणवत्ता (लाभकारी होना) बताता है और "मित" भोजन की मात्रा (उचित सीमा) बताता है—दोनों मिलकर पूर्ण स्वास्थ्य देते हैं।',
        'अन्य शब्दार्थ: जलम् (पानी), आहारः (भोजन), शरीरम् (शरीर), निद्रा (नींद), स्वच्छता (सफाई), औचित्यम् (उपयुक्तता)।'
      ]
    }
  ],
  formulas: [
    'संधि: कः + अरुक् = कोऽरुक्  (ऽ = अवग्रह चिह्न)',
    'निरोग रहने के 3 सूत्र: हितभुक् (लाभकारी)  +  मितभुक् (सीमित)  +  ऋतुभुक् (मौसम अनुसार)',
    'हित = गुणवत्ता (Quality)   |   मित = मात्रा (Quantity)'
  ],
  examples: [
    { q: '"हितभुक्, मितभुक्, ऋतुभुक्" का अर्थ स्पष्ट कीजिए।', a: 'हितभुक् का अर्थ है स्वास्थ्य के लिए लाभकारी भोजन करने वाला; मितभुक् का अर्थ है उचित एवं सीमित मात्रा में खाने वाला; ऋतुभुक् का अर्थ है मौसम के अनुकूल आहार लेने वाला।' },
    { q: 'पक्षी ने "कोऽरुक्?" तीन बार क्यों पूछा?', a: 'बार-बार प्रश्न दोहराने से स्वस्थ जीवन के प्रति गहरी जिज्ञासा और विषय का विशेष महत्त्व प्रकट होता है।' }
  ],
  tips: [
    'संधि-विच्छेद में "कः + अरुक् = कोऽरुक्" परीक्षा में लगभग निश्चित पूछा जाता है—अवग्रह चिह्न (ऽ) सही से लिखें।',
    'हित (कल्याणकारी/लाभकारी) और मित (सीमित मात्रा) के बीच अंतर हमेशा स्पष्ट लिखें।'
  ],
  rev: {
    tagline: 'कोऽरुक् = कौन निरोग है? → हितभुक् • मितभुक् • ऋतुभुक्!',
    core: [
      'प्रश्न: पक्षी तीन बार पूछता है "कोऽरुक्?" (कौन रोगरहित है?) — विषय के महत्त्व हेतु।',
      'उत्तर सूत्र (वाग्भट): हितभुक् + मितभुक् + ऋतुभुक् = सदैव निरोग व्यक्ति!',
      'हितभुक् = लाभकारी/पौष्टिक आहार (गुणवत्ता) | मितभुक् = उचित/सीमित मात्रा।',
      'ऋतुभुक् = मौसम (सर्दी/गर्मी/वर्षा) के अनुकूल भोजन।',
      'संपूर्ण स्वास्थ्य: संतुलित आहार + स्वच्छता + पर्याप्त निद्रा + नियमित दिनचर्या।',
      'संधि: कः + अरुक् = कोऽरुक् (अवग्रह "ऽ" लुप्त "अ" को दर्शाता है)।'
    ],
    formulas: [
      'कः + अरुक् = कोऽरुक्',
      'हित = कल्याणकारी / लाभकारी',
      'मित = उचित / सीमित मात्रा',
      'आरोग्यम् = स्वास्थ्य',
      'आहारः = भोजन | निद्रा = नींद'
    ],
    miniExample: 'हित बनाम मित: बहुत स्वादिष्ट या पौष्टिक खाना भी ज़्यादा खाने से नुकसान करता है—इसलिए "हित" (सही भोजन) के साथ "मित" (सही मात्रा) ज़रूरी है!',
    traps: [
      'कोऽरुक् का संधि-विच्छेद "को + रुक्" मत लिखना! सही है: कः + अरुक्।',
      'हित (लाभकारी) और मित (मात्रा) को आपस में न बदलें।',
      'अवग्रह चिह्न (ऽ) को "S" या "5" की तरह नहीं, स्पष्ट देवनागरी ऽ लिखें।'
    ],
    recall: [
      'कोऽरुक् का अर्थ? कौन रोगरहित है',
      'आरोग्यम् का अर्थ? स्वास्थ्य',
      'स्वच्छता का अर्थ? सफाई',
      'औचित्यम् का अर्थ? उपयुक्तता'
    ]
  }
};

// 20: सन्निमित्ते वरं त्यागः (Sanskrit Ch. 10)
studyPacks[20] = {
  subject: 'Sanskrit',
  book: 'दीपकम् · कक्षा 8 (दशमः पाठः)',
  overview: 'यह प्रेरक पाठ सूक्ति "सन्निमित्ते वरं त्यागः" (अच्छे उद्देश्य के लिए त्याग श्रेष्ठ है) को कथा के माध्यम से सिद्ध करता है, और कर्तव्य, सत्य, परहित, दया व नैतिक साहस का मूल्य समझाता है।',
  sections: [
    {
      h: '1. सूक्ति का अर्थ व केंद्रीय संदेश',
      bullets: [
        'सूक्ति विश्लेषण: "सन्निमित्ते" (सत् + निमित्ते = अच्छे उद्देश्य/सत्कार्य के लिए) + "वरम्" (श्रेष्ठ/उत्तम) + "त्यागः" (बलिदान/स्वार्थ छोड़ना)।',
        'मुख्य संदेश: जब धर्म, सत्य, कर्तव्य या लोकहित की रक्षा का प्रश्न हो, तो व्यक्तिगत लाभ या स्वार्थ का त्याग करना ही सबसे श्रेष्ठ आचरण है।',
        'कर्तव्य बनाम स्वार्थ: कठिन परिस्थिति में स्वार्थ को छोड़कर कर्तव्य चुनने से ही मनुष्य के सच्चे चरित्र की पहचान होती है।'
      ]
    },
    {
      h: '2. प्रमुख शब्दार्थ (Word Meanings)',
      table: {
        headers: ['संस्कृत शब्द', 'हिंदी अर्थ', 'संस्कृत शब्द', 'हिंदी अर्थ'],
        rows: [
          ['सन्निमित्ते', 'अच्छे उद्देश्य के लिए (सप्तमी)', 'वरम्', 'श्रेष्ठ / उत्तम (अव्यय)'],
          ['त्यागः', 'त्याग / बलिदान', 'कर्तव्यम्', 'करने योग्य कार्य'],
          ['धर्मः', 'कर्तव्य / उचित आचरण', 'परहितम्', 'दूसरों की भलाई'],
          ['दयाम्', 'करुणा / दया', 'धैर्यम्', 'धैर्य / साहस']
        ]
      }
    },
    {
      h: '3. व्याकरण व परीक्षा तैयारी बिंदु',
      bullets: [
        'संधि-विच्छेद: सन्निमित्ते = सत् + निमित्ते (व्यञ्जन/अनुनासिक संधि — त् का न् बन गया)।',
        'विभक्ति पहचान: "सन्निमित्ते" में सप्तमी विभक्ति एकवचन है; "त्यागः" में प्रथमा एकवचन; "वरम्" अव्यय पद है।',
        'संदेश लिखने का तरीका: पाठ की मुख्य घटना और पात्र के निर्णय का उल्लेख करते हुए समझाएँ कि सत्कार्य हेतु त्याग समाज को ऊँचा उठाता है।'
      ]
    }
  ],
  formulas: [
    'संधि: सत् + निमित्ते = सन्निमित्ते  (व्यञ्जन संधि)',
    'सन्निमित्ते (सत्कार्य हेतु) + वरम् (श्रेष्ठ) + त्यागः (त्याग)',
    'सच्चा धर्म = सत्य + कर्तव्य + करुणा + परहित'
  ],
  examples: [
    { q: '"सन्निमित्ते वरं त्यागः" का आशय स्पष्ट कीजिए।', a: 'इसका अर्थ है कि अच्छे उद्देश्य, सत्य, कर्तव्य या दूसरों की भलाई के लिए व्यक्तिगत सुख या स्वार्थ का त्याग करना सबसे श्रेष्ठ होता है।' },
    { q: 'त्याग और कर्तव्य में क्या संबंध है?', a: 'जब उचित उद्देश्य और लोकहित के लिए व्यक्ति अपना निजी लाभ छोड़ देता है, तब वही त्याग उसका सर्वोच्च कर्तव्य बन जाता है।' }
  ],
  tips: [
    '"सत् + निमित्ते = सन्निमित्ते" की व्यञ्जन संधि और "वरम् = श्रेष्ठ" अव्यय दोनों अच्छी तरह याद रखें।',
    'संदेश वाले प्रश्नों में "परहित", "कर्तव्य" और "सत्कार्य" जैसे मुख्य संस्कृत/हिंदी शब्दों का उपयोग करें।'
  ],
  rev: {
    tagline: 'अच्छे उद्देश्य के लिए स्वार्थ का त्याग ही श्रेष्ठ धर्म है!',
    core: [
      'सूक्ति अर्थ: सत्कार्य, धर्म या परहित के लिए किया गया त्याग सबसे श्रेष्ठ (वरम्) होता है।',
      'संधि कुंजी: सत् + निमित्ते = सन्निमित्ते (व्यञ्जन संधि: त् → न्)।',
      'कर्तव्य बनाम स्वार्थ: कठिन समय में निजी लाभ छोड़ कर्तव्य चुनना सच्चा चरित्र है।',
      'पाठ के नैतिक मूल्य: सत्य, सेवा, दान, धैर्य, करुणा (दया) और परहित।',
      'व्याकरण: सन्निमित्ते = सप्तमी एकवचन | वरम् = अव्यय (श्रेष्ठ) | त्यागः = प्रथमा एकवचन।',
      'संदेश लेखन: पाठ की घटनाओं से जुड़े नैतिक विचार स्पष्ट शब्दों में लिखें।'
    ],
    formulas: [
      'सत् + निमित्ते = सन्निमित्ते',
      'वरम् = श्रेष्ठ / उत्तम',
      'निमित्तम् = कारण / उद्देश्य',
      'परहितम् = दूसरों का हित',
      'धर्मः = कर्तव्य / उचित आचरण'
    ],
    miniExample: 'आदर्श उत्तर: उचित उद्देश्य (सन्निमित्त) के लिए व्यक्तिगत लाभ छोड़ना ही श्रेष्ठ कर्तव्य है—यही त्याग मनुष्य को समाज में आदरणीय और महान बनाता है।',
    traps: [
      'सन्निमित्ते का विच्छेद "सन + निमित्ते" गलत है — सही है: सत् + निमित्ते!',
      '"वरम्" का अर्थ यहाँ "श्रेष्ठ" है (वरदान नहीं)।',
      '"धर्मः" का पाठगत अर्थ "कर्तव्य / उचित आचरण" लिखें।'
    ],
    recall: [
      'त्यागः का अर्थ? त्याग',
      'वरम् का अर्थ? श्रेष्ठ',
      'कर्तव्यम्? करने योग्य कार्य',
      'दया का मूल भाव? करुणा'
    ]
  }
};

if (typeof module !== 'undefined') module.exports = studyPacks;
