const BASIC = [
    {
        img: "apple",
        text: "_pple",
        opt: ["a", "o", "u", "i"],
        answer: "a"
    },
    {
        img: "bus",
        text: "_us",
        opt: ["b", "d", "t", "p"],
        answer: "b"
    },
    {
        img: "cat",
        text: "_at",
        opt: ["c", "k", "e", "r"],
        answer: "c"
    },
    {
        img: "dog",
        text: "_og",
        opt: ["d", "b", "g", "l"],
        answer: "d"
    },
    {
        img: "elephant",
        text: "_lephant",
        opt: ["e", "a", "i", "o"],
        answer: "e"
    },
    {
        img: "frog",
        text: "_rog",
        opt: ["f", "h", "r", "v"],
        answer: "f"
    },
    {
        img: "goat",
        text: "_oat",
        opt: ["f", "g", "b", "v"],
        answer: "g"
    },
    {
        img: "house",
        text: "_ouse",
        opt: ["h", "f", "l", "u"],
        answer: "h"
    },
    {
        img: "iguana",
        text: "_guana",
        opt: ["i", "a", "e", "u"],
        answer: "i"
    },
    {
        img: "jet",
        text: "_et",
        opt: ["j", "g", "b", "k"],
        answer: "j"
    },
    {
        img: "kangaroo",
        text: "_angaroo",
        opt: ["k", "c", "g", "r"],
        answer: "k"
    },
    {
        img: "lemon",
        text: "_emon",
        opt: ["r", "l", "h", "w"],
        answer: "l"
    },
    {
        img: "monkey",
        text: "_onkey",
        opt: ["n", "m", "r", "v"],
        answer: "m"
    },
    {
        img: "net",
        text: "_et",
        opt: ["n", "m", "r", "z"],
        answer: "n"
    },
    {
        img: "octopus",
        text: "_ctopus",
        opt: ["o", "a", "u", "x"],
        answer: "o"
    },
    {
        img: "penguin",
        text: "_enguin",
        opt: ["p", "q", "b", "z"],
        answer: "p"
    },
    {
        img: "queen",
        text: "_ueen",
        opt: ["q", "c", "k", "p"],
        answer: "q"
    },
    {
        img: "rabbit",
        text: "_abbit",
        opt: ["l", "r", "t", "y"],
        answer: "r"
    },
    {
        img: "sun",
        text: "_un",
        opt: ["s", "z", "q", "e"],
        answer: "s"
    },
    {
        img: "tent",
        text: "_ent",
        opt: ["d", "t", "b", "l"],
        answer: "t"
    },
    {
        img: "umbrella",
        text: "_mbrella",
        opt: ["a", "u", "o", "i"],
        answer: "u"
    },
    {
        img: "violin",
        text: "_iolin",
        opt: ["v", "b", "g", "w"],
        answer: "v"
    },
    {
        img: "wing",
        text: "_ing",
        opt: ["w", "v", "b", "t"],
        answer: "w"
    },
    {
        img: "x_fox",
        text: "fo_",
        opt: ["x", "b", "v", "z"],
        answer: "x"
    },

    {
        img: "yak",
        text: "_ak",
        opt: ["y", "u", "w", "j"],
        answer: "y"
    },
    {
        img: "zebra",
        text: "_ebra",
        opt: ["z", "s", "v", "r"],
        answer: "z"
    }, // vowel combinations
]

// Vowel Digraphs ai/ay ee/ea oa/oe ie/ue oo au
const VC_AI = [
    {
        img: "train",
        text: "tr__n",
        opt: ["ai", "ea", "ee", "ou"],
        answer: "ai"
    },
    {
        img: "chair",
        text: "ch__r",
        opt: ["ea", "ai", "oa", "ou"],
        answer: "ai"
    },
    {
        img: "brain",
        text: "br__n",
        opt: ["oo", "ee", "ai", "ou"],
        answer: "ai"
    },
    {
        img: "rainbow",
        text: "r__nbow",
        opt: ["oo", "ee", "ai", "ou"],
        answer: "ai"
    },
    {
        img: "snail",
        text: "sn__l",
        opt: ["oo", "ee", "ai", "ou"],
        answer: "ai"
    }
];

