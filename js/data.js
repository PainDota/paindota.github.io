// Video URL
const vidURL = 'https://www.youtube.com/embed/wpXiWehN_E0?si=xa_UggrgFu0skDKQ';

// Form URLs
const IMMORTAL_FORM_URL =
    'https://docs.google.com/forms/d/e/1FAIpQLSd5FBovMV2JSvDNEII7j1rMH2Z4pN8OT4HbQAzdpRT6BO78_g/viewform?usp=pp_url&entry.1913976198=';
const TENK_FORM_URL =
    'https://docs.google.com/forms/d/e/1FAIpQLSePPS_DAD5CJIrfKxLAQBRO86UrmACzB9vtonxmGBYt5wBlBw/viewform?usp=pp_url&entry.2052071461=';

// Change to your actual page path
const EXCLUSIVES = '../html/coaching.html';

// Page state (changed by other scripts, do not edit)
let currentMMR = null;
let mutatedImmortalPackage = null;
let mutatedTenKPackage = null;

// Site stats
const statsValues = {
    mmr: '8K',
    students: '600+',
    coachingHrs: '3000+',
    views: '4M+',
};

// Alert banner
const alertConfig = {
    alert: {
        title: 'Black Friday Immortal Package DEAL!',
        message: 'Only 1 Slot Available!',
        visible: false,
        theme: 'alert-primary',
        // Other themes
        // alert-primary
        // alert-secondary
        // alert-success
        // alert-danger
        // alert-warning
        // alert-info
        // alert-light
        // alert-dark
    },
};

// Coaching packages
// Tags any package can use: priceOff, installmentPlan, upfrontPayment, lastSlot, newPlan
// For discount: discount = 500

const entryPackage = {
    tag: 'Value Pack',
    price: '$320',
    features: ['4x 1 Hour Sessions', 'Discord Messaging', 'Patch + Meta Explanation'],
    buttonLabel: 'Avail Entry',
    installmentPlan: false,
    upfrontPayment: false,
    lastSlot: false,
    newPlan: false,
};

const basicPackage = {
    tag: 'Best For Starting Out',
    price: '$480',
    discountedPrice: '$420',
    priceOff: '$60',
    features: [
        { text: '6x 1 Hour Sessions', href: EXCLUSIVES + '' },
        { text: 'Discord Messaging', href: EXCLUSIVES + '#discord-messaging' },
        { text: 'Patch + Meta Explanation', href: EXCLUSIVES + '#patch-meta-explanation' },
        { text: '1x Recorded Replay Review', href: EXCLUSIVES + '#replay-guide' },
    ],
    buttonLabel: 'Avail Basic',
    installmentPlan: false,
    upfrontPayment: false,
    lastSlot: false,
    newPlan: false,
};

const proPackage = {
    tag: 'Value Pack',
    price: '$750',
    discountedPrice: '$600',
    priceOff: '$150',
    features: [
        { text: '10x 1 Hour Sessions', href: EXCLUSIVES + '' },
        { text: 'Discord Messaging', href: EXCLUSIVES + '#discord-messaging' },
        { text: 'Patch + Meta Explanation', href: EXCLUSIVES + '#patch-meta-explanation' },
        { text: '1x Recorded Replay Review', href: EXCLUSIVES + '#replay-guide' },
        { text: '1x Match-up Guide', href: EXCLUSIVES + '#matchup-guide' },
        { text: '1x Analysis Tutorial', href: EXCLUSIVES + '#analysis-tutorial' },
    ],
    buttonLabel: 'Avail Pro',
    installmentPlan: false,
    upfrontPayment: false,
    lastSlot: false,
    newPlan: false,
};

const immortalPackage = {
    tag: 'Most Popular',
    price: '$2800',
    discountedPrice: '$1800',
    priceOff: '$1000',
    features: [
        { text: 'Unlimited 1 Hour Sessions', href: EXCLUSIVES + '' },
        { text: 'Immortal Guarantee', href: EXCLUSIVES + '#leaderboard-guarantee' },
        { text: '1x Analysis Tutorial', href: EXCLUSIVES + '#analysis-tutorial' },
        { text: '5x Pro Player Analysis Sessions', href: EXCLUSIVES + '#pro-player-analysis' },
        { text: 'Personal Progress Checkup', href: EXCLUSIVES + '#personal-progress-checkup' },
        { text: '3x Recorded Replay Reviews', href: EXCLUSIVES + '#replay-guide' },
    ],
    buttonLabel: 'Enter MMR to Unlock',
    installmentPlan: true,
    upfrontPayment: true,
    lastSlot: true,
    newPlan: false,
};

