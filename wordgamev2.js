const WPI_QWEN_URL = "https://ggpt-llm-p-u02.int.wpi.edu/v1/chat/completions";
const WPI_QWEN_MODEL = "qwen-cli";

let words = ["aback", "abase", "abate", "abbey", "abbot", "abhor", "abide", "about", "above", "abyss", "acorn", "acrid", "actor", "acute", "adage", "adapt", "adept", "admin", "admit", "adobe", "adopt", "adore", "adult", "affix", "afoot", "after", "again", "agape", "agate", "agent", "agile", "aging", "aglow", "agony", "agree", "ahead", "aisle", "alarm", "album", "alert", "alibi", "alien", "align", "alike", "alive", "alley", "allot", "allow", "alloy", "aloft", "alone", "along", "aloof", "aloud", "alpha", "altar", "alter", "amass", "amaze", "amber", "amble", "amend", "amiss", "among", "ample", "amply", "amuse", "angel", "anger", "angle", "angry", "angst", "ankle", "annex", "annoy", "anode", "antic", "anvil", "aorta", "apart", "aphid", "apple", "apply", "apron", "aptly", "arbor", "ardor", "argue", "arise", "aroma", "arrow", "artsy", "ascot", "ashen", "aside", "askew", "assay", "asset", "atlas", "atoll", "atone", "atria", "attic", "audio", "audit", "avail", "avert", "avoid", "await", "awake", "award", "aware", "awash", "awful", "awoke", "axiom", "azure", "bacon", "badge", "badly", "bagel", "baker", "baler", "balmy", "balsa", "banal", "banjo", "barge", "baron", "basic", "basil", "basin", "basis", "baste", "batch", "bathe", "baton", "batty", "bawdy", "bayou", "beach", "beady", "beard", "beast", "beaut", "beefy", "befit", "beget", "begin", "begun", "being", "belch", "belie", "belle", "belly", "below", "bench", "beret", "berth", "beset", "bevel", "bicep", "bilge", "binge", "biome", "birch", "birth", "black", "blade", "blame", "bland", "blank", "blare", "blast", "blaze", "bleak", "bleat", "bleed", "bleep", "blend", "blimp", "blink", "bliss", "block", "bloke", "blond", "bloom", "blown", "bluff", "blunt", "blurb", "blurt", "blush", "board", "boast", "bongo", "bonus", "booby", "boost", "booty", "booze", "boozy", "borax", "borne", "bossy", "bough", "boxer", "brace", "braid", "brain", "brake", "brand", "brash", "brass", "brave", "bravo", "brawn", "bread", "break", "breed", "briar", "bribe", "bride", "brief", "brine", "bring", "brink", "briny", "brisk", "broad", "broil", "broke", "brood", "brook", "broom", "broth", "brown", "brush", "brute", "buddy", "budge", "buggy", "bugle", "build", "built", "bulge", "bulky", "bully", "bunch", "bunny", "burly", "burnt", "buyer", "bylaw", "cable", "cacao", "cache", "cacti", "cadet", "camel", "cameo", "candy", "canny", "canoe", "canon", "caper", "carat", "cargo", "carol", "carom", "carry", "carve", "catch", "cater", "catty", "caulk", "cause", "cease", "cedar", "cello", "chafe", "chain", "chair", "chalk", "champ", "chant", "chaos", "chard", "charm", "chart", "chase", "chasm", "cheap", "cheat", "check", "cheek", "cheer", "chest", "chide", "chief", "child", "chili", "chill", "chime", "chirp", "chock", "choir", "choke", "chord", "chore", "chose", "chuck", "chump", "chunk", "chute", "cider", "cigar", "cinch", "circa", "civic", "civil", "clamp", "clang", "clash", "clasp", "class", "clean", "clear", "cleft", "clerk", "click", "cliff", "climb", "cling", "clink", "cloak", "clock", "clone", "close", "cloth", "cloud", "clove", "clown", "cluck", "clump", "clung", "coach", "coast", "cocoa", "colic", "colon", "comet", "comfy", "comma", "conch", "condo", "conic", "coral", "corer", "corny", "couch", "could", "count", "court", "coven", "cover", "covet", "cower", "coyly", "craft", "cramp", "crane", "crank", "crass", "crate", "crave", "crawl", "craze", "crazy", "creak", "cream", "credo", "creed", "crepe", "crept", "crest", "crime", "crimp", "crisp", "croak", "crock", "crone", "crook", "cross", "crowd", "crown", "crude", "cruel", "crumb", "crush", "crust", "crypt", "cubic", "cubit", "cumin", "curio", "curly", "curry", "curse", "curve", "cyber", "cycle", "cynic", "daddy", "daisy", "dally", "dance", "dandy", "datum", "daunt", "death", "debit", "debug", "debut", "decal", "decay", "decor", "decoy", "decry", "defer", "deity", "delay", "delta", "delve", "demon", "demur", "denim", "dense", "depot", "depth", "deter", "detox", "deuce", "devil", "diary", "dicey", "digit", "diner", "dingo", "dingy", "dirge", "disco", "ditto", "ditty", "divot", "dizzy", "dodge", "dodgy", "dogma", "doing", "dolly", "donor", "donut", "dopey", "doubt", "dough", "dowdy", "dowel", "dowry", "dozen", "draft", "drain", "drake", "drama", "drape", "drawn", "dread", "dream", "drift", "drill", "drink", "drive", "droll", "drone", "drool", "droop", "drove", "drunk", "dryer", "duchy", "dummy", "dusky", "dusty", "dutch", "duvet", "dwarf", "dwell", "dwelt", "eager", "eagle", "early", "earth", "easel", "eaten", "ebony", "edict", "edify", "eerie", "egret", "eight", "eject", "elate", "elbow", "elder", "elfin", "elite", "elope", "elude", "email", "embed", "ember", "emcee", "emoji", "empty", "enact", "endow", "enema", "enjoy", "ennui", "ensue", "enter", "entry", "envoy", "epoch", "epoxy", "equal", "equip", "erase", "erode", "error", "erupt", "essay", "ether", "ethic", "ethos", "etude", "evade", "event", "every", "evoke", "exact", "exalt", "excel", "exert", "exile", "exist", "expel", "extol", "extra", "exult", "fable", "facet", "faint", "faith", "false", "fancy", "farce", "fault", "favor", "feast", "feign", "feral", "ferry", "fetch", "fetid", "fever", "fewer", "fiber", "field", "fiend", "fiery", "fifth", "fifty", "filet", "filly", "final", "finch", "finer", "first", "fishy", "fixer", "fizzy", "fjord", "flail", "flair", "flake", "flaky", "flame", "flank", "flare", "flash", "flask", "flesh", "flick", "fling", "flint", "flirt", "float", "flock", "flood", "floor", "flora", "floss", "flour", "flout", "flown", "fluff", "fluke", "flume", "flung", "flunk", "flute", "flyer", "foamy", "focal", "focus", "foggy", "foist", "folio", "folly", "foray", "force", "forge", "forgo", "forte", "forth", "forty", "forum", "found", "foyer", "frail", "frame", "frank", "freak", "fresh", "fried", "frill", "fritz", "frock", "frond", "front", "frost", "froth", "frown", "froze", "fruit", "fugue", "fully", "fungi", "funky", "funny", "fuzzy", "gamer", "gamma", "gamut", "gaudy", "gauge", "gaunt", "gauze", "gavel", "gawky", "gecko", "geese", "genie", "genre", "ghost", "ghoul", "giant", "giddy", "girth", "given", "gizmo", "glade", "gland", "glare", "glass", "glaze", "gleam", "glean", "glide", "glint", "gloat", "globe", "gloom", "glory", "gloss", "glove", "glyph", "gnash", "gnome", "gofer", "going", "golem", "goner", "goody", "gooey", "goofy", "goose", "gorge", "gouge", "grace", "grade", "graft", "grail", "grain", "grand", "grant", "graph", "grasp", "grass", "grate", "grave", "gravy", "great", "greed", "green", "greet", "grief", "grift", "grime", "grimy", "grind", "gripe", "groan", "groin", "groom", "gross", "group", "grout", "grove", "growl", "grown", "gruel", "gruff", "guano", "guard", "guava", "guess", "guest", "guide", "guild", "guile", "guise", "gully", "gumbo", "gummy", "gunky", "guppy", "gusty", "habit", "hairy", "halve", "handy", "happy", "hardy", "harsh", "haste", "hasty", "hatch", "hater", "haunt", "haven", "havoc", "hazel", "heady", "heard", "heart", "heath", "heave", "heavy", "hefty", "heist", "helix", "hello", "hence", "heron", "hilly", "hinge", "hippo", "hitch", "hoard", "hobby", "hoist", "holly", "homer", "honey", "horde", "horse", "hotel", "hound", "house", "hovel", "hover", "howdy", "human", "humid", "humor", "humph", "hunch", "hunky", "hurry", "hutch", "hydra", "hyena", "hyper", "icing", "ideal", "idiom", "idler", "igloo", "image", "imbue", "impel", "inane", "inbox", "incur", "index", "indie", "inept", "inert", "infer", "inlay", "inlet", "inner", "input", "inter", "intro", "ionic", "irate", "irony", "islet", "issue", "itchy", "ivory", "jaunt", "jazzy", "jelly", "jerky", "jewel", "jiffy", "joint", "joker", "jolly", "joust", "judge", "juice", "jumbo", "jumpy", "karma", "kayak", "kazoo", "kebab", "kefir", "khaki", "kiosk", "knack", "knave", "knead", "kneel", "knell", "knelt", "knife", "knock", "knoll", "known", "koala", "krill", "label", "labor", "laden", "ladle", "lager", "lance", "lanky", "lapel", "lapse", "large", "larva", "laser", "lasso", "latch", "later", "lathe", "latte", "laugh", "layer", "leach", "leafy", "leaky", "leapt", "learn", "lease", "leash", "least", "leave", "ledge", "leech", "leery", "lefty", "leggy", "lemon", "lemur", "level", "lever", "libel", "light", "liken", "lilac", "limbo", "limit", "linen", "liner", "lingo", "lithe", "liver", "livid", "llama", "loath", "lobby", "local", "locus", "lodge", "lofty", "logic", "loopy", "loris", "loser", "louse", "lousy", "lover", "lower", "lowly", "loyal", "lucid", "lucky", "lumpy", "lunar", "lunch", "lunge", "lurid", "lusty", "lying", "macaw", "macho", "madam", "madly", "mafia", "magic", "magma", "maize", "major", "maker", "mambo", "manga", "mango", "mania", "manic", "manly", "manor", "maple", "march", "marry", "marsh", "mason", "masse", "match", "matey", "matte", "mauve", "maven", "maxim", "maybe", "mayor", "mealy", "meant", "medal", "media", "medic", "melon", "mercy", "merge", "merit", "merry", "metal", "meter", "metro", "micro", "midge", "midst", "might", "mimic", "mince", "miner", "minty", "minus", "mirth", "miser", "modal", "model", "modem", "mogul", "moist", "molar", "moldy", "mommy", "money", "month", "mooch", "moose", "moral", "morph", "mossy", "motel", "motor", "motto", "moult", "mount", "mourn", "mouse", "mouth", "mover", "movie", "mucky", "muggy", "mulch", "mummy", "munch", "mural", "mushy", "music", "musty", "myrrh", "nadir", "naive", "nanny", "nasal", "nasty", "natal", "naval", "navel", "needy", "neigh", "nerdy", "nerve", "nervy", "never", "newly", "nicer", "niche", "niece", "night", "ninja", "ninth", "noble", "nobly", "noise", "noisy", "nomad", "north", "notch", "novel", "nudge", "nurse", "nylon", "nymph", "oasis", "occur", "ocean", "octet", "oddly", "offal", "offer", "often", "older", "olive", "omega", "onion", "onset", "oomph", "opera", "opine", "order", "organ", "other", "otter", "ought", "ounce", "outdo", "outer", "ovate", "overt", "owner", "oxide", "ozone", "paint", "panel", "panic", "papal", "paper", "parer", "parka", "parry", "party", "pasta", "patch", "patio", "patsy", "patty", "pause", "peace", "peach", "pearl", "pecan", "pedal", "penne", "perch", "peril", "perky", "pesky", "petal", "petty", "phase", "phone", "phony", "photo", "piano", "picky", "piece", "piety", "pilot", "pinch", "piney", "pinky", "pinto", "pious", "piper", "pique", "pitch", "pithy", "pixel", "pixie", "pizza", "place", "plaid", "plain", "plait", "plane", "plank", "plant", "plate", "plaza", "plead", "pleat", "pluck", "plumb", "plume", "plump", "plunk", "point", "poise", "poker", "polar", "polka", "polyp", "poppy", "porch", "posse", "pound", "pouty", "power", "prank", "preen", "press", "price", "prick", "pride", "prime", "primo", "primp", "print", "prior", "prism", "prize", "probe", "prone", "prong", "proof", "prose", "proud", "prove", "prowl", "proxy", "prude", "prune", "psalm", "puffy", "pulpy", "pupil", "puppy", "purge", "quack", "quail", "quake", "qualm", "quark", "quart", "quash", "queen", "queer", "quell", "query", "quest", "queue", "quick", "quiet", "quill", "quilt", "quirk", "quite", "quota", "quote", "rabid", "racer", "radio", "rainy", "raise", "ramen", "ranch", "range", "rapid", "ratio", "ratty", "rayon", "reach", "react", "ready", "realm", "rebel", "rebus", "rebut", "recap", "recur", "refer", "regal", "rehab", "relax", "relay", "relic", "remit", "renew", "repay", "repel", "rerun", "resin", "retch", "retro", "retry", "reuse", "revel", "revue", "rhino", "rhyme", "rider", "ridge", "right", "rigid", "riper", "risen", "riser", "rival", "rivet", "roach", "robin", "robot", "rocky", "rodeo", "rogue", "roomy", "roost", "rouge", "rough", "round", "rouse", "route", "rover", "rowdy", "rower", "royal", "ruddy", "ruder", "rugby", "rumba", "rupee", "rural", "rusty", "saint", "salad", "sally", "salsa", "salty", "sandy", "sassy", "satin", "saucy", "sauna", "saute", "savor", "savvy", "scald", "scale", "scant", "scare", "scarf", "scene", "scent", "scoff", "scold", "scone", "scoop", "scope", "score", "scorn", "scour", "scout", "scowl", "scram", "scrap", "scrub", "scrum", "sedan", "seedy", "segue", "sense", "sepia", "serif", "serum", "serve", "seven", "sever", "shade", "shaft", "shake", "shaky", "shall", "shame", "shank", "shape", "shard", "share", "sharp", "shave", "shawl", "shear", "sheep", "sheet", "shelf", "shell", "shift", "shine", "shire", "shirk", "shoal", "shore", "shorn", "short", "shout", "shove", "shown", "showy", "shred", "shrub", "shrug", "shuck", "shunt", "shush", "shyly", "siege", "sight", "silly", "since", "singe", "siren", "sissy", "sitar", "sixth", "skate", "skier", "skiff", "skill", "skimp", "skirt", "skull", "skunk", "slang", "slate", "sleek", "sleep", "slice", "slick", "slime", "sling", "slope", "slosh", "sloth", "slump", "slung", "small", "smart", "smash", "smear", "smell", "smelt", "smile", "smirk", "smite", "smith", "smock", "smoke", "snack", "snafu", "snail", "snake", "snaky", "snare", "snarl", "sneak", "snide", "snoop", "snore", "snort", "snout", "sober", "soggy", "solar", "solid", "solve", "sonic", "sorry", "sound", "south", "sower", "space", "spade", "spare", "spark", "spasm", "spate", "speak", "spear", "speck", "speed", "spell", "spelt", "spend", "spent", "spice", "spicy", "spiel", "spike", "spill", "spine", "spiny", "spire", "spite", "splat", "split", "spoil", "spoke", "spoof", "spool", "spoon", "spore", "sport", "spout", "spray", "sprig", "spurt", "squad", "squat", "squid", "stack", "staff", "stage", "staid", "stain", "stair", "stake", "stale", "stall", "stamp", "stand", "stank", "stare", "stark", "start", "stash", "state", "stead", "steam", "steed", "steel", "steep", "stein", "stern", "stick", "stiff", "still", "stilt", "sting", "stink", "stint", "stock", "stoic", "stole", "stomp", "stone", "stony", "stood", "stool", "store", "stork", "storm", "story", "stout", "stove", "strap", "straw", "stray", "strut", "study", "stuff", "stump", "stung", "stunt", "style", "suave", "suede", "sugar", "suite", "sulky", "sully", "sumac", "sunny", "super", "surer", "surge", "surly", "sushi", "swami", "swamp", "swath", "sweat", "sweep", "sweet", "swell", "swill", "swine", "swing", "swirl", "swish", "swoon", "swoop", "sword", "sworn", "swung", "syrup", "tabby", "table", "taboo", "tacit", "tacky", "taffy", "taken", "tally", "talon", "tangy", "taper", "tapir", "tardy", "taste", "tasty", "taunt", "taupe", "tawny", "teach", "teary", "tease", "teddy", "teeth", "tempo", "tenor", "tenth", "tepid", "terse", "testy", "thank", "theft", "their", "theme", "there", "these", "thick", "thief", "thigh", "thing", "think", "third", "thorn", "those", "three", "threw", "throb", "throw", "thrum", "thumb", "thump", "thyme", "tiara", "tibia", "tidal", "tiger", "tilde", "timer", "tinge", "tipsy", "titan", "tithe", "title", "tizzy", "toady", "toast", "today", "toddy", "token", "tonic", "tooth", "topaz", "topic", "torch", "torso", "total", "totem", "touch", "tough", "towel", "tower", "toxic", "toxin", "trace", "track", "tract", "trade", "trail", "train", "trait", "trash", "trawl", "treat", "trend", "triad", "trial", "trice", "trick", "tripe", "trite", "troll", "troop", "trope", "trout", "trove", "truck", "truly", "truss", "trust", "truth", "tryst", "tuber", "tulip", "tunic", "turbo", "tutor", "twang", "tweak", "tweed", "tweet", "twice", "twine", "twirl", "twist", "udder", "ulcer", "ultra", "umbra", "uncle", "union", "under", "undid", "undue", "unfed", "unfit", "unify", "unite", "unity", "unlit", "unmet", "untie", "until", "unzip", "upper", "upset", "urban", "usage", "usher", "using", "usual", "usurp", "utter", "uvula", "vague", "valet", "valid", "value", "vapid", "vault", "vegan", "venom", "venue", "verge", "verse", "verve", "video", "vigor", "villa", "vinyl", "viola", "viral", "visit", "visor", "vital", "vivid", "vixen", "vocal", "vodka", "vogue", "voice", "voila", "voter", "vouch", "vowel", "vying", "wacky", "wafer", "wagon", "waist", "waltz", "waste", "watch", "water", "waver", "waxen", "weary", "weave", "wedge", "weedy", "weigh", "weird", "whack", "whale", "wharf", "wheat", "wheel", "whelp", "where", "which", "whiff", "while", "whine", "whiny", "whirl", "whisk", "white", "whole", "whoop", "whose", "widen", "width", "wield", "wince", "windy", "wiser", "witch", "witty", "woken", "woman", "women", "wooer", "wordy", "world", "worry", "worse", "worst", "would", "wound", "woven", "wrath", "wreak", "wreck", "wrist", "write", "wrong", "wrote", "wrung", "yacht", "yearn", "yeast", "yield", "young", "youth", "zebra", "zesty"];