const VC_EE = [
    {
        img: "tree",
        text: "tr__",
        opt: ["ee", "ea", "ai", "ou"],
        answer: "ee"
    },
    {
        img: "three",
        text: "thr__",
        opt: ["ee", "ea", "ai", "ou"],
        answer: "ee"
    },
    {
        img: "queen",
        text: "qu__n",
        opt: ["ee", "ea", "oo", "ou"],
        answer: "ee"
    },
    {
        img: "green",
        text: "gr__n",
        opt: ["ee", "ea", "oa", "ou"],
        answer: "ee"
    },
    {
        img: "sweet",
        text: "sw__t",
        opt: ["ee", "ea", "oa", "ou"],
        answer: "ee"
    },
    {
        img: "cheese",
        text: "ch__se",
        opt: ["ee", "ea", "oa", "ou"],
        answer: "ee"
    },
    {
        img: "teeth",
        text: "t__th",
        opt: ["ee", "ea", "oa", "ou"],
        answer: "ee"
    },
    {
        img: "wheel",
        text: "wh__l",
        opt: ["ee", "ea", "oa", "ou"],
        answer: "ee"
    }
];

const VC_EA = [
    {
        img: "bread",
        text: "br__d",
        opt: ["ea", "ee", "ai", "ou"],
        answer: "ea"
    },
    {
        img: "sweater",
        text: "sw__ter",
        opt: ["ea", "ee", "oa", "ou"],
        answer: "ea"
    },
    {
        img: "teacher",
        text: "t__cher",
        opt: ["ea", "ee", "oa", "ou"],
        answer: "ea"
    },
    {
        img: "wreath",
        text: "wr__th",
        opt: ["ea", "ee", "oa", "ou"],
        answer: "ea"
    },
    {
        img: "earth",
        text: "__rth",
        opt: ["ea", "ee", "oa", "ou"],
        answer: "ea"
    },
    {
        img: "thread",
        text: "thr__d",
        opt: ["ea", "ee", "oa", "ou"],
        answer: "ea"
    }
];

const VC_OA = [
    {
        img: "goat",
        text: "g__t",
        opt: ["oa", "oo", "ea", "ou"],
        answer: "oa"
    },
    {
        img: "boat",
        text: "b__t",
        opt: ["oa", "oo", "ea", "ou"],
        answer: "oa"
    },
    {
        img: "coat",
        text: "c__t",
        opt: ["oa", "oo", "ea", "ou"],
        answer: "oa"
    }
];

const VC_OO = [
    {
        img: "moon",
        text: "m__n",
        opt: ["oo", "oa", "oi", "ou"],
        answer: "oo"
    },
    {
        img: "spoon",
        text: "sp__n",
        opt: ["oo", "oa", "ee", "ou"],
        answer: "oo"
    },
    {
        img: "broom",
        text: "br__m",
        opt: ["oo", "ea", "ao", "ou"],
        answer: "oo"
    },
    {
        img: "scooter",
        text: "sc__ter",
        opt: ["oo", "ea", "ao", "ou"],
        answer: "oo"
    },
    {
        img: "kangaroo",
        text: "kangar__",
        opt: ["oo", "ea", "ao", "ou"],
        answer: "oo"
    }
];

const VC_UI = [
    {
        img: "fruit",
        text: "fr__t",
        opt: ["oo", "ui", "ee", "ou"],
        answer: "ui"
    },
    {
        img: "suit",
        text: "s__t",
        opt: ["oo", "ui", "ee", "ou"],
        answer: "ui"
    },
    {
        img: "juice",
        text: "j__ce",
        opt: ["oo", "ui", "ee", "ou"],
        answer: "ui"
    }
];

const VC_IE = [
    {
        img: "friend",
        text: "fr__nd",
        opt: ["ie", "ui", "ee", "ou"],
        answer: "ie"
    },
    {
        img: "pie",
        text: "p__",
        opt: ["ie", "ui", "ee", "ou"],
        answer: "ie"
    },
    {
        img: "die",
        text: "d__",
        opt: ["ie", "ui", "ee", "ou"],
        answer: "ie"
    }
];

const VC_UE = [
    {
        img: "statue",
        text: "stat__",
        opt: ["ie", "ui", "ue", "ou"],
        answer: "ue"
    },
    {
        img: "blue",
        text: "bl__",
        opt: ["ie", "ui", "ue", "ou"],
        answer: "ue"
    },
    {
        img: "glue",
        text: "gl__",
        opt: ["ie", "ui", "ue", "ou"],
        answer: "ue"
    }
];

