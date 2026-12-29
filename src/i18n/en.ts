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
