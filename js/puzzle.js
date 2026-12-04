const BASIC = [
    {
        img: "apple",
        text: "_pple",
        opt: ["a", "o", "u"],
        answer: "a"
    },
    {
        img: "bus",
        text: "_us",
        opt: ["b", "d", "t"],
        answer: "b"
    },
    {
        img: "cat",
        text: "_at",
        opt: ["c", "k", "e"],
        answer: "c"
    },
    {
        img: "dog",
        text: "_og",
        opt: ["d", "b", "g"],
        answer: "d"
    },
    {
        img: "elephant",
        text: "_lephant",
        opt: ["e", "a", "i"],
        answer: "e"
    },
    {
        img: "frog",
        text: "_rog",
        opt: ["f", "h", "r"],
        answer: "f"
    },
    {
        img: "goat",
        text: "_oat",
        opt: ["f", "g", "b"],
        answer: "g"
    },
    {
        img: "house",
        text: "_ouse",
        opt: ["h", "f", "l"],
        answer: "h"
    },
    {
        img: "iguana",
        text: "_guana",
        opt: ["i", "a", "e"],
        answer: "i"
    },
    {
        img: "jet",
        text: "_et",
        opt: ["j", "g", "b"],
        answer: "j"
    },
    {
        img: "kangaroo",
        text: "_angaroo",
        opt: ["k", "c", "g"],
        answer: "k"
    },
    {
        img: "lemon",
        text: "_emon",
        opt: ["r", "l", "h"],
        answer: "l"
    },
    {
        img: "monkey",
        text: "_onkey",
        opt: ["n", "m", "r"],
        answer: "m"
    },
    {
        img: "net",
        text: "_et",
        opt: ["n", "m", "r"],
        answer: "n"
    },
    {
        img: "octopus",
        text: "_ctopus",
        opt: ["o", "a", "u"],
        answer: "o"
    },
    {
        img: "penguin",
        text: "_enguin",
        opt: ["p", "q", "b"],
        answer: "p"
    },
    {
        img: "queen",
        text: "_ueen",
        opt: ["q", "c", "k"],
        answer: "q"
    },
    {
        img: "rabbit",
        text: "_abbit",
        opt: ["l", "r", "t"],
        answer: "r"
    },
    {
        img: "sun",
        text: "_un",
        opt: ["s", "z", "q"],
        answer: "s"
    },
    {
        img: "tent",
        text: "_ent",
        opt: ["d", "t", "b"],
        answer: "t"
    },
    {
        img: "umbrella",
        text: "_mbrella",
        opt: ["a", "u", "o"],
        answer: "u"
    },
    {
        img: "violin",
        text: "_iolin",
        opt: ["v", "b", "g"],
        answer: "v"
    },
    {
        img: "wing",
        text: "_ing",
        opt: ["w", "v", "b"],
        answer: "w"
    },
    {
        img: "x_fox",
        text: "fo_",
        opt: ["x", "b", "v"],
        answer: "x"
    },

    {
        img: "yak",
        text: "_ak",
        opt: ["y", "u", "w"],
        answer: "y"
    },
    {
        img: "zebra",
        text: "_ebra",
        opt: ["z", "s", "v"],
        answer: "z"
    }, // vowel combinations
]

// Vowel Digraphs
/*
Vowel Digraphs
ai - train
ea - bread
oa - gaot
ee - tree
oo - moon
*/
const VC_AI = [
    {
        img: "train",
        text: "tr__n",
        opt: ["ai", "ea", "ee"],
        answer: "ai"
    },
    {
        img: "chair",
        text: "ch__r",
        opt: ["ea", "ai", "oa"],
        answer: "ai"
    },
    {
        img: "brain",
        text: "br__n",
        opt: ["oo", "ee", "ai"],
        answer: "ai"
    }
];

const VC_EE = [
    {
        img: "tree",
        text: "tr__",
        opt: ["ee", "ea", "ai"],
        answer: "ee"
    },
    {
        img: "queen",
        text: "qu__n",
        opt: ["ee", "ea", "oo"],
        answer: "ee"
    },
    {
        img: "green",
        text: "gr__n",
        opt: ["ee", "ea", "oa"],
        answer: "ee"
    }
];

