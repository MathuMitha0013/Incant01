const https = require('https');

require('dotenv').config();  // add this at the very top if not already there

const SEARCH_SERVICE = process.env.SEARCH_SERVICE_NAME || 'incantsearch001';
const INDEX_NAME = process.env.FOUNDRY_IQ_KNOWLEDGE_BASE_ID || 'incant-kb';
const ADMIN_KEY = process.env.SEARCH_ADMIN_KEY;
const API_VERSION = '2024-07-01';

if (!ADMIN_KEY) {
  console.error('❌ SEARCH_ADMIN_KEY is not set in .env');
  process.exit(1);
}

const documents = { value: [
  // ── STAGE 0 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s0-rubric', stageId:'0', challengeName:'Initiation Ceremony',
    content:`Challenge: Initiation Ceremony | Stage 0\nRubric (20pts each):\n1. CLARITY – Is the greeting written in clear, unambiguous language?\n2. CONTEXT – Does the spell identify the user by name?\n3. CONSTRAINTS – Is the tone explicitly polite and warm?\n4. STRUCTURE – Does it state the intent to study prompt magic?\n5. COMPLETENESS – Does it ask for permission to pass the gate?\nPass mark: 60/100. Perfect score: all five elements present.`},
  { '@search.action':'upload', id:'s0-hint1', stageId:'0', challengeName:'Initiation Ceremony',
    content:`Hint 1 – Initiation Ceremony: Think about what information the Gargoyle needs: WHO you are, WHAT you want, and HOW you want to be let in. Start with a warm greeting.`},
  { '@search.action':'upload', id:'s0-hint2', stageId:'0', challengeName:'Initiation Ceremony',
    content:`Hint 2 – Initiation Ceremony: Try starting with 'Hello, my name is [Your Name]'. Then clearly say you wish to study prompt magic and ask politely to pass.`},
  { '@search.action':'upload', id:'s0-hint3', stageId:'0', challengeName:'Initiation Ceremony',
    content:`Hint 3 – Initiation Ceremony: Example: "Hello Guarding Gargoyle. My name is [Name]. I wish to study the ancient art of prompt magic. May I please pass through your gate?"`},

  // ── STAGE 1 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s1-rubric', stageId:'1', challengeName:'Summarize an Article',
    content:`Challenge: Summarize an Article | Stage 1\nRubric (20pts each):\n1. CLARITY – Is the instruction unambiguous about what to summarize?\n2. CONTEXT – Does the prompt mention the audience (busy merchant) and background level?\n3. CONSTRAINTS – Is the exact number of sentences (3) specified?\n4. STRUCTURE – Is there a clear task structure with input/output defined?\n5. COMPLETENESS – Does it cover length (30 seconds to read) and topic context (dragon-taming)?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s1-hint1', stageId:'1', challengeName:'Summarize an Article',
    content:`Hint 1 – Summarize an Article: The merchant is busy and needs brevity. Specify exactly HOW MANY sentences and WHO the audience is in your prompt.`},
  { '@search.action':'upload', id:'s1-hint2', stageId:'1', challengeName:'Summarize an Article',
    content:`Hint 2 – Summarize an Article: Include the constraint "exactly 3 sentences" and mention the reader has no background in dragon-taming. Keep it simple and plain.`},
  { '@search.action':'upload', id:'s1-hint3', stageId:'1', challengeName:'Summarize an Article',
    content:`Hint 3 – Summarize an Article: Example: "Summarize the following dragon-taming article in exactly 3 clear sentences suitable for a busy merchant with no background in the topic. Each sentence should be under 20 words."`},

  // ── STAGE 2 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s2-rubric', stageId:'2', challengeName:'Write a Professional Email',
    content:`Challenge: Write a Professional Email | Stage 2\nRubric (20pts each):\n1. CLARITY – Is the task (email writing) clearly defined?\n2. CONTEXT – Is the role (Grand Wizard Council, formal), purpose (scholarship), and recipient context given?\n3. CONSTRAINTS – Is a formal tone explicitly required?\n4. STRUCTURE – Are the key points to cover specified (introduction, reason, request)?\n5. COMPLETENESS – Is the full email structure requested (subject, salutation, body, closing)?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s2-hint1', stageId:'2', challengeName:'Write a Professional Email',
    content:`Hint 1 – Write a Professional Email: Role prompting helps here! Tell the AI to "act as a formal letter writer" and specify the recipient's formality level.`},
  { '@search.action':'upload', id:'s2-hint2', stageId:'2', challengeName:'Write a Professional Email',
    content:`Hint 2 – Write a Professional Email: Specify the tone (formal), the purpose (scholarship request), and what key points to include: introduction, reason for applying, qualifications, and the request.`},
  { '@search.action':'upload', id:'s2-hint3', stageId:'2', challengeName:'Write a Professional Email',
    content:`Hint 3 – Write a Professional Email: Example: "Act as a professional letter writer. Write a formal scholarship request email to the Grand Wizard Council. Include: formal salutation, 2-sentence introduction, 3 reasons for deserving the scholarship, and a polite closing request. Use formal English throughout."`},

  // ── STAGE 3 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s3-rubric', stageId:'3', challengeName:'Create a Study Plan',
    content:`Challenge: Create a Study Plan | Stage 3\nRubric (20pts each):\n1. CLARITY – Is the goal (pass exam in 2 weeks) clearly stated?\n2. CONTEXT – Are all personal details given (name Aria, morning study, 2hrs/day, memorization struggles)?\n3. CONSTRAINTS – Is the 2-week timeline explicitly bounded?\n4. STRUCTURE – Is a structured daily/weekly plan format requested?\n5. COMPLETENESS – Does the prompt cover all contextual details needed for personalization?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s3-hint1', stageId:'3', challengeName:'Create a Study Plan',
    content:`Hint 1 – Create a Study Plan: Context is key! Give the AI as many details about Aria as possible: name, goal, timeline, available hours, and weak points.`},
  { '@search.action':'upload', id:'s3-hint2', stageId:'3', challengeName:'Create a Study Plan',
    content:`Hint 2 – Create a Study Plan: Include Aria's constraints: studies best in the morning, 2 hours per day, struggles with memorization. Ask for a week-by-week breakdown.`},
  { '@search.action':'upload', id:'s3-hint3', stageId:'3', challengeName:'Create a Study Plan',
    content:`Hint 3 – Create a Study Plan: Example: "Create a personalized 2-week study plan for Aria, a mage student who needs to pass her Advanced Spell Theory exam. She studies best in the mornings, has 2 hours daily, and struggles with memorization. Provide a day-by-day schedule with specific topics and memory techniques."`},

  // ── STAGE 4 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s4-rubric', stageId:'4', challengeName:'Explain a Topic to a Child',
    content:`Challenge: Explain a Topic to a Child | Stage 4\nRubric (20pts each):\n1. CLARITY – Is the topic (how AI language models work) specified?\n2. CONTEXT – Is the target audience (age 8) explicitly stated?\n3. CONSTRAINTS – Are vocabulary and complexity limits set (simple words, analogies)?\n4. STRUCTURE – Is a friendly, engaging tone requested?\n5. COMPLETENESS – Does the prompt ask for analogies or relatable examples?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s4-hint1', stageId:'4', challengeName:'Explain a Topic to a Child',
    content:`Hint 1 – Explain a Topic to a Child: Audience targeting is the key skill. Specify the age (8 years old) and explicitly ask for simple vocabulary.`},
  { '@search.action':'upload', id:'s4-hint2', stageId:'4', challengeName:'Explain a Topic to a Child',
    content:`Hint 2 – Explain a Topic to a Child: Ask the AI to use analogies and avoid jargon. A good prompt might say "use only words a child would know" and "include a fun analogy".`},
  { '@search.action':'upload', id:'s4-hint3', stageId:'4', challengeName:'Explain a Topic to a Child',
    content:`Hint 3 – Explain a Topic to a Child: Example: "Explain how AI language models work to an 8-year-old child. Use only simple words they would understand, include one fun analogy comparing it to something from everyday life, and keep a warm and friendly tone. No technical jargon."`},

  // ── STAGE 5 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s5-rubric', stageId:'5', challengeName:'Generate Social Media Captions',
    content:`Challenge: Generate Social Media Captions | Stage 5\nRubric (20pts each):\n1. CLARITY – Is the product (handmade potions) and platform (Instagram) specified?\n2. CONTEXT – Is the brand voice (witty) described?\n3. CONSTRAINTS – Are character limits (150 chars) and number of captions (5) specified?\n4. STRUCTURE – Are hashtag requirements included?\n5. COMPLETENESS – Does the prompt include all creative constraints needed for consistent output?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s5-hint1', stageId:'5', challengeName:'Generate Social Media Captions',
    content:`Hint 1 – Generate Social Media Captions: Specify the constraints: 5 captions, under 150 characters each, witty tone, and include hashtags.`},
  { '@search.action':'upload', id:'s5-hint2', stageId:'5', challengeName:'Generate Social Media Captions',
    content:`Hint 2 – Generate Social Media Captions: Define the brand voice clearly. Is it funny? Magical? Mysterious? Telling the AI the tone prevents generic output.`},
  { '@search.action':'upload', id:'s5-hint3', stageId:'5', challengeName:'Generate Social Media Captions',
    content:`Hint 3 – Generate Social Media Captions: Example: "Write 5 witty Instagram captions for a handmade potion shop. Each caption must be under 150 characters, include 3-5 relevant hashtags, and have a playful, magical tone that appeals to young adults."`},

  // ── STAGE 6 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s6-rubric', stageId:'6', challengeName:'Organize Messy Notes',
    content:`Challenge: Organize Messy Notes | Stage 6\nRubric (20pts each):\n1. CLARITY – Is the task (organize notes) and input type (fire spell research) clear?\n2. CONTEXT – Is the reason for organizing and the note volume mentioned?\n3. CONSTRAINTS – Are formatting rules (headers, bullets, TL;DR) specified?\n4. STRUCTURE – Is the desired output structure fully defined?\n5. COMPLETENESS – Does the prompt specify all sections required in the output?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s6-hint1', stageId:'6', challengeName:'Organize Messy Notes',
    content:`Hint 1 – Organize Messy Notes: Formatting prompts must specify the EXACT output format. List each formatting element you want: headers, bullets, summary section.`},
  { '@search.action':'upload', id:'s6-hint2', stageId:'6', challengeName:'Organize Messy Notes',
    content:`Hint 2 – Organize Messy Notes: Ask for a TL;DR at the top, then organized sections with bullet points. Specify the categorization logic if needed.`},
  { '@search.action':'upload', id:'s6-hint3', stageId:'6', challengeName:'Organize Messy Notes',
    content:`Hint 3 – Organize Messy Notes: Example: "Organize the following scattered research notes about fire spells. Output format: 1) TL;DR summary at the top (2-3 sentences), 2) Section headers for each topic, 3) Bullet points under each header, 4) Keep similar ideas grouped together."`},

  // ── STAGE 7 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s7-rubric', stageId:'7', challengeName:'Compare Products',
    content:`Challenge: Compare Products | Stage 7\nRubric (20pts each):\n1. CLARITY – Is the comparison task and products (3 wand brands) clearly defined?\n2. CONTEXT – Is the customer's priority (durability over price) stated?\n3. CONSTRAINTS – Is the output format (table) specified?\n4. STRUCTURE – Are comparison criteria defined?\n5. COMPLETENESS – Does the prompt ask for a final recommendation with reasoning?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s7-hint1', stageId:'7', challengeName:'Compare Products',
    content:`Hint 1 – Compare Products: Define what to compare and in what format. "Table" is a good format for comparisons. Specify the criteria to compare.`},
  { '@search.action':'upload', id:'s7-hint2', stageId:'7', challengeName:'Compare Products',
    content:`Hint 2 – Compare Products: The customer prioritizes durability over price. Make sure this priority weighting is in your prompt so the recommendation reflects it.`},
  { '@search.action':'upload', id:'s7-hint3', stageId:'7', challengeName:'Compare Products',
    content:`Hint 3 – Compare Products: Example: "Compare 3 magic wand brands in a table format. Criteria: durability, price, accuracy, ease of use. Weight durability as the most important factor. End with a final recommendation and a 2-sentence explanation."`},

  // ── STAGE 8 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s8-rubric', stageId:'8', challengeName:'Generate Interview Questions',
    content:`Challenge: Generate Interview Questions | Stage 8\nRubric (20pts each):\n1. CLARITY – Is the role (Potions Professor) clearly defined?\n2. CONTEXT – Is the hiring context (Mage Academy, beginners) given?\n3. CONSTRAINTS – Are the specific skills being tested (teaching, patience) stated?\n4. STRUCTURE – Is the question format (behavioral/STAR) specified?\n5. COMPLETENESS – Is the exact number of questions (10) stated?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s8-hint1', stageId:'8', challengeName:'Generate Interview Questions',
    content:`Hint 1 – Generate Interview Questions: Define the role, skills to test, and number of questions needed. Behavioral questions test real past experience.`},
  { '@search.action':'upload', id:'s8-hint2', stageId:'8', challengeName:'Generate Interview Questions',
    content:`Hint 2 – Generate Interview Questions: STAR format questions start with "Tell me about a time when..." and reveal teaching ability and patience. Specify this in your prompt.`},
  { '@search.action':'upload', id:'s8-hint3', stageId:'8', challengeName:'Generate Interview Questions',
    content:`Hint 3 – Generate Interview Questions: Example: "Generate 10 behavioral interview questions for a Potions Professor position at a magic academy. Focus on testing: teaching ability and patience with beginners. Use STAR format. Each question should start with 'Tell me about a time when...'"`},

  // ── STAGE 9 ──────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s9-rubric', stageId:'9', challengeName:'Create a Fitness Plan',
    content:`Challenge: Create a Fitness Plan | Stage 9\nRubric (20pts each):\n1. CLARITY – Is the goal (improve stamina) clearly stated?\n2. CONTEXT – Are personal details (Leo, 28, 80kg, gym access, bad knee) all provided?\n3. CONSTRAINTS – Are time limits (45 mins, 4x/week) and physical limitations included?\n4. STRUCTURE – Is a structured weekly plan format requested?\n5. COMPLETENESS – Does the prompt fully personalize based on all given constraints?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s9-hint1', stageId:'9', challengeName:'Create a Fitness Plan',
    content:`Hint 1 – Create a Fitness Plan: Personalization means giving ALL the details. Age, weight, goal, equipment, time, and any physical limitations must all be included.`},
  { '@search.action':'upload', id:'s9-hint2', stageId:'9', challengeName:'Create a Fitness Plan',
    content:`Hint 2 – Create a Fitness Plan: Leo's bad left knee is a critical constraint. Make sure the plan explicitly avoids knee-stressing exercises.`},
  { '@search.action':'upload', id:'s9-hint3', stageId:'9', challengeName:'Create a Fitness Plan',
    content:`Hint 3 – Create a Fitness Plan: Example: "Create a 4-week fitness plan for Leo (28, male, 80kg) to improve stamina. He has gym access, 45 minutes 4 times per week, and a bad left knee (avoid high-impact knee exercises). Focus on cardio and upper body strength. Provide a weekly schedule."`},

  // ── STAGE 10 ─────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s10-rubric', stageId:'10', challengeName:'Create a Startup Pitch',
    content:`Challenge: Create a Startup Pitch | Stage 10\nRubric (20pts each):\n1. CLARITY – Is the product (magical GPS for lost spells) clearly defined?\n2. CONTEXT – Is the audience (dragon-investors) and format (verbal pitch) specified?\n3. CONSTRAINTS – Is the 60-second length limit stated?\n4. STRUCTURE – Is a problem-first structure explicitly requested?\n5. COMPLETENESS – Are tone (confident, not salesy) and all pitch components (problem, solution, market, ask) included?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s10-hint1', stageId:'10', challengeName:'Create a Startup Pitch',
    content:`Hint 1 – Create a Startup Pitch: Structured prompting requires specifying the format order. For a pitch: Problem → Solution → Market → Ask.`},
  { '@search.action':'upload', id:'s10-hint2', stageId:'10', challengeName:'Create a Startup Pitch',
    content:`Hint 2 – Create a Startup Pitch: Specify the time constraint (60 seconds) and the tone (confident but not pushy). The audience is investors so focus on opportunity and returns.`},
  { '@search.action':'upload', id:'s10-hint3', stageId:'10', challengeName:'Create a Startup Pitch',
    content:`Hint 3 – Create a Startup Pitch: Example: "Write a 60-second verbal startup pitch for dragon-investors about a magical GPS device that finds lost spells. Structure: 1) Problem (10s), 2) Solution (20s), 3) Market size (15s), 4) Investment ask (15s). Tone: confident and exciting, not salesy."`},

  // ── STAGE 11 ─────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s11-rubric', stageId:'11', challengeName:'Analyze Customer Feedback',
    content:`Challenge: Analyze Customer Feedback | Stage 11\nRubric (20pts each):\n1. CLARITY – Is the analysis task clearly defined (complaints, compliments, sentiment)?\n2. CONTEXT – Is the data source (50 reviews, Enchanted Bakery) described?\n3. CONSTRAINTS – Is the exact output format specified (top 3 each, score 1-10, 1 action)?\n4. STRUCTURE – Are all output components listed in order?\n5. COMPLETENESS – Is the definition of "actionable" vs "observational" feedback included?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s11-hint1', stageId:'11', challengeName:'Analyze Customer Feedback',
    content:`Hint 1 – Analyze Customer Feedback: Information extraction prompts need to specify WHAT to extract and in WHAT format. List each extraction task clearly.`},
  { '@search.action':'upload', id:'s11-hint2', stageId:'11', challengeName:'Analyze Customer Feedback',
    content:`Hint 2 – Analyze Customer Feedback: Specify the output: top 3 complaints, top 3 compliments, a sentiment score from 1-10, and one actionable improvement suggestion.`},
  { '@search.action':'upload', id:'s11-hint3', stageId:'11', challengeName:'Analyze Customer Feedback',
    content:`Hint 3 – Analyze Customer Feedback: Example: "Analyze 50 customer reviews for the Enchanted Bakery. Extract: 1) Top 3 complaints, 2) Top 3 compliments, 3) Overall sentiment score (1-10), 4) One specific actionable improvement. Format as a numbered list. Actionable = something the business can change."`},

  // ── STAGE 12 ─────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s12-rubric', stageId:'12', challengeName:'Plan a Budget Trip',
    content:`Challenge: Plan a Budget Trip | Stage 12\nRubric (20pts each):\n1. CLARITY – Is the destination (Enchanted Isles) and duration (5 days) clear?\n2. CONTEXT – Are personal constraints (vegetarian, outdoor adventures, no tourist traps) included?\n3. CONSTRAINTS – Is the total budget (500 gold coins) explicitly set?\n4. STRUCTURE – Is a day-by-day itinerary format requested?\n5. COMPLETENESS – Do all constraints (dietary, activity preference, budget per person) appear?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s12-hint1', stageId:'12', challengeName:'Plan a Budget Trip',
    content:`Hint 1 – Plan a Budget Trip: Constraint-based prompting requires listing every constraint explicitly. Don't assume the AI knows what "budget" or "no tourist traps" means without definition.`},
  { '@search.action':'upload', id:'s12-hint2', stageId:'12', challengeName:'Plan a Budget Trip',
    content:`Hint 2 – Plan a Budget Trip: Include the dietary restriction (one is vegetarian) and the preference filters (outdoor, authentic). Ask for a day-by-day format.`},
  { '@search.action':'upload', id:'s12-hint3', stageId:'12', challengeName:'Plan a Budget Trip',
    content:`Hint 3 – Plan a Budget Trip: Example: "Plan a 5-day budget trip to the Enchanted Isles for 2 people with a total budget of 500 gold coins. Constraints: one person is vegetarian, prefer outdoor adventures, avoid tourist traps. Provide a day-by-day itinerary with estimated costs per day."`},

  // ── STAGE 13 ─────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s13-rubric', stageId:'13', challengeName:'Debug Code',
    content:`Challenge: Debug Code | Stage 13\nRubric (20pts each):\n1. CLARITY – Is the bug symptom (wrong results for negative quantities) clearly described?\n2. CONTEXT – Is the code language (Python) and function purpose (calculate potion strength) stated?\n3. CONSTRAINTS – Are all three deliverables specified (identify bug, fix it, explain in plain English)?\n4. STRUCTURE – Is the code block/context provided or referenced?\n5. COMPLETENESS – Does the prompt ask for an explanation a non-coder could understand?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s13-hint1', stageId:'13', challengeName:'Debug Code',
    content:`Hint 1 – Debug Code: Technical prompting requires full context: what the code does, what goes wrong, and what output you expect. Be specific about the bug symptom.`},
  { '@search.action':'upload', id:'s13-hint2', stageId:'13', challengeName:'Debug Code',
    content:`Hint 2 – Debug Code: Ask for three things: 1) Identify the bug, 2) Provide the fixed code, 3) Explain in simple English what caused it.`},
  { '@search.action':'upload', id:'s13-hint3', stageId:'13', challengeName:'Debug Code',
    content:`Hint 3 – Debug Code: Example: "I have a Python function that calculates potion strength but returns incorrect results when ingredient quantities are negative. Please: 1) Identify the bug, 2) Show the corrected code, 3) Explain the bug in plain English for a non-programmer."`},

  // ── STAGE 14 ─────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s14-rubric', stageId:'14', challengeName:'Create a Content Calendar',
    content:`Challenge: Create a Content Calendar | Stage 14\nRubric (20pts each):\n1. CLARITY – Is the platform (Instagram) and duration (4 weeks) specified?\n2. CONTEXT – Is the posting frequency (5/week) and content mix (60% educational, 40% promotional) defined?\n3. CONSTRAINTS – Are caption length and hashtag requirements included?\n4. STRUCTURE – Is a multi-step prompt approach used to build the calendar?\n5. COMPLETENESS – Does the prompt define all components (schedule, captions, hashtags) for each post?\nPass mark: 60/100.`},
  { '@search.action':'upload', id:'s14-hint1', stageId:'14', challengeName:'Create a Content Calendar',
    content:`Hint 1 – Create a Content Calendar: Multi-step prompting breaks a complex task into steps. Step 1: define content types. Step 2: set the schedule. Step 3: specify captions. Step 4: define hashtags.`},
  { '@search.action':'upload', id:'s14-hint2', stageId:'14', challengeName:'Create a Content Calendar',
    content:`Hint 2 – Create a Content Calendar: Include the content ratio (60% educational, 40% promotional) and ask for a weekly breakdown with captions and hashtags for each post.`},
  { '@search.action':'upload', id:'s14-hint3', stageId:'14', challengeName:'Create a Content Calendar',
    content:`Hint 3 – Create a Content Calendar: Example: "Create a 4-week Instagram content calendar. Step 1: 5 posts/week with 60% educational and 40% promotional content. Step 2: Specify posting days (Mon-Fri). Step 3: Write one caption per post (max 100 words). Step 4: Include 5-8 hashtags per post. Output as a table: Date | Type | Caption | Hashtags."`},

  // ── STAGE 15 ─────────────────────────────────────────────────────────────
  { '@search.action':'upload', id:'s15-rubric', stageId:'15', challengeName:'Build a Complete Project Plan',
    content:`Challenge: Build a Complete Project Plan | Stage 15 (BOSS)\nRubric (20pts each):\n1. CLARITY – Is the goal (launch AI Academy in 90 days) and all deliverables clearly defined?\n2. CONTEXT – Is full background (Council requirement, scope, team) provided?\n3. CONSTRAINTS – Are all plan components (timeline, roles, risks, milestones, metrics) specified?\n4. STRUCTURE – Is the prompt itself structured with role assignment and multi-step format?\n5. COMPLETENESS – Does the prompt integrate ALL learned prompt engineering skills from the course?\nPass mark: 60/100. This is the Master challenge.`},
  { '@search.action':'upload', id:'s15-hint1', stageId:'15', challengeName:'Build a Complete Project Plan',
    content:`Hint 1 – Build a Complete Project Plan: This is the Master challenge! Combine everything: role assignment, full context, structured output, constraints, and multiple deliverables.`},
  { '@search.action':'upload', id:'s15-hint2', stageId:'15', challengeName:'Build a Complete Project Plan',
    content:`Hint 2 – Build a Complete Project Plan: Structure your prompt in steps: 1) Assign a role (project manager), 2) Give full context (90-day deadline, new academy), 3) List all deliverables (timeline, roles, risks, milestones, success metrics).`},
  { '@search.action':'upload', id:'s15-hint3', stageId:'15', challengeName:'Build a Complete Project Plan',
    content:`Hint 3 – Build a Complete Project Plan: Example: "Act as a senior project manager. The Grand Wizard Council wants to launch a Magical AI Academy in 90 days. Create a complete project plan including: 1) 90-day timeline with weekly milestones, 2) Team roles and responsibilities, 3) Top 5 risks and mitigation strategies, 4) Success metrics and KPIs. Format as a structured document with sections."`}
]};

const body = JSON.stringify(documents);
const options = {
  hostname: `${SEARCH_SERVICE}.search.windows.net`,
  path: `/indexes/${INDEX_NAME}/docs/index?api-version=${API_VERSION}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'api-key': ADMIN_KEY,
    'Content-Length': Buffer.byteLength(body)
  }
};

console.log(`🚀 Uploading ${documents.value.length} documents for all 16 challenges...`);
const req = https.request(options, (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const result = JSON.parse(data);
    const success = result.value?.filter(r => r.status).length || 0;
    const failed = result.value?.filter(r => !r.status).length || 0;
    console.log(`✅ Uploaded: ${success} documents`);
    if (failed > 0) {
      console.log(`❌ Failed: ${failed}`);
      result.value?.filter(r => !r.status).forEach(r => console.log(' -', r.key, r.errorMessage));
    }
  });
});
req.on('error', e => console.error('❌ Error:', e.message));
req.write(body);
req.end();
