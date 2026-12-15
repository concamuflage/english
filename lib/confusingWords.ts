import { wordPronunciations } from "@/lib/wordPronunciations";
import { generalConfusingWordPairs } from "@/lib/generalConfusingWords";

export type ConfusingWordQuestion = {
  sentence: string;
  answer: string;
  /** Other valid choices, e.g. unfathomable also fits the fathomless ocean-depth sentence. */
  alternativeAnswers?: string[];
};

/** At least one question per group; e.g. abyssal / abysmal can practice only the "very bad" meaning. */
export type ConfusingWordQuestions = [ConfusingWordQuestion, ...ConfusingWordQuestion[]];

/** Supports plain notes, paragraph/list explanations (e.g. quantile / quartile), or comparison tables. */
export type ConfusingWordNote = string | {
  paragraphs: string[];
  bullets: string[];
} | {
  table: {
    columns: string[];
    rows: string[][];
    /** Literal mnemonic matches, e.g. `Acerbic: "Ac"` and `Acid: "Ac"`; these are memory cues, not etymology. */
    highlights?: Record<string, string>;
  };
  heading?: string;
  examples?: string[];
  conclusion?: string;
  /** Optional spelling cue after a comparison, e.g. `**expl**etive` and `**expl**osion`. */
  mnemonic?: string;
};

export type ConfusingWordPair = {
  slug: string;
  words: readonly [string, string, ...string[]];
  /** IPA in word order; for example, solipsism is `/ ˈsɒl ɪpˌsɪz əm /`. */
  pronunciations: readonly string[];
  questions: ConfusingWordQuestions;
  /** Clickable topic labels, e.g. palette/palate belongs to homophones. */
  tags?: readonly string[];
  note?: ConfusingWordNote;
  /** Image-only note; e.g. the apothem card displays a labeled hexagon diagram. */
  noteImage?: { src: string; alt: string; width: number; height: number; wide?: boolean };
  /** Side-by-side labeled images; e.g. embossed on the left and debossed on the right. */
  noteImages?: { src: string; alt: string; width: number; height: number; caption: string }[];
};

type ConfusingWordAnswerKey = "wordOne" | "wordTwo";

type ConfusingWordExtraQuestion = readonly [sentence: string, answerKey: ConfusingWordAnswerKey];

type ConfusingWordPairRow = readonly [string, string, string, string, ...ConfusingWordExtraQuestion[]];

/** Explicit groups support three or more choices, e.g. jagged / rugged / ragged. */
type ConfusingWordGroupRow = {
  words: [string, string, ...string[]];
  questions: ConfusingWordQuestions;
};

