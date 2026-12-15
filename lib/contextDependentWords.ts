/** A word and its matching exercise; e.g. ingenuous pairs five supplied sentences with five meaning IDs. */
export type ContextDependentWord = {
  word: string;
  sentences: readonly { sentence: string; meaningId: string }[];
  meanings: readonly { id: string; text: string }[];
  reference: { label: string; href: string };
};

/** Shared list and matching content; meanings use a different order from sentences, e.g. "frank" is choice C. */
export const contextDependentWords: readonly ContextDependentWord[] = [
  {
    word: "ingenuous",
    sentences: [
      {
        sentence: "She gave an ingenuous answer when asked why she had missed the meeting.",
        meaningId: "frank"
      },
      {
        sentence: "She was too ingenuous to realize that the salesman was lying to her.",
        meaningId: "trusting"
      },
      {
        sentence: "His ingenuous question embarrassed everyone in the room.",
        meaningId: "social"
      },
      {
        sentence: "The child's ingenuous remarks made the adults laugh.",
        meaningId: "honest"
      },
      {
        sentence: "Her ingenuous smile made everyone trust her.",
        meaningId: "sincere"
      }
    ],
    meanings: [
      { id: "social", text: "innocent and unaware of social sensitivities" },
      { id: "sincere", text: "genuine, innocent, and sincere" },
      { id: "frank", text: "frank" },
      { id: "honest", text: "innocently honest and straightforward" },
      { id: "trusting", text: "naive, overly trusting" }
    ],
    reference: { label: "Collins Dictionary", href: "https://www.collinsdictionary.com/dictionary/english/ingenuous" }
  },
  {
    word: "sloppy",
    sentences: [
      { sentence: "Sloppy handwriting", meaningId: "messy-handwriting" },
      { sentence: "Sloppy work", meaningId: "careless-work" },
      { sentence: "A sloppy kiss", meaningId: "wet-kiss" }
    ],
    meanings: [
      { id: "wet-kiss", text: "A very wet, messy kiss." },
      { id: "messy-handwriting", text: "Messy handwriting that's difficult to read." },
      { id: "careless-work", text: "Work done carelessly, with mistakes." }
    ],
    reference: { label: "Collins Dictionary", href: "https://www.collinsdictionary.com/dictionary/english/sloppy" }
  },
  {
    word: "rugged",
    sentences: [
      { sentence: "The hikers crossed rugged terrain, scrambling over rocks and climbing steep slopes.", meaningId: "terrain" },
      { sentence: "The actor's rugged face, with its strong jaw and weathered features, suited the role of a mountain guide.", meaningId: "appearance" },
      { sentence: "The surveyor chose a rugged tablet designed to survive drops onto rocks and exposure to rain.", meaningId: "equipment" },
      { sentence: "Her rugged determination kept her working toward recovery through months of painful rehabilitation.", meaningId: "character" }
    ],
    meanings: [
      { id: "equipment", text: "Strongly built to withstand rough use and harsh conditions." },
      { id: "character", text: "Tough and determined when facing difficulties." },
      { id: "terrain", text: "Uneven, rocky, and difficult to cross." },
      { id: "appearance", text: "Having strong, rough, or weathered facial features." }
    ],
    reference: { label: "Collins Dictionary", href: "https://www.collinsdictionary.com/dictionary/english/rugged" }
  },
  {
    word: "blithe",
    sentences: [
      { sentence: "With her final exam behind her, she was in a blithe mood, humming happily as she walked home without a worry.", meaningId: "cheerful" },
      { sentence: "The manager's blithe dismissal of repeated safety warnings angered workers who feared someone would be seriously injured.", meaningId: "heedless" }
    ],
    meanings: [
      { id: "heedless", text: "Carelessly unconcerned about something that deserves serious attention." },
      { id: "cheerful", text: "Happy, carefree, and lighthearted." }
    ],
    reference: { label: "Collins Dictionary", href: "https://www.collinsdictionary.com/dictionary/english/blithe" }
  }
];