// DIPTHONGS igh/ight/my ay
const VC_OI = [
    {
        img: "coin",
        text: "c__n",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "oi"
    },
    {
        img: "foil",
        text: "f__l",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "oi"
    },
    {
        img: "spoil",
        text: "sp__l",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "oi"
    }
];

const VC_OY = [
    {
        img: "boy",
        text: "b__",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "oy"
    },
    {
        img: "toy",
        text: "t__",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "oy"
    },
    {
        img: "joy",
        text: "j__",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "oy"
    }
];

const VC_OU = [
    {
        img: "mouth",
        text: "m__th",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "ou"
    },
    {
        img: "cloud",
        text: "cl__d",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "ou"
    },
    {
        img: "shout",
        text: "sh__t",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "ou"
    },
    {
        img: "house",
        text: "h__se",
        opt: ["oi", "ow", "oy", "ou"],
        answer: "ou"
    }
];

const VC_OW = [
    {
        img: "snow",
        text: "sn__",
        opt: ["ow", "ou", "aw", "ew"],
        answer: "ow"
    },
    {
        img: "cow",
        text: "c__",
        opt: ["ow", "oa", "ie", "ew"],
        answer: "ow"
    },
    {
        img: "rainbow",
        text: "rainb__",
        opt: ["ow", "ou", "ew", "aw"],
        answer: "ow"
    },
    {
        img: "crown",
        text: "cr__n",
        opt: ["ow", "ou", "ew", "aw"],
        answer: "ow"
    },
    {
        img: "flower",
        text: "fl__er",
        opt: ["ow", "ou", "ew", "aw"],
        answer: "ow"
    },
    {
        img: "throw",
        text: "thr__",
        opt: ["ow", "ou", "ew", "aw"],
        answer: "ow"
    }
];

// R CONTROLLED
const RC_AR = [
    {
        img: "car",
        text: "c__",
        opt: ["ar", "er", "ir", "or"],
        answer: "ar"
    },
    {
        img: "star",
        text: "st__",
        opt: ["ar", "er", "ir", "or"],
        answer: "ar"
    },
    {
        img: "art",
        text: "__t",
        opt: ["ar", "er", "ir", "or"],
        answer: "ar"
    },
    {
        img: "jar",
        text: "j__",
        opt: ["ar", "er", "ir", "or"],
        answer: "ar"
    },
    {
        img: "earth",
        text: "e__th",
        opt: ["ar", "er", "ir", "or"],
        answer: "ar"
    },
    {
        img: "scarf",
        text: "sc__f",
        opt: ["ar", "er", "ir", "or"],
        answer: "ar"
    }
];

const RC_ER = [
    {
        img: "teacher",
        text: "teach__",
        opt: ["ar", "er", "ir", "or"],
        answer: "er"
    },
    {
        img: "sweater",
        text: "sweat__",
        opt: ["ar", "er", "ir", "or"],
        answer: "er"
    },
    {
        img: "water",
        text: "wat__",
        opt: ["ar", "er", "ir", "or"],
        answer: "er"
    },
    {
        img: "flower",
        text: "flow__",
        opt: ["ar", "er", "ir", "or"],
        answer: "er"
    },
    {
        img: "slipper",
        text: "slipp__",
        opt: ["ar", "er", "ir", "or"],
        answer: "er"
    },
    {
        img: "scooter",
        text: "scoot__",
        opt: ["ar", "er", "ir", "or"],
        answer: "er"
    }
];

const RC_IR = [
    {
        img: "bird",
        text: "b__d",
        opt: ["ar", "er", "ir", "or"],
        answer: "ir"
    },
    {
        img: "shirt",
        text: "sh__t",
        opt: ["ar", "er", "ir", "or"],
        answer: "ir"
    },
    {
        img: "girl",
        text: "g__l",
        opt: ["ar", "er", "ir", "or"],
        answer: "ir"
    },
    {
        img: "skirt",
        text: "sk__t",
        opt: ["ar", "er", "ir", "or"],
        answer: "ir"
    }
];

