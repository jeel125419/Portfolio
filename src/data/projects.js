// Project data — single source of truth.
// AgroPredict is intentionally excluded per PRD.md.
// Expected screenshot files live in public/screenshots/ (see README there).
// Set `image` to '/screenshots/<filename>.webp' once the real asset is added.

export const projectMeta = {
  featured: {
    id: 'projects',
    title: 'Featured projects',
    subtitle: 'Full-stack applications built end to end and deployed live.',
  },
  ml: {
    id: 'machine-learning',
    title: 'Machine learning',
    subtitle:
      'Interactive regression and prediction apps deployed on Streamlit.',
  },
  more: {
    id: 'more-projects',
    title: 'More & in progress',
    subtitle: 'Smaller experiments and current builds.',
    groups: {
      more: 'More',
      progress: 'In progress',
    },
  },
  labels: {
    live: 'Live',
    liveDemo: 'Live demo',
    code: 'Code',
    readCaseStudy: 'Read case study',
    hideCaseStudy: 'Hide case study',
    featuresHeading: 'Working today',
    progressTodo: 'TODO: list only features that work today.',
    screenshotPending: 'Screenshot coming soon',
    caseStudyFields: [
      { key: 'problem', label: 'Problem' },
      { key: 'approach', label: 'Approach' },
      { key: 'decision', label: 'One hard decision' },
      { key: 'result', label: 'Result' },
    ],
    caseStudyTodo:
      'TODO (Phase 5): Add problem, approach, one hard decision, and result.',
  },
}

export const projects = [
  {
    id: 'neo-watch',
    title: 'NEO Watch',
    group: 'featured', // featured | ml | more | progress
    summary:
      'Turns NASA asteroid data into plain-English information and stargazing tools: searchable catalog, science guide, visibility predictor, sky map, accounts, watchlists and observation log.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'NASA NeoWs'],
    repo: 'https://github.com/jeel125419/NEO-Watch',
    live: 'https://neo-watch-teal.vercel.app/',
    image: '/screenshots/neo-watch.webp',
    imageAlt:
      'NEO Watch dashboard showing solar system orbital telemetry overview, navigation tabs for catalog, sky map, visibility, watchlist, and observation log',
    note: null,
    // TODO: Confirm ML service description + stack before adding it to summary/tags.
    caseStudy: null,
  },
  {
    id: 'social-media-app',
    title: 'Social Media App',
    group: 'featured',
    summary:
      'A full-stack MERN social media application featuring user authentication, post creation, liking/unliking posts, commenting, and a social feed, built with Tailwind CSS and deployed on Vercel.',
    // Working features confirmed in requirement.md:
    // TODO: Verify whether "post creation" works today so summary and list stay exact.
    features: [
      'User authentication (sign up and log in)',
      'Liking and unliking posts',
      'Commenting on posts',
      'Social feed',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    repo: 'https://github.com/jeel125419/Social_Media_App',
    live: 'https://social-media-app-xi-eight.vercel.app/',
    image: '/screenshots/social-media-app.webp',
    imageAlt:
      'Social Media App interface showing the post composer, search bar, sort selector, and a published post card',
    note: null,
    caseStudy: null,
  },
  {
    id: 'old-phone-price-predictor',
    title: 'Old Phone Price Predictor',
    group: 'ml',
    summary:
      'A machine learning project that predicts the resale price of used smartphones based on their specifications, brand, age, RAM, storage, battery capacity, and usage using data analysis and regression models.',
    tags: ['Python', 'scikit-learn', 'pandas', 'Streamlit', 'Random Forest'],
    repo: 'https://github.com/jeel125419/Data_Science/tree/main/Old_Phone_Price_Prediction',
    live: 'https://old-phone-price-predict.streamlit.app/',
    image: '/screenshots/old-phone-price-predictor.webp',
    imageAlt:
      'Old Phone Price Prediction Streamlit form with brand, model, RAM, and internal storage selectors',
    note: 'May take a moment to wake up',
    caseStudy: null,
  },
  {
    id: 'student-performance-predictor',
    title: 'Student Performance Predictor',
    group: 'ml',
    summary:
      'A machine learning project that predicts academic performance based on study hours, attendance, previous scores, and other relevant parameters to analyze and estimate student outcomes.',
    tags: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Streamlit'],
    repo: 'https://github.com/jeel125419/Data_Science/tree/main/Student_Performance_Predictor',
    live: 'https://tkue3t24d3dtet7vapbccv.streamlit.app/',
    image: '/screenshots/student-performance-predictor.webp',
    imageAlt:
      'Student Performance Predictor Streamlit form with inputs for maths, reading, and writing scores',
    note: 'May take a moment to wake up',
    caseStudy: null,
  },
  {
    id: 'jscii-web',
    title: 'JSCII Web',
    group: 'more',
    summary:
      'A Python-based project introducing a custom character encoding format inspired by ASCII, letting users encode and decode text through a Streamlit web app.',
    tags: ['Python', 'Streamlit'],
    repo: 'https://github.com/jeel125419/JSCII-Web',
    live: 'https://jscii-web.streamlit.app/',
    image: '/screenshots/jscii-web.webp',
    imageAlt:
      'JSCII Encoder/Decoder Streamlit app with mode selector, text area, and Encode button',
    note: 'May take a moment to wake up',
    caseStudy: null,
  },
  {
    id: 'digital-wallet',
    title: 'Digital Wallet',
    group: 'progress',
    summary:
      'A digital wallet application for creating accounts, making ACID-compliant transactions, and viewing transaction history.',
    badge: 'In progress',
    features: [
      'Frontend UI displaying wallet and transactions',
      'Basic account creation (authentication not added yet)',
      'ACID-compliant transactions and transaction history',
      'Prevents duplicate transactions with the same UUID',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    repo: 'https://github.com/jeel125419/digital_wallet',
    live: null, // No live deployment yet
    image: null, // Optional screenshot not added yet
    imageAlt: 'Digital Wallet screenshot',
    note: null,
    caseStudy: null,
  },
]
