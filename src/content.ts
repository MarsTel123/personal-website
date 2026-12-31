// Every word a visitor can read lives in this file. Edit freely:
// no game code needs to change.

export interface PageContent {
  title: string;
  /** Path to a picture inside /public, for example 'images/desk.png'. Leave it empty for no picture. */
  image?: string;
  imageAlt?: string;
  /** Makes the picture a link, and shows all of it without cropping. */
  imageLink?: string;
  /** Show the picture upright beside the text instead of wide above it. */
  portrait?: boolean;
  /** Each entry is one paragraph. */
  lines: string[];
  /** `small` makes a plainer, smaller button. */
  buttons: { label: string; url: string; small?: boolean }[];
  note: string;
  /** Shows a list of options. Each one opens its own page, with a Back button. */
  options?: OptionPage[];
  /** Shows the options as large cards instead of a list. */
  cards?: boolean;
  /** Shows a list of awards, each with its icon. */
  awards?: Award[];
  /** Adds a message form that writes an email to this address. */
  contact?: ContactForm;
}

export interface OptionPage extends PageContent {
  /** Small text beside the title: a company, a year and so on. */
  subtitle: string;
  /** One line shown on the card. */
  summary?: string;
  /** Web address ending that opens this page directly: 'projects-larp' makes #projects-larp. */
  hash?: string;
  /** A titled part of the page, split into smaller topics. */
  about?: { title: string; topics: { title: string; lines: string[] }[] };
  /** Makes the title at the top a link. */
  titleLink?: string;
  /** Titled lists. An entry can start with a name in bold. */
  lists?: { title: string; items: { name?: string; text: string }[] }[];
  /** The "What I built" list. `builtTitle` gives it another heading. */
  built?: string[];
  builtTitle?: string;
  skills?: string[];
  /** A page that can be tried out here. `fullScreen` adds a button that opens it in a new tab. */
  demo?: { url: string; title: string; fullScreen?: boolean; note?: string };
  /** Steps for trying it on the visitor's own computer. */
  guide?: Guide;
  /** Path to a small picture inside /public, shown in the list. */
  icon?: string;
}

export interface Guide {
  title: string;
  intro: string;
  /** Each code block gets a Copy button. */
  steps: { text: string; code?: { label?: string; text: string }[] }[];
  note: string;
}

export interface Award {
  title: string;
  organization: string;
  date: string;
  /** Path to a small picture inside /public. */
  icon: string;
  /** Optional line above the description. */
  project?: string;
  description: string;
}

export interface ContactForm {
  email: string;
  subject: string;
  name: string;
  message: string;
  send: string;
  gmail: string;
  copy: string;
  copied: string;
  /** Shown after "send", because the email app does the actual sending. */
  sent: string;
}

/**
 * The name of each house. Used on its roof sign, on the signpost and as its page title.
 * Roof signs fit about 11 letters: A-Z, 0-9 and & - ' . !
 */
export const houseNames = {
  house1: 'About',
  house2: 'Projects',
  house3: 'Experience',
  house4: 'Awards',
  house5: 'Contact',
};

