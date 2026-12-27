import type { Texts } from "./he";

// A text missing here, or missing in he.ts, is a type error.
export const en: Texts = {
  languageSwitch: "עברית",
  buttons: {
    bookCall: "Book an intro call",
    exploreMentoring: "Explore mentoring",
    aboutErez: "About Erez",
  },
  home: {
    title: "Erez Yakoel",
    hero: {
      badge: "25 years of leadership",
      promise: "Clarity for those who carry the responsibility.",
      intro:
        "Twenty-five years leading R&D: VP R&D at Cellebrite and Fullpath, and head of RSA's Israel site, with up to 150 people across three continents. Today I mentor VPs, managers and team leads who want to lead with clarity, order and confidence.",
      photoCaption: "Erez Yakoel · Mentor for managers",
      photoPlaceholder: "Photo will appear here",
    },
    approach: {
      heading: "Management is a profession. Most people learn it alone.",
      paragraph:
        "Nobody teaches you how to tell a senior developer their work isn't good enough, how to manage a budget with the CEO, or how to decide what not to do. I learned these the hard way, and I bring that experience to our conversations.",
      points: [
        {
          title: "Real operational experience",
          body: "Not theory. I led R&D organizations of up to 150 people at RSA, Cellebrite and Fullpath, with local and offshore teams.",
        },
        {
          title: "A business view, not just a technical one",
          body: "A Kellogg MBA, and experience in senior management and large R&D budgets. We connect every engineering decision to what the company needs.",
        },
        {
          title: "Personal, focused mentoring",
          body: "One-on-one work, at your pace, on your challenges. No generic program and no slide decks.",
        },
      ],
    },
    tracks: {
      heading: "How the work looks",
      line: "Four tracks, all built around what's happening for you now, not around a fixed program.",
      items: [
        {
          title: "Personal mentoring",
          audience: "For managers and leaders, in R&D and beyond",
          body: "A steady frame of honest conversation, shared thinking and practical tools. We work on what's really on the table: managing people, making decisions, working with leadership, managing time, and knowing when to stand your ground.",
        },
        {
          title: "The move into management",
          audience:
            "For anyone moving from an expert role into management: in R&D, product, support or any other field",
          body: "The moment you stop being the best at doing the work and become responsible for others. Together we build your first 90 days: what to measure, who to meet, how to lead the veteran team, and how not to lose yourself on the way.",
        },
        {
          title: "A thinking partner for VPs",
          audience: "For VPs of R&D, managers and senior team leads",
          body: "For those who already lead and now need a place to think out loud. A senior partner with no stake in the organization, for questions of architecture, budget, hiring, offshore vs local, and the relationship with the CEO and the board.",
        },
        {
          title: "Workshops for management teams",
          audience: "For management teams who want to speak the same language",
          body: "One focused working day with your management team. We take apart what's stuck (development processes, accountability vs ownership, conversations that aren't happening) and leave with written decisions and an owner for each.",
        },
      ],
    },
    about: {
      heading: "Experience built from the ground up.",
      paragraph1:
        "I started as a developer and led a team of five, then groups and departments as a group manager and director, and later R&D organizations of 150 people across three sites. Along the way I also learned the business side: a Kellogg MBA, managing budgets, and building teams in Israel and abroad.",
      paragraph2:
        "What gave me the most satisfaction in the last decade isn't another product shipped. It's the people who grew with me along the way.",
    },
    testimonials: {
      heading: "What the people I mentored say",
      placeholder: "Testimonials will appear here",
    },
    blog: {
      heading: "Thoughts on leadership",
      placeholder: "Blog posts will appear here",
    },
    cta: {
      heading: "Ready to talk?",
      text: "A 30-minute intro call, no commitment. Together we'll see whether and how I can help.",
    },
  },
};
