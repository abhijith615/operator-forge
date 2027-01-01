/**
 * The Startup Job Playbook, sold on /startup-job-playbook.
 *
 * Every word, price, link and date on that page lives here, so a marketing
 * change never needs the page itself edited.
 */

import { whatsappUrl } from "./offer";

export const PLAYBOOK_ROUTE = "/startup-job-playbook";

export const PLAYBOOK = {
  name: "The Startup Job Playbook",
  price: 1499,
  currency: "INR",

  /**
   * The Razorpay payment page for ₹1,499. While it is null, every Enroll
   * button opens WhatsApp with an enrolment message instead.
   */
  paymentUrl: "https://rzp.io/rzp/N37Jqqu" as string | null,

  /**
   * The discount pop-up, the rolling top banner and the sticky bar's offer
   * price. Set to null to switch all three off. They also switch themselves
   * off in the browser once `endsAt` has passed, so the countdown is real.
   */
  offer: {
    code: "NEWYEAR20",
    badge: "New Year Sale is live",
    percent: 20,
    price: 1199,
    /** The Razorpay payment page for the offer price. Null: WhatsApp, quoting the code. */
    paymentUrl: "https://rzp.io/rzp/c3yEPqi" as string | null,
    /** Wednesday 7 January 2027, end of day in India. */
    endsAt: "2027-01-07T23:59:59+05:30",
  } as {
    code: string;
    badge: string;
    percent: number;
    price: number;
    paymentUrl: string | null;
    endsAt: string;
  } | null,

  /** YouTube id of the course introduction. Null hides the Watch button. */
  introVideoId: null as string | null,

  /** The 2-page course curriculum, linked from the hero and the modules. */
  curriculumPdf: "/playbook/startup-job-playbook-curriculum.pdf",
  curriculumLabel: "Download curriculum (PDF)",

  /**
   * The reassurance row under every Enroll button. Only true statements:
   * `checkout` is added automatically once `paymentUrl` is set, and a refund
   * line belongs here only once there is a written refund rule.
   */
  trust: {
    checkout: "Secure Razorpay checkout",
    items: ["One-time payment", "Self-paced, in Malayalam", "Weekend live Q&A"],
  },

  /** "Job-search doctor": tap a problem, see the diagnosis and the modules that fix it. */
  doctor: {
    eyebrow: "Free tool · Job-search doctor",
    h2a: "What's holding your",
    h2em: "job search back?",
    sub: "Tap your problem. See what's going wrong, and the exact modules that fix it.",
    prompt: "Tap a problem above to see your fix",
    reportLabel: "Your diagnosis",
    fixLabel: "The modules that fix it",
    cta: "Fix it with the Playbook",
    items: [
      {
        id: "role",
        label: "I don't know which role suits me",
        diagnosis:
          "You're applying without a target. Shortlist two roles that fit your degree, experience and interests, and every application after that gets sharper.",
        modules: [1],
      },
      {
        id: "shortlist",
        label: "I apply on LinkedIn and Naukri but never get shortlisted",
        diagnosis:
          "Portals put you in a pile of hundreds. Find startups beyond the portals, then position your resume for each role instead of sending the same one everywhere.",
        modules: [2, 4],
      },
      {
        id: "experience",
        label: "I have no relevant experience",
        diagnosis:
          "Past experience isn't the only proof. A short, company-specific Proof of Work project shows a startup what you can do before they hire you.",
        modules: [4],
        bundle: true,
      },
      {
        id: "reach",
        label: "I don't know how to approach founders",
        diagnosis:
          "Startups often hire through founders and hiring managers, not portals. Find the people who decide, reach them with professional messages, and follow up.",
        modules: [3],
      },
      {
        id: "startups",
        label: "I don't know which startups to target",
        diagnosis:
          "Funding news, startup databases and founder posts show who is growing and hiring. Build a researched list before you apply anywhere.",
        modules: [2],
      },
      {
        id: "interview",
        label: "I get interview calls but don't clear them",
        diagnosis:
          "Startup interviews test how you think about real business problems. Prepare for each round with cases, guesstimates and AI mock interviews.",
        modules: [5],
      },
    ],
  },

  meta: {
    title: "The Startup Job Playbook · Land a non-tech startup job | Operator Forge",
    description:
      "A practical Malayalam course to find the right non-tech startup role, reach hiring managers, show proof of work and crack interviews. ₹1,499, one-time.",
  },

  hero: {
    label: "The Startup Job Playbook",
    by: "By Operator Forge",
    h1a: "Stop applying randomly.",
    h1b: "Start getting",
    h1em: "noticed",
    h1c: "by startups.",
    sub: "A practical, step-by-step Malayalam course to discover the right non-tech startup roles, reach hiring managers, demonstrate your capabilities and crack interviews.",
    roles: ["Founder's Office", "Business Operations", "Growth", "Sales", "Customer Success", "Strategy"],
    points: ["5 practical video modules", "Weekend live Q&A sessions", "Free lifetime WhatsApp community membership"],
    priceNote: "One-time payment",
    cta: "Enroll Now",
    watch: "Watch Course Introduction",
    audience: "Designed for fresh graduates and early-career professionals with 0–5 years of experience.",
    credit: { prefix: "Taught by", name: "Abhijith Vijay", line: "NIT Calicut · Ex-BPCL · 11+ yrs in business operations" },
  },

  ticker: ["Stop applying randomly", "Start getting noticed", "Find the right role", "Reach the right people", "Show what you can do"],

  problem: {
    h2: "Hundreds of applications. Hardly any replies.",
    listingLabel: "One Founder's Office job listing recorded:",
    listingRole: "Founder's Office",
    views: 1832,
    applications: 962,
    imagine: "Imagine competing with hundreds of applicants for the same opportunity.",
    pains: [
      "Not sure which startup role suits your profile?",
      "Applying on LinkedIn and Naukri without getting shortlisted?",
      "Struggling to get noticed without relevant experience?",
      "Unsure how to approach founders and hiring managers?",
      "Getting interview calls but struggling to clear them?",
    ],
    turn: "Perhaps you don't need to send more applications.",
    punch: "You need a better job-search strategy.",
  },

  compare: {
    h2a: "Don't just send your resume.",
    h2b: "Give startups a reason to",
    h2em: "interview you.",
    oldLabel: "Conventional job search",
    newLabel: "The Startup Job Playbook",
    rows: [
      ["Apply to every available vacancy", "Identify roles that match your strengths"],
      ["Wait for recruiters to respond", "Approach relevant decision-makers"],
      ["Send the same resume everywhere", "Position your experience for each role"],
      ["Tell employers what you can do", "Demonstrate it through Proof of Work"],
      ["Memorise interview answers", "Prepare for actual business problems"],
    ] as const,
    note: "Learn an alternative approach to startup hiring — one that goes beyond conventional job portals.",
    cta: "Learn the Playbook",
  },

  roles: {
    h2a: "Which startup career is",
    h2em: "right for you?",
    sub: "You don't need to know coding to build a meaningful startup career.",
    lead: "Discover the opportunities across:",
    items: [
      { title: "Founder's Office", body: "Work closely with founders on strategic initiatives and business problems." },
      { title: "Business Operations", body: "Build systems, improve processes and solve operational challenges." },
      { title: "Growth", body: "Explore new ways to acquire, engage and retain customers." },
      { title: "Business Analyst", body: "Use research and data to support better business decisions." },
      { title: "Sales & Business Development", body: "Identify opportunities, acquire customers and grow revenue." },
      { title: "Category & Supply Chain", body: "Manage products, suppliers and operational efficiency." },
      { title: "Customer Success", body: "Help customers achieve better outcomes and build lasting relationships." },
      { title: "Programme Management", body: "Coordinate teams, manage projects and ensure execution." },
    ],
    note: "Understand what these roles actually involve, the skills employers expect and which ones suit your background.",
    swipe: "Swipe",
  },

  modules: {
    h2a: "Five modules.",
    h2b: "One complete",
    h2em: "job-search system.",
    items: [
      {
        title: "Discover Your Startup Career Path",
        question: "Which role should I target?",
        points: [
          "Understand different non-tech startup roles through real examples.",
          "Learn the skills and responsibilities associated with each role.",
          "Identify opportunities that match your degree, experience and interests.",
          "Understand what startups expect from candidates.",
        ],
        outcome: "Shortlist two suitable startup career paths.",
        shots: [] as { src: string; alt: string }[],
      },
      {
        title: "Find the Right Startups & Job Opportunities",
        question: "Which companies should I approach?",
        points: [
          "Discover startups beyond conventional job portals.",
          "Understand startup funding stages and how they influence career opportunities.",
          "Find companies through funding news, startup databases and founder posts.",
          "Research a startup's business, growth and hiring potential.",
          "Explore platforms such as Entrackr, Inc42 and LinkedIn.",
        ],
        outcome: "A researched list of 20 target startups.",
        shots: [
          { src: "/playbook/entrackr.webp", alt: "Entrackr, a news site tracking Indian startup funding" },
          { src: "/playbook/inc42.webp", alt: "Inc42 Datalabs, a startup database" },
        ],
      },
      {
        title: "Reach the Right Decision-Makers",
        question: "How do I get access to them?",
        points: [
          "Find founders, hiring managers, recruiters and relevant employees.",
          "Use LinkedIn strategically to discover hiring opportunities.",
          "Learn professional cold emails and direct messages.",
          "Understand how to request referrals and introductions.",
          "Build a follow-up system for your applications.",
        ],
        outcome: "Personalised outreach scripts and a job-search tracker.",
        shots: [{ src: "/playbook/linkedin.webp", alt: "LinkedIn's 'People who are hiring for your role' panel" }],
      },
      {
        title: "Get Noticed & Get Shortlisted",
        question: "Why should they interview me?",
        points: [
          "Create a master resume and customise it for different roles.",
          "Transform previous experience into relevant accomplishments.",
          "Learn the Proof of Work approach to demonstrating your capabilities.",
          "Research startups using AI, customer reviews, podcasts and other sources.",
          "Build a company-specific portfolio project.",
          "Position your LinkedIn profile around your target role.",
        ],
        outcome: "A role-ready resume and your first Proof of Work project.",
        shots: [],
      },
      {
        title: "Crack Startup Interviews",
        question: "Why should they hire me?",
        points: [
          "Understand the different hiring rounds in startups.",
          "Prepare for HR, hiring manager and founder interviews.",
          "Build compelling answers around your experience and capabilities.",
          "Practise business cases, guesstimates and take-home assignments.",
          "Conduct AI-powered mock interviews.",
          "Learn interview follow-ups, salary negotiation and offer evaluation.",
        ],
        outcome: "A structured interview preparation system and rehearsed interview answers.",
        shots: [],
      },
    ],
    outcomeLabel: "Your outcome",
    cta: "Get the Complete Playbook",
  },

  ai: {
    h2a: "Use AI as your personal",
    h2em: "career assistant.",
    lead: "Learn how to use ChatGPT, Claude and Gemini to:",
    tools: ["ChatGPT", "Claude", "Gemini"],
    uses: [
      "Research startups and business models.",
      "Analyse job descriptions.",
      "Customise your resume.",
      "Identify relevant business problems.",
      "Develop Proof of Work projects.",
      "Practise realistic voice-based mock interviews.",
    ],
    note: "Not just a collection of AI prompts. Learn how to use these tools throughout your job search.",
  },

  examples: {
    h2a: "Real startup examples.",
    h2em: "Practical demonstrations.",
    lead: "Learn through startup job descriptions, business scenarios, hiring journeys and outreach examples.",
    seeHow: "See how candidates can:",
    items: [
      "Discover opportunities beyond job portals.",
      "Approach founders directly.",
      "Demonstrate skills without relying entirely on past experience.",
      "Prepare for unfamiliar business questions in interviews.",
    ],
    turn: "The focus is not just on what to learn.",
    punch: "It's on what to do next.",
  },

  support: {
    h2: "You won't be doing this alone.",
    qa: {
      tag: "Every weekend",
      title: "Weekend Live Q&A",
      body: "Have questions about your career direction, resume, outreach or interview preparation?",
      line: "Bring them to the live weekend sessions.",
    },
    community: {
      tag: "Free · Lifetime",
      title: "Free Lifetime Community Membership",
      body: "Join the Operator Forge WhatsApp community and stay connected beyond the course.",
      points: [
        "Curated startup job opportunities every week",
        "Peer discussions and career insights",
        "Interview experiences and learning resources",
        "Professional networking opportunities",
        "Discounted access to exclusive AMAs with founders and senior leaders",
      ],
    },
    punch: "Pay once for the course. Stay connected with the community.",
  },

  fit: {
    h2a: "Is this course",
    h2em: "for you?",
    yes: "Yes, if you are:",
    items: [
      "A BBA, B.Com, MBA, engineering or other graduate exploring startup opportunities.",
      "A fresher searching for your first non-tech job.",
      "An early-career professional looking to switch roles.",
      "Someone struggling to get shortlisted through conventional applications.",
      "A professional looking for more ownership, learning and exposure in startups.",
    ],
    sticker: "No coding experience required.",
  },

  instructor: {
    eyebrow: "Meet your instructor",
    name: "Abhijith Vijay",
    role: "Founder, Operator Forge",
    photo: "/playbook/instructor.webp",
    years: "11+",
    yearsLabel: "years of business and operations experience",
    points: [
      "NIT Calicut alumnus",
      "11+ yrs in business operations, program management, founders office & Growth. Ex- BPCL, Ex-Kolo, Ex-Rewocon",
      "Entrepreneur with hands-on experience building businesses",
    ],
    body: [
      "Having worked across both corporate and entrepreneurial environments, Abhijith brings a practical operator's perspective to understanding business roles, solving problems and demonstrating professional capabilities.",
      "The Startup Job Playbook is designed to help aspiring professionals understand how businesses operate and how they can demonstrate value to employers.",
    ],
  },

  toolkit: {
    h2a: "What you will have after",
    h2em: "completing the course",
    lead: "A complete, personalised startup job-search toolkit:",
    items: [
      "Two suitable target roles",
      "A list of 20 relevant startups",
      "A customised professional resume",
      "Personalised outreach messages",
      "A job-search and follow-up tracker",
      "Your first Proof of Work project",
      "A personalised interview preparation plan",
    ],
    turn: "Not another course to simply watch and forget.",
    punch: "A system you can actually execute.",
  },

  /**
   * The Playbook + Building Proof of Work sprint bundle, shown under the price
   * card. It hides itself in the browser once `closesAt` passes (the sprint
   * starts on 15 Feb 2027), so nobody can buy a cohort that has begun.
   */
  bundle: {
    id: "bundle",
    paymentUrl: "https://rzp.io/rzp/hUlnGY6G",
    price: 6198,
    playbookPrice: 1199,
    sprintPrice: 4999,
    closesAt: "2027-02-14T23:59:59+05:30",
    brochurePdf: "/playbook/building-proof-of-work-brochure.pdf",
    brochureLabel: "Download the sprint brochure (PDF)",
    eyebrow: "Bundle offer",
    trust: ["One-time payment", "Live online sessions", "Playbook access included"],
    h3a: "Don't just learn it.",
    h3em: "Build your proof of work, live.",
    name: "Building Proof of Work: Startup Career Transition Sprint",
    sub: "Two weeks to move into a startup role, with real work that proves you can do it.",
    facts: [
      { k: "Dates", v: "15–28 Feb 2027 · Online" },
      { k: "Live", v: "8 sessions + 1 expert AMA" },
      { k: "Timing", v: "Mon, Wed, Fri 8–9:30 PM and Sun 10 AM–12 PM" },
      { k: "Effort", v: "13 hrs live + 6–10 hrs of your own project work" },
    ],
    outcomesLabel: "What you walk away with",
    outcomes: [
      "A role-specific proof of work, on a real problem",
      "A framework you can reuse to build proof of work for any role",
      "A curated list of startups that hire for your target role",
      "A personalised hiring manager outreach strategy",
    ],
    audience: "For working professionals with 1–5 years of experience. Freshers can join too.",
    playbookLabel: "The Startup Job Playbook",
    sprintLabel: "Building Proof of Work sprint",
    cta: "Get the bundle",
    note: "The sprint builds your portfolio and job readiness. It does not guarantee employment.",
    doctorNudge: "Want to build it live, with feedback? See the Proof of Work bundle",
  },

  pricing: {
    h2a: "Everything you",
    h2em: "need to start.",
    card: "The Startup Job Playbook",
    priceNote: "One-time payment",
    includes: [
      "Complete 5-module recorded course",
      "Practical startup research demonstrations",
      "Resume and outreach frameworks",
      "Proof of Work methodology",
      "AI-powered interview preparation",
      "Weekend live Q&A",
      "Free lifetime WhatsApp community membership",
      "Discounted access to founder and senior leader AMAs",
    ],
    cta: "Enroll Now",
    line: "Learn at your own pace. Apply what you learn. Build your next career opportunity.",
  },

  faq: {
    h2: "Frequently Asked Questions",
    items: [
      {
        q: "Is this suitable for freshers?",
        a: "Yes. The course is designed for fresh graduates and early-career professionals, including those without previous startup experience.",
      },
      {
        q: "Can I join if I am already working?",
        a: "Yes. You can use the course to identify suitable startup roles, position your existing experience and plan your career transition.",
      },
      {
        q: "What language is the course taught in?",
        a: "The course is explained in Malayalam, with English business terminology, professional templates and interview examples.",
      },
      {
        q: "Do I need technical or coding skills?",
        a: "No. The course focuses on non-technical startup roles across operations, growth, strategy, sales and other business functions.",
      },
      {
        q: "Is it a live or recorded course?",
        a: "The core course is pre-recorded and self-paced, supplemented by weekend live Q&A sessions.",
      },
      {
        q: "Is the community membership free?",
        a: "Yes. Lifetime access to the Operator Forge WhatsApp community is included without an additional membership fee.",
      },
      {
        q: "Does the course guarantee a job?",
        a: "No. It equips you with practical methods to identify opportunities, strengthen your applications and improve your interview preparation. Employment outcomes depend on your capabilities, effort, employer requirements and available opportunities.",
      },
    ],
  },

  final: {
    h2: "Your next career opportunity starts with the right approach.",
    lines: ["Find the right role.", "Reach the right people.", "Show what you can do."],
    name: "The Startup Job Playbook",
    tagline: "From finding the right role to cracking your startup interview.",
    cta: "Start Learning",
  },

  bar: { cta: "Join now", offerLabel: "with" },

  popup: {
    h2a: "Start 2027",
    h2b: "with",
    sub: "On The Startup Job Playbook. Pay once, learn at your own pace.",
    copy: "Copy code",
    copied: "Copied",
    applied: "Applied automatically when you continue",
    units: ["Days", "Hours", "Mins", "Secs"],
    cta: "Continue with",
    close: "Close offer",
  },

  banner: { prefix: "Use code", mid: "and get", suffix: "off", cta: "Enroll now" },
} as const;

export function enrollUrl(withOffer = false): string {
  const offer = PLAYBOOK.offer;
  if (withOffer && offer) {
    return (
      offer.paymentUrl ??
      whatsappUrl(`Hi, I'd like to enroll in The Startup Job Playbook with code ${offer.code}.`)
    );
  }
  return PLAYBOOK.paymentUrl ?? whatsappUrl("Hi, I'd like to enroll in The Startup Job Playbook (₹1,499).");
}

/** True when the link leaves the site for WhatsApp, so it opens in a new tab. */
export function isExternal(url: string): boolean {
  return /^https?:\/\//.test(url);
}