const tenKPackage = {
    tag: 'Unlimited Coaching until Leaderboards',
    price: '$5300',
    discountedPrice: '$4000',
    priceOff: '$1300',
    features: [
        { text: 'Unlimited 1 Hour Sessions', href: EXCLUSIVES + '' },
        { text: 'Leaderboard Guarantee', href: EXCLUSIVES + '#leaderboard-guarantee' },
        { text: '1x Analysis Tutorial', href: EXCLUSIVES + '#analysis-tutorial' },
        { text: '5x Pro Player Analysis Sessions', href: EXCLUSIVES + '#pro-player-analysis' },
        { text: 'Personal Progress Checkup', href: EXCLUSIVES + '#personal-progress-checkup' },
        { text: '3x Recorded Replay Reviews', href: EXCLUSIVES + '#replay-guide' },
    ],
    buttonLabel: 'Enter MMR to Unlock',
    installmentPlan: true,
    upfrontPayment: true,
    lastSlot: true,
    newPlan: false,
};

// const plusPackage = {
//     price: '$5000',
//     features: [
//         'Immortal in 6 Months or Full Refund',
//         'Unlimited 1 Hour Sessions',
//         '3x VOD Reviews', '1x Analysis Tutorial',
//         '5x Pro Player Analysis Sessions', 'Personal Progress Checkup'
//     ],
//     buttonLabel: 'Avail Immortal Plus',
//     tag: 'Guaranteed Immortal in 6 Months',
//     installmentPlan: true,
//     requirements: [
//         'Minimum MMR: 3000',
//         'At least 30 Games Per Week',
//         'Commitment to One Main Role',
//         "Fully trust and adhere to the coach's guidance"
//     ],
//     upfrontPayment: true
// };

const monthlyPackage = {
    tag: 'Single Sessions',
    title: 'Entry',
    price: '$100',
    billingPeriod: '/ month',
    features: [
        { text: '1 On-Call Replay Analysis Session' },
        { text: '1 Recorded Replay Review' },
        { text: 'Personalized Improvement Document' },
        { text: 'Cancel anytime · No long-term commitment' },
    ],
    footnote: 'One live session and one recorded review per billing month. No rollover of unused sessions.',
    buttonLabel: 'Avail Monthly',
    installmentPlan: false,
    upfrontPayment: false,
    lastSlot: false,
    newPlan: true,
};

const improvementCampPackage = {
    tag: 'Group Coaching',
    title: 'Dota 2 Improvement Camp',
    price: '$65',
    billingPeriod: '/ month',
    features: [
        { text: '24 Live Group Replay Review Classes/month' },
        { text: 'Access to 3 high-MMR coaches (13K-15K MMR)' },
        { text: 'Personalized Improvement Tracking & Coaching Document' },
        { text: 'Private Discord community' },
        { text: 'Full Class Recordings & Learning Resources' },
        { text: "Money-Back Guarantee if you don't improve!" },
    ],
    buttonLabel: 'Join Camp',
    installmentPlan: false,
    upfrontPayment: false,
    lastSlot: false,
    newPlan: false,
};

const miniPackage = {
    tag: '30 Minute 1 ON 1 Session',
    basicPrice: '$40',
    basicFeatures: ['1x 30 Minute Session'],
    proPrice: '$140',
    proFeatures: ['4x 30 Minute Sessions'],
    buttonLabel: 'Avail Basic/Pro',
    installmentPlan: false,
    upfrontPayment: false,
    lastSlot: false,
    newPlan: false,
};