let secretWord = "";
let tries = 0;

 const guessField = document.getElementById("guess-field");
    const messageText = document.getElementById("message-text");
    const wordListFile = document.getElementById("word-list-file");
    const apiKeyField = document.getElementById("api-key-field");
    let hintText = document.getElementById("hint-text");

document.addEventListener("DOMContentLoaded", () => {
    async function getRandomWord() {
    try {
        const response = await fetch('https://random-word-api.herokuapp.com/word?length=5&number=20');
        const data = await response.json();
        return data
    } catch (error) {
        console.error("error fetching random word:", error);
        return null;
    }
}

async function startGame() {
    words = await getRandomWord();
    secretWord = words[Math.floor(Math.random() * words.length)];
    if (!secretWord) {
        messageText.textContent = "Failed to retrive a word. Please try again";
        return;
    }
        tries = 0;
        if (guessField) {
            guessField.value = "";
            guessField.disabled = false;
        }
        if (messageText) {
            messageText.textContent = "Enter a 5-letter word.";
        }
        
        const allCells = document.querySelectorAll('.board-cell');
        allCells.forEach(cell => {
            cell.textContent = "";
            cell.className = "board-cell";
            cell.style.borderColor = "#3a3a3c";
        });

        console.log("(Secret word: " + secretWord + ")"); 
    }

    if (guessField) {
        guessField.addEventListener('input', () => {
            if (tries >= 6) return;
            const currentGuess = guessField.value.toLowerCase();
            const rowCells = document.querySelectorAll(`#row-${tries} .board-cell`);
            
            if (!rowCells || rowCells.length === 0) return;

            for (let i = 0; i < 5; i++) {
                if (i < currentGuess.length) {
                    rowCells[i].textContent = currentGuess[i].toUpperCase();
                    rowCells[i].style.borderColor = "#565758";
                } else {
                    rowCells[i].textContent = "";
                    rowCells[i].style.borderColor = "#3a3a3c";
                }
            }
        });

        guessField.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                checkGuess();
            }
        });
    }

    window.checkGuess = function() {
        if (!guessField || !messageText) return;
        const guess = guessField.value.toLowerCase();

        if (guess.length !== 5) {
            messageText.textContent = "Please enter a 5 letter word.";
            return;
        }

        const rowCells = document.querySelectorAll(`#row-${tries} .board-cell`);
        if (!rowCells || rowCells.length === 0) return;
        
        let secretLetterCounts = {};
        for (let char of secretWord) {
            secretLetterCounts[char] = (secretLetterCounts[char] || 0) + 1;
        }

        let statuses = Array(5).fill("wrong");

        for (let i = 0; i < 5; i++) {
            if (guess[i] === secretWord[i]) {
                statuses[i] = "correct";
                secretLetterCounts[guess[i]]--;
            }
        }

        for (let i = 0; i < 5; i++) {
            if (statuses[i] !== "correct") {
                if (secretLetterCounts[guess[i]] > 0) {
                    statuses[i] = "close";
                    secretLetterCounts[guess[i]]--;
                }
            }
        }

        for (let i = 0; i < 5; i++) {
            rowCells[i].textContent = guess[i].toUpperCase();
            rowCells[i].className = `board-cell ${statuses[i]}`;
        }

        tries++;
        guessField.value = "";

        if (guess === secretWord) {
            messageText.textContent = "Congrats! You've guessed the word!";
            guessField.disabled = true;
            if (typeof confetti === 'function') confetti();
            return;
        }

        if (tries >= 6) {
            messageText.textContent = `Game Over! The secret word was: ${secretWord.toUpperCase()}`;
            guessField.disabled = true;
            return;
        }

        messageText.textContent = "Not Yet. Try another word!";
    };

    window.startGame = startGame;

    window.importWordListFile = function() {
        if (!wordListFile || !messageText) return;
        let file = wordListFile.files[0];

        if (!file) {
            messageText.innerHTML = "Please choose a word list file first.";
            return;
        }

        let reader = new FileReader();
        reader.onload = function(event) {
            let fileText = event.target.result;
            let importedWords = fileText.split("\n");
            let validWords = [];

            for (let i = 0; i < importedWords.length; i++) {
                let word = importedWords[i].trim().toLowerCase();
                if (/^[a-z]{5}$/.test(word)) {
                    validWords.push(word);
                }
            }

            if (validWords.length === 0) {
                messageText.innerHTML = "No valid 5-letter words found.";
                return;
            }

            words = validWords;
            startGame();
            messageText.textContent = "Imported " + words.length + " words. Start new game.";
        };
        reader.readAsText(file);
    };

    loadPage();
    startGame();
});