const VC_EA = [
    {
        img: "bread",
        text: "br__d",
        opt: ["ea", "ee", "ai"],
        answer: "ea"
    },
    {
        img: "sweater",
        text: "sw__ter",
        opt: ["ea", "ee", "oa"],
        answer: "ea"
    },
    {
        img: "teacher",
        text: "t__cher",
        opt: ["ea", "ee", "oa"],
        answer: "ea"
    }
];

const VC_OA = [
    {
        img: "goat",
        text: "g__t",
        opt: ["oa", "oo", "ea"],
        answer: "oa"
    },
    {
        img: "boat",
        text: "b__t",
        opt: ["oa", "oo", "ea"],
        answer: "oa"
    },
    {
        img: "coat",
        text: "c__t",
        opt: ["oa", "oo", "ea"],
        answer: "oa"
    }
];

const VC_OO = [
    {
        img: "moon",
        text: "m__n",
        opt: ["oo", "oa", "oi"],
        answer: "oo"
    },
    {
        img: "spoon",
        text: "sp__n",
        opt: ["oo", "oa", "ee"],
        answer: "oo"
    },
    {
        img: "broom",
        text: "br__m",
        opt: ["oo", "ea", "ao"],
        answer: "oo"
    }
];


/*
DIPTHONGS 

oi - coin
oy - boy

ou - loud
ow - cow / snow
*/
const VC_OI = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const VC_OY = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const VC_OU = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const VC_OW = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

/*
R CONTROLLED
r controlled 
ar - car
er - her
ir - bird
*/

const RC_AR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RC_ER = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RC_IR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

/*
SILENT E
a_e - cake / kite / home
*/
const BOSSY_E = [
    {
        img: "game",
        text: "g_m_",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "blame",
        text: "bl_m_",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "tame",
        text: "t_m_",
        opt: ["", "", ""],
        answer: ""
    }
];

/*
L‑Blends
Examples: bl, cl, fl, gl, pl, sl
Sample words: black, clap, flip, glad, play, sleep 
Enchanted Learning
Enchanted Learning
*/

const LB_BL = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];
const LB_CL = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
]; 
const LB_FL = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
]; 
const LB_GL = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
]; 
const LB_PL = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
]; 
const LB_SL = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

/*
R‑Blends
Examples: br, cr, dr, fr, gr, pr, tr
Sample words: brag, crab, drop, frog, grin, pride, tree 
Enchanted Learning
Enchanted Learning
*/

const RB_BR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RB_CR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RB_DR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RB_FR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RB_GR = [
    {
        img: "green",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RB_PR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const RB_TR = [
    {
        img: "tree",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

/*
S‑Blends
Examples: sc, sk, sm, sn, sp, st, sw
Sample words: scale, skip, smell, snow, spot, stop, swim 
Enchanted Learning
Enchanted Learning
*/

const SB_SC = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const SB_SK = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const SB_SM = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const SB_SN = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const SB_SP = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const SB_ST = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const SB_SW = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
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
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

/*
three letter combo
thr, shr, scr, str, spl, spr
*/

const TL_THR = [
    {
        img: "throw",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const TL_SHR = [
    {
        img: "shrink",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "shrug",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const TR_SPR = [
    {
        img: "sprout",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "spring",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const TR_SPL = [
    {
        img: "splat",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const TR_STR = [
    {
        img: "stretch",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "string",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const TR_SCR = [
    {
        img: "scrub",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];


/*
Consonant Digraphs (Not Blends)
These create a single sound: ch, sh, th, ph, wh, wr, ck, gh.
*/

const CD_CH = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_SH = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_TH = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_PH = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_WH = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_WR = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_CK = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];

const CD_GH = [
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    },
    {
        img: "",
        text: "",
        opt: ["", "", ""],
        answer: ""
    }
];


/*
template

{
    img: "",
    text: "",
    opt: ["", "", ""],
    answer: ""
}

*/