const confusingWordPairRows: (ConfusingWordPairRow | ConfusingWordGroupRow)[] = [
  [
    "scruples",
    "qualm",
    "Her ____ were firm moral principles: she would never deceive a customer, even when dishonesty would bring a profit.",
    "As the boat lurched, a ____ of nausea made him grip the rail and fear he would vomit.",
    ["She has strong ____: clear moral principles that keep her from lying to customers, even when dishonesty could increase profits.", "wordOne"],
    ["A sudden ____ of anxiety struck her when the elevator stopped between floors; she feared being trapped, not doing anything wrong.", "wordTwo"]
  ],
  {
    words: ["politic", "politics"],
    questions: [
      { sentence: "It seemed ____ to avoid criticizing her host, so she tactfully changed the subject.", answer: "politic" },
      { sentence: "It is ____ to think before speaking to an upset client; a tactful answer can prevent a disagreement from getting worse.", answer: "politic" },
      { sentence: "Waiting until the client had calmed down was a ____ decision that helped preserve the business relationship.", answer: "politic" },
      { sentence: "Office ____ determined who got promoted: personal alliances mattered more than performance.", answer: "politics" }
    ]
  },
  {
    words: ["emotive", "emotional"],
    questions: [
      // "Emotional" is less precise here, but still valid English rather than a wrong answer.
      { sentence: "The charity's ____ ad showed a child alone in a flooded home, moving viewers to donate.", answer: "emotive", alternativeAnswers: ["emotional"] }
    ]
  },
  {
    words: ["piquant", "picante"],
    questions: [
      { sentence: "Her ____ wit, full of playful surprises and sharp observations, made even a routine meeting entertaining.", answer: "piquant" },
      { sentence: "The story had a ____ irony: the detective investigating the theft was secretly the thief, a twist that made readers eager to learn more.", answer: "piquant" },
      { sentence: "His ____ remark about her repeated failures stung her pride and left her visibly hurt.", answer: "piquant" }
    ]
  },
  ["coma", "comma", "After the crash, he fell into a ____ and remained unconscious in the hospital for several days.", "In “After lunch, we went home,” add a ____ after “lunch” to separate the opening phrase."],
  ["bowl", "bowel", "She poured hot soup into the ____ before carrying it to the table for dinner.", "The surgeon examined the lower ____ of the digestive tract to find the source of the patient's abdominal pain."],
  ["geography", "geology", "The class studied the ____ of river valleys by mapping where towns and farms lay along each river.", "To understand the island's ____, the class examined layers of volcanic rock from successive eruptions."],
  ["latitude", "altitude", "The island lies at a low ____, close to the equator, where its tropical climate stays warm year-round.", "The plane climbed to a higher ____, rising thousands of feet above sea level after takeoff."],
  ["weather", "whether", "The ____ turned stormy by noon.", "I asked ____ the train was late."],
  ["cash", "cache", "The shop accepts only ____, so I paid with the last ten-dollar bill in my wallet.", "The browser loaded the image from its ____ the second time, using a local copy."],
  ["borough", "furlough", "Brooklyn is a New York City ____.", "The soldier came home on ____ for two weeks and then reported back to his unit."],
  ["literal", "liberal", "The ____ meaning of ‘break the ice’ involves cracking frozen water. At a party the phrase means starting a conversation.", "The mayor supported a ____ reform plan that expanded public health care and environmental protections."],
  ["August", "august", "School reopens in ____, the month between July and September.", "The medals, robes, and solemn procession gave the ceremony an ____ air that made everyone fall silent."],
  ["elder", "elderly", "My ____ brother is twelve and I am eight, so he remembers the school I am about to start.", "The nurse asked the ____ patient about her hundredth birthday celebration."],
  [
    "flare",
    "flair",
    "A bright ____ rose from the road, its red emergency light warning drivers about the wrecked car ahead.",
    "She decorated the room with ____: bold colors and unusual objects gave it a distinctive style.",
    ["She has a ____ for languages and learned conversational French in only a few weeks.", "wordTwo"],
    ["He dressed with quiet ____, pairing a plain jacket with a vivid scarf that made the outfit distinctive.", "wordTwo"]
  ],
  ["cahoot", "cohort", "The dictionary gives ____ as the singular of ‘cahoots,’ the word for secret cooperation in ‘the thieves were in cahoots with the guard.’", "The study followed one student ____ from enrollment through graduation, tracking everyone who entered the program in the same year."],
  ["sensor", "censor", "The outdoor ____ turned on the porch light when it detected someone approaching.", "Despite official pressure, the editor refused to ____ the report and printed every passage."],
  ["means", "mean", "Saving is one ____ of reaching the goal.", "What does this symbol ____ on the map? I need to know whether it marks a campsite or a picnic area."],
  ["chili", "Chile", "He added beans to the ____.", "She flew to Santiago, the capital of ____, to visit family in South America."],
  ["house", "housing", "They bought a small ____ near campus.", "The city needs affordable ____ so families can find safe places to live near their jobs."],
  [
    "strip",
    "stripes",
    "Tear one narrow ____ from the perforated sheet to make a label for the folder.",
    "The flag has red ____ alternating with white ones, each long band running from top to bottom.",
    ["Cut a thin ____ of paper.", "wordOne"],
    ["They bought a narrow ____ of land by the road.", "wordOne"],
    ["The zebra's ____ helped it blend into the grass.", "wordTwo"]
  ],
  ["premium", "premier", "Members pay a ____ for better service, choosing the more expensive plan for faster support.", "The country's ____ opened the new parliament; as head of government, she introduced the new session."],
  [
    "ingenuous",
    "ingenious",
    "Her ____ smile showed honest surprise.",
    "The engineer found an ____ solution, fitting three moving parts inside a tiny case with a clever folding mechanism.",
    ["The child's ____ question, “Do adults ever get homework too?”, made everyone laugh because he asked with complete sincerity.", "wordOne"],
    ["Her ____ smile showed how genuinely surprised she was.", "wordOne"],
    ["She had an ____ way of saying exactly what she thought, even admitting to the interviewer that she'd overslept.", "wordOne"]
  ],
  ["censor", "censure", "The film board voted to ____ several scenes, cutting them before the movie could be shown to the public.", "The council voted to ____ the mayor after an ethics inquiry, formally condemning his misuse of public funds."],
  ["button", "bottom", "Fasten the top ____ on your coat.", "Write your name at the ____ of the page, beneath the final paragraph and signature line."],
  ["sparse", "sparingly", "Trees were ____ on the ridge, with only a few widely spaced pines growing above the tree line.", "Use the strong spice ____, adding just a pinch so it does not overpower the stew."],
  ["peel", "peal", "Remove the orange ____ first.", "A loud ____ of bells filled the square."],
  ["deflect", "defect", "The shield can ____ the blow.", "A tiny ____ ruined the lens."],
  ["Google", "goggle", "I used ____ to find the address of the clinic, typing its name into the search engine.", "When someone trips in the street, do not ____ at them with your eyes wide open; offer help instead."],
  {
    words: ["jagged", "rugged", "ragged"],
    questions: [
      { sentence: "The hikers crossed ____ ground, struggling over boulders and steep slopes where no smooth trail existed.", answer: "rugged" },
      { sentence: "His coat looked torn and ____, with frayed cuffs and holes at both elbows.", answer: "ragged" },
      { sentence: "The phone has a ____ case for outdoor work, with reinforced corners that protect it when it is dropped on rocks.", answer: "rugged" },
      { sentence: "The sculptor captured the guide's ____ features, from his broad jaw to his weathered cheeks.", answer: "rugged" },
      { sentence: "The broken glass had a ____ edge, with sharp, uneven points that could cut anyone who touched it.", answer: "jagged" },
      { sentence: "The ____ mountains rose against the sky, their sharp, uneven peaks resembling the teeth of a saw.", answer: "jagged" },
      { sentence: "The flag was old and ____, its fabric torn into uneven strips that fluttered in the wind.", answer: "ragged" }
    ]
  },
  ["bubonic", "bucolic", "The doctor studied ____ plague, a disease spread by infected fleas carried on rodents.", "The poem praised a ____ village, describing quiet farms, green fields, and a peaceful country life."],
  ["orc", "orca", "In the fantasy game, an ____ in battered armor challenges the elves at the gate.", "From the boat we saw an ____ surface beside its calf, its tall black fin and white eye patch clearly visible."],
  ["flub", "flob", "Before the live broadcast, rehearse your opening line so you do not ____ it by stumbling over the words.", "In British informal English, to ____ is to spit saliva out of the mouth."],
  ["flout", "flaunt", "The driver chose to ____ the rules.", "He liked to ____ his new watch, holding it up for everyone to admire how expensive it was."],
  [
    "conjure",
    "conjecture",
    "The magician seemed to ____ a coin.",
    "Without data, that claim is only ____.",
    ["The smell of rain can ____ memories of childhood.", "wordOne"],
    ["The poet could ____ a whole city in a single line.", "wordOne"]
  ],
  ["fragrant", "flagrant", "After the rain, the garden was ____, filled with the sweet scent of roses and damp earth.", "The referee saw a ____ foul: the player deliberately struck an opponent with a dangerous late tackle."],
  ["indigenous", "indigent", "The plant is ____ to the island, growing there naturally long before people introduced outside species.", "The clinic served ____ families who could not afford food, rent, or basic medical care."],
  ["omen", "Oman", "The black cloud felt like a bad ____.", "The ship docked in Muscat, the capital of ____ on the Arabian Peninsula."],
  [
    "demur",
    "demure",
    "When asked to help, she did not ____; she agreed without objecting or asking for more time.",
    "The actor gave a ____ smile, lowering her eyes and speaking softly in a shy, reserved manner.",
    ["They may ____ if asked to serve as treasurer, objecting that they already have too many responsibilities.", "wordOne"]
  ],
  ["indolence", "insolence", "His ____ kept the work unfinished: he spent the day lounging instead of completing the assigned tasks.", "The clerk was fired for ____ after insulting customers and openly defying the manager."],
  ["dissemble", "disassemble", "He tried to ____ his anger by smiling and insisting that nothing was wrong, though his clenched fists gave him away.", "Please ____ the chair before moving it, removing the legs and back so the parts fit in the car."],
  ["antagonist", "protagonist", "In the detective novel, the thief is the main ____. Each time the detective gets close, he puts another obstacle in her way.", "The young detective is the novel's ____. We follow her from her first clue to the moment she solves the case."],
  ["moan", "mourn", "Each time his sore knee bent, the patient would ____ softly in pain.", "The town gathered at the funeral to ____ the mayor and share memories of her years in office."],
  ["forebear", "forbear", "Her ____ crossed the ocean in 1890; family records show she was an ancestor several generations earlier.", "Please ____ from interrupting while others speak; wait until they have finished their points."],
  ["acerbic", "ascetic", "His ____ reply stung the room: he answered the question with a sharp, cutting insult.", "The monk lived an ____ life, giving up comfort and possessions to follow strict religious discipline."],
  ["denture", "indenture", "Grandpa cleaned his removable ____ each night, brushing the artificial teeth he wore to eat.", "The apprentice signed an ____, a contract binding him to several years of training with the master carpenter."],
  ["rackety", "rickety", "The ____ cart rattled downhill, its loose wheels clattering loudly over every stone.", "The old ladder looked ____, wobbling on uneven ground whenever anyone stepped on it."],
  ["arduous", "ardent", "The climb was so ____ that even the guide had to stop and rest on the steepest stretch.", "She was an ____ supporter of the library, speaking at every council meeting to keep it open."],
  ["secret", "secrete", "Keep the plan ____ until Friday.", "The glands ____ hormones."],
  ["gauge", "gouge", "Use the meter to ____ the pressure.", "The nail left a ____ in the wood."],
  ["complaisant", "complacent", "The ____ host agreed to every request, even when guests repeatedly changed their plans, because he was eager to please everyone.", "The team grew ____ after one win, stopped practicing, and assumed the next game would be easy."],
  ["celerity", "celebrity", "The courier delivered the urgent package with surprising ____, arriving in half the expected time.", "The ____ signed autographs as fans recognized the famous actor outside the theater."],
  ["morning", "mourning", "We leave early tomorrow ____.", "The family wore black in ____."],
  ["legion", "lesion", "The empire sent a Roman ____ of thousands of soldiers to defend the frontier.", "The brain scan showed a small ____, an abnormal area of damaged tissue that required further examination."],
  ["resurrection", "insurrection", "The sermon described the ____ of the dead, the belief that those who died would be restored to life.", "The guards stopped the ____, an armed rebellion whose leaders were trying to overthrow the government."],
  ["palette", "palate", "Before mixing a new shade of blue, the painter scraped the dried paint off her ____.", "The chef has such a sensitive ____ that she could taste the pinch of nutmeg in the soup."],
  ["complement", "compliment", "The lemon sauce will ____ the fish, adding acidity that balances its rich flavor.", "She gave him a kind ____ on his presentation, praising how clearly he explained the results."],
  ["preposterous", "preponderance", "That excuse sounds ____: he blamed a snowstorm for the delay even though the road was dry under a clear sky.", "The case rests on a ____ of evidence, meaning the facts make one side's account more likely than the other's."],
  ["corpulent", "opulent", "The old portrait shows a ____ merchant with a very large, heavyset body and a round belly.", "They stayed in an ____ hotel, where marble columns, crystal chandeliers, and gold trim filled the lobby."],
  ["subservient", "subversion", "He refused to be ____ to his boss, rejecting orders to hide safety violations and obey without question.", "The plot aimed at political ____, secretly weakening public trust so the group could overthrow the government."],
  [
    "subversive",
    "subservient",
    "The group's ____ activities aimed to undermine the government and replace the existing political system.",
    "The ____ assistant agreed with every demand from his boss, never daring to express an opinion of his own."
  ],
  ["exceptional", "exceptionable", "Her results were ____, placing her at the top of the class and far above the usual score.", "His ____ comment was so offensive that several people complained and asked him to apologize."],
  ["portable", "potable", "Bring a ____ charger that you can carry in your backpack to recharge your phone on the trail.", "The hikers need ____ water that has been treated and is safe to drink from the campsite's supply."],
  [
    "esurient",
    "prurient",
    "After two days without food, the ____ travelers devoured every scrap of bread they could find.",
    "The tabloid catered to readers' ____ curiosity by publishing intimate details of the actor's sex life."
  ],
  [
    "obnoxious",
    "noxious",
    "The ____ guest kept interrupting everyone and insulting the host until he was asked to leave.",
    "Workers wore respirators to protect their lungs from the ____ fumes released by the chemicals."
  ],
  [
    "quantile",
    "quartile",
    "The analyst calculated the 0.90 ____ of the response times, the cutoff corresponding to the 90th percentile rather than a division into quarters.",
    "The first ____, Q1, is the 25th percentile, the first of the three cut points used to divide ordered data into four groups."
  ],
  {
    words: ["fathomless", "unfathomable"],
    questions: [
      {
        sentence: "Her decision to reject the offer was ____ to her friends; despite her explanation, they could not understand her reasons.",
        answer: "unfathomable"
      }
    ]
  },
  {
    words: ["abyssal", "abysmal"],
    questions: [
      {
        sentence: "The restaurant's service was ____: our food arrived cold after a two-hour wait, and the staff ignored every complaint.",
        answer: "abysmal"
      }
    ]
  },
  [
    "emboss",
    "engrave",
    "The stationer will ____ the initials on the invitation, raising the letters above the paper so you can feel them with your fingertips.",
    "The jeweler will ____ the date inside the silver ring, cutting fine grooves into the metal with a sharp tool."
  ],
  [
    "emboss",
    "deboss",
    "The printer will ____ the wedding invitations so that the lettering rises above the surface of the paper.",
    "The manufacturer will ____ the logo into the leather cover, pressing it below the surface to create a recessed design."
  ],
  [
    "attenuate",
    "extenuate",
    "The thick walls help ____ the noise from the street, reducing its volume to a faint hum inside the room.",
    "His youth and lack of experience may ____ his misconduct, making it seem more forgivable without excusing it entirely."
  ],
  [
    "rhapsody",
    "prosody",
    "The pianist performed a passionate ____, a musical composition that moved freely between contrasting moods rather than following a strict form.",
    "In their study of ____, the students marked the poem's stressed syllables and analyzed its meter, rhythm, and rhyme.",
    ["The mayor launched into a long ____ about the city, enthusiastically praising its parks, schools, and bright future.", "wordOne"],
    ["The breathtaking view left her in a ____ of delight, so overwhelmed with joy that she forgot the cold.", "wordOne"]
  ],
  [
    "factious",
    "factitious",
    "The movement became ____, breaking into hostile camps that backed rival leaders and refused to cooperate.",
    "The product's ____ popularity was manufactured through fake reviews and paid endorsements rather than genuine customer enthusiasm."
  ],
  [
    "fractious",
    "factitious",
    "The tired toddler grew ____, whining at every suggestion and refusing to cooperate with his parents.",
    "The campaign's ____ popularity came from paid supporters and staged crowds rather than genuine public enthusiasm.",
    ["The ____ horse tossed its head and repeatedly refused to follow the rider's commands.", "wordOne"],
    ["The company created a ____ shortage by withholding stock from stores, making an abundant product appear scarce.", "wordTwo"]
  ],
  [
    "factitious",
    "facetious",
    "The rally's ____ enthusiasm came from paid actors instructed to cheer, rather than from genuine public support.",
    "His ____ suggestion that they solve the budget crisis by printing money was an ill-timed joke during a serious meeting.",
    ["It seems probable that several of the mounds are ____, built by people rather than formed naturally.", "wordOne"],
    ["The merchants created a ____ demand by spreading rumors of a shortage.", "wordOne"],
    ["____ patients are those who consciously feign physical or psychological symptoms to assume the role of a patient because they desire attention, sympathy, and caring.", "wordOne"],
    ['She was being ____ when she said, "Oh, great! Another three-hour meeting. Just what I needed."', "wordTwo"],
    ["Don't be ____. I'm asking you a serious question.", "wordTwo"]
  ],
  [
    "libertarian",
    "liberal",
    "The ____ candidate wanted a much smaller government and fewer regulations.",
    "The ____ senator supported social programs and civil rights protections.",
    ["The ____ group opposed new taxes and defended individual choice.", "wordOne"],
    ["The ____ mayor pushed for public health care and environmental rules.", "wordTwo"]
  ],
  ["hallow", "hollow", "The ritual will ____ the ground, setting it apart as sacred for the community's ceremonies.", "The log was ____ inside, with an empty cavity where insects had eaten away the wood."],
  [
    "adjure",
    "abjure",
    "I ____ (implore/beg) you to tell the truth.",
    "The convert chose to ____ old beliefs, formally renouncing them in a public statement of faith.",
    ["The judge will ____ (command/order) the witness to answer plainly.", "wordOne"]
  ],
  [
    "lithe",
    "blithe",
    "The dancer moved with a ____ grace, bending backward until her fingertips brushed the floor.",
    "He gave a ____ reply to the warning, laughing it off as though nothing could go wrong.",
    ["She sang a ____ tune while packing for the holiday.", "wordTwo"],
    ["His ____ laughter made the picnic feel easy and bright.", "wordTwo"],
    ["The manager showed a ____ disregard for the safety rules.", "wordTwo"]
  ],
  ["momentous", "momentary", "The treaty was a ____ event because it ended a decades-long war and redrew the borders of three countries.", "There was a ____ pause after the joke, barely a second before the whole room laughed."],
  ["agog", "aghast", "The children were ____ with excitement before the curtain rose, leaning forward and whispering guesses about the surprise show.", "The crowd stood ____ at the damage, staring in horror at roofs torn off by the tornado."],
  ["trope", "troupe", "The critic disliked that old ____, a tired storytelling device that had appeared in countless mystery novels.", "The theater ____ toured Spain, performing the same comedy with its six actors in a different town each week."],
  [
    "reckless",
    "feckless",
    "The ____ driver ignored the red light and sped through the intersection, risking a collision with cross traffic.",
    "The ____ manager missed every deadline and made no plan to recover the project or help the team finish its work.",
    ["His ____ promise sounded impressive, but he made no plan or effort to carry it out.", "wordTwo"],
    ["The proposal was a ____ plan with no budget, timeline, or owner, so it could not be put into action.", "wordTwo"]
  ],
  [
    "deference",
    "difference",
    "She spoke with ____ to the judge.",
    "There is a clear ____ in price.",
    ["Out of ____ to his parents, he did not sell the home.", "wordOne"]
  ],
  ["diffidence", "indifference", "His ____ made public speaking hard: he lacked confidence, spoke hesitantly, and avoided looking at the audience.", "Her ____ hurt his feelings: she ignored his messages and showed no interest when he shared good news."],
  ["contour", "couture", "Trace the ____ of the hill on the map, following the line that marks its shape and outline.", "The dress came from a ____ house that designs expensive, custom-made high-fashion clothing."],
  ["inveterate", "invertebrate", "Even when the truth would do, he invents a story. His family knows him as an ____ liar.", "The biology class sorted animals by whether they had a backbone. An earthworm went in the group labeled ‘____.’"],
  [
    "grate",
    "prate",
    "The rusty hinges began to ____ whenever the old gate swung, scraping so loudly that the neighbors complained.",
    "He tends to ____ about politics at dinner, talking endlessly about the same topics until the other guests lose interest.",
    ["Her constant complaints began to ____ on everyone in the room.", "wordOne"]
  ],
  ["ratify", "rectify", "The senate must ____ the treaty, formally approving it before the agreement can take effect.", "We must ____ the error today by correcting the mistaken total in the report."],
  ["perish", "parish", "The plants will ____ without water, drying out and dying in the summer heat.", "The village ____ restored its church, with the local congregation raising money for the repairs."],
  ["apprise", "appraise", "Please ____ me of any change by sending a message as soon as you learn the meeting time has moved.", "The expert will ____ the painting, estimating its market value before the auction."],
  ["ardent", "arduous", "He made an ____ defense of the plan, speaking passionately and refusing to abandon it when challenged.", "The rescue was an ____ task, requiring the crew to climb for hours over steep, icy terrain."],
  [
    "gentile",
    "genteel",
    "The memoir describes a ____ guest at a Jewish family's Passover meal. It was his first Seder because he grew up outside the Jewish faith.",
    "Her ____ manners were polite, refined, and carefully proper.",
    ["He spoke in a ____ tone, soft and well-bred.", "wordTwo"],
    ["The tea room had a ____ atmosphere of quiet elegance.", "wordTwo"]
  ],
  ["venial", "venal", "The priest called it a ____ sin, a minor and forgivable offense rather than a grave moral wrong.", "The ____ official took bribes in exchange for awarding public contracts to his friends."],
  [
    "averse",
    "avert",
    "She is ____ to needless risk and prefers to save her money in an insured account.",
    "Closing the floodgates in time could ____ disaster and keep the village dry.",
    ["When the camera points at him, he will ____ his face.", "wordTwo"]
  ],
  ["averse", "aver", "He is ____ to loud parties.", "The witness is willing to ____ under oath that she saw the two drivers exchange keys."],
  [
    "avert",
    "aver",
    "The driver swerved to ____ a collision, narrowly avoiding the truck in front of her.",
    "The witness continued to ____ that he had seen the suspect, firmly insisting that his account was true.",
    ["She had to ____ her eyes from the dazzling headlights, turning her gaze toward the roadside.", "wordOne"]
  ],
  [
    "founder",
    "flounder",
    "The startup began to ____ as costs rose and customers disappeared, eventually collapsing before it could repay its loans.",
    "The speaker began to ____ under pressure, losing her place and struggling to answer the audience's questions.",
    ["Without funding, the project will ____ and be abandoned before launch.", "wordOne"],
    ["The rescue plan began to ____ when the partners withdrew, and the whole effort collapsed.", "wordOne"]
  ],
  ["vocation", "avocation", "Teaching became her ____, the life's work she chose after years of training and service in schools.", "Painting remained his weekend ____, a hobby he pursued for pleasure outside his paid job."],
  ["lance", "lancet", "The knight raised his ____, a long spear, before charging across the field on horseback.", "The nurse used a ____—a tiny sharp instrument—to prick his fingertip for a blood sample."],
  ["hurtle", "hurdle", "Rocks began to ____ down the slope.", "She cleared the final ____."],
  ["quash", "squash", "The judge moved to ____ the order, officially setting it aside because it violated the law.", "Please ____ the empty cardboard box flat before putting it into the recycling bin."],
  ["steep", "steeple", "The trail was too ____ for bikes.", "The church ____ rose above town."],
  ["pumpkin", "bumpkin", "We carved a ____ for Halloween.", "The joke mocked him as a country ____."],
  [
    "pathos",
    "ethos",
    "The speech used ____ to stir pity, describing families who lost their homes in the flood.",
    "The school's ____ values service; these shared principles guide how students and teachers treat one another.",
    ["The film's final scene had real ____ because it showed the family's quiet grief.", "wordOne"],
    ["The charity ad relied on ____ by showing children waiting for clean water.", "wordOne"],
    ["The company's ____ emphasizes honesty, restraint, and public responsibility.", "wordTwo"],
    ["Her campaign tried to build an ____ of fairness, competence, and trust.", "wordTwo"]
  ],
  [
    "saddle",
    "bridle",
    "Before mounting, she checked the ____ on the horse's back.",
    "The rider slipped the ____ over the horse's ears and checked that the bit and reins sat correctly.",
    ["Even a polite correction makes him ____ at the suggestion that his work needs revising.", "wordTwo"]
  ],
  ["saddle", "straddle", "He lifted the ____ onto the horse before tightening the girth and checking that it sat securely.", "For this balance exercise, ____ the painted line with your left foot on one side and your right foot on the other."],
  ["incommensurable", "incommensurate", "The two values are ____, since artistic merit and market price cannot be compared on one common scale.", "The reward was ____ with the risk: a small bonus did not match the chance of serious injury."],
  ["naturalist", "naturist", "The ____ cataloged local birds in a field notebook, recording each species' calls and nesting habits.", "The resort welcomed every ____, a guest who chooses to sunbathe and swim without clothing."],
  ["acolyte", "neophyte", "The priest trained a young ____, who assisted at services by lighting candles and carrying the prayer book.", "The club helped each ____ learn the rules, giving new members a beginner's guide before their first game."],
  ["haven", "heaven", "The harbor became a safe ____ for ships escaping the storm, sheltering them from rough waves and wind.", "The hymn speaks of ____, the afterlife believed by the faithful to be the home of God."],
  ["coterie", "artery", "A small ____ of close advisers controlled the club, making decisions in private and excluding ordinary members.", "The surgeon repaired the ____, a blood vessel carrying oxygen-rich blood to the patient's leg."],
  ["quandary", "quarry", "The offer left her in a ____: she had to choose between a secure local job and a higher-paying position overseas.", "Workers cut stone from the ____, a large open pit where blocks of rock were extracted from the hillside."],
  ["progeny", "progenitor", "The mare's ____, her foals from several racing seasons, inherited her speed and won major races.", "The old device was the ____ of the modern phone, an early ancestor whose design inspired later models."],
  ["displace", "replace", "The flood may ____ many families, forcing them to leave homes damaged by rising water.", "Please ____ the broken tile with a new one so the kitchen floor is level again."],
  ["ferment", "foment", "The juice will ____ in the barrel as yeast converts its sugars into alcohol over several weeks.", "The rumor helped ____ unrest, stirring anger until residents began protesting outside city hall."],
  [
    "instigate",
    "agitate",
    "The speech could ____ a protest by urging listeners to march against the new law.",
    "Do not ____ the patient with loud noise; it could upset her and make it harder for her to rest.",
    ["Gently ____ the bottle so the powder mixes with the liquid.", "wordTwo"]
  ],
  [
    "scrimp",
    "skimp",
    "They had to ____ to pay rent, saving small amounts each week and cutting unnecessary expenses.",
    "Do not ____ on safety checks by skipping inspections or rushing through the steps that could prevent an accident.",
    ["They had to ____ for years, saving every spare coin and giving up small luxuries to buy a home.", "wordOne"],
    ["Do not ____ on insulation; using too little will leave the house cold and increase heating bills.", "wordTwo"]
  ],
  ["impassioned", "impassive", "She gave an ____ plea, speaking with such strong emotion that the council agreed to hear her case.", "His face stayed ____ during the verdict, showing no emotion as the judge read the decision."],
  ["stoical", "stolid", "He took a ____ view of his long recovery. He accepted the pain calmly and worked patiently through each exercise.", "Usually you could tell a good joke from the laughter it got, but the ____ guard greeted even the best punch lines with the same wooden expression."],
  ["execrable", "inexorable", "The food was ____. Everyone sent back the burnt potatoes and sour custard.", "The tide's ____ advance swallowed one sandcastle after another, despite the children's efforts to build a wall."],
  [
    "expletive",
    "invective",
    "When he hit his thumb with the hammer, he shouted an ____ that made the children cover their ears.",
    "The editorial abandoned reasoned criticism and descended into ____, attacking the mayor with vicious personal insults.",
    ["The broadcaster replaced the actor's ____ with a loud beep so viewers would not hear the swear word.", "wordOne"],
    ["Her speech was a torrent of ____ against her former colleagues, filled with abusive accusations and contemptuous name-calling.", "wordTwo"]
  ],
  ["intelligent", "intelligible", "The dog seemed unusually ____. After watching its owner lift the latch once, it could open the gate by itself.", "When the technician replaced the acronyms with familiar words, her explanation became ____ to the new employees."],
  [
    "illegible",
    "intelligible",
    "The address on the envelope was ____, its smudged letters impossible to read.",
    "Once the speaker slowed down and explained the unfamiliar terms, her message became ____ to everyone in the room."
  ],
  ["compliant", "complaisant", "The revised form is ____ with the privacy rules because it asks for consent before collecting names.", "The ____ clerk offered to stay late to find the guests a room with the view they wanted."],
  ["onerous", "ornery", "The contract placed ____ duties on our two-person team, including filing a hundred separate reports each week.", "The ____ mule pinned its ears back and snapped at anyone who tried to lead it into the barn."],
  [
    "precipitous",
    "precipitate",
    "The cliff's ____ drop was so steep that we could see the waves directly below our feet.",
    "Giving notice before a job offer arrives can ____ a financial crisis by cutting off your income.",
    ["The scandal could ____ a sudden crisis in the government.", "wordTwo"]
  ],
  ["precipitous", "precipice", "The road climbed a ____ slope that forced even strong cyclists to get off and push.", "He stood at the edge of the ____ and watched seabirds circling far below him."],
  ["reconcile", "conciliate", "The bookkeeper tried to ____ the accounts by matching each payment to an entry on the bank statement.", "The manager tried to ____ the angry customer with a sincere apology."],
  ["torpor", "stupor", "By noon a summer ____ had settled over the village. Even the dogs barely stirred in the shade.", "He lay in a ____ after taking the sedative, his eyes half open and his answers barely coherent."],
  ["grub", "grubby", "The bird carried a ____ to its nest, a soft-bodied insect larva it had pulled from the soil.", "His hands were ____ after digging in the wet garden, with mud covering his fingers and palms."],
  ["grub", "scrub", "The hungry campers lined up for some ____ and filled their plates with beans and cornbread.", "Use a brush to ____ the pan."],
  [
    "perspicacious",
    "perspicuous",
    "Her ____ analysis found the hidden flaw in the proposal before anyone else noticed the contradictory figures.",
    "The manual was brief and ____, explaining each step in plain language that a new employee could follow.",
    ["The ____ judge saw the trick, noticing the false signature on the contract before the dishonest witness could mislead the court.", "wordOne"],
    ["Her summary was ____, explaining the complicated report so clearly that a new reader could understand its main point.", "wordTwo"]
  ],
  ["querulous", "garrulous", "The ____ customer complained again about the cold meal and slow service, finding fault with every attempt to help.", "The ____ guest talked us through every stop on his holiday, right down to what he ate for breakfast."],
  [
    "querulous",
    "quarrelsome",
    "In a ____ voice, the passenger kept whining that the seat was too hard, the air too cold, and the journey too long.",
    "The ____ neighbor picked fights over every minor disagreement, turning even a friendly conversation into a heated argument."
  ],
  ["sinuous", "arduous", "A ____ path wound through the reeds, following every twist of the river.", "The exam was an ____ six-hour ordeal. By the last problem our hands ached from writing."],
  ["renege", "negate", "Do not ____ on your promise.", "One hefty fee can ____ the savings from the discount, bringing the price right back to where it started."],
  ["renege", "denigrate", "The landlord agreed to fix the roof. Now he threatens to ____ on the deal and leave the repairs to us.", "The ad tried to ____ its rival by mocking its designers and calling their work amateurish."],
  ["apologue", "apothegm", "The teacher read us an ____ about a greedy dog that lost its bone. We had to explain the moral.", "Grandma summed up her advice in one ____ that stuck with me for years. ‘Measure twice, cut once.’"],
  ["oblivious", "obvious", "Busy reading his phone, he was ____ to the danger until a cyclist shouted at him to step back.", "The cause of the puddle was ____ to everyone who saw the water pouring from the split pipe."],
  ["diligent", "indigent", "The ____ student revised every draft.", "The shelter helped ____ residents who had no steady income and could not afford food or a place to live."],
  ["indigent", "indignant", "The clinic treats ____ patients who cannot afford private medical care or basic prescriptions.", "She sounded ____ at the accusation, angrily insisting it was unfair to blame her without evidence."],
  ["abstruse", "obstruct", "The theory was too ____ for beginners to understand because it relied on dense jargon and several layers of abstract reasoning.", "Do not ____ the doorway."],
  ["decry", "descry", "The critic will ____ the policy for cutting school lunches, publicly condemning it as unfair to poor students.", "From the hill, we could ____ a tiny sail on the horizon, spotting it through binoculars before the boat came closer."],
  ["ebullient", "emollient", "Her ____ mood spread through the room as she laughed, hugged her teammates, and announced that they'd won.", "The cream had an ____ effect on her chapped hands, leaving the rough skin soft again."],
  ["expound", "propound", "The lecturer will ____ Newton's theory for beginners, explaining each principle with a demonstration.", "At the conference she will ____ a new theory of her own, putting it forward for others to debate."],
  ["contrive", "connive", "They tried to ____ a clever excuse.", "The officials seemed to ____ in the fraud, secretly helping one another hide the stolen money from auditors."],
  ["minatory", "nugatory", "The letter took a ____ tone, warning that further delays would cost the contractor his job.", "The promised pay rise proved ____ once a new uniform fee swallowed every extra cent."],
  ["baleful", "doleful", "The watchdog fixed the intruder with a ____ glare and growled when he reached for the gate.", "The singer's ____ voice caught on the last line of the lament for her lost friend."],
  [
    "vindicate",
    "vindictive",
    "The timestamp on the receipt will ____ her claim that she paid before the deadline.",
    "After she rejected his proposal, his reply sounded petty and ____ as he threatened to ruin her reputation in revenge.",
    ["The records will ____ the whistleblower by proving that her account of the safety violations was accurate.", "wordOne"],
    ["After losing the vote, she sent a ____ note threatening to punish everyone who had disagreed with her.", "wordTwo"]
  ],
  ["desease", "decease", "The old medical text misspelled the word for an illness as ____ instead of the standard spelling “disease.”", "The insurance policy ends upon the holder's ____, meaning the person's death."],
  ["frumpy", "grumpy", "The coat looked ____, with a shapeless cut and dull color that made it seem unfashionable.", "The sleepy child was ____, snapping at anyone who asked him to get dressed after his nap."],
  ["fusty", "fustian", "The attic smelled ____, stale and musty after decades without fresh air.", "The speech was full of ____, using pompous, overblown language to exaggerate the speaker's achievements."],
  ["vicarious", "precarious", "He felt ____ pride in her victory, celebrating as if he had shared her years of training and hard work.", "The ladder looked ____ with one foot on loose gravel and the other balanced on a brick."],
  ["preclude", "prelude", "Heavy rain may ____ the picnic, forcing the organizers to cancel the outdoor event.", "The song served as a ____ to the opera, introducing its themes before the main performance began."],
  ["efficacy", "efface", "The trial measured the drug's ____, comparing how many patients recovered with the medicine and with a placebo.", "Wind and rain can ____ old inscriptions, gradually erasing the carved letters from the stone."],
  ["peremptory", "preemptive", "The judge gave a ____ order, curtly demanding immediate compliance without allowing debate.", "The army launched a ____ strike before the enemy could attack, trying to prevent the threat from materializing."],
  ["errant", "arrant", "An ____ ball veered away from the game and broke a neighbor's window several houses down the street.", "That is ____ nonsense: the claim is completely absurd and has no evidence to support it."],
  ["regal", "regale", "The queen had a ____ bearing, carrying herself with the dignity and authority expected of a monarch.", "He would ____ guests with stories, keeping them laughing around the dinner table long after dessert."],
  ["quixotic", "inquisitive", "His ____ plan was to build a hospital in one day with no money, an idealistic scheme that ignored practical limits.", "The ____ child asked why after every instruction, eager to understand how each part of the machine worked."],
  ["inquisitive", "quizzical", "The ____ reporter asked more questions, following every answer with another detail to uncover the full story.", "He gave a ____ look, raising one eyebrow as if puzzled by the stranger's unexpected answer."],
  ["apposite", "opposite", "Her example was perfectly ____ to the question, directly illustrating the point the class was discussing.", "The bank is on the ____ side of the river, across the bridge from the train station."],
  ["bilk", "milk", "The scammer tried to ____ investors out of their savings by promising fake returns that never existed.", "Buy a carton of ____ from the refrigerated section so we can serve it with breakfast."],
  [
    "bemuse",
    "amuse",
    "The contradictory instructions would ____ even an experienced technician, leaving her unsure which step to follow.",
    "The clown tried to ____ the children with silly voices and balloon animals, making them laugh."
  ],
  [
    "bile",
    "bale",
    "The liver produces ____, a bitter liquid that helps the body digest fats.",
    "The farmer loaded a ____ of hay onto the truck, its tightly packed stalks held together with twine.",
    ["His reply was full of ____, expressing bitter anger through a stream of insults.", "wordOne"],
    ["The workers will ____ the dried hay, compressing it into bundles and tying them for storage.", "wordTwo"]
  ],
  ["canny", "uncanny", "The ____ investor waited for proof, carefully checking the risks before putting any money into the company.", "The resemblance was ____, so exact that the two strangers looked like twins despite having no known relation."],
  ["fray", "flay", "After rubbing against the dock for months, the old rope began to ____ and unravel at the ends.", "Before cooking the fish, the chef used a knife to ____ it, stripping off the skin."],
  ["salacious", "sagacious", "The article had ____ gossip about the actor's private sexual life, printed to shock readers and attract attention.", "The elder gave ____ advice, drawing on years of experience to recommend the wisest course of action."],
  ["aspersion", "asperity", "Do not cast an ____ on her character by accusing her of stealing company money without evidence.", "He answered with unusual ____, using a sharp, harsh tone after being asked the same question again."],
  ["carousal", "carousel", "The feast became a loud ____, with guests drinking, singing, and celebrating until the early hours of the morning.", "The child rode the ____ at the fair, circling on the brightly painted horses as music played."],
  ["aspersion", "aversion", "The remark cast an ____ on him by falsely accusing him of cheating and damaging his reputation.", "She has an ____ to risk and avoids investments that could put her savings in danger."],
  ["trench", "trenchant", "The soldiers dug a ____ across the field, a long protective ditch to shelter them from enemy fire.", "Her review was brief and ____, sharply exposing the book's weak argument instead of offering vague praise."],
  ["baleful", "baneful", "The cat gave a ____ stare, baring its teeth as it watched the stranger approach its kittens.", "The policy had a ____ effect on the river, poisoning the water and harming fish and nearby residents."],
  ["miscreant", "recreant", "The ____ fled the scene after robbing the shop, leaving stolen goods behind as police arrived.", "The ____ knight abandoned his duty during the battle, fleeing while his companions stayed to defend the castle."],
  ["tepid", "trepid", "The soup was only ____, warm but not hot enough to melt the butter or steam in the bowl.", "The ____ intern entered the room nervously before the interview, trembling and afraid of making a mistake."],
  ["anathema", "antithesis", "Dishonesty is ____ to her; she finds lying completely detestable and refuses to work with people who deceive others.", "Chaos is the ____ of order."],
  ["headlong", "headstrong", "He rushed ____ into the plan, investing his savings before checking the costs or asking anyone for advice.", "The ____ child refused advice from both parents and teachers, stubbornly insisting on doing everything his own way."],
  ["inveigh", "inveigle", "The speaker began to ____ against the new taxes, vehemently denouncing them as unfair to working families.", "He tried to ____ the host into inviting him by praising her parties and hinting that all his friends would be there."],
  [
    "canon",
    "cannon",
    "The novel entered the literary ____.",
    "The fort fired a ____.",
    ["Shakespeare's plays are part of the English literary ____, the body of works widely regarded as classics.", "wordOne"]
  ],
  [
    "stalwart",
    "bulwark",
    "She was a ____ defender of workers' rights, speaking up at every meeting even when powerful employers threatened her job.",
    "The law became a ____ against abuse by requiring independent oversight and giving victims a way to report mistreatment.",
    ["The soldiers sheltered behind a stone ____, a thick defensive wall built to protect the fort.", "wordTwo"]
  ],
  [
    "wanton",
    "wonton",
    "The report condemned ____ waste: officials spent public funds on fireworks while local schools lacked basic supplies.",
    "She ordered ____ soup and lifted one of the little pork dumplings out of the broth.",
    ["The soldiers committed an act of ____ cruelty, hurting defenseless villagers for their own amusement.", "wordOne"],
    ["He drove through the crowded street with ____ disregard for human life, ignoring every warning to slow down.", "wordOne"],
    ["The abandoned garden was filled with ____ growth, its vines spreading freely over every wall and path.", "wordOne"],
    ["The old novel described her as ____ for openly pursuing sexual pleasure, reflecting the moral judgments of its time.", "wordOne"]
  ],
  [
    "exult",
    "exalt",
    "The fans will ____ after the win, cheering and dancing in the streets when their team scores the deciding goal.",
    "The poem will ____ humble work, celebrating the dignity of everyday labor and praising those who perform it.",
    ["The ceremony will ____ the rescuers as heroes, praising their courage and honoring their sacrifice.", "wordTwo"]
  ],
  ["exultation", "exaltation", "The room erupted in ____ when the team won the championship, with fans cheering and hugging one another.", "The hymn expressed ____ of the divine, praising God in joyful worship and lifting the congregation's spirits."],
  ["rectitude", "turpitude", "The judge was known for ____, refusing bribes and applying the law fairly even when powerful people pressured him.", "The crime showed moral ____, because the official embezzled public money and betrayed the people who trusted him."],
  [
    "doughty",
    "dowdy",
    "The ____ fighter would not yield even when outnumbered, continuing to defend the gate after the other guards retreated.",
    "The dress looked ____, with a shapeless cut, dull fabric, and an outdated pattern that made it seem unfashionable.",
    ["The ____ guard stood firm against the attackers, bravely defending the gate despite his injuries.", "wordOne"],
    ["The curtains looked ____, their drab pattern and heavy frills making the room seem unfashionable.", "wordTwo"]
  ],
  [
    "common",
    "commonplace",
    "Alia and I found we had a lot in ____ when we discovered we both restore bicycles and sing in a choir.",
    "What once seemed a wonder has become a ____. People now glance at live satellite maps on their phones every day.",
    ["The speech was full of ____ remarks about working hard, offering nothing fresh or memorable.", "wordTwo"],
    ["The novel's plot was disappointingly ____, repeating familiar twists without a single original idea.", "wordTwo"]
  ],
  ["intrepid", "insipid", "The ____ explorer crossed the dangerous ice alone, undaunted by the risk of falling through.", "The soup tasted ____, with so little seasoning that it seemed like warm water."],
  ["rowdy", "dowdy", "The ____ crowd shouted, shoved one another, and ignored repeated requests to quiet down.", "The room looked ____, furnished with shapeless chairs and drab, outdated curtains."],
  ["cortex", "vortex", "The brain's ____ is its outer layer of tissue, involved in perception and thought.", "Leaves spun in a ____, circling rapidly around the center of a swirling column of air."],
  [
    "defuse",
    "diffuse",
    "The negotiator helped ____ the crisis by calming both sides and persuading them to withdraw their threats.",
    "The frosted shade will ____ the light, spreading it softly throughout the room.",
    ["The bomb disposal team worked to ____ the unexploded bomb, making it safe so it could no longer explode.", "wordOne"],
    ["The scent of fresh coffee began to ____ through the house until it reached every room.", "wordTwo"]
  ],
  ["elicit", "illicit", "The interviewer asked gentle, open-ended questions to ____ honest answers from the nervous witness.", "The police seized ____ goods that had been smuggled across the border in violation of the law."],
  ["hyperbole", "hyperbola", "Saying that a five-minute delay ruined your entire life is ____, an obvious exaggeration.", "The graph of x squared minus y squared equals one is a ____, with two separate curved branches."],
  ["hyperbola", "parabola", "The graph of y equals one divided by x is a ____, with two separate branches approaching the axes.", "Ignoring air resistance, a thrown ball traces a ____, a single curved arc rising and then falling."],
  {
    words: ["ellipsis", "ellipse", "eclipse"],
    questions: [
      { sentence: "Use an ____ of three dots to show that words have been omitted from a quotation.", answer: "ellipsis" },
      { sentence: "The planet's orbit forms an ____, an oval curve rather than a perfect circle.", answer: "ellipse" },
      { sentence: "During the solar ____, the Moon passed between Earth and the Sun, blocking the Sun from view.", answer: "eclipse" },
      { sentence: "Her success as a novelist began to ____ her earlier achievements as a journalist, making them seem less remarkable.", answer: "eclipse" }
    ]
  },
  ["levee", "levity", "The river broke through the ____, the raised earth embankment built to keep floodwater out of town.", "A little ____ eased the tension when her gentle joke made everyone smile during the difficult meeting."],
  ["concave", "convex", "The inside of the spoon's bowl is ____, curving inward like a small hollow.", "The outside of a magnifying lens is ____, bulging outward rather than curving inward."],
  ["dilatory", "desultory", "The lawyer used ____ tactics, repeatedly requesting extensions to delay the trial.", "They had a ____ conversation, jumping from gardening to politics without following any topic for long."],
  [
    "dilettante",
    "debutante",
    "The critic dismissed him as a ____, dabbling in painting without seriously studying its techniques.",
    "The young ____ wore a formal gown to the ball where she was being introduced to high society.",
    ["As a ____, she practiced her curtsy before being formally presented at the society ball for the first time.", "wordTwo"]
  ],
  ["trot", "strut", "The horse began to ____, moving faster than a walk as diagonal pairs of legs stepped together.", "He began to ____ across the stage, chest out and chin raised as if everyone should admire him."],
  ["rowdy", "bawdy", "The ____ fans filled the street, shouting, jostling passersby, and banging on parked cars.", "The comic told a ____ joke full of sexual innuendo that made the adults blush."],
  [
    "extort",
    "exhort",
    "The gang tried to ____ money from the shopkeeper by threatening to burn down his store.",
    "The coach will ____ the exhausted team to keep trying, urging them on with an impassioned speech.",
    ["In her speech, she will ____ citizens to vote, urging them to make their voices heard rather than stay home.", "wordTwo"]
  ],
  ["indigent", "indigenous", "The charity serves ____ clients who cannot afford food, rent, or basic clothing.", "The tree is ____ to this forest, having grown here naturally long before imported species arrived."],
  ["mirth", "smirch", "The joke filled the room with ____, and even the solemn host joined in the laughter.", "The false accusation could ____ his name, staining a reputation built on years of honest service."],
  ["effusive", "diffuse", "She gave an ____ welcome, hugging every guest and pouring out enthusiastic expressions of delight.", "The report was too ____ to follow, wandering through irrelevant details instead of making a clear point."],
  ["effusive", "effulgent", "His praise was ____, overflowing with enthusiastic compliments and repeated declarations of admiration.", "The sunrise was ____, bathing the hills in brilliant golden light."],
  ["wary", "weary", "Be ____ of hidden fees: read the contract carefully before agreeing to pay.", "The long walk made us ____, and we sank into our chairs with aching legs."],
  ["apprehension", "reprehension", "She felt ____ before the exam, worrying that she might forget everything she had studied.", "The coach expressed his ____ of the cheating, sternly condemning the players' dishonest conduct."],
  ["galvanize", "tantalize", "The threat of losing their library may ____ residents into action, prompting them to organize a campaign.", "The smell of fresh bread will ____ the hungry guests, who can see the loaves but must wait to eat."],
  ["paltry", "poultry", "They offered a ____ sum for a month's work, barely enough to buy a day's groceries.", "The farm raises ____, including chickens, ducks, and turkeys for eggs and meat."],
  ["deprecation", "depredation", "His self-____ made the crowd laugh as he jokingly dismissed his own achievements as beginner's luck.", "The coastal village suffered pirate ____, with raiders looting homes and stealing supplies."],
  ["degradation", "depredation", "Years of pollution caused soil ____, reducing its fertility until crops could barely grow.", "The invading army's ____ ruined the farms as soldiers looted barns and stole livestock."],
  ["denigration", "abnegation", "The essay was full of ____ of her rival, belittling his achievements and calling him incompetent.", "The monk's vow required self-____: he renounced personal comforts and possessions to serve others."],
  [
    "inimitable",
    "inimical",
    "Her comic style is ____; countless performers have tried to copy it, but none can reproduce its charm.",
    "The policy is ____ to small businesses, burdening them with costs that threaten their survival.",
    ["He met the ambassador with an ____ stare, making his hostility plain before a word was spoken.", "wordTwo"],
    ["A climate of fear is ____ to free inquiry, discouraging people from questioning accepted ideas.", "wordTwo"]
  ],
  [
    "solipsism",
    "solecism",
    "The philosopher criticized ____, the view that only one's own mind is certain to exist.",
    "The sentence contains a ____: its singular subject is incorrectly paired with a plural verb.",
    ["The architect considered the plastic window frame a ____ in the medieval stone facade, a jarring departure from its traditional design.", "wordTwo"],
    ["Leaving the formal dinner without thanking the host was a social ____, a breach of accepted etiquette.", "wordTwo"]
  ],
  ["offshoot", "upshot", "The company launched an ____ of its research division, a separate business developing the division's inventions.", "The negotiations achieved nothing; the ____ was a costly delay rather than an agreement."],
  ["amity", "enmity", "The treaty restored ____ between the neighbors, allowing them to trade and cooperate as friends again.", "The bitter feud created lasting ____, and the families treated each other as enemies for decades."],
  ["disprove", "disapprove", "The new data may ____ the theory by showing that its central prediction is false.", "Her parents ____ of the plan because they believe leaving school would be a serious mistake."],
  [
    "rebuff",
    "rebut",
    "The senator gave the request a cool ____, refusing a meeting and sending the visitor away.",
    "The lawyer tried to ____ the claim by presenting records that directly contradicted it.",
    ["The manager chose to ____ their offer of help, brushing it aside with a curt wave of his hand.", "wordOne"]
  ],
  [
    "captious",
    "caption",
    "The ____ critic ignored the book's strengths and kept raising petty objections to tiny flaws.",
    "Write a photo ____ that identifies the people pictured and explains what they are doing.",
    ["His ____ review picked apart the placement of a single comma and ignored the report's findings.", "wordOne"]
  ],
  ["presumptuous", "sumptuous", "It was ____ to accept the invitation on her behalf without asking whether she wanted to attend.", "They served a ____ meal of elaborate dishes on silver platters, sparing no expense."],
  ["breach", "broach", "The stolen password caused a security ____, allowing an outsider to access confidential files.", "She will ____ the sensitive topic tomorrow, raising it gently to begin a discussion."],
  ["tamper", "hamper", "Do not ____ with the evidence by altering or removing anything before investigators arrive.", "Heavy snow may ____ travel by blocking roads and forcing trains to run slowly."],
  [
    "damper",
    "hamper",
    "Rain put a ____ on the picnic, spoiling everyone's cheerful mood.",
    "The shortage of supplies could ____ progress, slowing construction for weeks.",
    ["The technician adjusted the ____ in the furnace flue, turning the metal plate to regulate the draft.", "wordOne"],
    ["The news of the canceled concert put a ____ on the celebration, dampening everyone's excitement.", "wordOne"],
    ["She tossed her dirty clothes into the laundry ____, a large basket beside the washing machine.", "wordTwo"]
  ],
  ["epilogue", "epigraph", "The novel ends with an ____ describing the characters' lives ten years after the main story.", "The chapter opens with an ____, a short quotation from another writer that introduces its theme."],
  ["epilogue", "prologue", "After the final scene, an actor delivers an ____ reflecting on how the story ended.", "Before the first scene, a narrator delivers a ____ explaining the events that led to the story."],
  [
    "monograph",
    "monogram",
    "The scholar published a ____ devoted entirely to the history of one medieval monastery.",
    "The towel had a stitched ____ combining the owner's initials into a decorative design.",
    ["The mathematician published a ____ on spectral graph theory, a detailed scholarly book exploring the eigenvalues of graphs.", "wordOne"]
  ],
  ["frisk", "brisk", "The guard had to ____ each visitor, patting down their clothing to check for hidden weapons.", "We took a ____ walk, moving at a quick, energetic pace that left us pleasantly warm."],
  ["neoplasm", "pleonasm", "The scan revealed a ____, an abnormal growth of tissue that required further examination.", "The phrase 'free gift' was criticized as a ____ because 'free' repeats an idea already implied by 'gift'."],
  [
    "cognate",
    "magnate",
    "Spanish and Italian are ____ languages, both having developed from Latin.",
    "The steel ____, a wealthy industrialist who owned several mills, bought the football team.",
    ["The conference brought together researchers from psychology and ____ disciplines, including neuroscience and education.", "wordOne"]
  ],
  [
    "dower",
    "dowry",
    "In the historical estate record, the widow claimed her ____, a share of her late husband's property for her support.",
    "The historical account describes a bride bringing money and household goods to her marriage as a ____.",
    ["The old deed reserved the widow's ____, giving her an interest in her late husband's land for the rest of her life.", "wordOne"]
  ],
  [
    "scrooge",
    "scrounge",
    "Do not be a ____ about tips; refusing to leave a penny after excellent service is miserly.",
    "With no money for new equipment, we had to ____ for spare parts in discarded machines.",
    ["Everyone called him a ____ because he refused to turn on the heating even when his guests were shivering.", "wordOne"],
    ["Having forgotten his wallet, he tried to ____ a few coins from his friends to pay for the bus.", "wordTwo"]
  ],
  ["edema", "enema", "The injury caused ankle ____, with fluid building up in the tissues and making the joint swell.", "The nurse administered an ____, introducing fluid into the rectum to help empty the bowel."],
  [
    "wry",
    "awry",
    "She gave a ____ smile at the irony of missing her own lecture on punctuality.",
    "The plan went ____ when the bus broke down, leaving the group stranded instead of at the museum.",
    ["After the roof began leaking during his housewarming party, he made the ____ remark, 'At least the indoor pool is free,' finding dry humor in his misfortune.", "wordOne"]
  ],
  [
    "dudgeon",
    "dungeon",
    "He left in high ____ after the insult, visibly outraged and declaring that he deserved respect.",
    "The prisoner sat in a ____, a dark underground cell beneath the castle.",
    ["She took the accusation of cheating in high ____, angrily insisting that her honesty had never before been questioned.", "wordOne"]
  ],
  ["detract", "detractor", "The single typo did not ____ from the essay's quality; its argument was still clear and convincing.", "Even a popular leader has a ____, someone who publicly criticizes and belittles their achievements."],
  ["adjoin", "adjourn", "The new kitchen will ____ the hall, sharing a wall and connecting through a doorway.", "The judge will ____ court until Monday, suspending the proceedings for the weekend."],
  [
    "obeisance",
    "abeyance",
    "The courtier made an ____, bowing deeply before the queen as a sign of respect.",
    "The rule was held in ____ while the appeal was considered, so enforcement was temporarily suspended.",
    ["The minister paid ____ to the party leader, praising his every decision and never daring to disagree.", "wordOne"],
    ["Plans for the new library remained in ____ until funding could be secured, with all construction temporarily on hold.", "wordTwo"]
  ],
  ["bawdy", "dowdy", "The play included a ____ song filled with sexual jokes that made the audience blush.", "The suit looked ____, with a shapeless cut and a drab pattern decades out of fashion."],
  ["doughty", "doughy", "The ____ captain held the line despite overwhelming odds, refusing to retreat even after being wounded.", "The bread was still ____ inside, soft, sticky, and clearly underbaked."],
  ["mélange", "menagerie", "The stew was a ____ of flavors, mixing smoky spices, sweet vegetables, and tangy lemon.", "The estate kept a private ____, a collection of exotic animals including monkeys and peacocks."],
  [
    "infraction",
    "fractious",
    "Parking beside the no-parking sign is a minor ____, a violation punishable by a fine.",
    "The ____ committee argued all night, its members snapping at one another and refusing to cooperate.",
    ["The ____ crowd kept interrupting the speaker, shouting over her and refusing to settle down when asked.", "wordTwo"],
    ["The toddler was ____ after missing his nap, snapping at his parents and refusing every attempt to comfort him.", "wordTwo"]
  ],
  ["sedulous", "acidulous", "The ____ assistant checked every detail for hours, patiently verifying each figure until the report was accurate.", "The sauce tasted ____, with a slightly sour tang from the lemon juice."],
  ["console", "condole", "She tried to ____ her friend after his rejection, offering comforting words to ease his distress.", "Neighbors came to ____ with the family after the funeral, expressing sympathy for their loss."],
  ["condole", "condone", "We went to ____ with the bereaved parents, expressing our sorrow at their loss.", "The school will not ____ cheating: it treats dishonesty as unacceptable and punishes every proven case."],
  ["wreak", "wreck", "The storm may ____ havoc, causing widespread damage and disruption across the region.", "The jagged reef could ____ the ship, tearing its hull apart and leaving it beyond repair."],
  ["intolerable", "intolerant", "The noise became ____, so unbearable that residents could neither sleep nor hold a conversation.", "He was ____ of dissent, refusing to let anyone express an opinion different from his own."],
  ["apothegm", "apothem", "The elder offered a concise ____, 'Look before you leap,' to warn against acting without thought.", "The regular polygon's ____ runs from its center perpendicular to the midpoint of a side."],
  [
    "scrooge",
    "stooge",
    "He acted like a ____ with money, refusing even a small donation despite his enormous wealth.",
    "The villain used him as a ____, tricking him into carrying out the scheme and taking the blame.",
    ["The gangster sent a ____ to intimidate a witness, using the obedient underling to do his dirty work.", "wordTwo"],
    ["He's just a ____ for the oil industry, repeating the companies' talking points while pretending to offer an independent opinion.", "wordTwo"],
    ["The journalist called the spokesman a government ____, accusing him of blindly defending every official decision instead of thinking for himself.", "wordTwo"]
  ],
  ["snob", "snub", "The ____ refused to speak to anyone without an expensive car or a prestigious job.", "Do not ____ the new student by deliberately ignoring her greeting and excluding her from the group."],
  ["dork", "dock", "He called himself a lovable ____, laughing at his own social awkwardness and clumsy attempts to flirt.", "The boat tied up at the ____, where passengers stepped ashore onto the wooden platform."],
  ["democrat", "Democrat", "A committed ____ supports government chosen by the people, regardless of political party.", "The ____ won the Senate race as the candidate of the U.S. Democratic Party."],
  ["statue", "statute", "The bronze ____ depicted the town's founder standing on a pedestal in the park.", "The legislature passed a new ____ making it illegal to dump waste in the river."],
  [
    "blight",
    "plight",
    "The fungus caused potato ____, a plant disease that blackened the leaves and destroyed the crop.",
    "The refugees described their ____, trapped without shelter, clean water, or a safe route home.",
    ["Corruption was a ____ on the city's reputation, destroying public trust and driving away investors.", "wordOne"]
  ],
  ["epigraph", "epitaph", "The essay begins with an ____, a short quotation from a poet that introduces its central idea.", "The tombstone bore a short ____ honoring the person buried beneath it."]
];