// SILENT E
const BOSSY_E = [
    {
        img: "game",
        text: "g_m_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "a e"
    },
    {
        img: "kite",
        text: "k_t_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "i e"
    },
    {
        img: "home",
        text: "h_m_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "o e"
    },
    {
        img: "ripe",
        text: "r_p_",
        opt: ["o e", "u e", "i e", "e e"],
        answer: "i e"
    },
    {
        img: "flame",
        text: "fl_m_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "a e"
    },
    {
        img: "globe",
        text: "gl_b_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "o e"
    },
    {
        img: "glove",
        text: "gl_v_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "o e"
    },
    {
        img: "plane",
        text: "pl_n_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "a e"
    },
    {
        img: "drone",
        text: "dr_n_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "o e"
    },
    {
        img: "grapes",
        text: "gr_p_s",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "a e"
    },
    {
        img: "scone",
        text: "sc_n_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "o e"
    },
    {
        img: "skate",
        text: "sk_t_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "a e"
    },
    {
        img: "smile",
        text: "sm_l_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "i e"
    },
    {
        img: "smoke",
        text: "sm_k_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "o e"
    },
    {
        img: "shrine",
        text: "shr_n_",
        opt: ["o e", "a e", "i e", "e e"],
        answer: "i e"
    }
];

/*
L‑Blends
Examples: bl, cl, fl, gl, pl, sl 
*/

const LB_BL = [
    {
        img: "black",
        text: "__ack",
        opt: ["bl", "br", "pl", "tr"],
        answer: "bl"
    },
    {
        img: "block",
        text: "__ock",
        opt: ["bl", "br", "pl", "tr"],
        answer: "bl"
    },
    {
        img: "blanket",
        text: "__anket",
        opt: ["bl", "br", "pl", "tr"],
        answer: "bl"
    },
    {
        img: "blue",
        text: "__ue",
        opt: ["bl", "br", "pl", "tr"],
        answer: "bl"
    }
];

const LB_CL = [
    {
        img: "cloud",
        text: "__oud",
        opt: ["cl", "gl", "tl", "ol"],
        answer: "cl"
    },
    {
        img: "clip",
        text: "__ip",
        opt: ["cl", "gl", "tl", "ol"],
        answer: "cl"
    },
    {
        img: "clay",
        text: "__ay",
        opt: ["cl", "gl", "tl", "ol"],
        answer: "cl"
    }
];

const LB_FL = [
    {
        img: "flower",
        text: "__ower",
        opt: ["fl", "hl", "tr", "pl"],
        answer: "fl"
    },
    {
        img: "flag",
        text: "__ag",
        opt: ["fl", "hl", "tr", "pl"],
        answer: "fl"
    },
    {
        img: "flame",
        text: "__ame",
        opt: ["fl", "hl", "tr", "pl"],
        answer: "fl"
    }
];

const LB_GL = [
    {
        img: "globe",
        text: "__obe",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "gl"
    },
    {
        img: "glove",
        text: "__ove",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "gl"
    },
    {
        img: "glacier",
        text: "__acier",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "gl"
    },
    {
        img: "glue",
        text: "__ue",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "gl"
    }
];

const LB_PL = [
    {
        img: "plane",
        text: "__ane",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "pl"
    },
    {
        img: "plug",
        text: "__ug",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "pl"
    },
    {
        img: "plant",
        text: "__ant",
        opt: ["gl", "bl", "fl", "pl"],
        answer: "pl"
    }
];

const LB_SL = [
    {
        img: "sled",
        text: "__ed",
        opt: ["gl", "sl", "fl", "zl"],
        answer: "sl"
    },
    {
        img: "slug",
        text: "__ug",
        opt: ["gl", "sl", "fl", "zl"],
        answer: "sl"
    },
    {
        img: "slipper",
        text: "__ipper",
        opt: ["gl", "sl", "fl", "zl"],
        answer: "sl"
    },
    {
        img: "sloth",
        text: "__oth",
        opt: ["gl", "sl", "fl", "zl"],
        answer: "sl"
    }
];

/*
R‑Blends
Examples: br, cr, dr, fr, gr, pr, tr
Sample words: brag, crab, drop, frog, grin, pride, tree 
*/

const RB_BR = [
    {
        img: "brain",
        text: "__ain",
        opt: ["br", "dr", "pr", "fr"],
        answer: "br"
    },
    {
        img: "broom",
        text: "__oom",
        opt: ["br", "dr", "pr", "fr"],
        answer: "br"
    },
    {
        img: "bread",
        text: "__ead",
        opt: ["br", "dr", "pr", "fr"],
        answer: "br"
    },
    {
        img: "umbrella",
        text: "um__ella",
        opt: ["br", "dr", "pr", "fr"],
        answer: "br"
    },
    {
        img: "zebra",
        text: "zeb__a",
        opt: ["br", "dr", "pr", "fr"],
        answer: "br"
    }
];

