import type { Faq } from "@/data/faqs";

export type Area = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  housing: string;
  ground: string;
  methods: string;
  nearby: string[];
  faqs: Faq[];
};

export const AREAS: Area[] = [
  {
    slug: "truro",
    name: "Truro",
    title: "Underpinning in Truro",
    summary:
      "Specialist underpinning and subsidence enquiries for Truro, including the Allen and Kenwyn river valleys, Georgian and Victorian streets, and clay or alluvial ground.",
    housing:
      "Truro’s centre mixes Georgian townhouses, Victorian terraces and later infill around the cathedral and former harbour. Many older walls sit on shallow foundations. Terraces share party walls, so underpinning often brings Party Wall notices as well as Building Control. Later estates on the valley sides include cavity masonry and some 20th-century concrete construction, where mundic-related defects have been reported in parts of Cornwall and should be considered separately from clay movement.",
    ground:
      "Truro grew at the confluence of the River Kenwyn and River Allen, where tidal and river deposits of clay, silt and gravel overlie Devonian slates and sandstones of the Porthscatho or Gramscatho formations. Lower streets near the rivers can have soft alluvium and a high water table. Valley-side soils are often clay loams over rock at modest depth. Historic mine trials exist in the Allen valley north of the city; a mining search is sensible where records or local knowledge suggest workings. Leaking drains and trees in clay remain common triggers for seasonal movement.",
    methods:
      "On firmer valley-side ground with shallow foundations, mass concrete underpinning may be considered after diagnosis. Soft alluvium near the rivers, variable made ground, or deeper competent strata often point toward mini piles or a beam and base scheme. Resin injection is only appropriate where investigation shows void filling or ground improvement will address the cause. Restricted city access and party walls should be planned before any excavation.",
    nearby: ["Falmouth", "Newquay", "St Austell", "Camborne and Redruth"],
    faqs: [
      {
        question: "Why is underpinning often discussed for Truro properties?",
        answer:
          "Truro combines older shallow foundations, clay and alluvial soils in the Allen and Kenwyn valleys, and dense terraces. Those factors can produce cracking when drains leak, trees dry clay, or soft ground compresses. Diagnosis is still required before any repair is specified.",
      },
      {
        question: "Do Truro terraces need Party Wall notices for underpinning?",
        answer:
          "Usually yes if a party wall is underpinned or excavation goes close to and below a neighbour’s foundations. Notices are served on adjoining owners. Cornwall Council Building Control approval is a separate requirement.",
      },
      {
        question: "Is alluvial clay the only ground risk in Truro?",
        answer:
          "No. Valley alluvium is important, but made ground near the former harbour, weathered slate, drainage defects and local mining history can also matter. A site-specific investigation is more reliable than a town-wide assumption.",
      },
    ],
  },
  {
    slug: "st-austell",
    name: "St Austell",
    title: "Underpinning in St Austell",
    summary:
      "Foundation and subsidence enquiries for St Austell, where china-clay workings, kaolinised granite and made ground sit alongside older town housing.",
    housing:
      "St Austell has a historic town core, Victorian and Edwardian housing linked to the clay industry, and later estates on the edge of former workings. Some cottages and terraces have shallow stone or brick foundations. Properties near old pits, tips or industrial land may sit on fill whose depth and compaction vary over short distances.",
    ground:
      "The St Austell granite is extensively kaolinised and has been the UK’s main china-clay source. Extraction left pits, lakes and spoil tips, including well-known sand tips around the clay country. Beneath and around the town, weathered granite, killas at the granite margin, and made ground can all occur. Metalliferous mining for tin and copper also left shafts and shallow workings, some unrecorded. Soft or loose fill can settle under load even where the deeper granite is competent.",
    methods:
      "Where fill or weak kaolinised ground is deep, mini-piled underpinning or piled beam and base schemes are often considered so loads reach fresher granite or other competent strata. Mass concrete may still suit shallow, uniform ground on undisturbed sites. Ground investigation and a mining or clay-working search should come before a method is chosen. Resin may fill some near-surface voids but is not a default treatment for deep made ground.",
    nearby: ["Truro", "Bodmin", "Newquay", "Liskeard"],
    faqs: [
      {
        question: "Does china-clay history affect foundations in St Austell?",
        answer:
          "It can. Made ground, backfilled pits and variable weathered granite are local issues. Not every St Austell house is affected, but a desk study and, where needed, trial pits or boreholes are the right starting point.",
      },
      {
        question: "Are mine shafts a concern around St Austell?",
        answer:
          "Historic metalliferous mining left shafts and shallow workings in the wider district, and records are incomplete. A mining search and, if indicated, targeted investigation should precede foundation design.",
      },
      {
        question: "Which repair method is typical near former clay workings?",
        answer:
          "There is no single typical method. Piled solutions are often considered where weak ground is deep. The engineer specifies the scheme after investigation.",
      },
    ],
  },
  {
    slug: "penzance",
    name: "Penzance",
    title: "Underpinning in Penzance",
    summary:
      "Underpinning and subsidence enquiries for Penzance and Mount’s Bay, covering granite geology, coastal exposure and older harbour-side housing.",
    housing:
      "Penzance includes Georgian and Victorian terraces, harbour-side buildings, granite cottages and later suburban housing toward Heamoor and Alverton. Many older properties have solid walls and shallow foundations. Coastal exposure, salt and wind-driven rain can worsen defective pointing and drainage, which sometimes accompanies structural movement but is not the same defect.",
    ground:
      "The Penwith peninsula is formed largely by the Land’s End granite, with steep coastal cliffs and local head deposits on slopes. Around Mount’s Bay there are raised beach and marine deposits, and blown sand has been recorded west of Marazion and near the former shoreline. Harbour and promenade areas can include made ground. Granite is often a good bearing stratum once reached, but weathered granite, loose sand or fill above it can settle. Slope and drainage issues matter on the steeper streets.",
    methods:
      "If foundations can be taken down to competent granite at modest depth, traditional underpinning may be viable on accessible sites. Variable fill, sand or restricted access in the town centre can favour mini piles. Coastal sites need careful drainage design so new works do not trap water against walls. Party Wall procedures apply on terraces as elsewhere in England.",
    nearby: ["St Ives", "Camborne and Redruth", "Falmouth"],
    faqs: [
      {
        question: "Is granite ground always stable in Penzance?",
        answer:
          "Intact granite is generally strong, but weathered granite, slope deposits, blown sand and made ground above it can still settle. The depth to competent rock is a design question, not an assumption.",
      },
      {
        question: "Do coastal properties need a different approach?",
        answer:
          "Coastal exposure does not change Building Regulations or Party Wall duties. It does mean drainage, salt-damaged masonry and access for plant should be assessed with the structural issue.",
      },
      {
        question: "Can I get an underpinning quote for a Penzance terrace?",
        answer:
          "Yes. Include the postcode, property type and a short description of cracking or movement. A written quote follows assessment; guide prices on this site are UK ranges, not a Penzance tariff.",
      },
    ],
  },
  {
    slug: "falmouth",
    name: "Falmouth",
    title: "Underpinning in Falmouth",
    summary:
      "Foundation repair enquiries for Falmouth’s steep harbour streets, Victorian and Edwardian housing, and coastal killas geology.",
    housing:
      "Falmouth’s older stock includes harbour warehouses converted or neighbouring houses, steep terraces, villas on the slopes above the Penryn River and later housing toward Golden Bank and Swanpool. Many streets are narrow. Solid-wall Victorian houses often have shallow foundations and shared party walls. Access for excavation plant can be limited, which influences method and programme.",
    ground:
      "Falmouth sits largely on Devonian slates and mudstones, locally called killas, with coastal and estuarine deposits near the harbour. Weathered killas can be variable. Made ground is possible around reclaimed or industrial waterfront land. Slope sites may have head deposits over rock. Drainage on steep streets is important: leaking gullies or poorly maintained rainwater goods can soften ground beside shallow foundations.",
    methods:
      "Restricted access and sloping sites often lead engineers to consider mini piles or carefully sequenced traditional underpinning. Beam and base schemes can suit heavier walls where bases can be founded on better ground. Any work near neighbouring buildings needs Party Wall planning. Coastal drainage should be repaired if it is contributing to movement.",
    nearby: ["Truro", "Penryn", "Helston", "St Austell"],
    faqs: [
      {
        question: "Is access a problem for underpinning in Falmouth?",
        answer:
          "It can be. Narrow streets and steep plots may limit plant size and spoil removal. Compact piling or hand-excavated sequences are sometimes used, subject to design and safety.",
      },
      {
        question: "What ground conditions are common in Falmouth?",
        answer:
          "Devonian killas, weathered rock, slope deposits and local made ground near the harbour are all possible. Investigation should confirm the actual strata under the affected wall.",
      },
      {
        question: "Do I still need Cornwall Council Building Control?",
        answer:
          "Yes. Underpinning is notifiable work. Falmouth properties fall under Cornwall Council Building Control unless a private approved inspector is appointed.",
      },
    ],
  },
  {
    slug: "newquay",
    name: "Newquay",
    title: "Underpinning in Newquay",
    summary:
      "Subsidence and foundation enquiries for Newquay, including coastal housing, blown sand and slate geology behind the resort frontage.",
    housing:
      "Newquay combines older harbour and town-centre buildings, Victorian and Edwardian houses, holiday flats and later estates. Some coastal properties sit close to cliffs or former dune ground. Lightweight extensions and altered holiday lets are common, so the original foundations and any later additions both need checking when cracks appear.",
    ground:
      "The Newquay coast is underlain mainly by Devonian slates, with blown sand and dune systems, locally called towans, well developed along this coast, including toward Perran and Penhale. Sand can be loose near the surface. Cliff-top sites may have weathered rock close to the surface inland of the edge, but coastal erosion and drainage still need respect. Made ground can occur on developed plots. Tree-related clay shrinkage is less dominant than on heavy clay, but leaking drains remain a frequent cause of local settlement.",
    methods:
      "Shallow foundations on firm slate may suit traditional underpinning if movement is confirmed and access allows. Loose sand or variable fill may need deeper support or ground improvement specified by an engineer. Resin injection is sometimes considered for selected void or slab issues, after diagnosis. Cliff proximity, drainage and Building Control requirements should be reviewed together.",
    nearby: ["St Austell", "Truro", "Bodmin", "Perranporth"],
    faqs: [
      {
        question: "Can blown sand cause foundation problems in Newquay?",
        answer:
          "Loose or poorly compacted sand can settle, especially if drainage washes fines away. Not every Newquay property sits on dunes. A site investigation confirms the ground under the building.",
      },
      {
        question: "Are holiday lets treated differently?",
        answer:
          "The structural diagnosis is the same. Insurance, access and occupation may differ, so mention if the property is let when requesting an assessment.",
      },
      {
        question: "Should cliff-top cracks be treated as subsidence?",
        answer:
          "Cracks near a cliff need careful assessment of both the building and the slope. Do not assume underpinning alone addresses coastal slope processes.",
      },
    ],
  },
  {
    slug: "bodmin",
    name: "Bodmin",
    title: "Underpinning in Bodmin",
    summary:
      "Underpinning and foundation enquiries for Bodmin, on the edge of Bodmin Moor granite, with older stone buildings and valley-side housing.",
    housing:
      "Bodmin has a historic core of stone and slate buildings, Victorian expansions, and later estates. Older cottages may have shallow stone foundations and solid walls. Rural properties around the town can include barns or conversions with mixed construction. Access is often better than in tight coastal towns, but lane width and overhead services still matter.",
    ground:
      "Bodmin lies near the western edge of the Bodmin Moor granite, with killas country around the town and granite becoming more dominant toward the moor. Weathered granite, head deposits on slopes, and local clay-rich soils can all occur. China-clay workings exist on the wider moor, though the town itself is not the St Austell clay country. Drainage from higher ground and trees close to older walls are practical issues to check when cracking appears.",
    methods:
      "Where competent granite or firm killas is shallow, mass concrete underpinning may be considered. Variable weathered ground or deeper soft pockets can lead to piled or beam and base designs. Stone walls need careful temporary support. As elsewhere, diagnosis, Building Control and any Party Wall notices come before work starts.",
    nearby: ["Liskeard", "Wadebridge", "St Austell", "Camelford"],
    faqs: [
      {
        question: "Are Bodmin Moor properties more at risk of subsidence?",
        answer:
          "Granite moorland is not the same as shrinkable clay, but weathered ground, springs, drainage and older shallow foundations can still cause movement. Each property needs its own assessment.",
      },
      {
        question: "Can stone cottages be underpinned?",
        answer:
          "Yes, if designed for the wall construction. Solid stone walls need a suitable bay sequence or piled scheme so the masonry remains supported during the work.",
      },
      {
        question: "Who handles Building Control for Bodmin?",
        answer:
          "Cornwall Council Building Control covers Bodmin. Underpinning requires a Building Regulations application even if planning permission is not needed.",
      },
    ],
  },
  {
    slug: "camborne-redruth",
    name: "Camborne and Redruth",
    title: "Underpinning in Camborne and Redruth",
    summary:
      "Foundation and mining-subsidence enquiries for Camborne, Redruth and the surrounding mining district, including shafts, made ground and older terraces.",
    housing:
      "Camborne and Redruth grew with tin and copper mining. The housing stock includes miners’ cottages, granite and killas terraces, later 20th-century estates and industrial conversions. Many older houses have shallow foundations. Mundic concrete, made with mine waste, has affected some Cornish properties built mainly in the early to mid 20th century and should be distinguished from mining settlement. Party walls are common in the terraces.",
    ground:
      "The district sits on Carnmenellis granite and surrounding killas, densely worked for tin and copper. Recorded and unrecorded shafts, adits and shallow stopes remain a recognised hazard. Collapse or settlement can occur where workings or poorly filled shafts lie close to foundations. Made ground and mine waste are widespread. Groundwater and drainage interact with old workings. A mining search is a normal first step for property in this area, alongside structural inspection.",
    methods:
      "Mining-related movement is not automatically treated with mass concrete. Investigation may lead to grouting, capping of shafts, piled underpinning that reaches competent ground, or a combination. Traditional underpinning may still suit non-mining settlement on sound shallow ground. Do not commission repair until the cause — mining, drainage, mundic or other — is understood.",
    nearby: ["Camborne", "Redruth", "Pool", "Illogan", "Hayle", "Penzance"],
    faqs: [
      {
        question: "Is cracking in Camborne or Redruth always mining subsidence?",
        answer:
          "No. Drainage defects, trees, alterations and mundic can also cause damage. Mining remains an important local risk, so a mining search and structural inspection should be considered together.",
      },
      {
        question: "What is a mining search?",
        answer:
          "A mining search reviews available records of shafts, workings and mineral rights for a property. Records can be incomplete, so unexpected features may still be found during investigation or excavation.",
      },
      {
        question: "Can underpinning be used over old mine workings?",
        answer:
          "Sometimes, if the design transfers load to competent ground or the workings are treated. The engineer and, where needed, a mining specialist should specify the approach after investigation.",
      },
    ],
  },
  {
    slug: "st-ives",
    name: "St Ives",
    title: "Underpinning in St Ives",
    summary:
      "Underpinning enquiries for St Ives, where granite geology, steep coastal streets and older cottages often limit access for foundation work.",
    housing:
      "St Ives has fishermen’s cottages, granite and rendered houses on steep streets, harbour buildings and later housing toward Carbis Bay and Halsetown. Many older cottages have solid walls, small plots and shared boundaries. Holiday occupation can affect access and programme. Alterations and extensions are common and should be included in any assessment.",
    ground:
      "St Ives lies at the north-eastern end of the Land’s End granite, with a narrow coastal strip of metamorphosed killas and local greenstone. Lodes and cross-courses from historic mining occur in the wider St Ives district, and some coastal mines extended toward the sea. St Ives Bay has well-developed sand dunes, though the town itself is largely granite and slate terrain. Weathered granite, slope deposits and made ground on old plots can all affect shallow foundations. Salt and exposure affect masonry condition.",
    methods:
      "Restricted access often makes compact mini-piling attractive, subject to design. Traditional underpinning may still be possible where granite is shallow and the plot allows sequenced excavation. Mining history should be checked where records or local features suggest workings. Party Wall notices are likely on adjoining cottages.",
    nearby: ["Penzance", "Hayle", "Carbis Bay", "St Just"],
    faqs: [
      {
        question: "Is underpinning practical on steep St Ives streets?",
        answer:
          "Often yes, but method and plant must suit access, neighbours and slope. Compact rigs or hand excavation may be specified. A site visit is needed before a programme is promised.",
      },
      {
        question: "Does St Ives have mining-related foundation risk?",
        answer:
          "The wider district has a mining history. Not every cottage is affected, but a mining search is prudent where cracking or local knowledge suggests workings.",
      },
      {
        question: "Are cob or stone cottages underpinned differently?",
        answer:
          "Yes. Thick masonry and weaker lime mortars need a support sequence designed for that construction. The same Building Regulations and Party Wall duties still apply.",
      },
    ],
  },
  {
    slug: "liskeard",
    name: "Liskeard",
    title: "Underpinning in Liskeard",
    summary:
      "Subsidence and underpinning enquiries for Liskeard and east Cornwall, including killas geology, market-town housing and the nearby Caradon mining area.",
    housing:
      "Liskeard is a historic market town with Georgian and Victorian streets, stone and slate buildings, and later housing on the outskirts. Older properties often have shallow foundations. The surrounding countryside includes villages and farmhouses with mixed construction. East Cornwall’s mining heritage is more evident toward Caradon Hill than in every town-centre street, but searches remain relevant for many purchases and repairs.",
    ground:
      "Liskeard sits in Devonian killas country, with slates and associated rocks rather than the large granite masses of west Cornwall. Weathered killas, valley deposits and local made ground can give variable bearing. The Caradon mining district to the north worked copper and other minerals, leaving shafts and spoil in the wider area. Clay content in some soils can allow seasonal moisture movement. Drainage on sloping streets should be checked when cracks appear.",
    methods:
      "Traditional underpinning may suit accessible sites on reasonably uniform ground. Variable weathered killas or suspected mining features can lead to investigation and possibly piled support. Beam and base schemes may be used where loads need spreading. Building Control through Cornwall Council and Party Wall procedures apply as elsewhere in England.",
    nearby: ["Bodmin", "Looe", "Saltash", "Callington"],
    faqs: [
      {
        question: "Is Liskeard ground different from west Cornwall granite towns?",
        answer:
          "Yes. Liskeard is mainly killas rather than granite. Weathered slate and valley deposits behave differently from intact granite, so local investigation matters.",
      },
      {
        question: "Should I commission a mining search in Liskeard?",
        answer:
          "It is sensible for many east Cornwall properties, especially toward former mining areas. The search informs risk; it does not replace a structural inspection if the building is already cracking.",
      },
      {
        question: "Can I request a quote for a Liskeard property online?",
        answer:
          "Yes. Use the quote form with the postcode, property type and a short description. A written quote follows assessment. Published prices are UK guide ranges only.",
      },
    ],
  },
  {
    slug: "bude",
    name: "Bude",
    title: "Underpinning in Bude",
    summary:
      "Foundation and subsidence enquiries for Bude and the north Cornwall coast, covering Culm Measures geology, coastal housing and holiday property.",
    housing:
      "Bude includes Victorian resort buildings, coastal houses, bungalows and later estates, plus older cottages inland toward Stratton and Poughill. Some properties sit close to cliffs, canals or low-lying ground near the coast. Holiday use and seasonal occupation are common. Shallow foundations on older bungalows can show movement if ground or drainage changes.",
    ground:
      "North Cornwall around Bude is underlain by Upper Carboniferous Culm Measures, including the Bude Formation of sandstones and shales. These rocks differ from the Devonian killas and granites farther south. Weathered shale can be weak near the surface. Coastal sites may have blown sand, head deposits or made ground. Cliff and slope processes are a separate hazard from domestic subsidence and need appropriate advice. Drainage and leaking services remain frequent contributors to local settlement.",
    methods:
      "The repair method follows investigation. Traditional underpinning may suit shallow foundations on firmer strata. Weak weathered shale or variable coastal deposits may need deeper support. Cliff-edge properties should not be treated as ordinary inland underpinning jobs. Building Regulations approval is still required, and Party Wall rules apply where neighbours are affected.",
    nearby: ["Stratton", "Holsworthy", "Boscastle", "Camelford"],
    faqs: [
      {
        question: "Is Bude geology different from the rest of Cornwall?",
        answer:
          "Yes. Bude is on Culm Measures sandstones and shales, not the granite or Devonian killas typical of much of mid and west Cornwall. Foundation design should reflect the actual strata.",
      },
      {
        question: "Do coastal bungalows in Bude need special assessment?",
        answer:
          "Coastal position, drainage and any slope or cliff proximity should be included. Underpinning a house does not by itself address coastal erosion or slope instability.",
      },
      {
        question: "Which postcodes do you cover around Bude?",
        answer:
          "Enquiries are welcome for Bude and surrounding north Cornwall towns. Include the full postcode on the quote form so the property can be identified.",
      },
    ],
  },
];

export function getArea(slug: string): Area | undefined {
  return AREAS.find((area) => area.slug === slug);
}
