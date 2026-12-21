import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/netlify-notes/',
  title: 'PCM Notes',
  description: 'Class 11 & 12 CBSE + JEE Main Notes, Derivations, NCERT Solutions & PYQs',
  lang: 'en-US',

  // Built-in LaTeX math support ($...$ and $$...$$)
  // Requires: npm i -D markdown-it-mathjax3
  markdown: {
    math: true,
    container: {
      detailsLabel: 'Show Solution'
    }
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Physics', link: '/physics/class-11/work-energy-power' },
      { text: 'Chemistry', link: '/chemistry/class-11/some-basic-concepts' },
      { text: 'Maths', link: '/maths/class-11/sets' }
    ],

    // Left sidebar grouped by Subject & Class
    sidebar: [
      {
        text: 'Class 11 Physics',
        collapsed: false,
        items: [
          { text: '1. Units & Measurements', link: '/physics/class-11/units-and-measurements' },
          { text: '2. Motion in a Straight Line', link: '/physics/class-11/motion-in-a-straight-line' },
          { text: '3. Motion in a Plane', link: '/physics/class-11/motion-in-a-plane' },
          { text: '4. Laws of Motion', link: '/physics/class-11/laws-of-motion' },
          { text: '5. Work, Energy & Power', link: '/physics/class-11/work-energy-power' },
          { text: '6. System of Particles & Rotational Motion', link: '/physics/class-11/rotational-motion' },
          { text: '7. Gravitation', link: '/physics/class-11/gravitation' },
          { text: '8. Mechanical Properties of Solids', link: '/physics/class-11/mechanical-properties-of-solids' },
          { text: '9. Mechanical Properties of Fluids', link: '/physics/class-11/mechanical-properties-of-fluids' },
          { text: '10. Thermal Properties of Matter', link: '/physics/class-11/thermal-properties-of-matter' },
          { text: '11. Thermodynamics', link: '/physics/class-11/thermodynamics' },
          { text: '12. Kinetic Theory', link: '/physics/class-11/kinetic-theory' },
          { text: '13. Oscillations', link: '/physics/class-11/oscillations' },
          { text: '14. Waves', link: '/physics/class-11/waves' }
        ]
      },
      {
        text: 'Class 12 Physics',
        collapsed: true,
        items: [
          { text: '1. Electric Charges & Fields', link: '/physics/class-12/electric-charges-and-fields' },
          { text: '2. Electrostatic Potential & Capacitance', link: '/physics/class-12/electrostatic-potential-and-capacitance' },
          { text: '3. Current Electricity', link: '/physics/class-12/current-electricity' },
          { text: '4. Moving Charges & Magnetism', link: '/physics/class-12/moving-charges-and-magnetism' },
          { text: '5. Magnetism & Matter', link: '/physics/class-12/magnetism-and-matter' },
          { text: '6. Electromagnetic Induction', link: '/physics/class-12/electromagnetic-induction' },
          { text: '7. Alternating Current', link: '/physics/class-12/alternating-current' },
          { text: '8. Electromagnetic Waves', link: '/physics/class-12/electromagnetic-waves' },
          { text: '9. Ray Optics & Optical Instruments', link: '/physics/class-12/ray-optics' },
          { text: '10. Wave Optics', link: '/physics/class-12/wave-optics' },
          { text: '11. Dual Nature of Radiation & Matter', link: '/physics/class-12/dual-nature' },
          { text: '12. Atoms', link: '/physics/class-12/atoms' },
          { text: '13. Nuclei', link: '/physics/class-12/nuclei' },
          { text: '14. Semiconductor Electronics', link: '/physics/class-12/semiconductor-electronics' }
        ]
      },
      {
        text: 'Class 11 Chemistry',
        collapsed: true,
        items: [
          { text: '1. Some Basic Concepts of Chemistry', link: '/chemistry/class-11/some-basic-concepts' },
          { text: '2. Structure of Atom', link: '/chemistry/class-11/structure-of-atom' },
          { text: '3. Classification of Elements & Periodicity', link: '/chemistry/class-11/periodicity' },
          { text: '4. Chemical Bonding & Molecular Structure', link: '/chemistry/class-11/chemical-bonding' },
          { text: '5. Thermodynamics', link: '/chemistry/class-11/thermodynamics' },
          { text: '6. Equilibrium', link: '/chemistry/class-11/equilibrium' },
          { text: '7. Redox Reactions', link: '/chemistry/class-11/redox-reactions' },
          { text: '8. Organic Chemistry: Basic Principles (GOC)', link: '/chemistry/class-11/goc' },
          { text: '9. Hydrocarbons', link: '/chemistry/class-11/hydrocarbons' }
        ]
      },
      {
        text: 'Class 12 Chemistry',
        collapsed: true,
        items: [
          { text: '1. Solutions', link: '/chemistry/class-12/solutions' },
          { text: '2. Electrochemistry', link: '/chemistry/class-12/electrochemistry' },
          { text: '3. Chemical Kinetics', link: '/chemistry/class-12/chemical-kinetics' },
          { text: '4. d- and f-Block Elements', link: '/chemistry/class-12/d-and-f-block' },
          { text: '5. Coordination Compounds', link: '/chemistry/class-12/coordination-compounds' },
          { text: '6. Haloalkanes & Haloarenes', link: '/chemistry/class-12/haloalkanes-and-haloarenes' },
          { text: '7. Alcohols, Phenols & Ethers', link: '/chemistry/class-12/alcohols-phenols-ethers' },
          { text: '8. Aldehydes, Ketones & Carboxylic Acids', link: '/chemistry/class-12/aldehydes-ketones-carboxylic-acids' },
          { text: '9. Amines', link: '/chemistry/class-12/amines' },
          { text: '10. Biomolecules', link: '/chemistry/class-12/biomolecules' }
        ]
      },
      {
        text: 'Class 11 Mathematics',
        collapsed: true,
        items: [
          { text: '1. Sets', link: '/maths/class-11/sets' },
          { text: '2. Relations & Functions', link: '/maths/class-11/relations-and-functions' },
          { text: '3. Trigonometric Functions', link: '/maths/class-11/trigonometric-functions' },
          { text: '4. Complex Numbers & Quadratic Equations', link: '/maths/class-11/complex-and-quadratic' },
          { text: '5. Linear Inequalities', link: '/maths/class-11/linear-inequalities' },
          { text: '6. Permutations & Combinations', link: '/maths/class-11/permutations-and-combinations' },
          { text: '7. Binomial Theorem', link: '/maths/class-11/binomial-theorem' },
          { text: '8. Sequences & Series', link: '/maths/class-11/sequences-and-series' },
          { text: '9. Straight Lines', link: '/maths/class-11/straight-lines' },
          { text: '10. Conic Sections', link: '/maths/class-11/conic-sections' },
          { text: '11. Introduction to 3D Geometry', link: '/maths/class-11/intro-to-3d' },
          { text: '12. Limits & Derivatives', link: '/maths/class-11/limits-and-derivatives' },
          { text: '13. Statistics', link: '/maths/class-11/statistics' },
          { text: '14. Probability', link: '/maths/class-11/probability' }
        ]
      },
      {
        text: 'Class 12 Mathematics',
        collapsed: true,
        items: [
          { text: '1. Relations & Functions', link: '/maths/class-12/relations-and-functions' },
          { text: '2. Inverse Trigonometric Functions', link: '/maths/class-12/inverse-trigonometric-functions' },
          { text: '3. Matrices', link: '/maths/class-12/matrices' },
          { text: '4. Determinants', link: '/maths/class-12/determinants' },
          { text: '5. Continuity & Differentiability', link: '/maths/class-12/continuity-and-differentiability' },
          { text: '6. Application of Derivatives', link: '/maths/class-12/application-of-derivatives' },
          { text: '7. Integrals', link: '/maths/class-12/integrals' },
          { text: '8. Application of Integrals', link: '/maths/class-12/application-of-integrals' },
          { text: '9. Differential Equations', link: '/maths/class-12/differential-equations' },
          { text: '10. Vector Algebra', link: '/maths/class-12/vector-algebra' },
          { text: '11. Three Dimensional Geometry', link: '/maths/class-12/3d-geometry' },
          { text: '12. Linear Programming', link: '/maths/class-12/linear-programming' },
          { text: '13. Probability', link: '/maths/class-12/probability' }
        ]
      }
    ],

    // Right-side "On this page" outline (picks up your 6 ## sections)
    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    search: {
      provider: 'local'
    },

    docFooter: {
      prev: 'Previous Chapter',
      next: 'Next Chapter'
    }
  }
})
