import type { Locale } from "./index";

export interface Testimonial {
  /** Stays in English in both languages. */
  role: string;
  quote: Record<Locale, string>;
}

// In display order: Home shows the first three.
// No names, initials or companies, and no mention of where the feedback came from.
export const testimonials: Testimonial[] = [
  {
    role: "VP R&D",
    quote: {
      he: "העבודה עם ארז הייתה חוויה מצוינת. הוא שילב בין קואצ׳ינג למנטורינג, והשאלות שלו גרמו לי לחשוב באמת. הן עזרו לי לגלות הזדמנויות משמעותיות לצמיחה.",
      en: "Working with Erez has been a fantastic experience. He balanced coaching with mentoring, and his questions were very thought-provoking. They helped me uncover significant opportunities for growth.",
    },
  },
  {
    role: "Engineering Director",
    quote: {
      he: "ארז היה מעולה. קיבלתי ממנו המון תובנות, והוא ידע לשמור על איזון מושלם בין לאתגר אותי לבין להיות אמפתי למצב שלי.",
      en: "Erez was great. He gave me a lot of insights and kept a perfect balance between challenging my thinking and empathy for my situation.",
    },
  },
  {
    role: "Engineering Group Lead",
    quote: {
      he: "ארז כל הזמן דוחף אותי לנסח בבירור מה אני רוצה לעשות, וכך עוזר לי לראות את הדרך למטרה הרבה יותר ברורה. הוא מאתגר כל הנחה שלי, והניסיון העשיר שלו עם צוותים גלובליים היה מאוד רלוונטי.",
      en: "Erez consistently pushes me to articulate what I want to do, helping me see the path to the goal more clearly. He challenges every assumption I make, and his deep experience with global teams was very relevant.",
    },
  },
  {
    role: "VP R&D",
    quote: {
      he: "האפשרות לשקף את האתגרים שלי מול סמנכ״ל פיתוח מנוסה נתנה לי מראה ונקודת ייחוס. זה עזר לי למנף את החוזקות שלי ולקבל את הביטחון למצב את עצמי.",
      en: "Reflecting on my challenges with an experienced VP R&D gave me a mirror and a reference point. It helped me use my strengths and gain the confidence to position myself.",
    },
  },
  {
    role: "VP Customer Success",
    quote: {
      he: "ארז ממש הבין מה נחוץ לי כדי להתפתח. היו לו הרבה מחשבות פוקחות עיניים, הוא המליץ על כלים שימושיים שאפשר לתרגל ביום־יום, ועזר לי להמשיך להשתפר לבד גם אחרי הפגישה האחרונה.",
      en: "Erez really understood my development needs. He had a lot of eye-opening thoughts, recommended useful tools I can practice daily, and helped me keep improving on my own after our last session.",
    },
  },
  {
    role: "VP Engineering",
    quote: {
      he: "ארז ידע מצוין ללמוד מה אני צריך כדי להתפתח ובאיזה הקשר אני עובד, ואז לעזור לי להתמקד, עם טיפים על האתגרים שעלו לאורך הדרך. התרגילים שהוא נתן היו מעשיים, ואמשיך להשתמש בהם גם הלאה.",
      en: "Erez was very good at learning my development needs and context, then keeping me focused, with tips on my ongoing challenges. The exercises he gave were practical and will serve me going forward.",
    },
  },
  {
    role: "Marketing leader",
    quote: {
      he: "ארז לימד אותי לשנות את הגישה ולראות דברים אחרת. תמיד יצאתי מהפגישות איתו עם יותר אופטימיות משנכנסתי, וכבר יישמתי כמה מהכלים שהוא הראה לי.",
      en: "Erez taught me to change my mindset and look at things differently. I always came away from our sessions more positive, and I've put several of his tactics into practice.",
    },
  },
  {
    role: "VP R&D",
    quote: {
      he: "ארז מדויק וממוקד. הוא שואל את השאלות הנכונות ויש לו רעיונות טובים. המשימות שהוא נותן בכל פגישה עוזרות לי לשמור על פוקוס בתוך סביבת עבודה כאוטית.",
      en: "Erez is very accurate and focused. He asks the right questions and has good ideas. The tasks he gives at each session help me stay focused in a hectic work environment.",
    },
  },
  {
    role: "VP R&D",
    quote: {
      he: "הפרספקטיבה של ארז חידדה לי מה החוזקות של צוות ההנהלה שלי, ואיפה צריך הובלה חזקה יותר. זה עוזר לי לפעול במכוון ולהעלות את רמת הביצוע של כל הצוות.",
      en: "Erez's perspective sharpened my understanding of my management team's strengths and where they need stronger leadership. It lets me act more intentionally and raise the team's execution.",
    },
  },
  {
    role: "Group Manager",
    quote: {
      he: "קיבלתי הרבה טיפים קטנים ומעשיים שיכולתי ליישם מיד ביום־יום, והם כבר עזרו לי מאוד. הפגישות גרמו לי להסתכל על דברים מזווית אחרת. למנטור שלי יש ניסיון וידע רב.",
      en: "I got many small, practical tips that I could apply right away in my day-to-day, and they already helped me a lot. The sessions made me look at things from a different angle. My mentor has valuable experience and knowledge.",
    },
  },
  {
    role: "Engineering Director",
    quote: {
      he: "ארז פתח לי את הראש לדברים שלא חשבתי עליהם קודם. הוא הנחה אותי טוב, עם עצות טובות ומשימות רלוונטיות לדרך שלי כמנהל.",
      en: "Erez opened my mind to aspects I hadn't thought about before. He guided me well, with good advice and relevant action items for my journey as an experienced team leader.",
    },
  },
  {
    role: "R&D Team Leader",
    quote: {
      he: "הפגישות נבנו סביב השאלות שלי, והרגישו כמו שיחה טבעית ולא כמו הרצאה. הזמן בין הפגישות נתן לי לנסות דברים במצבים אמיתיים.",
      en: "Our sessions were built around my own questions, and they felt like a natural conversation, not a lecture. The time between sessions let me try things out in real situations.",
    },
  },
  {
    role: "Engineering Group Manager",
    quote: {
      he: "מקשיב מצוין, שהבין את הסביבה שבה אני עובד ולכן נתן תובנות חשובות. היה לו ידע בהרבה תחומים, וקיבלתי עצות על זוויות שונות של התפקיד שלי כמנהל.",
      en: "A great listener who understood the environment I work in, and so gave valuable input. He was resourceful in many areas, and I got advice on different angles of my role as a manager.",
    },
  },
  {
    role: "QA Team Lead",
    quote: {
      he: "הדבר הכי משמעותי היה המעבר ממתן הוראות למתן כוונה.",
      en: "The most valuable part was the shift from giving instructions to giving intent.",
    },
  },
  {
    role: "Engineering Director",
    quote: {
      he: "ההתמקדות במה שבאמת חשוב נתנה לי פרספקטיבה אחרת על ההחלטות, הדאגות והחוזקות שלי. קיבלתי יותר ביטחון בתפקיד.",
      en: "Focusing on what really matters gave me another perspective on my decisions, worries and strengths. I gained more confidence in my position.",
    },
  },
  {
    role: "Technical Lead",
    quote: {
      he: "ארז עזר לי לשפר את ניהול הזמן, את המוטיבציה העצמית ואת התקשורת מול עמיתים, ולמדוד את ההצלחה שלי. דיברנו גם על האתגרים בהטמעת AI.",
      en: "Erez helped me improve my time management, self-motivation and communication with peers, and measure my own success. We also discussed the challenges of adopting AI.",
    },
  },
];
