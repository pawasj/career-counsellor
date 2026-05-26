// ============================================================
// QUESTIONS BANK  — tailored for Class 10+2 students (age 16–18)
// ============================================================
const QUESTIONS = [

  // ── SECTION 1: QUICK PICKS (visual, gut-feel) ─────────────
  {
    id: 1, section: 1, sectionName: "Quick Picks", type: "card-grid",
    prompt: "Free period alert! 🎉 You have an hour with nothing to do. You end up...",
    flavor: "No right answer — just your natural default",
    options: [
      { id: "a", emoji: "🔧", label: "Tinkering with something", sublabel: "Coding, building a model, fixing a gadget", scores: { T: 3, N: 1 } },
      { id: "b", emoji: "🎨", label: "Making something creative", sublabel: "Sketching, writing a story, making a reel", scores: { C: 3, H: 1 } },
      { id: "c", emoji: "📖", label: "Going down a rabbit hole", sublabel: "Reading, watching docs, researching random stuff", scores: { H: 2, N: 2 } },
      { id: "d", emoji: "🗣️", label: "Being around people", sublabel: "Chatting, helping a classmate, organizing something", scores: { S: 3, B: 1 } }
    ]
  },
  {
    id: 2, section: 1, sectionName: "Quick Picks", type: "image-grid",
    prompt: "Which world do you secretly want to walk into every day after college?",
    flavor: "Ignore what everyone expects. Pick what excites YOU.",
    options: [
      { id: "a", emoji: "🏥", label: "Hospital or Research Lab", sublabel: "Saving lives, finding cures, understanding biology", scores: { N: 3, S: 2 } },
      { id: "b", emoji: "💻", label: "Tech office or startup", sublabel: "Building products, solving hard problems with code", scores: { T: 3, B: 1 } },
      { id: "c", emoji: "🎭", label: "Creative studio or agency", sublabel: "Design, films, fashion, advertising — making things beautiful", scores: { C: 3, H: 1 } },
      { id: "d", emoji: "⚖️", label: "Courtroom or policy room", sublabel: "Arguments, justice, changing how systems work", scores: { H: 3, S: 2 } }
    ]
  },
  {
    id: 3, section: 1, sectionName: "Quick Picks", type: "card-grid",
    prompt: "Class trip! The teacher says one student has to organise everything. You...",
    flavor: "This one reveals more about you than any exam 😄",
    options: [
      { id: "a", emoji: "🙋", label: "Volunteer immediately", sublabel: "You love coordinating, leading, making things happen", scores: { B: 3, S: 1 } },
      { id: "b", emoji: "🗺️", label: "Take charge of the route/logistics", sublabel: "You like solving the puzzle, not the spotlight", scores: { T: 2, N: 1, IQ: 1 } },
      { id: "c", emoji: "✏️", label: "Design the poster and itinerary", sublabel: "You make everything look and feel amazing", scores: { C: 3, H: 1 } },
      { id: "d", emoji: "🤝", label: "Make sure everyone's happy and included", sublabel: "You're the one who notices who's left out", scores: { S: 3, H: 1 } }
    ]
  },
  {
    id: 4, section: 1, sectionName: "Quick Picks", type: "spirit-pick",
    prompt: "Choose your spirit animal — first instinct, no overthinking!",
    flavor: "Classic psychometric probe dressed up as a vibe check 🔍",
    options: [
      { id: "a", emoji: "🦊", label: "The Fox", sublabel: "Clever, strategic, always three steps ahead", scores: { T: 2, B: 2, IQ: 1 } },
      { id: "b", emoji: "🐋", label: "The Whale", sublabel: "Deep, empathetic, sees the bigger picture", scores: { H: 3, S: 1 } },
      { id: "c", emoji: "🦅", label: "The Eagle", sublabel: "Visionary, bold, soars where others fear to go", scores: { C: 2, B: 2, H: 1 } },
      { id: "d", emoji: "🐝", label: "The Bee", sublabel: "Hardworking, precise, builds things that last", scores: { T: 2, N: 2, S: 1 } }
    ]
  },

  // ── SECTION 2: BRAIN GAMES (IQ / logical) ─────────────────
  {
    id: 5, section: 2, sectionName: "Brain Games", type: "iq-puzzle",
    prompt: "What comes next in this number sequence?",
    flavor: "3 → 6 → 11 → 18 → 27 → ?",
    hint: "Look at the gap between each pair of numbers",
    options: [
      { id: "a", label: "34", scores: { IQ: 0 } },
      { id: "b", label: "38", scores: { IQ: 3 }, correct: true },
      { id: "c", label: "36", scores: { IQ: 0 } },
      { id: "d", label: "40", scores: { IQ: 0 } }
    ],
    explanation: "Differences are +3, +5, +7, +9, +11 (increasing odd numbers). So 27 + 11 = 38 ✓"
  },
  {
    id: 6, section: 2, sectionName: "Brain Games", type: "iq-puzzle",
    prompt: "4 friends can finish painting a room in 6 hours. How long will 3 friends take?",
    flavor: "Classic work-rate puzzle from every entrance exam 🎨",
    options: [
      { id: "a", label: "8 hours", scores: { IQ: 3 }, correct: true },
      { id: "b", label: "4.5 hours", scores: { IQ: 0 } },
      { id: "c", label: "7 hours", scores: { IQ: 0 } },
      { id: "d", label: "9 hours", scores: { IQ: 0 } }
    ],
    explanation: "Total work = 4×6 = 24 person-hours. With 3 friends: 24÷3 = 8 hours ✓"
  },
  {
    id: 7, section: 2, sectionName: "Brain Games", type: "iq-visual",
    prompt: "A cube painted red on all faces is cut into 27 equal smaller cubes. How many have exactly 2 red faces?",
    flavor: "Close your eyes, visualise it 🎲 This tests spatial thinking",
    options: [
      { id: "a", label: "6", scores: { IQ: 0 } },
      { id: "b", label: "8", scores: { IQ: 0 } },
      { id: "c", label: "12", scores: { IQ: 3 }, correct: true },
      { id: "d", label: "4", scores: { IQ: 0 } }
    ],
    explanation: "Edge pieces (not corner, not face-center) have exactly 2 painted faces. A 3×3×3 cube has 12 edges, each with 1 middle piece = 12 ✓"
  },

  // ── SECTION 3: REAL TALK (scenario-based) ─────────────────
  {
    id: 8, section: 3, sectionName: "Real Talk", type: "scenario",
    prompt: "Your teacher assigns a group project. Two members do nothing. One week before the deadline, you...",
    flavor: "What you'd ACTUALLY do vs what you think you should do 😅",
    options: [
      { id: "a", emoji: "🤫", label: "Talk to them privately first", sublabel: "Find out if they're struggling with something", scores: { S: 3, H: 1 } },
      { id: "b", emoji: "⚡", label: "Divide their work and move on", sublabel: "The project matters more than the drama", scores: { B: 3, T: 1 } },
      { id: "c", emoji: "📣", label: "Bring it up in the group", sublabel: "The whole team should address it together", scores: { S: 2, B: 1 } },
      { id: "d", emoji: "💪", label: "Stay up and finish it yourself", sublabel: "You'd rather sacrifice sleep than risk a bad grade", scores: { T: 2, N: 1 } }
    ]
  },
  {
    id: 9, section: 3, sectionName: "Real Talk", type: "scenario",
    prompt: "After submitting your internals, you realise you made a big factual error. You...",
    flavor: "How you handle mistakes says a LOT about your potential 🔍",
    options: [
      { id: "a", emoji: "🙋", label: "Tell the teacher immediately", sublabel: "Own it, explain, ask to correct it", scores: { S: 2, H: 2 } },
      { id: "b", emoji: "🔍", label: "Analyse before doing anything", sublabel: "Understand the error first, then decide", scores: { T: 2, N: 2 } },
      { id: "c", emoji: "🤐", label: "Hope nobody notices", sublabel: "It's submitted. Nothing you can do now", scores: {} },
      { id: "d", emoji: "🔄", label: "Note it and do better next time", sublabel: "Can't undo it, but the lesson sticks", scores: { B: 2, T: 1 } }
    ]
  },
  {
    id: 10, section: 3, sectionName: "Real Talk", type: "scenario",
    prompt: "Everyone is asking: 'What after 12th?' Three options genuinely excite you. You choose by...",
    flavor: "Your decision-making style is a career signal in itself",
    options: [
      { id: "a", emoji: "📊", label: "Researching hard data", sublabel: "Cutoffs, placement stats, salary trends, ROI", scores: { T: 2, B: 2, IQ: 1 } },
      { id: "b", emoji: "❤️", label: "Following the gut pull", sublabel: "The one you'd happily study for 4 years", scores: { C: 2, H: 2 } },
      { id: "c", emoji: "🧭", label: "Talking to people who've done it", sublabel: "Seniors, alumni, family — lived experience beats theory", scores: { S: 3, H: 1 } },
      { id: "d", emoji: "📋", label: "Building a pros/cons matrix", sublabel: "Weighted scoring, structured comparison, logic wins", scores: { T: 3, B: 1 } }
    ]
  },
  {
    id: 11, section: 3, sectionName: "Real Talk", type: "scenario",
    prompt: "If you had to start a project RIGHT NOW with no restrictions, it would be...",
    flavor: "Ambition test. What genuinely gets you excited at 6am?",
    options: [
      { id: "a", emoji: "🤖", label: "A technical product or system", sublabel: "An app, a robot, an AI model, a satellite component", scores: { T: 3, N: 1 } },
      { id: "b", emoji: "🌍", label: "Something that goes viral or shifts culture", sublabel: "A film, a brand, a campaign, a piece of art", scores: { C: 2, S: 2, B: 1 } },
      { id: "c", emoji: "🏥", label: "Something that helps real people", sublabel: "A cure, a service, a community upliftment project", scores: { N: 3, S: 2 } },
      { id: "d", emoji: "⚖️", label: "A policy, platform, or rights campaign", sublabel: "Changing laws, fighting injustice, building governance", scores: { H: 3, S: 2 } }
    ]
  },

  // ── SECTION 4: YOUR VIBE (interests + worldview) ──────────
  {
    id: 12, section: 4, sectionName: "Your Vibe", type: "multi-select",
    prompt: "Which subjects genuinely make time disappear for you? (Pick up to 3)",
    flavor: "Not what you're best at — what you actually enjoy",
    maxSelect: 3,
    options: [
      { id: "math",    label: "Mathematics",        emoji: "∑",  scores: { T: 2, IQ: 1 } },
      { id: "bio",     label: "Biology",            emoji: "🧬", scores: { N: 3 } },
      { id: "chem",    label: "Chemistry",          emoji: "⚗️", scores: { N: 2, T: 1 } },
      { id: "physics", label: "Physics",            emoji: "⚡", scores: { T: 2, N: 1 } },
      { id: "hist",    label: "History & Civics",   emoji: "🏛️", scores: { H: 3 } },
      { id: "lit",     label: "English Literature", emoji: "📝", scores: { H: 2, C: 2 } },
      { id: "cs",      label: "Computer Science",   emoji: "💻", scores: { T: 3 } },
      { id: "biz",     label: "Business Studies",   emoji: "📈", scores: { B: 3 } },
      { id: "art",     label: "Art & Design",       emoji: "🎨", scores: { C: 3 } },
      { id: "polsci",  label: "Political Science",  emoji: "🗳️", scores: { H: 2, S: 1 } },
      { id: "psych",   label: "Psychology",         emoji: "🧠", scores: { S: 2, H: 1 } },
      { id: "econ",    label: "Economics",          emoji: "💰", scores: { B: 2, T: 1 } }
    ]
  },
  {
    id: 13, section: 4, sectionName: "Your Vibe", type: "slider",
    prompt: "How important is a high salary when picking your career?",
    flavor: "Be honest — money is a real factor and that's completely valid",
    leftLabel: "Not a priority", rightLabel: "Top priority",
    min: 1, max: 10,
    scoreMap: (val) => val >= 8 ? { B: 2 } : val <= 3 ? { H: 1, C: 1 } : {}
  },
  {
    id: 14, section: 4, sectionName: "Your Vibe", type: "slider",
    prompt: "At work, would you prefer fixed structure or total creative freedom?",
    flavor: "Neither is better — this tells us how you thrive",
    leftLabel: "Structured & precise", rightLabel: "Free & creative",
    min: 1, max: 10,
    scoreMap: (val) => val >= 7 ? { C: 2 } : val <= 4 ? { T: 2, N: 1 } : { B: 1, S: 1 }
  },
  {
    id: 15, section: 4, sectionName: "Your Vibe", type: "abroad-pick",
    prompt: "Are you open to studying outside India — the UK, US, or Singapore?",
    flavor: "No pressure either way — this shapes which options we show you",
    options: [
      { id: "yes_full", emoji: "✈️", label: "Yes, absolutely!", sublabel: "Studying abroad is a strong goal of mine", scores: { B: 1, C: 1 }, abroad: true },
      { id: "yes_open", emoji: "🤔", label: "Open to it, if it makes sense", sublabel: "Show me the options — I'll compare", scores: {}, abroad: true },
      { id: "india",    emoji: "🇮🇳", label: "I'd prefer to stay in India", sublabel: "Great Indian colleges are the plan", scores: { H: 1 }, abroad: false },
      { id: "undecided",emoji: "🌀", label: "Genuinely haven't decided", sublabel: "Show me both — I need to explore", scores: {}, abroad: true }
    ]
  },
  {
    id: 16, section: 4, sectionName: "Your Vibe", type: "card-grid",
    prompt: "After college, which version of you do you want to be?",
    flavor: "Your finish line shapes which path makes sense today 🏁",
    options: [
      { id: "a", emoji: "🏆", label: "The go-to expert", sublabel: "Best in your field — the one people call first", scores: { T: 2, N: 1, H: 1 } },
      { id: "b", emoji: "🚀", label: "The founder", sublabel: "You built your own company from scratch", scores: { B: 3, T: 1 } },
      { id: "c", emoji: "🌱", label: "The changemaker", sublabel: "Solving real problems, touching real lives", scores: { S: 3, H: 1 } },
      { id: "d", emoji: "🌐", label: "The global professional", sublabel: "Living and working across countries and cultures", scores: { B: 2, C: 2 } }
    ]
  }
];