// Package comparison table
const comparisonData = {
    // Add Immortal Plus to header to make it show
    header: ['Feature', 'Basic', 'Pro', 'Immortal', 'Beyond Immortal'],
    rows: [
        {
            feature: '# Lessons (1hr Sessions)',
            // "Entry": "4",
            Basic: '6',
            Pro: '10',
            Immortal: 'Unlimited till Immortal',
            'Beyond Immortal': 'Unlimited till 10K',
        },
        {
            feature: 'Discord Messaging',
            // "Entry": "✔",
            Basic: '✔',
            Pro: '✔',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Patch + Meta Explanation',
            // "Entry": "✔",
            Basic: '✔',
            Pro: '✔',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'VOD Review',
            // "Entry": "✘",
            Basic: '✔',
            Pro: '✔',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Match-up Guide',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✔',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Analysis Tutorial',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✔',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Pro Player Analysis Sessions',
            // "Entry": "0",
            Basic: '0',
            Pro: '0',
            Immortal: '5',
            'Beyond Immortal': '5',
        },
        {
            feature: 'Personal Progress Checkup',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✘',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Immortal Guarantee',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✘',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: '10K MMR Guarantee',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✘',
            Immortal: '✘',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Installment Plans',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✘',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        {
            feature: 'Upfront Payment Discount -$300 Applied',
            // "Entry": "✘",
            Basic: '✘',
            Pro: '✘',
            Immortal: '✔',
            'Beyond Immortal': '✔',
        },
        //   {
        //     "feature": "Refund",
        //     "Entry": "✘",
        //     "Basic": "✘",
        //     "Pro": "✘",
        //     "Immortal": "✘",
        //     "Immortal Plus":"✔"
        //   }
    ],
};

// Training plans
const entryPlan = {
    price: '$200',
    features: ['Comprehensive Player Analysis', 'Personalized Practice Plan', 'Discord Messaging'],
    buttonLabel: 'Avail Entry',
    tag: 'Best for Starting Out',
};

const basicPlan = {
    price: '$300',
    features: [
        'Comprehensive Player Analysis',
        'Personalized Practice Plan',
        'Discord Messaging',
        'Extended Practice Plan',
    ],
    buttonLabel: 'Avail Basic',
    tag: 'Value Pack',
};

const proPlan = {
    price: '$1000',
    features: [
        'Comprehensive Player Analysis',
        'Personalized Practice Plan',
        'Discord Messaging',
        'Extended Practice Plan',
        'The Immortal Guarantee',
    ],
    buttonLabel: 'Avail Pro',
    tag: 'Most Popular',
};

// FAQ
const accordionData = [
    {
        id: 'collapseOne',
        title: 'What is the Immortal Package?',
        content:
            'Immortal Package offers an unlimited amount of coaching sessions till you reach Immortal Rank. With a one-time investment, you will reach Immortal Rank.',
    },
    {
        id: 'collapseTwo',
        title: 'What is the Beyond Immortal Package?',
        content:
            'The Beyond Immortal Package offers an unlimited amount of coaching sessions till you reach EU Leaderboards, approximately around 6900 MMR.',
    },
    {
        id: 'collapseThree',
        title: 'What is the difference between a session and recorded replay review?',
        content:
            'A session is a live replay review conducted on a call with your coach, allowing you to ask questions and receive feedback in real time. A recorded replay review is conducted off-call. Your coach independently analyzes your gameplay, records a detailed breakdown of your mistakes and areas for improvement, and sends it to you.',
    },
    {
        id: 'collapseFour',
        title: 'How do I sign up for coaching sessions?',
        content:
            'Click on the "Avail" button for your desired package, and you will be redirected to Discord, where you can directly message me to reserve your slot.',
    },
    {
        id: 'collapseFive',
        title: 'Do you offer Installment Plans?',
        content:
            'Yes, installment plans are available exclusively for the Immortal and Beyond Immortal Package. For more details, Click on Avail Immortal/Beyond Immortal and refer to the form provided.',
    },
    {
        id: 'collapseSix',
        title: 'Which payment methods are accepted?',
        content:
            'Payment Methods used are PayPal, Card, Crypto and Bank Transfer (ACH/Wire/USD/GBP/EURO) as of now. If these options don’t work for you, please discuss alternatives with me through Discord.',
    },
    {
        id: 'collapseSeven',
        title: 'Can I switch to a different coaching package after signing up?',
        content:
            'The availability of upgrading depends on your current package, the number of sessions utilized, and slot availability in the package you wish to upgrade to.',
    },
    {
        id: 'collapseEight',
        title: 'What happens if I need to reschedule a session?',
        content:
            "While I don’t have an issue with rescheduling, it can only be accommodated once. Subsequent rescheduling will result in the loss of a session. This policy is in place to ensure that neither party\'s time is wasted.",
    },
    {
        id: 'collapseNine',
        title: 'How soon can I expect to see improvements in my gameplay?',
        content:
            'You should notice improvement almost instantly. Many of my students have experienced progress right after their first session.',
    },
    {
        id: 'collapseTen',
        title: 'Will I receive personalized feedback on my performance?',
        content:
            "Yes, every player is different, and my coaching style is tailored to accommodate everyone's unique needs and preferences.",
    },
    {
        id: 'collapseEleven',
        title: 'Is there an expiry date on the Coaching Packages?',
        content:
            'No, there is no expiry date. You can use the sessions from your Coaching Package at your own pace, with no time restrictions.',
    },
];

// Testimonials
const testimonials = [
    {
        img: 'images/badges/ranks/immortal.svg',
        title: 'mantazer',
        subtitle: '3800 to 5640 mmr',
        description:
            "I'll keep this short and sweet. I hit Immortal yesterday. I climbed all the way up from Ancient 1 and gained 1500+ MMR in just under 350 total games, and I really enjoyed the journey along the way. If you're serious about improvement, I would highly consider getting coaching from Pain. He'll teach you the things you actually need to do in order to climb. I finally feel like I understand how Dota should be played. Thank you Pain.",
    },
    {
        img: 'images/badges/ranks/immortal.svg',
        title: 'nightcrawler8110',
        subtitle: '3850 to 5640 mmr',
        description:
            ' I started coaching with Pain- when I was Ancient 1 and it took about 4 months after that to reach Immortal. Having this coaching experience really improved my gameplay and changed the way I approach the game. He taught me a solid foundation for playing carry and actually understanding the game, not just copying builds or mindlessly farming. The principles he teaches have been useful in every bracket I played in. I originally found him through his YouTube videos and analysis and had a hunch he was probably the best coach out there. After working with him, that feeling made even more sense. His methods are very effective and actionable, and he’s extremely knowledgable about the game. You always leave sessions with clear things to work on instead of vague advice. Overall, easily the best decision I made for improving at Dota.',
    },
    {
        img: 'images/badges/ranks/immortal.svg',
        title: 'romel',
        subtitle: '4200 to 6100 mmr',
        description:
            "Pain is an articulate, knowledgeable player that knows how to give just the right amount of feedback so that it is not overwhelming but also provides the biggest impact on your winrate. In our session, he taught me the importance of patience and playing around item timings and to respect the enemy so as not to throw. One of the mistakes I was making was rushing into tier 2 tower pushes with fortification, causing me to throw leads I gained in the early to midlane game. This alone has had a positive effect on my winrate. Over the last ~2 weeks I've gone from 4200 to 4700 mmr (Ancient to Divine) and I'm still continuing to climb with an excellent winrate. UPDATE: 6100",
    },
    {
        img: 'images/badges/ranks/immortal.svg',
        title: 'PROTOSS',
        subtitle: '3500 to 5640 mmr',
        description:
            "            I just want to say thank you to Pain as he's one of the reasons why I reached Immortal! We have started since I was Legend IV or something, and we have been slowly making progress together by analyzing my games and seeing what works and what does not. If you are ever looking for a coach that can help you climb the ladder, Pain is your guy! Thanks!",
    },
    {
        img: 'images/badges/ranks/immortal.svg',
        title: 'MoranGuy',
        subtitle: '5000 to 5700',
        description:
            "Yesterday I hit Immortal rank playing Carry after switching roles and taking Pain's coaching sessions. I gained something around 500 MMR, which is significant after playing Offlane for years prior to that. Pain's advice allowed me to notice my own mistakes and taught me how to deal with them. I feel like in a couple hourly sessions with Pain you will gain more knowledge and insights about the game than in any other form of Dota-related content. So if you're serious about improving, this investment is really smart. Looking forward to what's next for me! ",
    },
    {
        img: 'images/badges/ranks/immortal.svg',
        title: 'Mouceen',
        subtitle: '5000 to 5640',
        description:
            "I first heard about pain on reddit, and thought to myself that i could try a dota coach, as he wasnt expensive at all compared to other options. I was around 5.1-5.0k before my first coaching session, and ever since Pain has been able to point out mistakes that i wouldnt catch myself rewatching the games. I can feel that I am better as a player knowing concepts i did not think about before, currently 5.3k while still climbing with around 60-70% win rate on carry.Best thing about pain is that he actively answers any of my little questions on discord about dota, which I doubt any of the 'bigger' coaches would do. UPDATE: 5640",
    },
    {
        img: 'images/badges/ranks/divine.svg',
        title: 'LUKE',
        subtitle: '3500 to 4620',
        description:
            '            Been working with Pain for several months now, climbed over 1000 mmr and finally hit divine today. The way he explains my mistakes is super motivating and I always wanna queue 10+ pubs after a coaching session with him.',
    },
    {
        img: 'images/badges/ranks/legend.svg',
        title: 'DOVAREME',
        subtitle: '1800 to 3000 mmr',
        description:
            "I've been playing dota since I started playing PC Games, I first calibrated as a herald when i started  playing ranked and battled my way all the way up to Archon over a few years however I got stuck. I took Pain on as a coach after watching one of his videos. You wouldn't think it but its simple shit that he says during coaching sessions like 'hit more creeps' that make you win games. DOTA's not complicated if you follow simple formulas to win is what I am learning during my coaching sessions. So if you want to level up and rank up I'd recommend Pain. I ranked up 4 times in about a month after taking him on as a coach if that gives you an idea of effectiveness. Only take on coaching sessions if you are coachable and willing to fix your bad habits and the MMR will come easily.",
    },
    {
        img: 'images/badges/ranks/ancient.svg',
        title: 'Key',
        subtitle: '1800 to 4000 mmr',
        description:
            "Went from Crusader 3 {September 19. 2023} to legend 3 {November 19, 2023} in the span of weeks. Took Private lessons and group sessions all together. Had to slow down private lessons cause I wasn't improving much and we kept going over the same mistakes, I wanted to take time to improve what I learned and was hard stuck archon 5 until everything clicked, now I'm back to improving again. I would recommend pain if you're wanting to improve. Take you're time and let things set in before ordering again. 10/10 would recommend. I'll leave updates every time I move up a rank. UPDATE: I have reached Ancient",
    },
    {
        img: 'images/badges/ranks/ancient.svg',
        title: 'bigupcryptic',
        subtitle: '3500 to 4200',
        description:
            '            Only had 2 sessions with @Pain- so far and already gained 700 plus mmr in just half a month. Very insightful coach, makes it very clear how to win games. Would highly recommend 💯',
    },
    {
        img: 'images/badges/ranks/ancient.svg',
        title: 'Shlorky',
        subtitle: '2300 to 4220 mmr',
        description:
            "        I had recently hit a huge plateau after having some confidence shattering losses. I am mainly a position 1 player and my biggest issues in my matches were having no clue how to adapt to a hard lane matchup as well as not knowing how to play from behind. It felt like every time I played a new game I would end up throwing the lane somehow and having zero impact for the next 20-30 minutes.Our first session Pain pointed out a few mistakes I had been making in my matches as well as teaching me some fundamentals that I could abuse to win lanes that would otherwise be very difficult. At the end of our session he gave me a goal to have a good first 15-20 minutes in each pub from here on out.  At first it took some time to adjust to the things I was taught, but after a few games of practicing and memorizing the techniques we talked about I started to gain momentum and I haven't shown signs of stopping! After just ONE session with Pain I have gained over 500 mmr soloqueuing. I feel like right now I am playing the best Dota I have ever played and know that if I ever hit another wall I have a reliable coach to fall back on! I am looking forward to learning more about my favorite game in the near future.",
    },
    {
        img: 'images/badges/ranks/divine.svg',
        title: 'Comrade Poppinoff',
        subtitle: '2400 to 4620 mmr',
        description:
            "            I was hard stuck at legend for about 6 years. Since I've started coaching I climbed from a low of Archon 3 to Divine 1 in about 3 months and I'm easily playing the best dota of my life with no cheap cheese strats or single hero spamming. I had weekly replay sessions with Pain. He's very thoughtful and doesn't mind humouring me when I have a theory that is completely wrong. He'll test it out and convince me one way or another and win me round when most coaches will say 'no that's wrong do x'. He is an absolute beast at laning and doing some 1v1s with him really opened my eyes. I had a 75% lane winrate at Legend before coaching but he completely demolished me and taught me the importance of maintaining basics like Last hitting that everyone wants to ignore but are probably the most important thing. On top of that he's just a chilled guy, I like him and I hope he keeps doing well. His passion for dota is obvious as I see him online all the time watching replays and it's awesome talking to him about the meta and stuff. Hopefully I'll hit immortal one day soon and if I do he'll be a massive reason why. Cheers Pain, you're a good one!",
    },
    {
        img: 'images/badges/ranks/legend.svg',
        title: 'iisereb',
        subtitle: '1800 to 3540',
        description:
            'Pain is great. I was able to get from crusader 3 to legend 3 in a matter of months. It took me around 3-4 month and weekly coaching (aka replay analysis) with Pain. He points out my mistakes in my unsuccessful games and he points out the good things that I improved on. No micromanagement, just straight to the point and no bs. If you listen and apply, you will improve. He told me if you blame your team, then delete dota.  I listened. I deleted XD. But then came back, had another session with my boy Pain and got to legend 3. I maintain my winrate at around 70%, but dota is full of surprises, so I believe its very good. Last thing to say: I have been coached by other people and so far pain has been the best.',
    },
    {
        img: 'images/badges/ranks/ancient.svg',
        title: 'Pineapple Scuddleduck',
        subtitle: '2300 to 3900',
        description:
            "Recently, I hit ancient. I started getting coaching when I was low archon, maybe archon 2. Within 5 coaching sessions and 200 games I managed to make it through all of archon and all of legend. He does a really good job at simplifying and honing in on what you need to improve. If you're able to apply his advice in game you will get better. Hopefully I can make it to divine next.",
    },
];

// Roles: ["hard-support", "support", "carry", "midlane", "offlane"]
window.newTestimonials = [
    {
        pfp: '1.png',
        username: 'nightcrawler8110',
        roles: ['carry'],
        starting_mmr: 3850,
        starting_medal: 'ancient',
        ending_mmr: 5620,
        ending_medal: 'immortal',
        'current MMR': '5.6k',
        time_taken: '4 Months',
        review: 'I went from Ancient 1 to Immortal in about <b>4 months</b>. What changed for me was actually <b>understanding the game instead of autopiloting</b>. Every session gave me <b>clear things to fix</b>, and I could see it working in my games.',
        screenshot: '1.png',
    },
    {
        pfp: '11.png',
        username: 'jbakes17.',
        roles: ['carry', 'midlane', 'offlane'],
        starting_mmr: 3200,
        starting_medal: 'legend',
        ending_mmr: 5620,
        ending_medal: 'immortal',
        'current MMR': '5.6k',
        time_taken: '15 Months',
        review: "I went from Legend 3 to Immortal in <b>1.5 years</b>. Pain helped me improve my <b>laning, itemization, and macro decision-making</b>, especially understanding when it's safe to farm aggressively. His <b>direct coaching style and pro-player replay analysis</b> helped me make real progress.",
        screenshot: '11.png',
    },
    {
        pfp: '12.png',
        username: 'lamios.',
        roles: ['carry'],
        starting_mmr: 1950,
        starting_medal: 'crusader',
        ending_mmr: 4650,
        ending_medal: 'divine',
        'current MMR': '4650',
        time_taken: '8 Months',
        review: 'I climbed from <b>1950 to 4650 MMR</b> with an <b>80% winrate over the last month</b>. Pain helped me completely change how I approach farming, itemization, and teamfights, teaching me to <b>maximize my net worth and turn leads into wins</b>. He also helped me overcome tilt and develop a much better mindset towards improvement. What made the biggest difference was learning to <b>understand why I was losing instead of just blaming my teammates</b>.',
        screenshot: '12.png',
    },
    {
        pfp: '5.png',
        username: 'romelako',
        roles: ['midlane'],
        starting_mmr: 4200,
        starting_medal: 'ancient',
        ending_mmr: 6100,
        ending_medal: 'immortal',
        'current MMR': '6.1k',
        time_taken: '3 Months',
        review: 'I went from around <b>4200 to 4700 MMR</b> in 2 weeks after applying what I learned. Fixing things like <b>bad pushes and timing mistakes</b> made a huge difference. My <b>winrate improved almost immediately</b> after that. Overall got till 6k. ',
        screenshot: '5.png',
    },
    {
        pfp: '3.png',
        username: 'protossq',
        roles: ['carry'],
        starting_mmr: 3500,
        starting_medal: 'legend',
        ending_mmr: 5620,
        ending_medal: 'immortal',
        'current MMR': '5.6k',
        time_taken: '8 Months',
        review: 'I climbed from Legend to Immortal over time with coaching. We focused a lot on <b>my own replays</b> and fixing <b>real mistakes</b>. That structure made improving feel <b>way more consistent</b> for me.',
        screenshot: '3.png',
    },
    {
        pfp: '2.png',
        username: 'mantazer',
        roles: ['carry'],
        starting_mmr: 3850,
        starting_medal: 'ancient',
        ending_mmr: 5620,
        ending_medal: 'immortal',
        'current MMR': '5.6k',
        time_taken: '2.5 Months',
        review: 'I gained around <b>1500+ MMR</b> and hit Immortal in under <b>350 games</b>. It was very <b>straight to the point—no fluff</b>, just what actually works. I finally feel like I <b>understand how Dota is supposed to be played</b>.',
        screenshot: '2.png',
    },
    {
        pfp: '4.png',
        username: 'dovareme',
        roles: ['carry'],
        starting_mmr: 1800,
        starting_medal: 'crusader',
        ending_mmr: 3000,
        ending_medal: 'legend',
        'current MMR': '3k',
        time_taken: '4 Weeks',
        review: 'I was stuck for a long time, but <b>ranked up 4 times in about a month</b>. It was mostly fixing <b>simple things I didn’t even realize</b> I was doing wrong. Stuff like that sounds basic, but it <b>genuinely wins games</b>.',
        screenshot: '4.png',
    },
    {
        pfp: '6.png',
        username: '.thegruffalo',
        roles: ['midlane'],
        starting_mmr: 2800,
        starting_medal: 'archon',
        ending_mmr: 4700,
        ending_medal: 'divine',
        'current MMR': '4.7k',
        time_taken: '3 Months',
        review: 'I was stuck for years, then climbed from Archon to Divine in about <b>3 months</b>. The biggest change was how much my <b>fundamentals improved, especially laning</b>. I also liked that we actually <b>discussed ideas instead of just being told I’m wrong</b>.',
        screenshot: '6.png',
    },
    {
        pfp: '7.png',
        username: 'iisereb',
        roles: ['carry'],
        starting_mmr: 1800,
        starting_medal: 'crusader',
        ending_mmr: 3510,
        ending_medal: 'legend',
        'current MMR': '3.5k',
        time_taken: '3.5 Months',
        review: 'I climbed from Crusader 3 to Legend 3 in a few months with around <b>70% winrate</b>. Sessions were very <b>direct—what I did wrong and what I did right</b>. If you actually apply it in your games, you <b>improve fast</b>.',
        screenshot: '7.png',
    },
    {
        pfp: '8.png',
        username: 'pineapplescuddleduck',
        roles: ['midlane'],
        starting_mmr: 2600,
        starting_medal: 'archon',
        ending_mmr: 3900,
        ending_medal: 'ancient',
        'current MMR': '3.9k',
        time_taken: '2.5 Months',
        review: 'I went from low Archon to Ancient in about <b>200 games</b>. It only took a few sessions to see <b>what I was doing wrong</b>. Once I focused on those things, <b>everything started clicking</b>.',
        screenshot: '8.png',
    },
    {
        pfp: '9.png',
        username: 'bigupcryptic',
        roles: ['offlane', 'support'],
        starting_mmr: 3500,
        starting_medal: 'legend',
        ending_mmr: 4200,
        ending_medal: 'ancient',
        'current MMR': '4.2k',
        time_taken: '2 Weeks',
        review: 'Only had 2 sessions with Pain- so far and already gained 700 plus mmr in just half a month. Very insightful coach, makes it very clear how to win games. Would highly recommend 💯',
        screenshot: '9.png',
    },
    {
        pfp: '10.png',
        username: 'Key',
        roles: ['carry', 'offlane', 'support'],
        starting_mmr: 1800,
        starting_medal: 'crusader',
        ending_mmr: 3500,
        ending_medal: 'legend',
        'current MMR': '3.5k',
        time_taken: '3 Months',
        review: 'I climbed from Crusader 3 to Legend 3 in a couple of months. At one point I had to <b>slow down and actually apply what I learned</b>. Once it clicked, I started <b>improving again really quickly</b>.',
        screenshot: '10.png',
    },
];

// Success story images
const successStories = [
    '1.png', '2.png', '3.png', '4.png', '5.png', '6.png',
    '7.png', '8.png', '9.png', '10.png', '11.png', '12.png',
    '13.png', '14.png', '15.png', '16.png', '17.png', '18.png',
    '19.png', '20.png', '21.png', '22.png', '23.png',
];