function loadPage() {
    const savedApiKey = localStorage.getItem("wpiQwenApiKey") || "";
    apiKeyField.value = savedApiKey;
}

function saveApiKey() {
    localStorage.setItem("wpiQwenApiKey", apiKeyField.value);
    messageText.textContent = "API key saved in localStorage.";
}

function clearApiKey() {
    localStorage.removeItem("wpiQwenApiKey");
    apiKeyField.value = "";
    messageText.textContent = "API key cleared from localStorage";
}

async function askQwen(prompt) {
    const apiKey = localStorage.getItem("wpiQwenApiKey") || apiKeyField.value;
    if (!apiKey) {
        messageText.textContent = "Please enter your WPI API key first.";
        throw new Error("Missing Qwen API key.");
    }

    const response = await fetch(WPI_QWEN_URL, {
        method: "Post",
        hearders: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: WPI_QWEN_MODEL,
            messages: [{
                role: "system",
                content: "/no_think You are helping students play a \
                simple word guessing game. Follow the direction exactly"
            },
        {
            role: "user",
            content: prompt

        }
        ],
        temperature: 0.7,
        max_tokens: 200,
        stream: false,
        chat_template_kwargs: {
            enable_thinking: false
        }
        })
    });

    if (!response.ok) {
        throw new Error("Failed to fetch response from Qwen API.");
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
}

async function askForHint() {
    if (!secretWord) {
        messageText.textContent = "Please enter a word first.";
    }
    const prompt = `The secret word is "${secretWord}".\
    Give one short hint for the player to guess the word. \
    Do not reveal the word or any letters. \
    The hint should be a single sentence.`;
    hintText.innerHTML = "Asking AI for a hint...";
    try {
        const response = await askQwen(prompt);
        hintText.innerHTML = response;
    } catch (error) {
        hintText.innerHTML = "Error fetching hint from AI" + error;
    }

}

