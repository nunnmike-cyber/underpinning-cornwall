import type { Faq } from "@/data/faqs";

export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideSection = {
  heading: string;
  body: string[];
  table?: GuideTable;
  faqs?: Faq[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faqs: Faq[];
};

export const GUIDES: Guide[] = [
  {
    slug: "underpinning-cost-cornwall",
    title: "Underpinning cost in Cornwall: UK guide ranges",
    description:
      "UK guide ranges for underpinning costs, including £6,000–£21,000 typical totals, £1,500–£2,600 per m², structural engineer fees and Party Wall costs. Not quotes.",
    intro:
      "Underpinning prices vary with method, depth, access and ground. The figures below are UK guide ranges for homeowners, not fixed quotes and not a Cornwall tariff. A written price needs a site assessment. Mining ground, alluvial clay, coastal access or Party Wall constraints can move a Cornish job toward the upper end of a range.",
    sections: [
      {
        heading: "Typical UK guide range",
        body: [
          "For a typical residential underpinning job, published UK guides commonly give a total of about £6,000 to £21,000, with an average around £13,500. Larger, deeper or more constrained schemes can exceed that range.",
          "These totals usually cover the underpinning work itself. They may exclude VAT, structural design, Building Control fees, Party Wall surveyors, drainage repairs, decoration and temporary accommodation.",
        ],
        table: {
          caption: "UK guide costs for residential underpinning (not quotes)",
          headers: ["Item", "UK guide range", "Notes"],
          rows: [
            ["Typical total job", "£6,000–£21,000", "Average often cited around £13,500"],
            ["Unit rate by method", "£1,500–£2,600 per m²", "Depends on method, depth and access"],
            ["Mass concrete", "Around £1,500 per m²", "Traditional staged excavation"],
            ["Beam and base", "Around £2,000 per m²", "Beams spanning to bases or piles"],
            ["Mini-piled", "Up to about £2,600 per m²", "Often used on deep or variable ground"],
            ["Resin injection", "About £400–£1,200 per m²", "Only where diagnosis shows it is suitable"],
          ],
        },
      },
      {
        heading: "Professional and legal extras",
        body: [
          "Underpinning is notifiable Building Regulations work. Budget for design and statutory fees as well as the contractor’s price.",
          "Party Wall costs arise only where the Act applies, typically on terraces, semis and excavations close to a neighbour’s foundations.",
        ],
        table: {
          caption: "UK guide costs for related professional fees (not quotes)",
          headers: ["Item", "UK guide range", "Notes"],
          rows: [
            ["Structural engineer survey", "About £625–£1,725", "Scope varies with inspection and report"],
            ["Structural engineer time", "About £80–£120 per hour", "Design and site visits may be extra"],
            ["Party Wall agreement", "About £1,500–£2,100", "Higher if two surveyors or a dispute award"],
            ["Building Control", "Varies by authority and scheme", "Cornwall Council fees depend on the application"],
          ],
        },
      },
      {
        heading: "What changes the price in Cornwall",
        body: [
          "Historic mining around Camborne, Redruth and other districts can require searches, shaft investigation or piled designs.",
          "Alluvial clay in valleys such as the Allen and Kenwyn in Truro, china-clay made ground around St Austell, and restricted access in towns such as Falmouth or St Ives can all increase complexity.",
          "Insurance-funded repairs follow the insurer’s process. Private quotes should still be based on the same diagnosis.",
        ],
        faqs: [
          {
            question: "What is the average cost of underpinning?",
            answer:
              "UK guides often cite an average around £13,500, within a typical range of about £6,000 to £21,000. Treat that as a planning figure, not a quote.",
          },
          {
            question: "Is underpinning priced per m² or per metre?",
            answer:
              "Both appear in UK guides. Per m² figures of about £1,500 to £2,600 are common for method comparison. Contractors may also quote per linear metre of wall. Ask what the rate includes.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How much does underpinning cost in Cornwall?",
        answer:
          "Use the UK guide range of about £6,000 to £21,000, averaging around £13,500, and £1,500 to £2,600 per m², then allow for engineer, Building Control and possible Party Wall fees. Cornwall ground and access can increase cost. A site assessment is required for a written quote.",
      },
      {
        question: "Are these prices including VAT?",
        answer:
          "Published guides are not consistent. Ask any contractor whether VAT, fees and reinstatement are included. Figures on this site are planning guides only.",
      },
      {
        question: "Will insurance pay for underpinning?",
        answer:
          "Buildings insurance may cover insured subsidence, subject to the policy, excess and exclusions. Notify the insurer promptly. Cover is not automatic for every crack or for gradual settlement.",
      },
    ],
  },
  {
    slug: "signs-of-subsidence",
    title: "Signs of subsidence: cracks, doors and what to do next",
    description:
      "How to recognise possible subsidence: diagonal stepped cracks, sticking doors and windows, drainage and tree-root causes, and insurance claim steps for UK homeowners.",
    intro:
      "Subsidence is downward movement of the ground supporting a building. In Cornwall it can follow clay shrinkage, leaking drains, soft alluvium, made ground or historic mining. Cracks have several causes, so treat the signs below as prompts for inspection, not as a diagnosis.",
    sections: [
      {
        heading: "Common visible signs",
        body: [
          "The signs below are widely used by surveyors and insurers. Record them with dated photographs and a ruler or crack gauge.",
        ],
        table: {
          caption: "Signs that may indicate subsidence or other structural movement",
          headers: ["Sign", "What to look for", "Why it matters"],
          rows: [
            [
              "Diagonal stepped cracks",
              "Cracks following mortar joints in a staircase pattern, often wider at the top",
              "Classic indicator of differential foundation movement",
            ],
            [
              "Cracks at openings",
              "Cracks from window or door corners into the wall",
              "Openings concentrate stress when a wall drops unevenly",
            ],
            [
              "Sticking doors or windows",
              "Frames that suddenly bind, or gaps that appear at one corner",
              "The opening may have distorted as the wall moved",
            ],
            [
              "Sloping floors or rippling finishes",
              "Noticeable fall, cracked tiles, or wallpaper tearing near corners",
              "Can accompany foundation movement or local floor failure",
            ],
            [
              "External ground clues",
              "Sunken paths, gaps at the damp-proof course, or leaning garden walls",
              "The ground around the building may also be moving",
            ],
          ],
        },
      },
      {
        heading: "Drainage, trees and Cornwall ground",
        body: [
          "Leaking drains and water mains wash fines from the soil or soften clay beside shallow foundations. A drain survey is often part of a subsidence investigation.",
          "Trees and large shrubs can dry clay soils in summer, causing shrinkage. Cornwall is not uniformly clay, but clay-rich pockets and valley alluvium do occur, including around Truro.",
          "Historic tin and copper mining, china-clay made ground, and coastal fill can cause settlement that looks similar to clay subsidence. A mining search is prudent in districts such as Camborne and Redruth.",
        ],
        faqs: [
          {
            question: "Are all diagonal cracks subsidence?",
            answer:
              "No. Thermal movement, lintel failure, roof spread and old settlement can also crack walls. Width, pattern, progression and level monitoring help an engineer decide.",
          },
          {
            question: "Can tree roots cause subsidence in Cornwall?",
            answer:
              "Yes, where soils contain enough clay to shrink as moisture is removed. Trees are one possible cause among drainage, mining and weak ground.",
          },
        ],
      },
      {
        heading: "Insurance claim steps",
        body: [
          "If you suspect subsidence, notify your buildings insurer as soon as reasonably possible and follow the policy wording.",
          "Keep photographs, dates and any previous survey comments. Avoid filling cracks or starting repairs until the insurer or your engineer advises, unless emergency making-safe is required.",
          "The insurer may appoint a loss adjuster and engineer, arrange monitoring, and specify repair. Excesses for subsidence are often higher than for other claims. Check your schedule.",
          "If you are selling or remortgaging, tell your conveyancer about known movement and any claim. Incomplete disclosure causes later problems.",
        ],
        table: {
          caption: "Practical first steps if you suspect subsidence",
          headers: ["Step", "Action"],
          rows: [
            ["1", "Photograph cracks with a scale and note the date"],
            ["2", "Check for obvious leaks, blocked gullies and nearby trees"],
            ["3", "Notify the buildings insurer if you have cover"],
            ["4", "Arrange structural advice if the insurer has not already done so"],
            ["5", "Do not start underpinning until the cause and design are agreed"],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "What are the main signs of subsidence?",
        answer:
          "Diagonal stepped cracks, cracks wider at the top, sticking doors and windows, sloping floors and distorted openings are common signs. They justify inspection; they do not prove the cause.",
      },
      {
        question: "Should I claim on insurance for suspected subsidence?",
        answer:
          "If you have buildings cover, notify the insurer promptly. They will explain excess, evidence and whether they will investigate. Keep records of what you reported and when.",
      },
      {
        question: "When is underpinning needed?",
        answer:
          "Underpinning is considered when foundations must be taken to more stable ground or otherwise strengthened. Some cases are resolved by drain repair, vegetation management or other works after diagnosis.",
      },
    ],
  },
  {
    slug: "building-regulations-party-wall-act",
    title: "Building Regulations and the Party Wall etc. Act 1996",
    description:
      "UK guide to Building Control for underpinning, Party Wall notices, and working with a structural engineer. Cornwall Council context for homeowners.",
    intro:
      "Underpinning in England sits under two separate regimes. Building Regulations deal with safety and construction standards. The Party Wall etc. Act 1996 deals with rights and notices between neighbours. Complying with one does not satisfy the other. Planning permission is a third question and is not always required for repair, but check if the work is part of a wider project.",
    sections: [
      {
        heading: "Building Regulations and Building Control",
        body: [
          "Underpinning existing foundations is notifiable work. You must apply to Building Control. In Cornwall that is usually Cornwall Council Building Control, unless you appoint a private approved inspector.",
          "A Full Plans application includes drawings and details for checking before work starts. A Building Notice may be accepted for some domestic work, but underpinning is structural and Full Plans is often the clearer route. Ask Building Control which they expect.",
          "The structural engineer’s design, calculations and any ground information support the application. Work should not start until the chosen procedure allows it.",
          "On completion, keep the completion certificate or final certificate. Buyers, lenders and insurers often ask for it.",
        ],
        table: {
          caption: "Building Control and related duties for underpinning",
          headers: ["Requirement", "Who it involves", "Typical timing"],
          rows: [
            [
              "Building Regulations application",
              "Owner and Cornwall Council Building Control or an approved inspector",
              "Before work starts",
            ],
            [
              "Structural design",
              "Structural engineer",
              "Before the application and contractor pricing",
            ],
            [
              "Inspection during works",
              "Building Control",
              "At agreed stages, including excavations or piles",
            ],
            [
              "Completion certificate",
              "Building Control",
              "After satisfactory completion",
            ],
          ],
        },
      },
      {
        heading: "Party Wall etc. Act 1996",
        body: [
          "The Act applies in England and Wales. Cornwall Council does not enforce it. It is a civil procedure between owners.",
          "Underpinning the whole thickness of a party wall is listed work. A party structure notice is usually served at least two months before work starts, with details of any special foundations.",
          "Excavation within 3 metres of a neighbour’s building, going deeper than their foundations, usually needs a notice at least one month before excavation, with plans and sections. A 6 metre rule can also apply where a 45-degree line is cut.",
          "If the neighbour consents in writing, work can proceed as agreed. If they dissent, surveyors are appointed and an award may be made. Starting without notice can lead to an injunction.",
        ],
        table: {
          caption: "Party Wall notice periods commonly relevant to underpinning",
          headers: ["Notice", "When it is commonly needed", "Minimum notice"],
          rows: [
            [
              "Party structure notice",
              "Underpinning or cutting into a party wall",
              "Two months",
            ],
            [
              "Adjacent excavation notice (3 m)",
              "Excavating within 3 m and deeper than the neighbour’s foundations",
              "One month",
            ],
            [
              "Adjacent excavation notice (6 m)",
              "Excavating within 6 m and cutting a 45-degree line from the neighbour’s foundations",
              "One month",
            ],
          ],
        },
        faqs: [
          {
            question: "Does Building Regulations approval replace a Party Wall notice?",
            answer:
              "No. Building Control approval and Party Wall notices are separate. You may need both, plus planning permission if the wider project requires it.",
          },
          {
            question: "Who pays the Party Wall surveyor?",
            answer:
              "The building owner carrying out the work usually pays the reasonable costs, including the adjoining owner’s surveyor where the Act places that cost on the building owner. The award records the detail.",
          },
        ],
      },
      {
        heading: "Working with a structural engineer",
        body: [
          "A structural engineer diagnoses movement, specifies investigation, and designs any underpinning. The contractor builds to that design.",
          "Give the engineer crack photographs, alteration history, drainage concerns and any mining search. In Cornwall, mention nearby shafts, clay valleys or coastal position.",
          "The engineer can liaise with Building Control and, where needed, with a Party Wall surveyor. Keep reports for insurers and future buyers.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need Building Regulations approval to underpin a house?",
        answer:
          "Yes. Underpinning is notifiable work in England. Apply to Building Control before work starts and keep the completion certificate.",
      },
      {
        question: "How much notice is needed under the Party Wall Act for underpinning?",
        answer:
          "A party structure notice is usually served at least two months before work. Adjacent excavation notices are usually served at least one month before excavation. Confirm the facts with a Party Wall surveyor.",
      },
      {
        question: "Does Cornwall Council enforce the Party Wall Act?",
        answer:
          "No. The Act is a civil matter between owners. Cornwall Council Building Control deals with Building Regulations, which is a separate process.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