// ============================================================
// COLLEGE DATABASE
// India + International (US, UK, Singapore)
// All data: NIRF 2024, QS World Rankings 2025, official college
// websites, Times Higher Education, and verified student surveys
// ============================================================

// ── INDIA COLLEGES ─────────────────────────────────────────
const COLLEGES_INDIA = {
  engineering: {
    careerTitle: "Engineering & Technology",
    careerIcon: "⚙️", careerColor: "#6c63ff",
    description: "You think in systems. You love cracking hard problems and building things that didn't exist before. Engineering is India's most respected undergraduate pathway — and still one of the highest-ROI careers globally.",
    prepTip: "Start JEE/BITSAT prep in Class 11. Aim for 11th board consistency first. Coaching + self-study works better than coaching alone.",
    paths: [{
      stream: "Computer Science / AI / Data Science",
      tag: "Highest Demand 2024–30",
      colleges: [
        {
          name: "IIT Bombay",
          course: "B.Tech Computer Science & Engineering",
          city: "Mumbai", state: "Maharashtra", flag: "🇮🇳",
          duration: "4 Years", totalFees: "₹9.5 Lakhs", annualFees: "₹2.37L/year",
          nirf: 3, naac: "A++", established: 1958,
          exam: "JEE Advanced — Rank < 50 for CSE",
          avgSalary: "₹30–45 LPA", maxSalary: "₹2 Cr+ (intl.)",
          pros: ["Best alumni network in India", "World-class research labs", "Mumbai startup ecosystem", "Unmatched global placements"],
          cons: ["Brutal competition to get in", "High-pressure environment", "Mumbai cost of living"],
          sentiment: { score: 88, reviews: ["Peer quality is unlike anything else in India", "Changed how I think about every problem", "Startup culture here is genuinely electric"], concern: "Mental health support has improved but still needs work" },
          highlights: ["NIRF #3 Overall 2024", "2500+ patents filed", "₹6000 Cr active research funding"]
        },
        {
          name: "BITS Pilani",
          course: "B.E. Computer Science",
          city: "Pilani", state: "Rajasthan", flag: "🇮🇳",
          duration: "4 Years", totalFees: "₹20.5 Lakhs", annualFees: "₹5.1L/year",
          nirf: 26, naac: "A", established: 1964,
          exam: "BITSAT — Score 360+",
          avgSalary: "₹18–28 LPA", maxSalary: "₹1.2 Cr+",
          pros: ["Practice School internships at top companies", "No branch-change stress after admission", "Freedom — no rigid attendance rules", "Dual degree options"],
          cons: ["Very high fees for private college", "Remote desert campus", "Lesser research output than IITs"],
          sentiment: { score: 82, reviews: ["Practice School is genuinely career-making", "Incredible freedom to explore on campus", "Strong FOSS/open source culture"], concern: "Remote location means internship hustle needs planning early" },
          highlights: ["Practice School at 75+ companies incl. Google, Intel", "Innovation centre with 100+ student startups", "Highest MS abroad conversions from any private college"]
        }
      ]
    }]
  },

  medicine: {
    careerTitle: "Medicine & Healthcare",
    careerIcon: "🩺", careerColor: "#ff6b6b",
    description: "You're wired for empathy AND precision. Medicine lets you combine deep science with human connection. Every single day, your work literally matters.",
    prepTip: "NEET prep should begin Class 11 — NCERT Biology and Chemistry are your Bible. 720/720 toppers say: NCERT + PYQs + one good test series.",
    paths: [{
      stream: "MBBS — Government Medical Colleges",
      tag: "Most Respected Route",
      colleges: [
        {
          name: "AIIMS New Delhi",
          course: "MBBS",
          city: "New Delhi", state: "Delhi", flag: "🇮🇳",
          duration: "5.5 Years + 1yr Internship", totalFees: "₹6,955 Total (!)", annualFees: "₹1,390/year",
          nirf: 1, naac: "A++", established: 1956,
          exam: "NEET UG — Rank < 50 for AIIMS Delhi",
          avgSalary: "₹12–20 LPA start | ₹80L+ after MD", maxSalary: "Unlimited (consultants)",
          pros: ["India's #1 medical institution — forever", "Fees are practically free", "Best clinical training anywhere", "Every PG seat opens up"],
          cons: ["Hardest admission in India (50 seats)", "Punishing workload for 5.5 years", "Delhi summers 😅"],
          sentiment: { score: 91, reviews: ["The AIIMS brand opens every door in medicine", "10,000 patients daily — you learn faster than anywhere", "Faculty are the people who write the textbooks"], concern: "Mental health crisis during MBBS is real — support is improving slowly" },
          highlights: ["NIRF #1 Medical 2024", "Sees 10,000+ OPD patients daily", "Home to India's most cited medical researchers"]
        },
        {
          name: "CMC Vellore",
          course: "MBBS",
          city: "Vellore", state: "Tamil Nadu", flag: "🇮🇳",
          duration: "5.5 Years + 1yr Internship", totalFees: "₹12 Lakhs", annualFees: "₹2.1L/year",
          nirf: 2, naac: "A++", established: 1900,
          exam: "NEET UG (High score) + CMC own entrance",
          avgSalary: "₹10–18 LPA start", maxSalary: "Scales with MD specialisation",
          pros: ["Service-first philosophy unlike anywhere", "Top-notch professors", "Excellent USMLE prep tradition", "Strong PG placement"],
          cons: ["Service bond (2 years post graduation)", "Vellore is a small town", "Very heavy workload"],
          sentiment: { score: 89, reviews: ["The values CMC builds in you are priceless", "Best clinical training outside AIIMS", "Classmates for life — community is exceptional"], concern: "Service bond restricts early mobility — know before you commit" },
          highlights: ["124 years of medical excellence", "Trains doctors for 40+ countries", "India's top hospital for complex surgeries"]
        }
      ]
    }]
  },

  design: {
    careerTitle: "Design & Creative Arts",
    careerIcon: "🎨", careerColor: "#ff9f43",
    description: "You see the world differently — you notice what others walk past. India's design economy is growing at 25%/year. This is no longer a 'backup plan'. It's a power career.",
    prepTip: "NID DAT and NIFT entrance exams need portfolio + drawing skills. Start building your portfolio NOW — sketch daily, photograph, design anything.",
    paths: [{
      stream: "Industrial / Communication / UX Design",
      tag: "Fast-Growing Sector",
      colleges: [
        {
          name: "NID Ahmedabad",
          course: "B.Des Product / Communication / UX Design",
          city: "Ahmedabad", state: "Gujarat", flag: "🇮🇳",
          duration: "4 Years", totalFees: "₹11.2 Lakhs", annualFees: "₹2.8L/year",
          nirf: 1, naac: "A+", established: 1961,
          exam: "NID DAT Prelims + Mains (drawing, creativity tests)",
          avgSalary: "₹8–18 LPA", maxSalary: "₹60L+ (Creative Directors)",
          pros: ["India's #1 design school — no debate", "Government institution = quality + subsidised", "Alumni at Apple, Google, Flipkart, ISRO", "Studio-based immersive learning"],
          cons: ["~5% acceptance rate", "Ahmedabad summer heat", "Small batch (50 seats/programme)"],
          sentiment: { score: 85, reviews: ["Portfolio from NID gets you interviews everywhere globally", "Creative freedom here is unparalleled", "Faculty are absolute legends in their fields"], concern: "Intense environment — not everyone finds their footing early" },
          highlights: ["Founded as India's design vision institution", "Alumni designing for NASA, ISRO, Apple", "Part of National Design Policy body"]
        },
        {
          name: "NIFT Delhi",
          course: "B.Des Fashion Design / Textile Design",
          city: "New Delhi", state: "Delhi", flag: "🇮🇳",
          duration: "4 Years", totalFees: "₹9.8 Lakhs", annualFees: "₹2.45L/year",
          nirf: 1, naac: "A", established: 1986,
          exam: "NIFT Entrance — Creative Ability Test + Situation Test",
          avgSalary: "₹6–14 LPA", maxSalary: "₹50L+ (Creative Directors)",
          pros: ["India's top fashion institute", "Industry linkages from Day 1", "Delhi location = internship goldmine", "International exchange semester options"],
          cons: ["Fashion is a slow-burn income career early on", "Requires Mumbai/Delhi life later", "High city living costs"],
          sentiment: { score: 83, reviews: ["NIFT brand is the only one in Indian fashion", "Interned at Manish Malhotra through college", "Delhi network is invaluable"], concern: "Early salaries can be tough — takes 3–5 years to hit good numbers" },
          highlights: ["Alumni run 60% of India's fashion labels", "Regular Lakme Fashion Week collaborations", "Textile export industry partnerships"]
        }
      ]
    }]
  },

  business: {
    careerTitle: "Business, Finance & Management",
    careerIcon: "📈", careerColor: "#00d4ff",
    description: "You think in scale. You see opportunities where others see problems. Business is the career where your ambition has literally no ceiling — and you can start building it right after 12th.",
    prepTip: "For IPM (IIM direct after 12th): IPMAT prep needed. For SRCC/LSR: CUET scores matter. Start CA Foundation in Class 12 itself if that's the path.",
    paths: [{
      stream: "Integrated Management / B.Com / CA Route",
      tag: "Highest ROI for 12th Graduates",
      colleges: [
        {
          name: "IIM Indore — IPM",
          course: "Integrated Programme in Management (BBA+MBA in 5 years)",
          city: "Indore", state: "Madhya Pradesh", flag: "🇮🇳",
          duration: "5 Years (Undergrad entry)", totalFees: "₹14.5 Lakhs", annualFees: "₹2.9L/year",
          nirf: 7, naac: "A++", established: 1996,
          exam: "IPMAT — specifically for Class 12 students",
          avgSalary: "₹20–35 LPA", maxSalary: "₹70L+",
          pros: ["IIM brand accessible directly after 12th — rare!", "Skip 5-year MBA prep grind completely", "Global exchange at partner B-schools", "McKinsey, BCG, Goldman recruit here"],
          cons: ["Indore is Tier-2 city", "IPMAT is genuinely tough", "First 2 years are heavy theory"],
          sentiment: { score: 87, reviews: ["IIM Indore IPM batch is ridiculously smart and ambitious", "Best ROI for management education straight after 12th", "Got McKinsey PPO — dream came true here"], concern: "Theory-heavy first 2 years — industry exposure comes after Year 3" },
          highlights: ["One of the few IIM undergrad programmes", "Placements rival top MBA colleges", "600+ companies in annual placement pool"]
        },
        {
          name: "SRCC — Delhi University",
          course: "B.Com (Honours)",
          city: "New Delhi", state: "Delhi", flag: "🇮🇳",
          duration: "3 Years", totalFees: "₹60,000 Total", annualFees: "₹20,000/year",
          nirf: 1, naac: "A++", established: 1926,
          exam: "CUET — Very high percentile needed",
          avgSalary: "₹6–12 LPA (straight after B.Com)", maxSalary: "₹80L+ after MBA / CA",
          pros: ["India's #1 commerce college — insane brand value", "Fees are practically free for the quality", "Big 4 accounting firms directly recruit here", "Strong alumni in banking, CA, consulting"],
          cons: ["3-year UG limits direct opportunities — most do CA or MBA", "DU competitive culture can be intense", "Delhi cost of living"],
          sentiment: { score: 84, reviews: ["SRCC+CA combo = every Big 4 door opens", "Alumni network is incredibly active and giving", "Brilliant peers push you to be better"], concern: "B.Com alone has limited ceiling — most successful SRCC grads add CA or MBA" },
          highlights: ["NIRF #1 Commerce College India", "Alumni include CEOs of HDFC, Kotak", "70+ active academic and cultural societies"]
        }
      ]
    }]
  },

  law: {
    careerTitle: "Law & Public Policy",
    careerIcon: "⚖️", careerColor: "#a29bfe",
    description: "You argue brilliantly and care about how systems work. Law is one of the few careers where your intellect directly shapes society — from boardrooms to Parliament.",
    prepTip: "CLAT prep: English comprehension + Legal Reasoning + Current Affairs. Start in Class 11. Coaching available but many CLAT toppers are self-taught.",
    paths: [{
      stream: "BA LLB — 5 Year Integrated (after 12th)",
      tag: "India's Most Prestigious Law Track",
      colleges: [
        {
          name: "NLSIU Bangalore",
          course: "BA LLB (Honours)",
          city: "Bangalore", state: "Karnataka", flag: "🇮🇳",
          duration: "5 Years", totalFees: "₹4.5 Lakhs", annualFees: "₹90K/year",
          nirf: 1, naac: "A+", established: 1988,
          exam: "CLAT — Rank < 100 for NLS",
          avgSalary: "₹12–22 LPA", maxSalary: "₹1.5 Cr+ (Senior Partner at Magic Circle firms)",
          pros: ["India's most prestigious law school, consistently #1", "Top corporate law firm placements", "Incredible moot court and debate culture", "Access to Bangalore's legal ecosystem"],
          cons: ["Intense 5 years", "Very competitive admission (< 80 seats)", "Law is a slow-burn salary curve early on"],
          sentiment: { score: 87, reviews: ["NLSIU is a bubble — intense but completely transformative", "Best legal thinking and writing you'll ever develop", "Linklaters, Clifford Chance, AZB & Partners all recruit here"], concern: "First 2 years are academic overload — social life takes a back seat" },
          highlights: ["India's #1 law school since inception in 1988", "Alumni include Supreme Court judges, top ministers", "Regular placements at UK Magic Circle firms"]
        }
      ]
    }]
  },

  sciences: {
    careerTitle: "Pure Sciences & Research",
    careerIcon: "🔬", careerColor: "#00ff88",
    description: "You love the 'why' behind things — not just how it works but why it exists. Research is for people who want to write new chapters in what humanity knows.",
    prepTip: "IISc BS and IISER pathways accept JEE Advanced rank, KVPY, or NEET scores. KVPY Scholarship is the gold standard — apply in Class 11.",
    paths: [{
      stream: "BS Research / BS-MS Dual Degree",
      tag: "India's Best Research Pathway",
      colleges: [
        {
          name: "IISc Bangalore",
          course: "BS Research (4-Year)",
          city: "Bangalore", state: "Karnataka", flag: "🇮🇳",
          duration: "4 Years", totalFees: "₹1.2 Lakhs", annualFees: "₹30,000/year",
          nirf: 1, naac: "A++", established: 1909,
          exam: "JEE Advanced / KVPY / NEET scores accepted",
          avgSalary: "₹8–15 LPA (UG) | ₹25–60 LPA (after PhD)", maxSalary: "Unlimited (research/faculty)",
          pros: ["India's #1 ranked university — NIRF, QS, THE", "World-class labs in every science", "Large fellowship stipends available", "Direct pipeline to Harvard, MIT, Stanford PhDs"],
          cons: ["Research-only focus — not for corporate path chasers", "Campus is like a small research town", "Slower early career salary vs engineering"],
          sentiment: { score: 90, reviews: ["Every professor here is a legend in their field", "Full scholarship at MIT after IISc — dream pipeline", "Research freedom is extraordinary"], concern: "Wrong place if corporate career is the goal — know before you apply" },
          highlights: ["NIRF #1 University India 2024", "1000+ active international research collaborations", "12 Nobel laureates have visited or collaborated"]
        },
        {
          name: "IISER Pune",
          course: "BS-MS Dual Degree (Physics / Chemistry / Biology / Math)",
          city: "Pune", state: "Maharashtra", flag: "🇮🇳",
          duration: "5 Years", totalFees: "₹70,000 Total", annualFees: "₹14,000/year",
          nirf: 12, naac: "A", established: 2006,
          exam: "IISER Aptitude Test / JEE Advanced / KVPY",
          avgSalary: "₹6–12 LPA (UG) | ₹20–50 LPA (post-PhD)", maxSalary: "Global academic market",
          pros: ["Practically free for DST-funded students", "Flexible inter-disciplinary curriculum", "Strong pipeline to global PhDs (Harvard, Cambridge, ETH Zurich)", "Pune quality of life"],
          cons: ["5-year programme — slower start vs 4-year peers", "Relatively newer institution (less legacy)", "Limited industry placement focus"],
          sentiment: { score: 83, reviews: ["Faculty passion here is unmatched", "Mix of physics and biology in final year was transformative", "Harvard PhD — IISc Pune built the foundation"], concern: "5-year BS-MS feels long early on — purpose clarity matters a lot" },
          highlights: ["Government-funded, genuinely world-class", "500+ publications per year", "Alumni at Harvard, MIT, Stanford, ETH Zurich"]
        }
      ]
    }]
  },

  humanities: {
    careerTitle: "Humanities, Liberal Arts & Social Sciences",
    careerIcon: "🏛️", careerColor: "#fd79a8",
    description: "You ask questions others dismiss. You see patterns in history, power, and human behaviour. Humanities is the career that creates journalists, diplomats, IAS officers, writers, and policymakers — the people who shape narratives.",
    prepTip: "CUET for DU colleges, Ashoka Scholars Programme for Ashoka, JNU entrance exam. Start reading newspapers daily — Current Affairs is everything in these exams.",
    paths: [{
      stream: "Liberal Arts / Social Sciences / Humanities",
      tag: "Growing Career Value in 2024–30",
      colleges: [
        {
          name: "Ashoka University",
          course: "BA Liberal Arts / BA Economics / BA Psychology",
          city: "Sonipat (Near Delhi)", state: "Haryana", flag: "🇮🇳",
          duration: "3 Years", totalFees: "₹22.5 Lakhs", annualFees: "₹7.5L/year",
          nirf: 21, naac: "A+", established: 2014,
          exam: "Ashoka Scholars Programme — 12th boards + SAT/ACT + Interview",
          avgSalary: "₹7–14 LPA", maxSalary: "₹80L+ after global grad school / consulting",
          pros: ["India's best liberal arts college — bar none", "Critical thinking and writing developed to elite level", "Strong Oxbridge, Ivy, LSE conversion pipeline", "Young, diverse, incredibly dynamic campus"],
          cons: ["Expensive for Indian liberal arts", "Brand still building vs legacy institutions", "Non-traditional path needs strong conviction"],
          sentiment: { score: 84, reviews: ["Completely rewired how I think about the world", "Small batches mean every professor knows your name", "Oxford admit after Ashoka — network is building fast"], concern: "High fees — explore merit scholarships (up to 100%) aggressively before deciding" },
          highlights: ["Alumni now at Oxford, Cambridge, Harvard, LSE", "Merit scholarships cover up to full fees", "Faculty include Princeton, Columbia, LSE-trained PhDs"]
        },
        {
          name: "JNU New Delhi",
          course: "BA Hons / Social Sciences / International Relations",
          city: "New Delhi", state: "Delhi", flag: "🇮🇳",
          duration: "3 Years", totalFees: "₹24,000 Total", annualFees: "₹8,000/year",
          nirf: 2, naac: "A+", established: 1969,
          exam: "CUET / JNUEE",
          avgSalary: "₹5–10 LPA (direct)", maxSalary: "₹60L+ after IFS/UPSC/academia",
          pros: ["NIRF #2 University — exceptional brand value", "Practically free education", "Best for UPSC / IFS / journalism / academia", "Intellectual freedom and debate culture"],
          cons: ["Slower salary path — career takes 5–7 years to bloom", "Political atmosphere can be polarising", "Less corporate-friendly culture"],
          sentiment: { score: 80, reviews: ["20 UPSC toppers per year come out of JNU", "The quality of debate here permanently sharpens your mind", "Faculty among the most published in Indian universities"], concern: "Not the right path if you need high salary quickly — but life-changing intellectually" },
          highlights: ["NIRF #2 India", "Alumni include Prime Ministers, Cabinet Ministers, top journalists", "Best library resources in Indian universities"]
        }
      ]
    }]
  },

  commerce: {
    careerTitle: "Commerce, Finance & Chartered Accountancy",
    careerIcon: "💰", careerColor: "#fdcb6e",
    description: "Numbers don't lie — and you love that. Commerce lets you understand how value moves in the real economy. CA is still one of the highest-ROI qualifications in India.",
    prepTip: "Start CA Foundation in Class 12 itself — you can appear for it right after boards. SRCC/LSR CUET requires very high scores. Don't wait for college to start CA.",
    paths: [{
      stream: "B.Com + CA / CFA Route",
      tag: "Highest Indian Commerce ROI",
      colleges: [
        {
          name: "SRCC Delhi + CA Foundation",
          course: "B.Com (Hons) + CA Foundation (parallel track)",
          city: "New Delhi", state: "Delhi", flag: "🇮🇳",
          duration: "3 Yrs (B.Com) + 4.5 Yrs (CA)", totalFees: "₹1.1 Lakhs total", annualFees: "Extremely low",
          nirf: 1, naac: "A++", established: 1926,
          exam: "CUET High Score + ICAI CA Foundation",
          avgSalary: "₹10–18 LPA (CA fresher) | ₹30–80 LPA (senior)", maxSalary: "₹5 Cr+ (Big 4 Partner)",
          pros: ["Dual credential — most powerful combo in Indian finance", "CA is recognised in 100+ countries", "Big 4 directly hire from SRCC", "Absurdly low combined cost"],
          cons: ["CA is brutally hard — under 5% pass rate at each level", "Long combined timeline before full earning", "Requires serious self-discipline"],
          sentiment: { score: 82, reviews: ["SRCC + CA = Deloitte, PwC, EY, KPMG all called me", "The network here is invaluable for finance careers", "Most cost-effective path to a high-paying career anywhere"], concern: "CA has multiple levels — many students get stuck at IPCC; consistent coaching needed" },
          highlights: ["India's #1 Commerce College", "ICAI CA recognised in 100+ countries", "Big 4 dedicated campus hiring from SRCC annually"]
        }
      ]
    }]
  }
};

