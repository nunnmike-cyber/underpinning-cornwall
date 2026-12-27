import type { Faq } from "@/data/faqs";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  bestFor: string[];
  considerations: string[];
  process: string[];
  guideCost: string;
  faqs: Faq[];
};

export const SERVICES: Service[] = [
  {
    slug: "mass-concrete-underpinning",
    name: "Mass concrete underpinning",
    shortName: "Mass concrete",
    summary:
      "Traditional staged underpinning that extends existing foundations down to more stable ground using sequential concrete bays.",
    description:
      "Mass concrete underpinning is the traditional method used on many UK houses with relatively shallow foundations. The ground beside and beneath the existing foundation is excavated in short, alternating bays so the wall remains supported. Each bay is filled with concrete to the design depth, then the next bay is opened. In Cornwall it can suit accessible sites where competent bearing strata is not excessively deep, including some granite, killas or firm weathered ground. It is less suitable where the stable layer is deep, the ground is very soft alluvium, or mining voids make open excavation unsafe.",
    bestFor: [
      "Houses with shallow strip or trench-fill foundations",
      "Sites with reasonable external access for excavation",
      "Movement limited to a defined length of wall",
      "Ground where a competent bearing layer is reachable by staged excavation",
    ],
    considerations: [
      "Work is sequential, so programmes are often measured in weeks rather than days",
      "Excavation can affect drains, paths and neighbouring foundations",
      "Party Wall notices are commonly required on terraces and semis",
      "Temporary support and bay sequence must follow the engineer’s design",
    ],
    process: [
      "Diagnose the cause of movement and confirm that underpinning is appropriate",
      "Obtain structural design, Building Control approval and any Party Wall notices",
      "Excavate and concrete underpinning bays in the specified sequence",
      "Allow curing, pin or dry-pack to the existing foundation, then reinstate",
    ],
    guideCost:
      "UK guide rates for mass concrete underpinning are often around £1,500 per m² of treated foundation, within a wider residential guide range of about £6,000 to £21,000. These are not quotes.",
    faqs: [
      {
        question: "Is mass concrete underpinning still used?",
        answer:
          "Yes. It remains a common method where foundations are shallow, access is reasonable and stable ground is not too deep. A structural engineer decides whether it is suitable after inspecting the building and the ground.",
      },
      {
        question: "How long does mass concrete underpinning take?",
        answer:
          "A typical domestic scheme often takes several weeks because bays are opened and concreted in sequence. Access, weather, drain diversions and Party Wall constraints can extend the programme.",
      },
      {
        question: "Can mass concrete be used on clay soils in Cornwall?",
        answer:
          "Sometimes, if the design reaches ground that is stable enough for the loads. Soft alluvial clay in valley bottoms may need a deeper or piled solution instead. Ground investigation should confirm this.",
      },
    ],
  },
  {
    slug: "mini-piled-underpinning",
    name: "Mini-piled underpinning",
    shortName: "Mini-piled",
    summary:
      "Small-diameter piles that transfer building loads through weak, variable or mined ground to a deeper competent stratum.",
    description:
      "Mini-piled underpinning uses compact piling rigs to install steel or concrete piles beside or through existing foundations. Needles, pile caps or ground beams then connect the structure to the piles. In Cornwall this method is often considered where china-clay made ground, mining disturbance, deep alluvium or restricted access make traditional excavation difficult. Piles can be installed in tighter sites than large open pits, but the design still needs ground investigation, load calculations and Building Control approval.",
    bestFor: [
      "Variable or deep weak ground, including some mining and made-ground sites",
      "Restricted access where large excavation is impractical",
      "Heavier loads or where settlement must be limited",
      "Sites where the competent stratum is beyond practical mass-concrete depth",
    ],
    considerations: [
      "A piled design usually needs ground investigation and engineering calculations",
      "Vibration, noise and spoil still need managing on occupied sites",
      "Nearby services, cellars and mine shafts must be identified before drilling",
      "Guide costs are often higher per m² than mass concrete",
    ],
    process: [
      "Investigate ground conditions, including mining and made-ground risk where relevant",
      "Design pile layout, needles or beams, and obtain statutory approvals",
      "Install piles and connect them to the existing structure",
      "Test or verify as specified, then reinstate finishes and drainage",
    ],
    guideCost:
      "UK guide rates for piled underpinning often reach about £2,600 per m², and some Cornwall jobs sit toward the upper end of the £6,000 to £21,000 residential guide range. These figures are guides, not quotes.",
    faqs: [
      {
        question: "When is mini-piling preferred to mass concrete?",
        answer:
          "Mini-piling is often preferred where stable ground is deep, soils are variable, mining or made ground is present, or access limits open excavation. The engineer’s design, not a default method, should decide.",
      },
      {
        question: "Can mini piles be installed inside a house?",
        answer:
          "Sometimes, using compact rigs, if floors, headroom and finishes allow. Many schemes are designed from outside to reduce disruption. Access should be assessed on site.",
      },
      {
        question: "Do mini piles remove mining risk?",
        answer:
          "Piles can transfer load past weak or voided ground if they are designed to a competent stratum. They do not replace a mining search, shaft investigation or the need to understand local workings.",
      },
    ],
  },
  {
    slug: "resin-injection",
    name: "Resin injection and ground improvement",
    shortName: "Resin injection",
    summary:
      "Injection of expanding resin to fill voids or improve weak ground, used only where diagnosis shows it is appropriate.",
    description:
      "Resin injection introduces expanding resin into the ground through small-diameter holes. It can fill voids, compact some weak soils and, in selected cases, help re-level a lightly loaded structure. It is less disruptive than open excavation, which can appeal on occupied or constrained Cornish sites. It is not a universal substitute for underpinning. Structural movement caused by failed foundations, deep mining voids or inadequate bearing may still need a designed structural solution. Suitability depends on the cause of movement, the loads involved and the ground.",
    bestFor: [
      "Void filling beneath slabs or lightly loaded areas, after investigation",
      "Selected cases of weak near-surface ground",
      "Sites where reducing excavation and disruption is a priority",
      "Works specified by an engineer as ground improvement rather than deep underpinning",
    ],
    considerations: [
      "Not every subsidence case is suitable for resin",
      "Injection pressures and volumes must be controlled to avoid lifting damage",
      "Drains, services and neighbouring property still need protection",
      "Building Control may still be involved depending on the structural effect",
    ],
    process: [
      "Confirm the cause of movement and whether resin is an appropriate treatment",
      "Survey levels, drains and nearby structures",
      "Inject resin to the specified pattern and monitor movement",
      "Re-check levels, repair finishes and keep records for insurers or Building Control",
    ],
    guideCost:
      "UK guide rates for resin injection are often lower than traditional underpinning, commonly cited around £400 to £1,200 per m² depending on depth and volume. Suitability matters more than the headline rate. These are guides, not quotes.",
    faqs: [
      {
        question: "Is resin injection the same as underpinning?",
        answer:
          "No. Underpinning extends or replaces the foundation’s support. Resin injection is a ground-improvement or void-filling technique. An engineer should say which, if either, is appropriate.",
      },
      {
        question: "Can resin fix mining subsidence?",
        answer:
          "Resin may fill some voids, but historic mine workings can be deep, irregular and water-filled. Many mining-related cases need investigation and a structural or grouting design beyond a simple resin treatment.",
      },
      {
        question: "Will resin injection crack my finishes?",
        answer:
          "Controlled injection aims to avoid damage, but lifting forces can affect brittle finishes if not monitored. The contractor should set hold points and stop criteria agreed with the designer.",
      },
    ],
  },
  {
    slug: "beam-and-base-underpinning",
    name: "Beam and base underpinning",
    shortName: "Beam and base",
    summary:
      "Reinforced concrete beams that collect wall loads and transfer them onto new bases or piles at designed positions.",
    description:
      "Beam and base underpinning installs reinforced concrete beams beneath or beside existing walls, spanning onto mass concrete bases, pads or piles. It is useful where continuous excavation is undesirable, loads are uneven, or new supports must be placed at intervals. In Cornwall it can be specified for heavier masonry, altered openings, or sites where isolated bases can reach better ground. The beam, reinforcement and bearing details must be engineered; this is not a DIY repair.",
    bestFor: [
      "Walls that need load spread onto discrete bases or piles",
      "Heavier masonry or altered structures",
      "Sites where continuous mass concrete bays are impractical",
      "Schemes combined with mini piles on variable ground",
    ],
    considerations: [
      "Temporary works and needle positions must protect the wall during installation",
      "Reinforcement, cover and concrete specification follow the design",
      "Drainage and neighbouring foundations still constrain excavation",
      "Guide costs often sit between mass concrete and fully piled schemes",
    ],
    process: [
      "Engineer the beam, base or pile layout from survey and ground information",
      "Agree Building Control and Party Wall requirements",
      "Install temporary support, construct bases or piles, then cast the beam",
      "Transfer load in the specified sequence and reinstate",
    ],
    guideCost:
      "UK guide rates for beam and base underpinning are often around £2,000 per m², within the wider residential guide range. Final cost depends on span, depth, access and whether piles are also required.",
    faqs: [
      {
        question: "How is beam and base different from mass concrete?",
        answer:
          "Mass concrete underpins in continuous bays. Beam and base collects load on a reinforced beam and transfers it to bases or piles at intervals. The engineer chooses the system from loads and ground.",
      },
      {
        question: "Can beam and base be used on a party wall?",
        answer:
          "Yes, if designed and notified correctly. Underpinning a party wall is work under the Party Wall etc. Act 1996 and usually needs notice, drawings and possibly an award.",
      },
      {
        question: "Does beam and base need piles?",
        answer:
          "Not always. Bases can bear on competent ground where it is reachable. On deep or weak ground the bases are often replaced or supplemented by piles.",
      },
    ],
  },
  {
    slug: "subsidence-repair",
    name: "Subsidence investigation and repair",
    shortName: "Subsidence repair",
    summary:
      "Diagnosis first: identify why the building is moving, then specify drainage, vegetation, monitoring or underpinning as needed.",
    description:
      "Subsidence repair starts with cause, not with a default underpinning method. In Cornwall, movement can follow leaking drains, tree-related clay shrinkage, soft alluvium, coastal made ground, slope creep, or historic mining. Some cases stabilise after drainage repair or vegetation management. Others need monitoring, local masonry repair, or engineered underpinning. A useful enquiry describes the cracks, when they appeared, nearby trees, drainage history and any insurance claim already opened.",
    bestFor: [
      "Homeowners who have noticed cracking, sticking doors or sloping floors",
      "Properties where the cause of movement is not yet confirmed",
      "Insurance-related investigations that need a clear repair path",
      "Sites where drainage or trees may be contributing",
    ],
    considerations: [
      "Cosmetic crack filling can hide evidence an engineer needs to see",
      "Not every crack is subsidence; thermal movement and lintel failure are common",
      "Mining searches and drainage surveys may be needed before a repair is chosen",
      "Underpinning is one repair option, not the starting assumption",
    ],
    process: [
      "Record symptoms, dates, drainage and vegetation, and notify the insurer if relevant",
      "Arrange structural inspection and any ground, drain or mining investigation",
      "Stabilise the cause where possible, then specify repair",
      "Complete approved works, keep certificates, and monitor if advised",
    ],
    guideCost:
      "Investigation costs vary. UK guides often cite structural surveys from several hundred pounds to around £1,700, and typical underpinning repairs around £6,000 to £21,000 where that repair is required. These are guides, not quotes.",
    faqs: [
      {
        question: "Does every cracked wall need underpinning?",
        answer:
          "No. Cracks can come from thermal movement, failed lintels, roof spread or settlement that has already ceased. Diagnosis should come before a repair method is chosen.",
      },
      {
        question: "What should I do first if I suspect subsidence?",
        answer:
          "Photograph the cracks with a scale, note dates, check for leaking drains, and contact your buildings insurer if you have cover. Avoid filling cracks until an engineer or insurer has advised.",
      },
      {
        question: "Can trees cause subsidence in Cornwall?",
        answer:
          "Yes, particularly where clay-rich soils shrink as roots take moisture. Cornwall also has granite, killas and mining ground, so trees are only one possible cause.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