const RB_CR = [
    {
        img: "crab",
        text: "__ab",
        opt: ["cr", "gr", "pr", "br"],
        answer: "cr"
    },
    {
        img: "crown",
        text: "__own",
        opt: ["cr", "gr", "pr", "br"],
        answer: "cr"
    },
    {
        img: "crayon",
        text: "__ayon",
        opt: ["cr", "gr", "pr", "br"],
        answer: "cr"
    }
];

const RB_DR = [
    {
        img: "drone",
        text: "__one",
        opt: ["cr", "dr", "pr", "br"],
        answer: "dr"
    },
    {
        img: "dragon",
        text: "__agon",
        opt: ["cr", "dr", "pr", "br"],
        answer: "dr"
    },
    {
        img: "dress",
        text: "__ess",
        opt: ["cr", "dr", "pr", "br"],
        answer: "dr"
    }
];

const RB_FR = [
    {
        img: "frog",
        text: "__og",
        opt: ["br", "dr", "pr", "fr"],
        answer: "fr"
    },
    {
        img: "fruit",
        text: "__uit",
        opt: ["br", "dr", "pr", "fr"],
        answer: "fr"
    },
    {
        img: "friend",
        text: "__iend",
        opt: ["br", "dr", "pr", "fr"],
        answer: "fr"
    }
];

const RB_GR = [
    {
        img: "green",
        text: "__een",
        opt: ["cr", "dr", "gr", "br"],
        answer: "gr"
    },
    {
        img: "grapes",
        text: "__apes",
        opt: ["cr", "dr", "gr", "br"],
        answer: "gr"
    },
    {
        img: "grill",
        text: "__ill",
        opt: ["cr", "dr", "gr", "br"],
        answer: "gr"
    }
];

const RB_PR = [
    {
        img: "present",
        text: "__esent",
        opt: ["cr", "dr", "pr", "br"],
        answer: "pr"
    },
    {
        img: "pretzel",
        text: "__etzel",
        opt: ["cr", "dr", "pr", "br"],
        answer: "pr"
    },
    {
        img: "princess",
        text: "__incess",
        opt: ["cr", "dr", "pr", "br"],
        answer: "pr"
    }
];

const RB_TR = [
    {
        img: "tree",
        text: "__ee",
        opt: ["cr", "dr", "pr", "tr"],
        answer: "tr"
    },
    {
        img: "train",
        text: "__ain",
        opt: ["cr", "dr", "pr", "tr"],
        answer: "tr"
    },
    {
        img: "tractor",
        text: "__actor",
        opt: ["cr", "dr", "pr", "tr"],
        answer: "tr"
    },
    {
        img: "trophy",
        text: "__ophy",
        opt: ["cr", "dr", "pr", "tr"],
        answer: "tr"
    }
];

/*
S‑Blends
Examples: sc, sk, sm, sn, sp, st, sw, sl
Sample words: scale, skip, smell, snow, spot, stop, swim 
*/

const SB_SC = [
    {
        img: "scooter",
        text: "__ooter",
        opt: ["sc", "sk", "sp", "st"],
        answer: "sc"
    },
    {
        img: "scone",
        text: "__one",
        opt: ["sc", "sk", "sp", "st"],
        answer: "sc"
    },
    {
        img: "scarf",
        text: "__arf",
        opt: ["sc", "sk", "sp", "st"],
        answer: "sc"
    }
];

const SB_SK = [
    {
        img: "skate",
        text: "__ate",
        opt: ["sc", "sk", "sp", "st"],
        answer: "sk"
    },
    {
        img: "skip",
        text: "__ip",
        opt: ["sc", "sk", "sp", "st"],
        answer: "sk"
    },
    {
        img: "skirt",
        text: "__irt",
        opt: ["sc", "sk", "sp", "st"],
        answer: "sk"
    }
];

const SB_SM = [
    {
        img: "smile",
        text: "__ile",
        opt: ["sm", "sk", "sn", "st"],
        answer: "sm"
    },
    {
        img: "smoke",
        text: "__oke",
        opt: ["sm", "sk", "sn", "st"],
        answer: "sm"
    },
    {
        img: "smock",
        text: "__ock",
        opt: ["sm", "sk", "sn", "st"],
        answer: "sm"
    }
];