/** Panels, by house id. */
export const pages: Record<string, PageContent> = {
  house1: {
    title: houseNames.house1,
    image: 'images/ishank.jpg',
    imageAlt: 'Ishank taking a mirror selfie',
    portrait: true,
    lines: [
      "Hey, I'm Ishank! I'm a Computer Engineering student at UC Santa Barbara, and I love building things with robotics and AI. Most of my work is in computer vision and agentic workflows: helping machines make sense of what they see, and building AI systems that can plan and carry out multi-step tasks on their own.",
      "I also love playing Pokémon, if you couldn't tell from this website haha (fav game is Platinum if you were wondering). I wanted visiting it to feel like playing a game, so feel free to take a walk around the village and step into any house to learn more about what I do.",
      "When I'm not working, you can usually find me on the court playing basketball, volleyball, or badminton, or at a table playing card games with my friends and family.",
    ],
    buttons: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ishank-kadadi-bbb23327b/' },
      { label: 'GitHub', url: 'https://github.com/MarsTel123' },
      { label: 'Resume', url: 'Ishank-Kadadi-Resume.pdf' }, // the file is in /public
    ],
    note: '',
  },
  house2: {
    title: houseNames.house2,
    lines: ['Choose one to explore'],
    buttons: [],
    note: '',
    cards: true,
    options: [
      {
        title: 'EchoLens',
        subtitle: '2024 – 2025',
        summary: "Assistive glasses that spot danger and answer questions about what's ahead",
        icon: 'images/projects/echolens.png',
        hash: 'projects-echolens',
        image: 'images/echolens.jpg',
        imageAlt: 'Visit EchoLens: confidence in every step',
        imageLink: 'https://echoolens.wixstudio.com/echolens',
        lines: [
          'EchoLens helps visually impaired people travel more safely on foot. It watches for hazards and speaks up on its own, so the wearer never has to ask for a warning. When they want to know more, one tap lets them ask a question such as "Can I cross?" Audio reaches them through bone conduction, which leaves their ears open to traffic and other sounds around them.',
        ],
        lists: [{
          title: 'Key features',
          items: [
            { name: 'EchoScore', text: 'Our own algorithm for judging danger on the street. It draws on federal crash records and New York traffic-control data to rate objects by how often, and how severely, they feature in pedestrian accidents.' },
            { name: 'Safer paths', text: 'Object detection and pathfinding work together to guide the wearer toward safer objects and away from dangers such as cars.' },
            { name: 'Automatic alerts', text: 'Hazard warnings arrive without a request.' },
            { name: 'Tap and ask', text: "A tap connects to the cloud to answer questions about what's ahead." },
            { name: 'Bone-conduction audio', text: 'A transducer in front of the ear delivers sound without covering it.' },
          ],
        }],
        builtTitle: 'My role',
        built: [
          'Developed the platform with Python, PyTorch, OpenCV and Raspberry Pi',
          'Engineered the real-time object detection pipeline using YOLO and OpenCV',
          'Gathered user feedback with the San Diego Center for the Blind to improve accessibility, usability and real-world performance',
        ],
        skills: ['Python', 'PyTorch', 'OpenCV', 'YOLO', 'Raspberry Pi'],
        buttons: [{ label: 'EchoLens website', url: 'https://echoolens.wixstudio.com/echolens' }],
        note: '',
      },
      {
        title: 'Gesture Recognition',
        subtitle: '2026',
        summary: 'Real-time gesture recognition on an Arduino',
        icon: 'images/projects/gesture-recognition.png',
        hash: 'projects-gesture-recognition',
        image: '',
        imageAlt: '',
        lines: [
          'This system recognizes hand gestures in real time from motion sensor data. I worked on the full process, from collecting and labeling the data to running the trained model on an Arduino UNO Q.',
        ],
        built: [
          'A labeled motion dataset, collected with the Arduino Modulino Movement sensor and processed with Python, NumPy and pandas',
          'A signal-processing pipeline that uses FFT and spectral analysis to extract features and improve classification',
          'A classification model trained and optimized in Edge Impulse, deployed to the UNO Q and integrated into a real-time application',
        ],
        skills: ['Python', 'NumPy', 'pandas', 'SciPy', 'Edge Impulse', 'Arduino'],
        buttons: [],
        note: '',
      },
      {
        title: 'LARP',
        subtitle: '2025',
        summary: 'An interactive 3D robot arm built with linear algebra',
        icon: 'images/projects/larp.png',
        hash: 'projects-larp',
        image: '',
        imageAlt: '',
        lines: [
          'LARP is an interactive robot arm simulation that shows the math behind robotic movement. Moving the base, shoulder, elbow or wrist updates the arm in 3D, along with the transformation matrices that determine its position.',
        ],
        built: [
          'Forward kinematics for a four-joint arm, using chained 4x4 transformation matrices',
          'Matrix math and 3D rendering written from scratch in JavaScript, with no external libraries',
          "A live display of each joint's matrix and the position of the arm's tip",
          'Joint sliders and a camera that can orbit and zoom',
        ],
        skills: ['JavaScript', 'Linear Algebra', 'Forward Kinematics', '3D Graphics', 'HTML Canvas'],
        demo: { url: 'demos/robot_arm.html', title: 'LARP robot arm demo', fullScreen: true },
        buttons: [{ label: 'GitHub', url: 'https://github.com/MarsTel123/LARP' }],
        note: '',
      },
      {
        title: 'Jarvis',
        subtitle: '2026',
        summary: 'A personal AI assistant that can use a web browser',
        icon: 'images/projects/jarvis.png',
        hash: 'projects-jarvis',
        image: '',
        imageAlt: '',
        lines: [
          'Jarvis is a personal AI assistant built around an agentic workflow. It takes a request in plain language, decides which tools it needs, and works through the steps until it has an answer.',
          'You can talk to it by saying "Jarvis" with your request, or type instead. It runs on your own computer, either in a terminal or in a side panel in Chrome.',
        ],
        about: {
          title: 'How it works',
          topics: [
            {
              title: 'The agent loop',
              lines: [
                'Each request goes to Claude along with a list of tools: check the time, save a fact, recall saved facts, and use the browser. When Claude picks a tool, Jarvis runs it and sends the result back, and the loop repeats until there is a final answer. If a tool fails, Claude sees the error and can try another way.',
              ],
            },
            {
              title: 'Using the web',
              lines: [
                'For anything on a website, Jarvis hands the task to a Browser Use agent that can open sites, search, click, fill in forms and read pages, taking up to 40 steps per task. It can work in the Chrome you already have open or in a separate browser without your logins.',
              ],
            },
            {
              title: 'Listening for its name',
              lines: [
                'Jarvis adjusts to background noise, notices when someone starts and stops talking, and turns the speech into text on the computer itself with a Whisper model. It only acts on requests addressed to it, so "Hey Jarvis, what time is it?" works but mentioning Jarvis in passing does not. Only the text of those requests is sent to Claude, never the sound.',
              ],
            },
            {
              title: 'The Chrome extension',
              lines: [
                'A side panel in Chrome streams the microphone to a small FastAPI server on the same computer, shows the conversation, and can read replies out loud. On a Mac, the server starts and stops along with Chrome.',
              ],
            },
            {
              title: 'Staying in control',
              lines: [
                'In ask mode, Jarvis waits for approval before each browser task. In auto mode, it goes ahead without asking. Only the user can switch modes: it is deliberately not one of the tools, so a web page cannot talk Jarvis into it.',
                'The browser is blocked from a list of banking and payment sites, and told to stop and report back before buying, sending, posting or deleting anything. A Stop button ends a request partway through. These reduce accidents, but they are not guarantees.',
              ],
            },
          ],
        },
        built: [
          'A Python assistant that chooses and runs tools using the Claude API',
          'Browser control for carrying out tasks on websites',
          'Hands-free voice input with a wake word and on-device speech recognition',
          'A Chrome extension with a side panel, connected to a local server that only accepts requests from it',
          'Memory for saving facts between conversations',
          'Safeguards, including an ask mode that needs approval for each browser task, a Stop button and a list of blocked sites',
        ],
        skills: ['Python', 'Claude API', 'Browser Use', 'AI Agents', 'FastAPI', 'Whisper', 'JavaScript', 'Chrome Extensions'],
        guide: {
          title: 'Try Jarvis on your computer',
          intro: 'Jarvis controls a real browser, so it runs on your computer instead of on this page. Setup takes a few commands in a terminal.',
          steps: [
            { text: 'Have these ready: Python 3.11 or newer, Git, Google Chrome, and an Anthropic API key from console.anthropic.com. Requests are billed to your own Anthropic account.' },
            {
              text: 'Download and install it.',
              code: [
                { label: 'Mac or Linux', text: 'git clone https://github.com/MarsTel123/jarvis\ncd jarvis\npython3 -m venv .venv\n.venv/bin/python -m pip install -r requirements.txt' },
                { label: 'Windows', text: 'git clone https://github.com/MarsTel123/jarvis\ncd jarvis\npy -m venv .venv\n.venv\\Scripts\\python -m pip install -r requirements.txt' },
              ],
            },
            {
              text: 'In the jarvis folder, make a file named .env with these two lines, and paste your key after the first equals sign. Never share this file. The second line gives Jarvis a separate browser without your logins.',
              code: [{ text: 'ANTHROPIC_API_KEY=\nJARVIS_BROWSER=separate' }],
            },
            {
              text: 'Start it in typing mode.',
              code: [
                { label: 'Mac or Linux', text: '.venv/bin/python jarvis.py --text' },
                { label: 'Windows', text: '.venv\\Scripts\\python jarvis.py --text' },
              ],
            },
            { text: 'Type "ask mode" first, so it checks with you before using the browser. Then try "What time is it?", "Remember that I like basketball", or "Find the top story on Hacker News". Type "quit" to stop.' },
          ],
          note: "Good to know: the browser agent writes and runs Python on your computer and isn't sandboxed, so read each task before approving it. Voice and the Chrome extension are explained in the README on GitHub.",
        },
        buttons: [{ label: 'GitHub', url: 'https://github.com/MarsTel123/jarvis' }],
        note: '',
      },
      {
        title: 'LiveMatch',
        subtitle: '2026',
        summary: 'An off-campus housing platform that takes students from search to lease',
        icon: 'images/projects/livematch.png',
        hash: 'projects-livematch',
        image: '',
        imageAlt: '',
        titleLink: 'https://live-match-phi.vercel.app/',
        lines: [
          'LiveMatch helps college students find off-campus housing and helps landlords find student tenants. Students see homes near their school with a personal match score, then swipe right to send their profile to the landlord. If the landlord approves, the two can chat, arrange a tour and work toward a lease, all in the same app. I developed my own algorithm for matching students with homes, along with a system that creates their lease contracts.',
        ],
        lists: [
          {
            title: 'How it works',
            items: [
              { name: 'Students', text: 'Set a school, budget and must-haves, swipe through ranked homes, then chat with landlords who approve them' },
              { name: 'Landlords', text: 'List a property in a six-step wizard, review applicants and how they plan to pay, then approve the right tenants' },
            ],
          },
          {
            title: 'What I developed',
            items: [
              { name: 'House-matching algorithm', text: "My own algorithm first removes homes where the student doesn't meet the landlord's requirements. It then scores the rest from 0 to 100 on budget, distance to campus, must-haves, nice-to-haves, neighborhood and landlord fit. It learns from every swipe, so recommendations become more personal over time." },
              { name: 'Lease contract generator', text: 'Landlords complete a guided form covering rent, deposits, pets, utilities, California disclosures and more. My system calculates the total due and fills in a California lease agreement as a Word document.' },
              { text: 'Real-time messaging between matched students and landlords' },
              { text: 'Map-based housing search' },
            ],
          },
        ],
        skills: ['TypeScript', 'React', 'Next.js', 'Supabase', 'Tailwind CSS', 'Google Maps API', 'Recommendation Algorithms'],
        demo: { url: 'https://live-match-phi.vercel.app/', title: 'LiveMatch', note: 'This is the live site. To sign in or create an account, use Visit LiveMatch to open it in its own tab.' },
        buttons: [
          { label: 'Visit LiveMatch', url: 'https://live-match-phi.vercel.app/' },
          { label: 'View code', url: 'https://github.com/MarsTel123/Live_Match', small: true },
        ],
        note: '',
      },
    ],
  },
  house3: {
    title: houseNames.house3,
    lines: [],
    buttons: [],
    note: '',
    options: [
      {
        title: 'Research Intern',
        subtitle: 'Pellegrini Lab',
        icon: 'images/experience/pellegrini.png',
        image: 'images/pellegrini-paper.png',
        imageAlt: 'Read the paper: Comparative domain analysis of vertebrate proteomes identifies a conserved core domain signature spanning nonteleost fish, amphibians, and reptiles. Journal of Evolutionary Biology, 2026.',
        imageLink: 'https://doi.org/10.1093/jeb/voag136',
        lines: [
          'As a research intern with the Pellegrini Lab, I worked on a Python-based machine learning pipeline for visualizing how species are related to one another. I used Python and NumPy to work with the data, and applied UMAP, a technique that condenses complex, high-dimensional data into a simple visual map where similar species appear close together. Over a year and a half of remote work, I strengthened my skills in scientific programming, machine learning, and data visualization, and gained experience with the research process through to a published paper.',
        ],
        buttons: [
          { label: 'Research paper', url: 'https://doi.org/10.1093/jeb/voag136' },
          { label: 'UMAP of Life', url: 'https://umap.mcdb.ucla.edu/v2/' },
        ],
        note: '',
      },
      {
        title: 'Summer Intern',
        subtitle: 'Rove',
        icon: 'images/experience/rove.png',
        image: 'images/rove.jpg',
        imageAlt: 'Rove: Travel the World for Free',
        lines: [
          'During the summer of 2025, I interned remotely at Rove, where I developed a tool for tracking flight prices and deals. I used Python to build the algorithm that follows prices and identifies deals, and designed the user interface that presents them. Owning both sides of the tool helped me grow as a full-stack developer, building my skills in algorithm design, interface development, and connecting backend logic to a product people can use.',
        ],
        buttons: [],
        note: '',
      },
      {
        title: 'Chief Technology Officer',
        subtitle: 'Markov Fellowship',
        icon: 'images/experience/markov-logo.png',
        image: 'images/markov.png',
        imageAlt: 'Visit Markov: AI Fellowships For High Schoolers',
        imageLink: 'https://www.markov.app/',
        lines: [
          'As Chief Technology Officer of the Markov Fellowship, I developed the frontend and backend of an AI-powered coding platform that generated more than $2,000 in revenue. I used React and TypeScript to build the platform, and developed my skills in full-stack development, building AI-powered products, and technical decision-making. Holding the role for a year and a half also taught me how to take a product from code to something people will pay for.',
        ],
        buttons: [{ label: 'Markov', url: 'https://www.markov.app/' }],
        note: '',
      },
    ],
  },
  house4: {
    title: houseNames.house4,
    lines: [],
    buttons: [],
    note: '',
    awards: [
      {
        title: 'USACO Gold Division',
        organization: 'USA Computing Olympiad',
        date: 'May 2025',
        icon: 'images/awards/usaco.png',
        description: 'Reached the Gold division of the USA Computing Olympiad, a competitive programming contest focused on algorithms and problem-solving.',
      },
      {
        title: 'International Logic Olympiad, 2nd Place',
        organization: 'Stanford University',
        date: 'July 2024',
        icon: 'images/awards/logic.png',
        description: 'Placed second in the International Logic Olympiad, a competition in logic and reasoning. It was also a lot of fun.',
      },
      {
        title: 'USA Biology Olympiad Semifinalist',
        organization: 'Center for Excellence in Education',
        date: 'February 2024',
        icon: 'images/awards/biology.png',
        description: 'Advanced to the semifinal round of the USA Biology Olympiad by scoring in the top 5% on the national Open Exam.',
      },
      {
        title: 'Conrad Innovator',
        organization: 'Conrad Challenge',
        date: 'May 2024',
        icon: 'images/awards/conrad.png',
        project: 'Project: EchoLens: AI-powered assistive glasses',
        description: 'Named a Conrad Innovator in the Conrad Challenge, a global STEM innovation and entrepreneurship competition, for excelling in its Innovation Stage.',
      },
    ],
  },
  house5: {
    title: houseNames.house5,
    lines: ['get in touch with me :)'],
    buttons: [],
    note: '',
    contact: {
      email: 'ishankkadadi5283@gmail.com',
      subject: 'Hello from your website',
      name: 'Your name',
      message: 'Message',
      send: 'Open in email app',
      gmail: 'Open in Gmail',
      copy: 'Copy',
      copied: 'Copied!',
      sent: 'Your email should open with the message filled in. Press send there to finish. If nothing opened, copy the address above.',
    },
  },
};

