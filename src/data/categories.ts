/**
 * Lesson catalog. To add a category, append an object to `categories`.
 * Set `faith` only when a lesson should include scripture, a hymn or
 * children's song, and a testimony prompt. Every other category stays
 * practical and is not framed as religious.
 *
 * Each category needs at least one topic. Use id "custom" for the
 * free-text topic; the app already treats that id specially.
 */

export type Topic = {
  id: string;
  title: string;
  /** Short steering note sent to Grok with the topic. */
  hint: string;
};

export type Category = {
  id: string;
  name: string;
  blurb: string;
  faith: boolean;
  topics: Topic[];
};

const custom: Topic = {
  id: "custom",
  title: "Our own topic",
  hint: "The parent will name the exact topic. Teach that, not a nearby theme.",
};

export const categories: Category[] = [
  {
    id: "faith",
    name: "Faith & Come, Follow Me",
    blurb: "This week's Old Testament reading, or another gospel conversation.",
    faith: true,
    topics: [
      {
        id: "come-follow-me",
        title: "This week's Come, Follow Me",
        hint: "Build the lesson from the assigned week. Use a story that is actually in the reading.",
      },
      {
        id: "prayer",
        title: "Prayer",
        hint: "How a family can pray in ordinary language, including when a prayer feels unanswered.",
      },
      {
        id: "forgiveness",
        title: "Forgiveness",
        hint: "Saying sorry, making it right, and forgiving without pretending the hurt was nothing.",
      },
      {
        id: "sabbath",
        title: "A day set apart",
        hint: "What a slower, sacred day can look like for a real family with sports, homework, and little kids.",
      },
      {
        id: "following",
        title: "Following Jesus on a normal Tuesday",
        hint: "Kindness, honesty, and courage in school, sports, and at home — not only at church.",
      },
      {
        id: "sharing",
        title: "Sharing what you believe, kindly",
        hint: "How to talk about faith with friends without arguing or hiding.",
      },
      custom,
    ],
  },
  {
    id: "money",
    name: "Money & Finances",
    blurb: "Needs, saving, debt, giving, and the first ideas about investing.",
    faith: false,
    topics: [
      {
        id: "needs-and-wants",
        title: "Needs and wants",
        hint: "Tell the difference between something the household needs and something a child wants, without shame.",
      },
      {
        id: "budget",
        title: "A simple family budget",
        hint: "Money comes in, money goes out, and a plan made before the month starts is kinder than a surprise at the end.",
      },
      {
        id: "saving",
        title: "Saving for something",
        hint: "Waiting, a goal, and putting a little aside before spending.",
      },
      {
        id: "debt",
        title: "Debt and borrowing",
        hint: "Borrowing means using tomorrow's money. When it helps, and when it gets heavy. No product recommendations.",
      },
      {
        id: "giving",
        title: "Giving",
        hint: "Setting something aside to give, and choosing who it helps. Not a lecture about a set percentage.",
      },
      {
        id: "investing",
        title: "Investing, the basic idea",
        hint: "Ownership, time, and risk, in language a teen can follow. Do not recommend specific stocks, coins, or products.",
      },
      {
        id: "earning",
        title: "Earning and a first job",
        hint: "Work, pay, and the difference between chores that belong to the household and work that earns money.",
      },
      custom,
    ],
  },
  {
    id: "character",
    name: "Character & Values",
    blurb: "Honesty, work, gratitude, and doing right when nobody claps.",
    faith: false,
    topics: [
      {
        id: "honesty",
        title: "Honesty",
        hint: "Telling the truth when a lie would be easier, including small lies that keep the peace.",
      },
      {
        id: "integrity",
        title: "Integrity when no one is watching",
        hint: "The choice you make with the door closed: homework, a found wallet, a rule with no referee.",
      },
      {
        id: "work",
        title: "Work ethic",
        hint: "Finishing a job, doing it carefully, and why effort still matters when the task is boring.",
      },
      {
        id: "gratitude",
        title: "Gratitude",
        hint: "Noticing what you already have, and thanking a specific person, without forcing cheerfulness.",
      },
      {
        id: "courage",
        title: "Courage",
        hint: "Doing the right hard thing, not the loud thing. Include a child-sized example and a teen example.",
      },
      {
        id: "responsibility",
        title: "Owning your part",
        hint: "Admitting a mistake, repairing it, and not blaming the nearest sibling.",
      },
      custom,
    ],
  },
  {
    id: "emotions",
    name: "Emotional Health & Relationships",
    blurb: "Feelings, friendships, conflict, and what a healthy home looks like.",
    faith: false,
    topics: [
      {
        id: "feelings",
        title: "Handling big feelings",
        hint: "Name the feeling, let it be real, and choose what to do next. No diagnosing.",
      },
      {
        id: "friendships",
        title: "Friendships",
        hint: "How to be a friend, what to do when a friendship changes, and leaving out versus including.",
      },
      {
        id: "conflict",
        title: "Conflict at home",
        hint: "A fair fight: no insults, one issue at a time, and how to repair before bed.",
      },
      {
        id: "apology",
        title: "Apologizing and repairing",
        hint: "A real apology names what happened and what will change. It is not 'sorry you feel that way.'",
      },
      {
        id: "dating",
        title: "Dating",
        hint: "Age-appropriate. Respect, pacing, and how someone should treat you. No graphic detail. If the children are young, keep it to kindness and 'not yet.'",
      },
      {
        id: "marriage",
        title: "What a steady marriage looks like",
        hint: "Everyday partnership: telling the truth, sharing work, repairing after a sharp word. Not a fairy tale.",
      },
      {
        id: "belonging",
        title: "Loneliness and belonging",
        hint: "What to do on a day you feel left out, and how a family can be a place a child comes back to.",
      },
      custom,
    ],
  },
  {
    id: "skills",
    name: "Life Skills",
    blurb: "Cooking, a leaky faucet, the car, and a calendar that tells the truth.",
    faith: false,
    topics: [
      {
        id: "cooking",
        title: "Cooking a simple meal",
        hint: "One real meal a child can help make tonight, including safety around the stove and a knife.",
      },
      {
        id: "repair",
        title: "Home repair basics",
        hint: "What a child can safely try (a picture hung, a drain strainer) and when to stop and get an adult or a pro.",
      },
      {
        id: "car",
        title: "Car care",
        hint: "Fuel, tires, oil, and what the warning lights are asking. No make-or-model specifics required.",
      },
      {
        id: "time",
        title: "Time management",
        hint: "A short list, a clock, and why 'later' disappears. Practical for homework and chores.",
      },
      {
        id: "laundry",
        title: "Laundry and caring for your things",
        hint: "Sort, wash, dry, fold, put away. Why taking care of a thing is part of owning it.",
      },
      {
        id: "help",
        title: "How to ask for help",
        hint: "Asking early, asking clearly, and the difference between help and someone else doing it for you.",
      },
      custom,
    ],
  },
  {
    id: "digital",
    name: "Digital Life & Safety",
    blurb: "Privacy, social media, screen time, and what to do when something feels wrong.",
    faith: false,
    topics: [
      {
        id: "privacy",
        title: "Online safety and privacy",
        hint: "What not to share, who is a stranger even with a friendly photo, and telling a parent. Calm, not scary.",
      },
      {
        id: "social",
        title: "Social media",
        hint: "A post lasts, comparison is a trap, and a kind comment is a skill. No platform lecture.",
      },
      {
        id: "screens",
        title: "Screen time",
        hint: "A family agreement they can actually keep: where phones sleep, and what screens are replacing.",
      },
      {
        id: "wrong",
        title: "When something online feels wrong",
        hint: "Stop, don't reply, save it if it's safe, tell a trusted adult. Include unkind messages and creepy ones.",
      },
      {
        id: "kind-online",
        title: "Kindness online",
        hint: "Don't pile on. Don't forward a photo that isn't yours. Talk to people the way you'd talk at the table.",
      },
      custom,
    ],
  },
  {
    id: "health",
    name: "Health & Body",
    blurb: "Food, sleep, movement, and bodies that are changing.",
    faith: false,
    topics: [
      {
        id: "nutrition",
        title: "Nutrition without a food fight",
        hint: "What a plate can look like, and why food is fuel and pleasure. No diets, no shame, no weight talk.",
      },
      {
        id: "sleep",
        title: "Sleep",
        hint: "Why sleep is part of learning and mood, and a bedtime that is boring on purpose.",
      },
      {
        id: "exercise",
        title: "Exercise and moving your body",
        hint: "Movement that isn't only organized sports. Make it doable this week.",
      },
      {
        id: "puberty",
        title: "Puberty, when they're ready",
        hint: "Modest and parent-led. Bodies change, questions are welcome, privacy matters. No graphic detail. If every child is under 9, keep it to 'your body will change as you grow, and you can ask us anything.'",
      },
      {
        id: "body-image",
        title: "Liking the body you have",
        hint: "Bodies do work. Comparison and comments about other people's bodies. No weight-loss plan.",
      },
      {
        id: "sick",
        title: "What to do when you feel sick",
        hint: "Rest, tell a parent, and a few signs that mean you get a grown-up right away. Not a diagnosis guide.",
      },
      custom,
    ],
  },
  {
    id: "citizenship",
    name: "Citizenship & Service",
    blurb: "Neighbors, the place you live, and helping without being asked.",
    faith: false,
    topics: [
      {
        id: "neighbor",
        title: "Being a good neighbor",
        hint: "The people on your street: noise, borrowing, noticing someone who needs a hand.",
      },
      {
        id: "civics",
        title: "Laws, votes, and why they exist",
        hint: "Age-appropriate civics: rules we agree to, and how a vote is a way of deciding together. No party politics.",
      },
      {
        id: "service",
        title: "Serving someone this week",
        hint: "One concrete act nearby, chosen by the family, that they can finish in a week.",
      },
      {
        id: "place",
        title: "Caring for the place you live",
        hint: "Trash, water, a park, a shared room. Stewardship of a small patch, not a speech about the whole planet.",
      },
      {
        id: "stand",
        title: "Standing up for someone",
        hint: "What to say when a person is being mocked, and when to go get an adult.",
      },
      custom,
    ],
  },
  {
    id: "career",
    name: "Career & Work",
    blurb: "Showing up, trying things, and what work is actually for.",
    faith: false,
    topics: [
      {
        id: "purpose",
        title: "What work is for",
        hint: "Work makes something useful for someone else. Money matters, and it isn't the only reason.",
      },
      {
        id: "interests",
        title: "Trying things to find interests",
        hint: "You learn what you like by trying, not by staring at a career quiz. A small experiment this week.",
      },
      {
        id: "reliable",
        title: "Showing up and being reliable",
        hint: "On time, prepared, and finishing. The reputation a first boss or a coach actually remembers.",
      },
      {
        id: "questions",
        title: "Asking good questions",
        hint: "How to ask so you learn, at school, in a job, or when you don't understand yet.",
      },
      {
        id: "chores-vs-job",
        title: "Chores, allowance, and a job",
        hint: "What a family shares because you live there, and what might be paid. Parents set the rule.",
      },
      {
        id: "failure",
        title: "Failure and trying again",
        hint: "A bad grade, a lost game, a botched attempt. What you do in the hour after.",
      },
      custom,
    ],
  },
];

export function categoryById(id: string | null): Category | undefined {
  if (!id) return undefined;
  return categories.find((category) => category.id === id);
}

export function topicById(category: Category, topicId: string | null): Topic | undefined {
  if (!topicId) return undefined;
  return category.topics.find((topic) => topic.id === topicId);
}
