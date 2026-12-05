import { comeFollowMe2026 } from "./comeFollowMe2026";
import { formatRange } from "../lib/schedule";
import type { Lesson, SavedLesson } from "../types";

const joseph = comeFollowMe2026.find((week) => week.scripture === "Genesis 37–41");
if (!joseph) throw new Error("The Joseph week is missing from the 2026 schedule.");

const moneyLesson: Lesson = {
  title: "Needs, wants, and the first ten dollars",
  hook: "Saturday grocery run. The list was milk, bread, and bananas. Near the checkout, a small toy sat in a cardboard bin with a yellow sale tag. One of the kids had birthday money folded in a pocket, and the want got loud. The milk was boring. They stood there long enough that the line moved around them.\n\nNobody was in trouble for wanting the toy. Wanting is allowed. The better question was smaller: is this why we came, and if the money leaves the pocket, what are we saying yes to instead?",
  principles: [
    {
      title: "A need keeps the household going",
      detail: "Milk, a coat that fits, a bus fare, medicine. A want is something we'd enjoy and could live without this week. Both can be good. They are not the same decision.",
    },
    {
      title: "Money you already spent can't be used twice",
      detail: "The birthday dollars can become the toy, or they can wait for something the child has wanted longer. They cannot do both. Saying the trade out loud is the whole skill.",
    },
    {
      title: "Give and save come before the extra",
      detail: "A simple order, even with a little money: set aside a bit to give, a bit to save, and then decide about the rest. The amount is a family choice. The order is the lesson.",
    },
  ],
  questions: {
    youngKids: [
      "If you had five dollars right now, what would you want to buy before we got to the car?",
      "What is something our family needs this week, and something that would only be fun?",
    ],
    teens: [
      "When did you buy something that felt exciting in the store and forgettable a week later?",
      "If you paid yourself first — save a piece, give a piece — what would you actually have left for the toy bin?",
    ],
    adults: [
      "Which of our money habits do we want the kids to copy, and which one do we hope they don't?",
      "Where do we still confuse a want of ours with a need of the household?",
    ],
  },
  activity: {
    title: "Ten slips and three envelopes",
    materials: "Three envelopes, a pen, and ten small scraps of paper. Coins work if you have them.",
    steps: [
      "Label the envelopes Spend, Save, and Give.",
      "On the scraps, write ten things the family might buy this month. Mix real needs (bread, bus fare, soap) with real wants (a game, a snack at the checkout, a new shirt you already own two of).",
      "Sort them together. Needs can still be discussed — a too-small coat is a need, a third water bottle probably isn't.",
      "Give the ten scraps a value of one dollar each. Decide how many dollars go in Save and Give before any want gets a dollar.",
      "Pick one want that can wait. Write its name on the Save envelope, and a date you will talk about it again.",
    ],
  },
  commitment: "This week, before anyone buys a want with their own money, they say out loud whether it is a need or a want, and what they are not buying instead.",
  scripture: null,
  song: null,
  testimonyPrompt: null,
};

const faithLesson: Lesson = {
  title: "The Lord was with Joseph",
  hook: "Joseph's brothers were tired of him. He was the favorite, he had the fancy coat, and he told them dreams in which they bowed down. One day, out in the fields, they threw him into a pit and sold him to traders heading for Egypt. The coat went home with blood on it, and their father thought Joseph was dead.\n\nIn Egypt, Joseph was sold to a man named Potiphar and worked so faithfully that he was trusted with the house. Then someone in that house asked him to betray the trust. He said no and left. He was punished for it anyway and put in prison. Genesis says the same sentence in the house and in the prison: the Lord was with Joseph.\n\nThe pit was not the end of the story. Joseph kept being useful where he was, and years later he was in a position to store grain and save a lot of people — including the brothers who had sold him. Tonight we don't have to finish the whole story. We only have to notice that he was not alone in the hard part.",
  principles: [
    {
      title: "You can be accompanied in a place you didn't choose",
      detail: "Joseph did not pick the pit, Egypt, or the prison. The reading doesn't say the hard place disappeared. It says the Lord was with him there.",
    },
    {
      title: "Doing right can cost you, and it is still right",
      detail: "Refusing to betray Potiphar's trust got Joseph thrown in prison. A consequence doesn't turn a good choice into a bad one.",
    },
    {
      title: "Someone else's jealousy doesn't get to name you",
      detail: "The brothers' anger was about them. Joseph's work in Egypt was still careful and honest. We don't have to become the worst thing someone else thinks about us.",
    },
  ],
  questions: {
    youngKids: [
      "Have you ever been left out or blamed when you were trying to do the right thing? What did that feel like?",
      "If Joseph could not see his dad, who was still with him?",
    ],
    teens: [
      "Joseph's no got him punished. When is a consequence worth it, and when are you just being stubborn?",
      "The brothers were jealous. What do you do with a feeling like that before it turns into something cruel?",
    ],
    adults: [
      "Where in our family story is a chapter that felt like a pit, and what do we know now that we didn't know then?",
      "How do we talk about being faithful without promising our kids that obedience will make life easy?",
    ],
  },
  activity: {
    title: "The cup and the light",
    materials: "A cup, a small piece of yellow paper, and something to write with.",
    steps: [
      "Turn the cup upside down. That is the pit. Slide the yellow paper under it so nobody can see it.",
      "Each person names one hard thing that is small enough to say out loud — a friendship, a class, a worry. Write it on a scrap and set it beside the cup. Little kids can draw it.",
      "Read Genesis 39:21 together: “But the Lord was with Joseph, and shewed him mercy.”",
      "Lift the cup. The hard place did not put the light out.",
      "On the yellow paper, write one person this family can talk to this week when something feels like a pit. Put the paper where you will see it, on the fridge or in a scriptures case.",
    ],
  },
  commitment: "This week, when something goes wrong, one of us will say “the pit is not the whole story” out loud, and we will tell someone in this house about it before we go to bed.",
  scripture: {
    reference: "Genesis 39:21",
    note: "The verse sits in the middle of the prison, not after the rescue. That is the point of the week.",
  },
  song: {
    title: "I Will Be Valiant",
    source: "Children's Songbook, 162",
    note: "It is short enough for little kids and it names the choice to do right when it is hard. Older kids may also know “The Lord Is My Light” (Hymns, no. 89).",
  },
  testimonyPrompt: "If you want to, tell about a time you felt the Lord was with you when something was hard. A parent can go first. One sentence is enough, and passing is allowed.",
};

export const moneySample: SavedLesson = {
  id: "sample-money-needs",
  createdAt: "2026-01-01T00:00:00.000Z",
  source: "sample",
  meta: {
    categoryId: "money",
    categoryName: "Money & Finances",
    topicLabel: "Needs and wants",
    length: 30,
    tone: "deeper",
    ages: [6, 10, 15],
    faith: false,
  },
  lesson: moneyLesson,
};

export const faithSample: SavedLesson = {
  id: "sample-faith-joseph",
  createdAt: "2026-03-09T00:00:00.000Z",
  source: "sample",
  meta: {
    categoryId: "faith",
    categoryName: "Faith & Come, Follow Me",
    topicLabel: joseph.title,
    length: 30,
    tone: "deeper",
    ages: [6, 11, 15],
    faith: true,
    weekId: joseph.id,
    weekLabel: formatRange(joseph.start, joseph.end),
    scriptureBlock: joseph.scripture,
    manualUrl: joseph.manualUrl,
  },
  lesson: faithLesson,
};

export const JOSEPH_WEEK_ID = joseph.id;