/** Dialogue. Each string is one box of text; the interact key moves to the next. */
export const texts: Record<string, string[]> = {
  signpost: [
    `North-west: ${houseNames.house4}.  North: ${houseNames.house2}.`,
    `West: ${houseNames.house3}.  East, over the bridge: ${houseNames.house5}.`,
    `South-east: ${houseNames.house1}.`,
  ],
  well: ['The water is cool and clear.'],
  // House 1
  bed: ['A soft quilt, still warm from the sun.'],
  fireplace: ['The fire crackles quietly.'],
  chest: ['Neatly folded blankets.'],
  // House 2
  workbench: ['A half-finished gadget. It ticks now and then.'],
  toolshelf: ['Cogs, springs and jars of tiny screws.'],
  crate: ['Spare parts, sorted by colour.'],
  // House 3
  bookshelf: ['Rows of well-loved books.'],
  armchair: ['The perfect spot for a long chapter.'],
  bookpile: ['A teetering stack, waiting to be shelved.'],
  // House 4
  piano: ['One key is a little out of tune.'],
  guitar: ['The strings hum when you walk past.'],
  paints: ['The paint is still wet.'],
  // House 5
  pigeonholes: ['Every letter has its own little nook.'],
  parcels: ['Wrapped with care and tied with ribbon.'],
  mailbag: ['Ready for the morning round.'],
};

