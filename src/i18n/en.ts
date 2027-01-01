import type { CategoryId } from "./categories";
import type { Texts } from "./he";

// A text missing here, or missing in he.ts, is a type error.
export const en: Texts = {
  languageSwitch: "עברית",
  nav: {
    home: "Home",
    mentoring: "Mentoring",
    testimonials: "Testimonials",
    blog: "Blog",
  },
  buttons: {
    bookCall: "Book an intro call",
    exploreMentoring: "Explore mentoring",
    aboutErez: "About Erez",
    allTestimonials: "All testimonials",
    showMore: "Show more",
    showLess: "Show less",
    allPosts: "All posts",
  },
  home: {
    title: "Erez Yakoel",
    hero: {
      promise: "Clarity for those who carry the responsibility.",
      intro:
        "25 years leading R&D organizations: VP R&D at Cellebrite and Fullpath, and head of RSA's Israel site, with 200 people on three continents. Today I mentor managers, from team leads to VPs, who want to lead with clarity and confidence.",
      photoCaption: "Erez Yakoel · Mentor for managers",
      photoAlt:
        "Erez Yakoel in a purple polo shirt and glasses, with a green field behind him",
      numbers: [
        { value: "25", label: "years of leadership" },
        { value: "100+", label: "people I've mentored" },
        { value: "200", label: "people led" },
        { value: "3", label: "continents" },
        { value: "Kellogg", label: "MBA" },
      ],
    },
    approach: {
      heading: "Management is a profession. Most people learn it alone.",
      paragraph:
        "Nobody teaches you how to give hard feedback to an experienced employee, how to manage a budget with the CEO, or how to decide what not to do. I learned this the hard way, and I bring that experience to our conversations.",
      points: [
        {
          title: "Real operational experience",
          body: "Not theory. I led R&D organizations of up to 200 people at RSA, Cellebrite and Fullpath, with teams in Israel and abroad.",
        },
        {
          title: "A business view, not just a technical one",
          body: "A Kellogg MBA, and experience in senior management and large budgets. Together we connect each decision to what the business needs.",
        },
        {
          title: "Personal, focused mentoring",
          body: "One-on-one work, at your pace, on your challenges, with a plan built for you.",
        },
      ],
    },
    tracks: {
      heading: "How the work looks",
      line: "Four tracks, each built around what's happening for you right now.",
      items: [
        {
          title: "Personal mentoring",
          audience: "For managers and leaders, in R&D and beyond",
          body: "Regular sessions of honest conversation, shared thinking and practical tools. We will work on what's really on the table: managing people, making decisions, working with leadership, managing your time, and knowing when to stand your ground.",
        },
        {
          title: "The move into management",
          audience:
            "For anyone moving from an expert role into management: in R&D, product, support or any other field",
          body: "The moment when being the best at the work is no longer enough, and you need to lead others. Together we build your first 90 days: what to measure, who to meet, how to lead an experienced team, and how to take care of yourself along the way.",
        },
        {
          title: "A thinking partner for VPs",
          audience: "For VPs and senior managers",
          body: "For those who already lead an organization and need a place to think out loud. A senior partner with no stake in your company, for questions of strategy, budget, hiring, how to structure the organization, and working with the CEO and the board.",
        },
        {
          title: "Workshops for management teams",
          audience: "For management teams who want to speak the same language",
          body: "One focused working day with your management team. We untangle what's stuck, such as unclear processes, responsibilities that fall through the cracks, or conversations that aren't happening, and leave with written decisions and an owner for each.",
        },
      ],
    },
    about: {
      heading: "Experience built from the ground up.",
      paragraph1:
        "I started as a developer, grew to team leader, and then to managing groups and departments. Later I led R&D organizations of up to 200 people across three sites. Along the way I also learned the business side: a Kellogg MBA, managing budgets, and building teams in Israel and abroad.",
      paragraph2:
        "What gave me the most satisfaction over the last decade is the people who grew with me along the way.",
    },
    testimonials: {
      heading: "What the people I mentored say",
    },
    blog: {
      heading: "Thoughts on leadership",
    },
    cta: {
      heading: "Ready to talk?",
      text: "A 30-minute intro call, no commitment. Together we'll see whether and how I can help.",
    },
  },
  about: {
    opening: {
      heading: "A manager who mentors managers.",
      subheading:
        "25 years leading R&D organizations: VP R&D at Fullpath, LocalizeOS and Cellebrite, and head of RSA's Israel site. Alongside these roles, since 2021 I've mentored managers through the Growthspace platform.",
    },
    story: [
      "I started as a software developer in 1996. For years I was the fastest coder in the room, and then I moved into management. My first discovery was that what got me there, solving problems on my own, was exactly what I had to stop doing.",
      "Since then I've led teams and organizations of five to 200 people, in Israel and abroad, in startups and large companies. I went through two acquisitions and an IPO, built R&D organizations from scratch, took products from beta to scale, and replaced technologies as systems grew.",
      "In recent years I found that the work I love most is helping others grow and build their ability to lead. That's what I do here.",
    ],
    work: {
      heading: "How I work",
      points: [
        {
          title: "People first, then processes",
          body: "Most problems that reach me look like process problems. Almost always, there's a conversation underneath that hasn't happened yet.",
        },
        {
          title: "Questions before answers",
          body: "I ask until we both understand the real problem, and only then we build a solution that fits you.",
        },
        {
          title: "One step every session",
          body: "Every session ends with at least one concrete thing to do, and at the next one we look at what happened.",
        },
      ],
    },
    path: {
      heading: "My path",
      items: [
        {
          years: "2024–2026",
          role: "VP R&D",
          company: "Fullpath",
          body: "An AI-powered data and customer-experience platform for the North American car industry. I led an AI-first shift in the products and in how we build them (AI-SDLC), which doubled engineering velocity.",
        },
        {
          years: "2021–today",
          role: "Independent mentor",
          company: "via Growthspace",
          body: "Alongside my other roles: mentoring managers from many companies, matched with me through the Growthspace mentoring platform.",
        },
        {
          years: "2021–2024",
          role: "VP R&D",
          company: "LocalizeOS",
          body: "An AI conversation engine for real estate. I took the product from beta to hundreds of users, with teams in Israel and abroad.",
        },
        {
          years: "2018–2021",
          role: "VP R&D",
          company: "Cellebrite",
          body: "Led up to 150 R&D people in Israel, Ukraine and Romania, and the product lines for data extraction, reverse engineering and forensics.",
        },
        {
          years: "2014–2018",
          role: "Israel site lead, and Head of Engineering, Fraud & Risk Intelligence division",
          company: "RSA Security",
          body: "Led all of engineering (development, architecture, QA, DevOps and SaaS operations), about 200 people across three sites, and was a member of the division's executive team.",
        },
        {
          years: "2009–2014",
          role: "R&D Senior Manager",
          company: "RSA Security",
          body: "Owned all SaaS products with a team of 40 engineers, and built a new product from scratch.",
        },
        {
          years: "1996–2008",
          role: "Developer to R&D director",
          company: "Cyota, Mercado, Verint, Milestone",
          body: "Architecture, enterprise products, security and fraud detection.",
        },
      ],
    },
    education: {
      heading: "Education",
      items: [
        {
          title: "MBA",
          school: "Kellogg-Recanati International Executive MBA",
          years: "2001–2002",
        },
        {
          title: "BSc in Computer Engineering, Cum Laude",
          school: "Technion, Israel Institute of Technology",
          years: "1991–1995",
        },
        {
          title: "Mentor Training Program",
          school: "The Mentoring & Leadership Institute",
          years: "2024",
        },
      ],
    },
  },
  mentoring: {
    opening: {
      heading: "Four ways to work together.",
      intro:
        "Every track starts with an intro call, where we work out together what's going on for you and what fits.",
    },
    labels: {
      format: "Format",
      length: "Length",
      included: "What's included",
    },
    // In the order of home.tracks.items, which holds each track's title, audience and body.
    trackDetails: [
      {
        format:
          "A session every one to two weeks, on Zoom or in person in central Israel",
        length: "2 to 12 months, no commitment",
        included: [
          "A 60-minute one-on-one session",
          "A personal plan with measurable goals",
          "Work on real cases from your day",
        ],
      },
      {
        format: "6 sessions",
        length: "3 months",
        included: [
          "A structured 90-day plan",
          "Practice for hard conversations",
          "Tools for performance and feedback",
          "WhatsApp support between sessions",
        ],
      },
      {
        format: "A monthly session, on Zoom or in person",
        length: "Ongoing, for as long as it helps",
        included: [
          "A 90-minute session",
          "Strategic challenges as they happen",
          "An outside view of your organization's structure",
          "A sounding board before big decisions",
        ],
      },
      {
        format: "In person, at your office or offsite",
        length:
          "2 hours of prep, a workshop day and a follow-up meeting after 60 days",
        included: [
          "A short diagnosis with the manager first",
          "A full workshop day, up to 12 people",
          "Written decisions and a work plan",
          "A follow-up meeting after 60 days",
        ],
      },
    ],
    start: {
      heading: "How we start",
      steps: [
        {
          title: "Intro call",
          body: "30 minutes, no commitment. We understand the challenge and the goal.",
        },
        {
          title: "Working together",
          body: "Regular sessions, with clear tasks in between.",
        },
        {
          title: "Checking in along the way",
          body: "At set points we stop and look together at what works and what to improve.",
        },
      ],
    },
  },
  // The testimonials themselves are in testimonials.ts.
  testimonials: {
    opening: {
      heading: "In their own words.",
      intro: "From people I've mentored, from team leads to VPs.",
    },
  },
  blog: {
    opening: {
      heading: "Thoughts on leadership.",
      intro:
        "Posts on management, leadership and growth, from what I write on LinkedIn.",
    },
    allCategories: "All",
    filterLabel: "Filter by category",
    // {minutes} is replaced with the number.
    readingTime: "{minutes} min read",
    original: "Read the original on LinkedIn",
    translated: "Translated from Hebrew",
    back: "All posts",
    // One name per id in categories.ts.
    categories: {
      leadership: "Leadership",
      "managing-people": "Managing people",
      "personal-growth": "Personal growth",
      "ai-engineering": "AI & engineering",
    } satisfies Record<CategoryId, string>,
  },
};