const SB_SN = [
    {
        img: "snow",
        text: "__ow",
        opt: ["sm", "sk", "sn", "st"],
        answer: "sn"
    },
    {
        img: "snail",
        text: "__ail",
        opt: ["sm", "sk", "sn", "st"],
        answer: "sn"
    },
    {
        img: "snack",
        text: "__ack",
        opt: ["sm", "sk", "sn", "st"],
        answer: "sn"
    }
];

const SB_SP = [
    {
        img: "spoil",
        text: "__oil",
        opt: ["sm", "sp", "sn", "sq"],
        answer: "sp"
    },
    {
        img: "spoon",
        text: "__oon",
        opt: ["sm", "sp", "sn", "sq"],
        answer: "sp"
    },
    {
        img: "spider",
        text: "__ider",
        opt: ["sm", "sp", "sn", "sq"],
        answer: "sp"
    }
];

const SB_ST = [
    {
        img: "star",
        text: "__ar",
        opt: ["sm", "sp", "st", "sq"],
        answer: "st"
    },
    {
        img: "statue",
        text: "__atue",
        opt: ["sm", "sp", "st", "sq"],
        answer: "st"
    },
    {
        img: "stick",
        text: "__ick",
        opt: ["sm", "sp", "st", "sq"],
        answer: "st"
    },
    {
        img: "whistle",
        text: "whi__le",
        opt: ["sm", "sp", "st", "sq"],
        answer: "st"
    }
];

const SB_SW = [
    {
        img: "sweater",
        text: "__eater",
        opt: ["sm", "sw", "sn", "sv"],
        answer: "sw"
    },
    {
        img: "swim",
        text: "__im",
        opt: ["sm", "sw", "sn", "sv"],
        answer: "sw"
    },
    {
        img: "sweet",
        text: "__eet",
        opt: ["sm", "sw", "sn", "sv"],
        answer: "sw"
    }
];

const SB_SL = [
    {
        img: "sloth",
        text: "__oth",
        opt: ["sl", "sw", "sn", "sv"],
        answer: "sl"
    },
    {
        img: "slug",
        text: "__ug",
        opt: ["sl", "sw", "sn", "sv"],
        answer: "sl"
    },
    {
        img: "slipper",
        text: "__ipper",
        opt: ["sl", "sw", "sn", "sv"],
        answer: "sl"
    },
    {
        img: "sled",
        text: "__ed",
        opt: ["sl", "sw", "sn", "sv"],
        answer: "sl"
    },
];

/*
T BLENDS
Examples: tw
Sample words: twig, twirl, twin 
Enchanted Learning
Enchanted Learning
*/

const TB_TW = [
    {
        img: "twelve",
        text: "__elve",
        opt: ["tw", "tr", "tv", "tb"],
        answer: "tw"
    },
    {
        img: "twenty",
        text: "__enty",
        opt: ["tw", "tr", "tv", "tb"],
        answer: "tw"
    },
    {
        img: "twig",
        text: "__ig",
        opt: ["tw", "tr", "tv", "tb"],
        answer: "tw"
    }
];



/*
Consonant Digraphs (Not Blends)
These create a single sound: ch, sh, th, ph, wh, wr, ck, gh.
*/

const CD_CH = [
    {
        img: "chair",
        text: "__air",
        opt: ["ch", "ph", "ck", "sh"],
        answer: "ch"
    },
    {
        img: "cheese",
        text: "__eese",
        opt: ["ch", "ph", "ck", "sh"],
        answer: "ch"
    },
    {
        img: "chicken",
        text: "__icken",
        opt: ["ch", "ph", "ck", "sh"],
        answer: "ch"
    },
    {
        img: "wrench",
        text: "wren__",
        opt: ["ch", "ph", "ck", "sh"],
        answer: "ch"
    },
    {
        img: "teacher",
        text: "tea__er",
        opt: ["ch", "ph", "ck", "sh"],
        answer: "ch"
    }
];

const CD_SH = [
    {
        img: "shirt",
        text: "__irt",
        opt: ["sh", "ch", "ph", "gh"],
        answer: "sh"
    },
    {
        img: "shout",
        text: "__out",
        opt: ["sh", "ch", "ph", "gh"],
        answer: "sh"
    },
    {
        img: "ship",
        text: "__ip",
        opt: ["sh", "ch", "ph", "gh"],
        answer: "sh"
    },
    {
        img: "splash",
        text: "spla__",
        opt: ["sh", "ch", "ph", "gh"],
        answer: "sh"
    }
];