const confusingWordPairTags: Readonly<Record<string, readonly string[]>> = {
  "palette-palate": ["homophones"]
};

const confusingWordPairNotes: Record<string, ConfusingWordNote> = {
  "quixotic-inquisitive": "**Qui**xotic comes from Don **Qui**xote (Don **Qui**jote in Spanish). He pursues noble ideals in unrealistic ways, so **qui**xotic means idealistic in an impractical or unrealistic way.",
  "quash-squash": {
    paragraphs: [
      "**Quash** means to officially cancel or overturn a legal decision, order, or conviction. For example, the court quashed the conviction after new evidence proved the defendant’s innocence.",
      "It can also mean to forcefully stop or suppress something. For example, the government sent troops to quash the rebellion."
    ],
    bullets: []
  },
  "pumpkin-bumpkin": "A **bumpkin** is an insulting term for someone from the countryside who is considered unsophisticated or socially awkward. For example, the snobbish guests called him a country bumpkin because he was unfamiliar with formal dinner etiquette.",
  "pathos-ethos": {
    paragraphs: [
      "**Pathos** is the quality in a story, speech, or scene that makes people feel pity, sympathy, or sadness. For example, a film showing a child waiting for a parent who will never return has pathos. In persuasion, pathos means appealing to the audience’s emotions.",
      "**Ethos** is the characteristic values, beliefs, and attitudes of a person, group, or institution. For example, a school’s ethos of kindness shapes how teachers and students treat one another.",
      "In persuasion, **ethos** also means appealing to the speaker’s credibility or character. A doctor discussing her years of experience treating patients uses ethos to help the audience trust her advice."
    ],
    bullets: []
  },
  "momentous-momentary": "The suffix -ous means full of something. Momentous is full of significance.",
  "inveigh-inveigle": {
    paragraphs: [
      "**Inveigh** means to speak or write angrily against something, as in “inveigh against unfair taxes.”",
      "**Inveigle** means to persuade someone through flattery or deception, as in “inveigle someone into inviting you.”"
    ],
    bullets: []
  },
  "indolence-insolence": "Insolence is related to insult.",
  "expound-propound": "**Exp**ound is related to **exp**lain.",
  "esurient-prurient": "**E**surient is related to **e**ating, and **p**rurient is related to **p**orn.",
  "dower-dowry": {
    paragraphs: [
      "Dow**e**r is money or property that a widow receives from her deceased husband’s **e**state, traditionally as a legal right. An **e**state includes all the money, property, and other assets a person leaves behind when they die. Think of **e**state to remember the **e** in dow**e**r.",
      "A dowr**y** is money or property a bride traditionally brings to a marriage. To remember the spelling, think “it’s for a grown-ass bo**y**,” so dowr**y** ends in **y**."
    ],
    bullets: []
  },
  "dilatory-desultory": "Think of **delay** when you see **dilatory**. Dilatory tactics are ways to delay something, like asking for another meeting to put off a vote.",
  "decry-descry": "To de**s**cry something is to **s**ee it. Think of the **s** in “see” to remember the **s** in “descry.”",
  "damper-hamper": "Picture a laundry **h**amper in your **h**ouse. Both words start with **h**. To put a damper on excitement, enjoyment, or enthusiasm is to dampen it, or make it less intense. For example, the rain put a damper on our picnic and dampened our enthusiasm for eating outside.",
  "forebear-forbear": "A **fore**bear is an ancestor. Think of the **fore** in “be**fore**” to remember the people in your family who came be**fore** you.",
  "flub-flob": "To spit, you use your mouth. Picture the **o** in fl**o**b as an open mouth.",
  "flout-flaunt": "Your **aunt** likes to fl**aunt** her new hat. To fl**out** a rule, imagine throwing the rule **out** like rubbish.",
  "coma-comma":
    "Memory aid: a comma is used to separate one sentence into TWO parts, so comma has TWO m’s. For example, in “After lunch, we went for a walk,” the comma separates “After lunch” from “we went for a walk.”",
  "acerbic-ascetic": {
    table: {
      columns: ["Word", "Think of", "Meaning"],
      rows: [
        ["Acerbic", "Acid", "Sharp, biting words"],
        ["Ascetic", "A scant life", "Self-denial, no luxury"]
      ],
      // In “A scant life”, emphasize only “sc”; leave the article “A” unhighlighted.
      highlights: { Acerbic: "Ac", Acid: "Ac", Ascetic: "Asc", "A scant life": "sc" }
    }
  },
  "scruples-qualm": "Scruples can mean the moral principles that guide someone's conduct, not just a passing feeling of doubt. A qualm can be a sudden feeling of nausea or unease unrelated to morality. For example, a qualm of nausea on a boat is not a moral objection. The words do overlap when they mean moral doubts: 'She had scruples about lying' and 'She had qualms about lying' both work. Note the number: scruples is plural; qualm is singular, and its plural is qualms.",
  "politic-politics": "Politic is an adjective meaning prudent, tactful, or strategically wise, as in 'a politic decision.' Politics is a noun referring to government and political activity, or to competition for power within a group, as in 'office politics.' For something relating to government, use political rather than politic: 'a political debate.'",
  "emotive-emotional": '"Her emotional speech moved the crowd." "Her emotive speech moved the crowd." Both work. Emotional emphasizes feeling or expressing emotion; emotive emphasizes arousing emotion in others. They are not always interchangeable: "He\'s very emotional today" means he is upset or feeling strong emotions; "He\'s very emotive today" sounds odd in that sense. "An emotive ad campaign" fits when the campaign is designed to stir emotions; "an emotional ad campaign" is less precise for that meaning, though it is also possible.',
  "piquant-picante": "In English, piquant can describe wit or a situation that is engaging, intriguing, or provocatively amusing; it can also describe a stinging remark. Picante describes spicy food or food prepared with a spicy sauce. Both can describe food, so these sentences focus on piquant's figurative meanings.",
  "quantile-quartile": {
    paragraphs: [
      "Both quantiles and quartiles are values that divide sorted data into proportions.",
      "For example, consider the sorted scores:",
      "[60, 71, 79, 82, 85, 87, 90, 100]"
    ],
    bullets: [
      "The 0.9 quantile (90th percentile) is a value below which approximately 90% of the data fall, with approximately 10% above it.",
      "The first quartile (Q1, or 0.25 quantile) is a value below which approximately 25% of the data fall, with approximately 75% above it."
    ]
  },
  "obnoxious-noxious": "Both words can mean offensive or unpleasant, but obnoxious is more common and idiomatic for annoying behavior. Use noxious for something harmful or poisonous—for example, an obnoxious guest but noxious fumes.",
  "emboss-engrave": "Embossing raises a design above the surface. Engraving cuts a design into the surface. For example, embossed paper has raised lettering; an engraved metal plate has cut grooves.",
  "expletive-invective": {
    table: {
      columns: ["", "Expletive", "Invective"],
      rows: [
        ["Meaning", "A swear word or curse", "Harsh, insulting, or abusive language"],
        ["Emphasis", "Profanity", "Verbal attack"],
        ["Typical form", "A single word", "A string of insults or angry remarks"]
      ]
    },
    heading: "Key distinction",
    examples: [
      'Expletive: "Damn!" or "Fuck!"',
      'Invective: "You\'re an incompetent, dishonest fool who has ruined everything!"'
    ],
    conclusion: "An invective can contain expletives, but it doesn't have to.",
    mnemonic: "An **expl**etive is as short as the sound of an **expl**osion."
  },
  "factious-factitious": "Faction → Factious → Fighting between factions.",
  "factitious-facetious": {
    paragraphs: [
      "For **fact**itious, imagine a **fact**ory manufacturing fake flowers.",
      "For **face**tious, imagine someone making **face**s when you talk about something serious."
    ],
    bullets: []
  },
  "statue-statute":
    "A bill is a proposed law; a statute is an enacted law. Example: A river-protection bill becomes a statute when enacted.",
  "doughty-dowdy": "In doughty, the t is pronounced /t/, not /d/. Say DOW-tee, not DOW-dee.",
  "doughty-doughy": "In doughty, the t is pronounced /t/, not /d/. Say DOW-tee, not DOW-dee.",
  "progeny-progenitor": "The progenitor produces progeny.",
  "vocation-avocation":
    "A vocation is your main calling, profession, or life work. An avocation is a hobby or side interest. One memory hook: the initial a- can suggest a negation of vocation, so the main job becomes a pastime."
};