export const title = {
  /** Browser tab, and the logo: A-Z, 0-9 and & - ' . ! Long names wrap onto a second line. */
  name: 'Ishank Kadadi',
  subtitle: 'Computer Engineering student at UC Santa Barbara',
  start: 'Press Enter to start',
  startTouch: 'Tap to start',
};

export const ui = {
  map: 'Map',
  // Hints inside a house. {name} becomes the name of that house's page.
  hintGo: 'Walk up to the arrow',
  hintUse: 'Press E to open {name}',
  hintUseTouch: 'Tap A to open {name}',
  close: 'Close',
  menuStart: 'Start',
  menuControls: 'Controls',
  back: 'Back',
  built: 'What I built',
  skills: 'Skills',
  demo: 'Try it',
  demoClose: 'Close demo',
  demoFull: 'Full screen',
  guideClose: 'Hide steps',
  copy: 'Copy',
  copied: 'Copied!',
  controls: [
    ['Walk', 'WASD or arrow keys'],
    ['Run', 'Hold Shift'],
    ['Look or use', 'E, Space or Enter'],
    ['Show or hide map', 'M'],
    ['Close a page', 'Escape'],
  ],
  controlsTouch: [
    ['Walk', 'D-pad'],
    ['Look or use', 'A button'],
    ['Show or hide map', 'Tap the map'],
    ['Close a page', 'X button'],
  ],
};