const CD_TH = [
    { 
        img: "earth",
        text: "ear__",
        opt: ["th", "sh", "ch", "gh"],
        answer: "th"
    },
    {
        img: "teeth",
        text: "tee__",
        opt: ["th", "sh", "ch", "gh"],
        answer: "th"
    },
    {
        img: "sloth",
        text: "slo__",
        opt: ["th", "sh", "ch", "gh"],
        answer: "th"
    },
    {
        img: "mouth",
        text: "mou__",
        opt: ["th", "sh", "ch", "gh"],
        answer: "th"
    },
    {
        img: "wreath",
        text: "wrea__",
        opt: ["th", "sh", "ch", "gh"],
        answer: "th"
    }
];

const CD_PH = [
    {
        img: "elephant",
        text: "ele__ant",
        opt: ["th", "ph", "ch", "gh"],
        answer: "ph"
    },
    {
        img: "dolphin",
        text: "dol__in",
        opt: ["th", "ph", "ch", "gh"],
        answer: "ph"
    },
    {
        img: "trophy",
        text: "tro__y",
        opt: ["th", "ph", "ch", "gh"],
        answer: "ph"
    }
];

const CD_WH = [
    {
        img: "whale",
        text: "__ale",
        opt: ["wh", "ph", "ch", "gh"],
        answer: "wh"
    },
    {
        img: "wheel",
        text: "__eel",
        opt: ["wh", "ph", "ch", "gh"],
        answer: "wh"
    },
    {
        img: "whistle",
        text: "__istle",
        opt: ["wh", "ph", "ch", "gh"],
        answer: "wh"
    }
];

const CD_WR = [ // add to others still TO DO
    {
        img: "wrench",
        text: "__ench",
        opt: ["wh", "wr", "ch", "gh"],
        answer: "wr"
    },
    {
        img: "write",
        text: "__ite",
        opt: ["wh", "wr", "ch", "gh"],
        answer: "wr"
    },
    {
        img: "wreath",
        text: "__eath",
        opt: ["wh", "wr", "ch", "gh"],
        answer: "wr"
    }
];

const CD_CK = [
    {
        img: "stick",
        text: "sti__",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "ck"
    },
    {
        img: "chicken",
        text: "chi__en",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "ck"
    },
    {
        img: "snack",
        text: "sna__",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "ck"
    },
    {
        img: "smock",
        text: "smo__",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "ck"
    },
    {
        img: "black",
        text: "bla__",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "ck"
    },
    {
        img: "block",
        text: "blo__",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "ck"
    }
];

const CD_GH = [
    {
        img: "laugh",
        text: "lau__",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "gh"
    },
    {
        img: "ghost",
        text: "__ost",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "gh"
    },
    {
        img: "night",
        text: "ni__t",
        opt: ["ck", "ch", "gh", "wh"],
        answer: "gh"
    }
];


/*
three letter combo
thr, shr, scr, str, spl, spr
*/

const TL_THR = [
    {
        img: "throw",
        text: "___ow",
        opt: ["thr", "str", "shr", "spl"],
        answer: "thr"
    },
    {
        img: "thread",
        text: "___ead",
        opt: ["thr", "str", "shr", "spl"],
        answer: "thr"
    },
    {
        img: "three",
        text: "___ee",
        opt: ["thr", "str", "shr", "spl"],
        answer: "thr"
    }
];

const TL_SHR = [
    {
        img: "shrine",
        text: "___ine",
        opt: ["thr", "str", "shr", "spl"],
        answer: "shr"
    },
    {
        img: "shrimp",
        text: "___imp",
        opt: ["thr", "str", "shr", "spl"],
        answer: "shr"
    },
    {
        img: "shrug",
        text: "___ug",
        opt: ["thr", "str", "shr", "spl"],
        answer: "shr"
    }
];

const TL_SPR = [
    {
        img: "sprout",
        text: "___out",
        opt: ["spr", "str", "shr", "spl"],
        answer: "spr"
    },
    {
        img: "spring",
        text: "___ing",
        opt: ["spr", "str", "shr", "spl"],
        answer: "spr"
    },
    {
        img: "sprinkles",
        text: "___inkles",
        opt: ["spr", "str", "shr", "spl"],
        answer: "spr"
    }
];