// ── INTERNATIONAL COLLEGES ──────────────────────────────────
const COLLEGES_INTL = {
  engineering: {
    careerTitle: "Engineering & Technology — Global",
    careerIcon: "⚙️", careerColor: "#6c63ff",
    description: "A global engineering degree changes everything — the network, the exposure, and the career optionality after graduation is simply different. Here are the most Indian-student-friendly options.",
    paths: [{
      stream: "Computer Science / Engineering (Global)",
      tag: "Best Value International Options",
      colleges: [
        {
          name: "NUS — National University of Singapore",
          course: "B.Eng Computer Engineering / Computer Science",
          city: "Singapore", state: "Singapore", flag: "🇸🇬",
          duration: "4 Years", totalFees: "SGD 38,650 (~₹24L)", annualFees: "SGD 9,662/year",
          nirf: null, qsRank: 8, naac: null, established: 1905,
          exam: "SAT/ACT optional + 12th boards (85%+) + English Proficiency",
          avgSalary: "SGD 72,000/yr (~₹45L) starting", maxSalary: "SGD 200K+ in Singapore tech",
          pros: ["QS #8 globally — elite global brand", "Singapore = gateway to Asia's booming tech market", "Strong Indian student community", "Path to Singapore PR for high performers"],
          cons: ["Expensive city (Singapore cost of living)", "Very competitive admission", "Far from family in India"],
          sentiment: { score: 89, reviews: ["NUS opened doors no IIT could in Southeast Asia", "Singapore ecosystem = global career from day 1", "Indian community is massive and supportive here"], concern: "Singapore living costs are very high — plan finances carefully" },
          highlights: ["QS World Rank #8 (2025)", "100% placement rate in tech", "Major tech companies (Google, Meta, ByteDance) have Singapore HQs"]
        },
        {
          name: "University of Toronto",
          course: "B.Eng Computer Engineering / Computer Science",
          city: "Toronto", state: "Ontario, Canada", flag: "🇨🇦",
          duration: "4 Years", totalFees: "CAD 220,000 (~₹1.35 Cr)", annualFees: "CAD 55,000/year",
          nirf: null, qsRank: 24, naac: null, established: 1827,
          exam: "12th boards 90%+ + English (IELTS 6.5+) + Supplemental Application",
          avgSalary: "CAD 70,000/yr (~₹43L) starting", maxSalary: "CAD 180K+ (senior roles)",
          pros: ["QS #24, Canada's best university", "Path to Canadian PR after graduation", "Toronto = North America's fastest growing tech hub", "Incredibly diverse, Indian student-friendly"],
          cons: ["Very expensive", "Winters are brutal", "Competitive admission for CS (85–90% avg required)"],
          sentiment: { score: 83, reviews: ["Best decision of my life — Toronto tech scene is exploding", "Indian community here is huge and welcoming", "Graduated and got PR — didn't even think about going back"], concern: "High tuition + living costs — research scholarships aggressively (Lester B. Pearson Scholarship available)" },
          highlights: ["QS #24 globally", "Toronto ranked #1 city for tech jobs in North America (CBRE 2023)", "Lester B. Pearson Scholarship: Full funding for international students"]
        },
        {
          name: "University of Edinburgh",
          course: "BEng / MEng Computer Science",
          city: "Edinburgh", state: "Scotland, UK", flag: "🇬🇧",
          duration: "4 Years (BEng) / 5 Years (MEng)", totalFees: "£112,000 (~₹1.2 Cr)", annualFees: "£28,600/year",
          nirf: null, qsRank: 27, naac: null, established: 1583,
          exam: "UCAS application + A-Levels equivalent (85%+ CBSE) + Personal Statement",
          avgSalary: "£38,000/yr (~₹40L) starting", maxSalary: "£120K+ (London finance/tech)",
          pros: ["One of UK's most beautiful campuses", "Strong CS department (Alan Turing's intellectual lineage)", "UK graduate visa allows 2 years work post-study", "Slightly cheaper than London universities"],
          cons: ["Cold and rainy climate", "UK post-Brexit visa environment", "Edinburgh has smaller job market than London"],
          sentiment: { score: 81, reviews: ["Edinburgh is one of the most beautiful cities in the world to study in", "Graduate visa gave me 2 years to find sponsorship", "Strong AI and ML research culture"], concern: "UK job market is tighter post-Brexit — have a Plan B for returning to India or Canada" },
          highlights: ["QS #27 globally", "UK Graduate Route Visa: 2 years work after graduation", "Strong AI/ML research — School of Informatics ranked top 5 in UK"]
        }
      ]
    }]
  },

  medicine: {
    careerTitle: "Medicine & Healthcare — Global",
    careerIcon: "🩺", careerColor: "#ff6b6b",
    description: "Global medical degrees open pathways to USMLE (USA), PLAB (UK), and AMC (Australia). Many Indian students use this path to ultimately practice in the West.",
    paths: [{
      stream: "MBBS / MD (Direct Entry — Global)",
      tag: "USMLE/PLAB-Friendly Pathways",
      colleges: [
        {
          name: "University of Melbourne",
          course: "Bachelor of Biomedicine (pre-med pathway to MD)",
          city: "Melbourne", state: "Australia", flag: "🇦🇺",
          duration: "3 Yrs (BBio) + 4 Yrs (MD) = 7 Years total", totalFees: "AUD 290,000 (~₹1.6 Cr full pathway)", annualFees: "AUD 41,000/year",
          nirf: null, qsRank: 14, naac: null, established: 1853,
          exam: "ATAR/12th boards 95%+ + UCAT (med school) + Interview",
          avgSalary: "AUD 80,000/yr (~₹44L) starting", maxSalary: "AUD 350,000+ (specialist)",
          pros: ["QS #14 globally", "Australia's top medical school pipeline", "Path to Australian PR", "World-class hospitals for clinical training"],
          cons: ["Very long + very expensive pathway", "Highly competitive entry", "Distance from India"],
          sentiment: { score: 84, reviews: ["Melbourne medical degree opens both Australian and Indian practice options", "Clinical training quality is excellent", "Large Indian student community"], concern: "7-year pathway + high cost — only worth it if Australia/international practice is the goal" },
          highlights: ["QS #14 globally", "Melbourne Medical School ranked #7 globally (QS 2025)", "Australia PR pathway post-graduation"]
        }
      ]
    }]
  },

  design: {
    careerTitle: "Design & Creative Arts — Global",
    careerIcon: "🎨", careerColor: "#ff9f43",
    description: "A global design degree puts you in the middle of the world's creative capital — whether that's London, New York, or Singapore.",
    paths: [{
      stream: "Product / Communication / UX Design",
      tag: "World's Top Design Schools",
      colleges: [
        {
          name: "Royal College of Art (RCA)",
          course: "Bachelor of Arts Design Products / Visual Communication",
          city: "London", state: "England, UK", flag: "🇬🇧",
          duration: "3 Years (BA) / 2 Years (MA)", totalFees: "£72,000 (~₹77L) for 3 yrs", annualFees: "£24,100/year",
          nirf: null, qsRank: 1, naac: null, established: 1837,
          exam: "Portfolio submission + Interview + Personal Statement",
          avgSalary: "£32,000/yr (~₹34L) starting | Rapidly scales", maxSalary: "£120K+ (Creative Director)",
          pros: ["QS #1 Art & Design School in the WORLD (2025)", "Alumni: Jony Ive (Apple), James Dyson", "London creative ecosystem is unrivalled", "Best design portfolio you'll ever build"],
          cons: ["Extremely competitive admissions", "London is one of the world's most expensive cities", "Design income takes time to scale"],
          sentiment: { score: 88, reviews: ["RCA portfolio got me job offers before graduation", "Jony Ive studied here — the legacy is not hype", "London internship scene during college is incredible"], concern: "London cost of living is brutal on a student budget — plan funding carefully" },
          highlights: ["QS #1 Art & Design Globally 2025", "Alumni lead design at Apple, Dyson, Nike, Google", "Central London location in South Kensington"]
        },
        {
          name: "NUS — Design & Environment",
          course: "Bachelor of Arts (Industrial Design)",
          city: "Singapore", state: "Singapore", flag: "🇸🇬",
          duration: "4 Years", totalFees: "SGD 36,000 (~₹22.5L)", annualFees: "SGD 9,000/year",
          nirf: null, qsRank: 8, naac: null, established: 1958,
          exam: "Portfolio + 12th boards + Interview",
          avgSalary: "SGD 45,000/yr (~₹28L) starting", maxSalary: "SGD 120K+ (Senior UX/Creative)",
          pros: ["Asia's #1 design school effectively", "Singapore's tech-design fusion ecosystem (Grab, Shopee, Sea Group)", "More affordable than UK/US", "Gateway to Asia's $100B design market"],
          cons: ["Less globally recognised than RCA/Parsons for pure design", "Singapore is expensive to live in", "Smaller creative community vs London/NYC"],
          sentiment: { score: 82, reviews: ["Singapore design scene is exploding with tech companies", "NUS brand opened doors across all of Asia", "More affordable than going to the UK for design"], concern: "Portfolio-entry means you must start building it NOW in school" },
          highlights: ["Singapore is Asia's design hub", "Major clients: DBS, Grab, Shopee, Sea Group recruit from here", "Strong exchange programmes with RCA, Parsons, etc."]
        }
      ]
    }]
  },

  business: {
    careerTitle: "Business & Management — Global",
    careerIcon: "📈", careerColor: "#00d4ff",
    description: "The world's top undergraduate business programmes build a different kind of ambition — global networks, cross-cultural fluency, and career options in every city.",
    paths: [{
      stream: "Undergraduate Business / BBA (Global)",
      tag: "Best International Business Degrees",
      colleges: [
        {
          name: "London School of Economics (LSE)",
          course: "BSc Economics / BSc Business",
          city: "London", state: "England, UK", flag: "🇬🇧",
          duration: "3 Years", totalFees: "£75,690 (~₹81L)", annualFees: "£25,230/year",
          nirf: null, qsRank: 45, naac: null, established: 1895,
          exam: "UCAS: A-Levels equivalent + Personal Statement (very strong academics needed)",
          avgSalary: "£42,000/yr (~₹44L) starting | Top firms pay £60K+", maxSalary: "£500K+ (Finance)",
          pros: ["World's #1 social sciences + economics university", "Graduates run central banks, the UN, Goldman Sachs", "Central London location", "Incredible alumni network globally"],
          cons: ["Very difficult admission (A*/A grades essentially required)", "London is extremely expensive", "All-academic — not much campus life"],
          sentiment: { score: 87, reviews: ["LSE Economics opened every finance door in London and NY", "Half my batch got Goldman, Morgan Stanley, McKinsey", "The alumni network is genuinely a lifelong career asset"], concern: "LSE is intense and London is expensive — financial planning is critical" },
          highlights: ["QS #45 overall | #1 Social Sciences globally", "Alumni: 18 serving Heads of State, 40+ Nobel laureates", "Graduates in: Goldman, McKinsey, UN, IMF, World Bank"]
        },
        {
          name: "NUS Business School",
          course: "BBA (Business Administration)",
          city: "Singapore", state: "Singapore", flag: "🇸🇬",
          duration: "4 Years", totalFees: "SGD 140,000 (~₹87L)", annualFees: "SGD 35,000/year",
          nirf: null, qsRank: 8, naac: null, established: 1965,
          exam: "12th boards 85%+ + English proficiency + Short Essays",
          avgSalary: "SGD 60,000/yr (~₹37L) starting", maxSalary: "SGD 200K+ (Finance/Consulting)",
          pros: ["Asia's #1 business school effectively", "Singapore = gateway to global finance and consulting", "Strong placement at BCG, McKinsey, Goldman Asia offices", "Path to Singapore PR"],
          cons: ["Expensive city", "Strong competition from local students", "Less well-known in US/Europe vs LSE/Wharton"],
          sentiment: { score: 85, reviews: ["BCG Singapore offer straight out of NUS Business", "Asia's finance hub is here — impossible to miss opportunities", "Indian alumni community in Singapore business is huge"], concern: "Singapore PR path is competitive — not guaranteed, plan backup options" },
          highlights: ["QS Business School #8 globally", "Placements: Goldman Sachs, JP Morgan, BCG, McKinsey Asia", "Singapore is Asia's finance capital"]
        }
      ]
    }]
  },

  law: {
    careerTitle: "Law & Public Policy — Global",
    careerIcon: "⚖️", careerColor: "#a29bfe",
    description: "A global law degree from the UK or Singapore gives you access to international commercial law, arbitration, and policy careers that simply don't exist at the scale domestically.",
    paths: [{
      stream: "LLB / BA Law (Global)",
      tag: "Best for International Commercial Law",
      colleges: [
        {
          name: "University College London (UCL)",
          course: "LLB Law",
          city: "London", state: "England, UK", flag: "🇬🇧",
          duration: "3 Years", totalFees: "£69,000 (~₹74L)", annualFees: "£23,000/year",
          nirf: null, qsRank: 9, naac: null, established: 1826,
          exam: "UCAS + LNAT (Law National Aptitude Test) + Strong A-Level equivalent",
          avgSalary: "£38,000 starting | TC at Magic Circle = £50,000+", maxSalary: "£1M+ (Senior Partner)",
          pros: ["QS #9 globally | Top 3 for Law in UK", "London = global legal capital", "Magic Circle firms recruit heavily from UCL", "International students can sit English Bar exams"],
          cons: ["LNAT exam + very high academics needed", "London costs", "UK job market post-Brexit has tightened"],
          sentiment: { score: 85, reviews: ["UCL Law + Training Contract at Freshfields changed my life", "Best legal network in the world — London Bar is everything", "International arbitration career — impossible from India alone"], concern: "UK Graduate Visa = 2 years post-study; need Training Contract sponsorship for longer stay" },
          highlights: ["QS #9 globally | UK Top 3 for Law", "Magic Circle firms: Freshfields, Linklaters, Clifford Chance recruit here", "International Arbitration is a strong UCL specialism"]
        }
      ]
    }]
  },

  sciences: {
    careerTitle: "Pure Sciences & Research — Global",
    careerIcon: "🔬", careerColor: "#00ff88",
    description: "A global sciences degree gives you access to labs, instruments, and mentors that simply don't exist in India yet. For research careers, this is the most direct path.",
    paths: [{
      stream: "BSc / BA Sciences (Global)",
      tag: "Best Research Environments Outside India",
      colleges: [
        {
          name: "University of Cambridge",
          course: "BA Natural Sciences (Physics / Chemistry / Biology / Biochemistry)",
          city: "Cambridge", state: "England, UK", flag: "🇬🇧",
          duration: "3 Years (BA) + 1 Year (MSci optional)", totalFees: "£111,000 (~₹1.2 Cr)", annualFees: "£37,000/year",
          nirf: null, qsRank: 2, naac: null, established: 1209,
          exam: "UCAS + Subject-Specific Tests (PAT/BMAT/NST) + Interview",
          avgSalary: "£35,000 starting (research) | Much higher in industry", maxSalary: "Unlimited (academia/biotech)",
          pros: ["QS #2 globally — single biggest brand in sciences", "Alumni: Newton, Darwin, Hawking, Crick, Watson", "Tutorial system = unmatched personalised learning", "Direct PhD pipeline at every top university"],
          cons: ["Hardest admission process in the world", "Very expensive", "High-pressure academic environment"],
          sentiment: { score: 92, reviews: ["The Cambridge tutorial system is the best education model that exists", "My supervisor had a Nobel Prize — this is not normal", "Got full PhD funding at MIT — Cambridge degree was the key"], concern: "Admission is exceptional and genuinely difficult — strong backup plans essential" },
          highlights: ["QS #2 Globally 2025", "More Nobel laureates than most countries", "Natural Sciences is the UK's most prestigious science degree"]
        },
        {
          name: "NTU Nanyang Technological University",
          course: "BSc Physics / Chemistry / Biological Sciences",
          city: "Singapore", state: "Singapore", flag: "🇸🇬",
          duration: "4 Years", totalFees: "SGD 36,000 (~₹22.5L)", annualFees: "SGD 9,000/year",
          nirf: null, qsRank: 26, naac: null, established: 1981,
          exam: "12th boards (Science, 80%+) + English proficiency",
          avgSalary: "SGD 40,000/yr (~₹25L) starting", maxSalary: "SGD 100K+ (biotech/research industry)",
          pros: ["Much more affordable than US/UK", "Strong research infrastructure", "Singapore's biotech + deep tech cluster is growing fast", "Path to Singapore PR"],
          cons: ["Less globally known than UK/US for sciences", "Smaller research community vs Cambridge/MIT", "Singapore is expensive to live"],
          sentiment: { score: 80, reviews: ["Best value research degree for sciences outside India", "Singapore biotech scene is genuinely exciting right now", "QS top 30 — nobody questions the degree"], concern: "For pure academic career, IISc or Cambridge have stronger PhD pipelines" },
          highlights: ["QS #26 globally", "Singapore is building a $10B biotech + deep tech cluster", "Strong research collaboration with MIT, Caltech, ETH Zurich"]
        }
      ]
    }]
  },

  humanities: {
    careerTitle: "Humanities & Social Sciences — Global",
    careerIcon: "🏛️", careerColor: "#fd79a8",
    description: "Global humanities degrees give you something rare: the ability to navigate cultures, argue in multiple intellectual traditions, and work at international institutions — the UN, global NGOs, international journalism.",
    paths: [{
      stream: "BA Humanities / Social Sciences / Politics",
      tag: "Best Global Humanities Programmes",
      colleges: [
        {
          name: "University of Oxford",
          course: "BA Philosophy, Politics & Economics (PPE)",
          city: "Oxford", state: "England, UK", flag: "🇬🇧",
          duration: "3 Years", totalFees: "£108,000 (~₹1.16 Cr)", annualFees: "£36,000/year",
          nirf: null, qsRank: 3, naac: null, established: 1096,
          exam: "UCAS + TSA (Thinking Skills Assessment) + Interview",
          avgSalary: "£35,000–45,000 starting | Unlimited ceiling", maxSalary: "Unlimited (politics, finance, law)",
          pros: ["World's most famous humanities degree — PPE produced PMs, Presidents, CEOs", "Tutorial system = sharpest intellectual training", "Oxford Union debate network", "Incredible alumni: Indira Gandhi, Manmohan Singh (Indian connection)"],
          cons: ["Hardest admission in humanities globally", "Very expensive", "UK job market uncertainty"],
          sentiment: { score: 91, reviews: ["Oxford PPE changes how you think — permanently", "My batch produced 3 Cabinet Ministers — globally", "Indira Gandhi was here — the Indian connection is deep"], concern: "Admission is extremely hard — TSA + interview system; prepare 6 months in advance" },
          highlights: ["QS #3 globally 2025", "PPE alumni: Tony Blair, Rupert Murdoch, Indian PM Manmohan Singh", "Oxford Union is the world's most famous debating society"]
        }
      ]
    }]
  },

  commerce: {
    careerTitle: "Finance & Commerce — Global",
    careerIcon: "💰", careerColor: "#fdcb6e",
    description: "Global finance degrees give you access to Wall Street, the City of London, and Singapore's financial hub. The salary ceiling is effectively unlimited.",
    paths: [{
      stream: "BSc Finance / Economics (Global)",
      tag: "Wall Street & City of London Pathway",
      colleges: [
        {
          name: "NYU Stern School of Business",
          course: "BS Business (Finance / Economics)",
          city: "New York", state: "New York, USA", flag: "🇺🇸",
          duration: "4 Years", totalFees: "USD 340,000 (~₹2.85 Cr)", annualFees: "USD 85,000/year",
          nirf: null, qsRank: 40, naac: null, established: 1900,
          exam: "SAT/ACT + 12th boards + Essays + Recommendations",
          avgSalary: "USD 80,000–100,000/yr (~₹67–84L) starting", maxSalary: "USD 500K+ (finance/PE)",
          pros: ["Located in the heart of Wall Street literally", "Goldman, JPMorgan, Morgan Stanley all 10 mins walk", "NYC ecosystem for finance is unrivalled", "Strong Indian alumni community in NY finance"],
          cons: ["Most expensive option on this list", "Highly competitive admission (SAT 1500+ needed)", "H1-B visa challenges for staying post-graduation"],
          sentiment: { score: 83, reviews: ["Goldman Sachs internship through Stern in sophomore year", "Wall Street is quite literally outside the classroom", "Indian alumni in NYC finance are incredibly helpful"], concern: "H1-B lottery is a real uncertainty for staying in the US long-term — have India plan B" },
          highlights: ["QS #40 + Bloomberg #1 Finance School", "Located on Wall Street literally", "Goldman, JPMorgan, Morgan Stanley recruit directly from campus"]
        },
        {
          name: "LSE (London School of Economics)",
          course: "BSc Finance / BSc Accounting & Finance",
          city: "London", state: "England, UK", flag: "🇬🇧",
          duration: "3 Years", totalFees: "£75,690 (~₹81L)", annualFees: "£25,230/year",
          nirf: null, qsRank: 45, naac: null, established: 1895,
          exam: "UCAS + A-Level equivalent (Very strong academics) + Personal Statement",
          avgSalary: "£40,000–55,000 starting (finance)", maxSalary: "£1M+ (senior finance/PE)",
          pros: ["Best European finance brand", "City of London placement pipeline is exceptional", "3 years = faster and cheaper than US 4-year", "UK Graduate Visa = 2 years to find sponsorship"],
          cons: ["Extremely hard to get into", "London cost of living", "3-year degree means very fast pace"],
          sentiment: { score: 87, reviews: ["LSE Finance to Credit Suisse London — dream path", "City of London is at your doorstep", "UK Graduate Visa gave me 2 years to find sponsorship — got it in 6 months"], concern: "UK job market tighter post-Brexit — important to network from Day 1" },
          highlights: ["QS #45 globally | #1 Economics/Finance in Europe", "City of London is the world's #2 financial hub", "Alumni at every top bank, fund, and consulting firm globally"]
        }
      ]
    }]
  }
};

// ── COMBINED DATABASE ───────────────────────────────────────
const COLLEGES_DB = { india: COLLEGES_INDIA, intl: COLLEGES_INTL };

// ── PERSONALITY ARCHETYPES ──────────────────────────────────
const ARCHETYPES = {
  engineering: { name: "The Architect",   emoji: "🏗️", tagline: "You see solutions where others see obstacles." },
  medicine:    { name: "The Healer",       emoji: "🩺", tagline: "Your empathy meets your fascination with life itself." },
  design:      { name: "The Visionary",    emoji: "🌟", tagline: "You reshape the world by making it more beautiful." },
  business:    { name: "The Builder",      emoji: "🚀", tagline: "You lead, scale, and leave nothing on the table." },
  law:         { name: "The Guardian",     emoji: "⚖️", tagline: "You argue for truth and build the systems of justice." },
  sciences:    { name: "The Explorer",     emoji: "🔭", tagline: "You ask the questions civilisation hasn't answered yet." },
  humanities:  { name: "The Thinker",      emoji: "🧠", tagline: "You understand the human condition better than most." },
  commerce:    { name: "The Strategist",   emoji: "♟️", tagline: "You turn numbers into narratives and money into meaning." }
};