const confusingWordPairNoteImages: Record<string, ConfusingWordPair["noteImage"]> = {
  "concave-convex": {
    src: "/images/concave-mnemonic.png",
    alt: "A blue lens with its left curved edge highlighted in red, beside the word concave with the second c highlighted in matching red as a visual memory aid.",
    width: 1254,
    height: 1254,
    wide: true
  },
  "quantile-quartile": {
    src: "/images/quantile-quartile-bars.svg",
    alt: "A bar divided into 90% and 10%, with an arrow marking the 0.9 quantile at the boundary. Below it, a bar divided into four 25% sections, with an arrow marking the first quartile after the first section.",
    width: 480,
    height: 320,
    wide: true
  },
  "apothegm-apothem": {
    src: "/images/apothem.png",
    alt: "A regular hexagon with its apothem marked in red from the center perpendicular to a side.",
    width: 574,
    height: 488
  }
};

const confusingWordPairNoteGalleries: Record<string, ConfusingWordPair["noteImages"]> = {
  "emboss-engrave": [
    {
      src: "/images/embossed-floral-design.png",
      alt: "An embossed floral design raised above the surface of cream-colored paper.",
      width: 422,
      height: 436,
      caption: "Embossed — raised above the surface"
    },
    {
      src: "/images/engraved-floral-metal.png",
      alt: "AI-generated close-up demonstrating a floral pattern engraved as recessed grooves in silver-colored metal.",
      width: 1254,
      height: 1254,
      caption: "Engraved — cut into the surface"
    }
  ],
  "emboss-deboss": [
    {
      src: "/images/embossed-floral-design.png",
      alt: "An embossed floral design raised above the surface of cream-colored paper.",
      width: 422,
      height: 436,
      caption: "Embossed — raised above the surface"
    },
    {
      src: "/images/debossed-lettering.png",
      alt: "Debossed lettering pressed below the surface of white stationery.",
      width: 444,
      height: 456,
      caption: "Debossed — pressed below the surface"
    }
  ]
};