const TL_SPL = [
    {
        img: "splash",
        text: "___ash",
        opt: ["spr", "str", "shr", "spl"],
        answer: "spl"
    },
    {
        img: "splat",
        text: "___at",
        opt: ["spr", "str", "shr", "spl"],
        answer: "spl"
    },
    {
        img: "split",
        text: "___it",
        opt: ["spr", "str", "shr", "spl"],
        answer: "spl"
    }
];

const TL_STR = [
    {
        img: "strawberry",
        text: "___awberry",
        opt: ["spr", "str", "shr", "spl"],
        answer: "str"
    },
    {
        img: "string",
        text: "___ing",
        opt: ["spr", "str", "shr", "spl"],
        answer: "str"
    },
    {
        img: "straw",
        text: "___aw",
        opt: ["spr", "str", "shr", "spl"],
        answer: "str"
    }
];

const TL_SCR = [
    {
        img: "scrub",
        text: "___ub",
        opt: ["spr", "scr", "shr", "spl"],
        answer: "scr"
    },
    {
        img: "screen",
        text: "___een",
        opt: ["spr", "scr", "shr", "spl"],
        answer: "scr"
    },
    {
        img: "screw",
        text: "___ew",
        opt: ["spr", "scr", "shr", "spl"],
        answer: "scr"
    }
];

/*
other
*/
const ING = [
    {
        img: "king",
        text: "k___",
        opt: ["ing", "ong", "ung", "ang"],
        answer: "ing"
    },
    {
        img: "ring",
        text: "r___",
        opt: ["ing", "ong", "ung", "ang"],
        answer: "ing"
    },
    {
        img: "spring",
        text: "spr___",
        opt: ["ing", "ong", "ung", "ang"],
        answer: "ing"
    }
]

/*
template

{
    img: "",
    text: "",
    opt: ["", "", ""],
    answer: ""
}

*/

// names of types
const TYPES = [
    "BASIC", "AI", "EE", "EA", "OA", "OO", "UI", "IE", "UE",
    "OI", "OY", "OU", "OW", "AR", "ER", "IR", "BOSSY E",
    "L BLEND BL", "L BLEND CL", "L BLEND FL", "L BLEND GL", "L BLEND PL", "L BLEND SL",
    "R BLEND BR", "R BLEND CR", "R BLEND DR", "R BLEND FR", "R BLEND GR", "R BLEND TR", "R BLEND PR",
    "S BLEND SC", "S BLEND SK", "S BLEND SM", "S BLEND SN", "S BLEND SP", "S BLEND ST", "S BLEND SW", "S BLEND SL",
    "T BLEND TW",
    "Consonant Digraphs CH", "Consonant Digraphs SH","Consonant Digraphs TH","Consonant Digraphs PH",
    "Consonant Digraphs WH", "Consonant Digraphs WR", "Consonant Digraphs CK", "Consonant Digraphs GH",
    "Three Letter THR", "Three Letter SHR", "Three Letter SPR", "Three Letter SPL", "Three Letter STR", "Three Letter SCR", "ING"
]

// list of pheonics to itterate through
const LIST = [
    BASIC, VC_AI, VC_EE, VC_EA, VC_OA, VC_OO, VC_UI, VC_IE, VC_UE,
    VC_OI, VC_OY, VC_OU, VC_OW, RC_AR, RC_ER, RC_IR,
    BOSSY_E, LB_BL, LB_CL, LB_FL, LB_GL, LB_PL, LB_SL,
    RB_BR, RB_CR, RB_DR, RB_FR, RB_GR, RB_TR, RB_PR,
    SB_SC, SB_SK, SB_SM, SB_SN, SB_SP, SB_ST, SB_SW, SB_SL, TB_TW,
    CD_CH, CD_SH, CD_TH, CD_PH, CD_WH, CD_WR, CD_CK, CD_GH, 
    TL_THR, TL_SHR, TL_SPR, TL_SPL, TL_STR, TL_SCR,
    ING
]

const getAll = () => {
    let output = [];

    LIST.forEach(obj => {
        output = output.concat(obj);
    });

    return output;
}

const getSelect = (list) => {
    let output = [];

    LIST.forEach((obj, index) => {
        if (list[index] == true) {
            output = output.concat(obj);
        }
    });

    return output;
}