/**
 * Converts display text into a stable URL-safe slug segment.
 *
 * Example: `slugifyWord("New Word")` returns `"new-word"`.
 * Accents are removed so `slugifyWord("mélange")` preserves the existing `"melange"` slug.
 */
function slugifyWord(word: string): string {
  return word.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Builds unique practice cards from compact pairs or explicit word groups.
 *
 * Example: the three-word group becomes `jagged-rugged-ragged`,
 * while `confusingWordPairNotes["coma-comma"] = "Use coma for unconsciousness."` adds a card note.
 * Every word has its own IPA line, e.g. `coma / ˈkoʊmə /` and `comma / ˈkɑmə /`.
 * The `apothegm-apothem` card includes an image-only note showing an apothem.
 * The `emboss-deboss` note shows labeled photographs in left-to-right comparison order.
 * Palette/palate carries the homophones topic tag.
 */
function buildConfusingWordPairs(rows: (ConfusingWordPairRow | ConfusingWordGroupRow)[]): ConfusingWordPair[] {
  const slugCounts = new Map<string, number>();

  return rows.map((row) => {
    let words: [string, string, ...string[]];
    let questions: ConfusingWordQuestions;
    if ("words" in row) {
      words = [row.words[0].trim(), row.words[1].trim(), ...row.words.slice(2).map((word) => word.trim())];
      questions = row.questions;
    } else {
      // Preserve existing compact pair rows and their slugs while allowing explicit groups.
      const [wordOne, wordTwo, sentenceOne, sentenceTwo, ...extraQuestions] = row;
      words = [wordOne.trim(), wordTwo.trim()];
      questions = [
        { sentence: sentenceOne, answer: words[0] },
        { sentence: sentenceTwo, answer: words[1] },
        ...extraQuestions.map(([sentence, answerKey]) => ({
          sentence,
          answer: answerKey === "wordOne" ? words[0] : words[1]
        }))
      ];
    }
    const baseSlug = words.map(slugifyWord).join("-");
    const slugCount = slugCounts.get(baseSlug) ?? 0;
    const slug = slugCount === 0 ? baseSlug : `${baseSlug}-${slugCount + 1}`;
    slugCounts.set(baseSlug, slugCount + 1);

    return {
      slug,
      words,
      // Exact spelling preserves stress distinctions such as August versus august.
      pronunciations: words.map((word) => wordPronunciations[word]),
      tags: confusingWordPairTags[slug],
      note: confusingWordPairNotes[slug],
      noteImage: confusingWordPairNoteImages[slug],
      noteImages: confusingWordPairNoteGalleries[slug],
      questions
    };
  });
}

// Merge every former GRE and General card, then sort by first word (e.g. abstruse before door).
// Stable slugs and unchanged question objects preserve saved selections, notes, and image attachments.
export const confusingWordPairs: ConfusingWordPair[] = [...buildConfusingWordPairs(confusingWordPairRows), ...generalConfusingWordPairs].sort(
  (left, right) =>
    left.words[0].localeCompare(right.words[0], "en", { sensitivity: "base" }) ||
    left.words[1].localeCompare(right.words[1], "en", { sensitivity: "base" })
);

/**
 * Finds a confusing word pair by its stable URL slug.
 *
 * Example: `getConfusingWordPair("coma-comma")` returns the coma/comma practice pair.
 */
export function getConfusingWordPair(slug: string): ConfusingWordPair | undefined {
  return confusingWordPairs.find((pair) => pair.slug === slug);
}
