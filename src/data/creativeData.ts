export type PlateVariant =
  | 'moonmist'
  | 'moonlight'
  | 'rosebella'
  | 'lumina'
  | 'cocomilo'
  | 'vasudha'
  | 'panchatantra'
  | 'botanical'
  | 'flora'
  | 'vespera'
  | 'aura'
  | 'rubi'
  | 'alora'
  | 'konark'
  | 'odisha'
  | 'dance'
  | 'pickthelooks'
  | 'canva'
  | 'campaign'
  | 'cinema'
  | 'storybook_spread'
  | 'kindness'
  | 'creativity_book'
  | 'affirmations'
  | 'dottie'
  | 'pip';

export interface OriginalCharacter {
  id: string;
  name: string;
  universe: string;
  role: string;
  palette: string[];
  imageUrl?: string;
  plateVariant: PlateVariant;
  personality: string;
  visualIdentity: string;
  costumeAndAccessories: string;
  expressionsAndPoses: string;
  consistencyNotes: string;
}

export interface StorybookItem {
  id: string;
  index: string;
  title: string;
  seriesOrFocus: string;
  statusNote: string;
  imageUrl?: string;
  plateVariant: PlateVariant;
  summary: string;
  characters: string;
  aesthetic: string;
  productionShowcase: string[];
}

export type ProjectFilterGroup =
  | 'All Projects'
  | 'Fantasy Universes'
  | "Children's Books & Stories"
  | 'Character & Video';

export interface ProjectVisualAsset {
  id: string;
  showcaseGroup:
    | 'Main Representative Artwork'
    | 'Supporting Illustrations & Visual Studies'
    | 'Character Portraits & Design Sheets'
    | 'Storybook Artwork & Selected Pages'
    | 'Final Creative Outputs & Animation Stills';
  title: string;
  caption: string;
  status: 'Completed' | 'In Progress' | 'Concept Study' | 'Teaser Visual';
  imageUrl?: string;
  plateVariant: PlateVariant;
}

export interface DossierCharacterProfile {
  name: string;
  role: string;
  status: 'Established Canon' | 'Developing Canon';
  appearance: string;
  relationshipsAndCanon: string;
  palette: { name: string; hex: string }[];
  imageUrl?: string;
  plateVariant: PlateVariant;
}

export interface WorkflowStageItem {
  stageNumber: '01' | '02' | '03' | '04' | '05' | '06';
  stageTitle: string;
  status: 'Completed' | 'In Progress' | 'Teaser Scope' | 'Planned';
  description: string;
}

export interface ProjectToolDetail {
  name: string;
  roleCategory: string;
  purpose: string;
}

export interface ProjectDeliverableItem {
  title: string;
  format: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  description: string;
}

export interface OriginalCreativeProject {
  id: string;
  number: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'All Projects'>;
  creativeFocus: string;
  summary: string[];
  creativeVision?: string;
  characterSections?: {
    heading: string;
    description?: string;
    details: string[];
  }[];
  creativeDevelopment: string[];
  aiAssistedWorkflow: string[];
  aiToolsAndTech: string[];
  plannedOutputs?: string[];
  portfolioPresentation: string;
  creativeSkills: string;
  projectStatus?: string;
  liveUrl: string;
  liveLabel?: string;
  imageUrl?: string;
  plateVariant: PlateVariant;
  relatedIllustrations?: {
    label: string;
    imageUrl?: string;
    plateVariant: PlateVariant;
  }[];
  // Structured Creative Project Dossier Fields (Sections A–G)
  projectType: string;
  disciplineTags: string[];
  shortIntro: string;
  statusBadge: string;
  storytellingOverview: string;
  intendedAudience: string;
  originalIP: {
    attributionStatement: string;
    ipElements: string[];
    universeConnection: string;
    aiDistinctionNote: string;
  };
  worldbuildingNotes: {
    summary: string;
    pillars: { title: string; detail: string }[];
  };
  dossierCharacters: DossierCharacterProfile[];
  artDirection: {
    usesPetalsMasterStyle: boolean;
    styleTitle: string;
    styleSummary: string;
    techniques: string[];
    lightingAndMood: string;
    palette: { name: string; hex: string }[];
  };
  workflowTimeline: WorkflowStageItem[];
  toolsWithPurpose: ProjectToolDetail[];
  deliverables: ProjectDeliverableItem[];
  visualShowcase: ProjectVisualAsset[];
  videoSectionRef?: string;
}

export interface VideoCategoryProject {
  id: string;
  category:
    | 'Cinematic Experiments'
    | 'Character Animation'
    | 'Fantasy Film Development'
    | 'Storybook Animation'
    | 'AI Video Production';
  title: string;
  disciplineFocus: string;
  aspectLabel: string;
  placeholderStatus: string;
  concept: string;
  pipeline: string[];
  cameraAndLightingNotes: string[];
  imageUrl?: string;
  plateVariant: PlateVariant;
}

export const ARTIST_PROFILE = {
  fullName: 'Prerana Kailash Pattnaik',
  shortName: 'Prerana Pattnaik',
  roles: [
    'Generative AI Creative Specialist',
    'AI Visual Development Artist',
    'AI Creative Producer',
    'Illustrator & Creative Director',
  ],
  philosophy:
    'Every creation begins with imagination. Through art, storytelling, design, and Generative AI, I transform ideas into visual worlds that inspire, connect, and unfold into stories.',
  email: 'preranapattnaik4@gmail.com',
  instagramUrl: 'https://www.instagram.com/petals.illustrations/',
  instagramHandle: '@petals.illustrations',
  instagramBio: [
    '🎨 Self-taught artist (✿❛◡❛)',
    '🤎 Every creation holds a piece of me.',
    '🌸 Illustrations • Art • Imagination',
  ],
  studioUrl: 'https://petalscreativestudio.com/',
  linkedinUrl: 'https://www.linkedin.com/in/prerana-pattnaik/',
  heroPortrait: '/src/assets/images/hero_creative_director_1797057872522.jpg',
};

export const PORTFOLIO_NAV_LANDMARKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'creative-expertise', label: 'Creative Expertise' },
  { id: 'skills-summary', label: 'Skills Summary' },
  { id: 'process', label: 'Creative Process' },
  { id: 'tools', label: 'AI Tools' },
  { id: 'video-animation', label: 'AI Video & Animation' },
  { id: 'my-projects', label: 'My Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'creative-projects', label: 'My Startup (PETALS)' },
  { id: 'storybooks', label: "Children's Books" },
  { id: 'education', label: 'Education' },
  { id: 'artistic-journey', label: 'Artistic Journey' },
  { id: 'contact', label: 'Contact' },
];

export const EXPERIENCE_ROLES = [
  {
    index: '01',
    role: 'Founder & Creative Director',
    organization: 'PETALS Creative Studio',
    focus: 'Fantasy Storytelling, Illustration & Animation Studio',
    highlights: [
      'Direct original interconnected fantasy universes, character lore, children’s illustrated storybooks, and AI-assisted cinematic visual development.',
      'Defined the signature PETALS Master Painting Style uniting translucent watercolor washes, paper textures, and opaque gouache highlights.',
    ],
  },
  {
    index: '02',
    role: 'Illustrator & Visual Artist',
    organization: 'petals.illustrations',
    focus: 'Personal Artist Brand & Botanical Sketchbook Practice',
    highlights: [
      'Self-taught artist crafting botanical and floral watercolors, hand-drawn character studies, and expressive watercolor-gouache explorations.',
      'Translate traditional hand-painted warmth and composition into cohesive digital illustration and storybook publishing workflows.',
    ],
  },
  {
    index: '03',
    role: 'Generative AI Creative Specialist & Producer',
    organization: 'Visual Development & Rapid AI Prototyping',
    focus: 'End-to-End AI Visual Pipelines & Publishing Concepts',
    highlights: [
      'Build 8-stage creative workflows across prompt engineering, character consistency sheets, children’s book page layouts, and AI video motion tests.',
      'Prototype and deploy interactive AI creative concepts using Google AI Studio and Gemini.',
    ],
  },
];

export const ARTISTIC_JOURNEY_HIGHLIGHTS = [
  {
    title: 'Hand-Drawn Sketchbooks & Watercolor Craft',
    medium: 'Traditional Sketchbook · Pencil, Watercolor & Signature Edition',
    imageUrl: '/src/assets/images/artistic_journey_sketch.webp',
    plateVariant: 'botanical' as PlateVariant,
    note: 'Crafting emotionally resonant storybooks, character designs, and hand-drawn illustrations that bring magical worlds to life.',
  },
  {
    title: 'Botanical & Floral Watercolors',
    medium: 'Cold-Press Botanical Studies · @petals.illustrations',
    imageUrl: '/src/assets/images/petals_botanical_watercolor_1797059165370.jpg',
    plateVariant: 'botanical' as PlateVariant,
    note: 'Exploring organic water blooms, delicate blush-ivory petals, and soothing botanical composition.',
  },
  {
    title: 'Watercolor & Gouache Visual Experiments',
    medium: 'Translucent Washes & Opaque Gouache Highlights',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina' as PlateVariant,
    note: 'Translating the warmth of hand-painted picture books into cohesive AI-assisted visual development workflows.',
  },
];

export const PETALS_STUDIO_DATA = {
  name: 'PETALS Creative Studio',
  role: 'Founder & Creative Director',
  tagline: 'Crafting illustrated stories that unfold like petals, blooming layer by layer.',
  websiteUrl: 'https://petalscreativestudio.com/',
  masterPaintingStyle:
    'Hand-painted watercolor and gouache hybrid technique featuring translucent watercolor washes, painterly paper textures, delicate details, and opaque gouache highlights.',
  pillars: [
    'Creative Direction & Studio Identity',
    'Original Fantasy Universes & Worldbuilding',
    'AI-Generated Illustrations & Character Development',
    'Watercolor & Gouache-Inspired Visual Craft',
    'Storybook Creation & Digital Publishing Exploration',
    'AI Cinematic Production & Creator Studio Workflows',
  ],
};

export const FANTASY_UNIVERSES = [
  {
    id: 'crystal-rose-saga',
    index: '01',
    title: 'The Crystal Rose Saga',
    featuredStory: 'Key Characters: RoseBella · Lumina · Vespera',
    subtitle: 'Original Fantasy Storytelling Universe',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella' as PlateVariant,
    overview:
      'An interconnected fantasy universe exploring mermaids, magical kingdoms, family relationships, forgotten memories, ancient magic, mysteries, emotional conflicts and redemption.',
    creativeElements: [
      'Fantasy universe and story-world development',
      'Character concepts and visual identity',
      'Magical kingdom and environment exploration',
      'Character-led visual storytelling',
      'Fantasy illustrations and scene development',
      'Visual continuity across interconnected stories',
    ],
  },
  {
    id: 'moonlight-veils-moonmist',
    index: '02',
    title: 'Moonlight Veils: The MoonMist Series',
    featuredStory: 'Developed under PETALS Creative Studio',
    subtitle: 'Original Fantasy Universe',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist' as PlateVariant,
    overview:
      'Explores imaginative fantasy storytelling through atmospheric visual environments, distinctive character concepts and illustrated story worlds.',
    creativeElements: [
      'Fantasy world and concept development',
      'Character visual development',
      'Atmospheric environment design',
      'Story-inspired illustration',
      'Colour palette and mood exploration',
      'Visual consistency across a fantasy series',
    ],
  },
  {
    id: 'aura-starberry-skies',
    index: '07',
    title: "Aura's Magical Journey in Starberry Skies",
    featuredStory: 'Original Children’s Fantasy Universe · Teaser',
    subtitle: 'Whimsical Worldbuilding & Animated Storytelling',
    plateVariant: 'aura' as PlateVariant,
    overview:
      'A whimsical fantasy world where candy cottages, floating clouds, magical friends and heartwarming adventures come to life—created to inspire wonder and imagination.',
    creativeElements: [
      'Whimsical fantasy worldbuilding',
      'Character and story development',
      'Candy-inspired fantasy environments',
      'Floating cloud and magical landscape concepts',
      'Original illustrated storybooks & fantasy art',
      'Teaser and animated storytelling exploration',
    ],
  },
];

export const ORIGINAL_CHARACTERS: OriginalCharacter[] = [
  {
    id: 'char-rosebella',
    name: 'RoseBella',
    universe: 'Project 01 · The Crystal Rose Saga',
    role: 'Key Character — The Crystal Rose Saga',
    palette: ['#5A9E96', '#F3D1C9', '#FAF8F4'],
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    personality:
      'Rooted in emotional conflict, family relationships, forgotten memories, and redemption within the interconnected Crystal Rose Saga.',
    visualIdentity:
      'Ethereal mermaid heroine in luminous seafoam-emerald washes and delicate rose highlights.',
    costumeAndAccessories:
      'Crystal rose motif, pearl accents, and translucent underwater fin drapery.',
    expressionsAndPoses:
      'Character portraits, buoyant underwater motion poses, and story scene studies.',
    consistencyNotes:
      'Maintain interconnected Crystal Rose Saga visual continuity and painterly watercolor-gouache finish.',
  },
  {
    id: 'char-vespera',
    name: 'Vespera',
    universe: 'Project 01 · The Crystal Rose Saga',
    role: 'Key Character — The Crystal Rose Saga',
    palette: ['#232D2B', '#8E7391', '#D9C3A3'],
    plateVariant: 'vespera',
    personality:
      'Carries the mysteries, ancient magic, and quiet dramatic tension woven through The Crystal Rose Saga.',
    visualIdentity:
      'Dignified dusk and twilight palette balanced with antique gold and ivory highlights.',
    costumeAndAccessories:
      'Structured twilight mantle, celestial filigree details, and layered drapery.',
    expressionsAndPoses:
      'Three-quarter portrait studies and atmospheric fantasy scene silhouettes.',
    consistencyNotes:
      'Preserve high-contrast dusk lighting and cohesive saga visual continuity.',
  },
  {
    id: 'char-lumina',
    name: 'Lumina',
    universe: 'Project 01 & Project 03 · Lumina: The Forest That Forgot to Smile',
    role: 'Main Character (Age 8) & Crystal Rose Key Character',
    palette: ['#6F8567', '#5A3A28', '#F4EFE4'],
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    personality:
      'Warm, observant eight-year-old girl exploring woodland secrets and emotional storytelling worlds.',
    visualIdentity:
      'Long, flowing dark chocolate-brown wavy hair with a large sage-green ribbon tied at the back.',
    costumeAndAccessories:
      'Sage-green floral dress, cream lace socks, brown Mary Jane shoes, and large sage-green hair ribbon.',
    expressionsAndPoses:
      'Storybook woodland poses with Pip, gentle curiosity, and character reference turnarounds.',
    consistencyNotes:
      'Strictly preserve dark chocolate-brown wavy hair, sage-green floral dress, cream lace socks, brown Mary Jane shoes, and sage-green ribbon.',
  },
  {
    id: 'char-pip',
    name: 'Pip',
    universe: 'Project 03 · Lumina: The Forest That Forgot to Smile',
    role: 'Companion — Woodland Squirrel',
    palette: ['#D47A42', '#FAF5EA', '#7A4B2A'],
    plateVariant: 'pip',
    personality:
      'Expressive, devoted woodland companion beside Lumina throughout her forest journey.',
    visualIdentity:
      'Warm-orange squirrel with cream muzzle, chest and belly, large expressive brown eyes, and curled bushy tail.',
    costumeAndAccessories:
      'Thin dark cord necklace carrying a small brown acorn pendant.',
    expressionsAndPoses:
      'Curled tail perches, alert woodland expressions, and companion scenes alongside Lumina.',
    consistencyNotes:
      'Always keep warm-orange coat, cream muzzle/chest/belly, large brown eyes, bushy tail, thin dark cord necklace, and small brown acorn pendant.',
  },
  {
    id: 'char-flora',
    name: 'Flora',
    universe: 'Project 04 · Flora: Whispers in the Wind',
    role: 'Character Illustration & Short-Video Protagonist',
    palette: ['#2B2421', '#F7F4EC', '#6F8A75'],
    plateVariant: 'flora',
    personality:
      'Graceful original character expressed through atmospheric illustrations and still-to-motion storytelling.',
    visualIdentity:
      'Dark brown-black hair styled in a long braid accented with a small flower hair accessory.',
    costumeAndAccessories:
      'Ivory/off-white dress paired with her small flower hair accessory.',
    expressionsAndPoses:
      'Expressive portraits, wind-swept poses, visual references, and short-video motion moments.',
    consistencyNotes:
      'Maintain dark brown-black hair, long braid, small flower hair accessory, and ivory/off-white dress across illustrations and video.',
  },
  {
    id: 'char-dottie-pencil',
    name: 'Dottie Pencil & The Crayons',
    universe: 'Project 05 · The Little Pencil Who Found His Place',
    role: 'Fixed Main Character & Crayon Supporting Cast',
    palette: ['#F4C768', '#D96B8A', '#4A86B8'],
    plateVariant: 'dottie',
    personality:
      'Playful, expressive stationery characters bringing heart and humor to an original children’s story.',
    visualIdentity:
      'Dottie Pencil (fixed main character name) alongside crayon companions Berry Pink, Bun Black, Bloo Blue, and Sunny Yellow.',
    costumeAndAccessories:
      'Expressive pencil silhouette paired with color-coded crayon characters following cute first-name + colour naming.',
    expressionsAndPoses:
      'Expressive stationery character poses, interactions, and illustrated storybook scenes.',
    consistencyNotes:
      'Always use the fixed name Dottie Pencil and keep established crayon names: Berry Pink, Bun Black, Bloo Blue, Sunny Yellow.',
  },
  {
    id: 'char-alora',
    name: 'Alora',
    universe: 'Project 06 · Alora: The Little Mermaid',
    role: 'Protagonist — Children’s Fantasy Story, Illustration & Animation',
    palette: ['#5A9E96', '#F2C6BD', '#11241C'],
    plateVariant: 'alora',
    personality:
      'Magical young mermaid explorer navigating an imaginative underwater fantasy world.',
    visualIdentity:
      'Enchanting children’s mermaid character rendered across illustrated storybook pages and animation clips.',
    costumeAndAccessories:
      'Oceanic mermaid tail, delicate aquatic accents, and sunlit reef color palette.',
    expressionsAndPoses:
      'Underwater swimming studies, storybook scene spreads, and animated motion clips.',
    consistencyNotes:
      'Unify character artwork, underwater environment designs, storybook spreads, and animation.',
  },
  {
    id: 'char-aura',
    name: 'Aura',
    universe: "Project 07 · Aura's Magical Journey in Starberry Skies",
    role: 'Protagonist — Starberry Skies Universe (Teaser)',
    palette: ['#E9C5C7', '#7F8FA6', '#FAF8F4'],
    plateVariant: 'aura',
    personality:
      'Joyful dreamer inspiring wonder, creativity, and heartwarming adventure across Starberry Skies.',
    visualIdentity:
      'Whimsical pastel watercolor character surrounded by candy cottages, floating clouds, and magical friends.',
    costumeAndAccessories:
      'Dreamy storybook fantasy attire harmonized with the colorful Starberry Skies world.',
    expressionsAndPoses:
      'Sky-gazing wonder poses, teaser scenes, and joyful fantasy storytelling moments.',
    consistencyNotes:
      'Preserve whimsical candy-inspired environment harmony and teaser storybook warmth.',
  },
];

export const CHILDRENS_STORYBOOKS: StorybookItem[] = [
  {
    id: 'book-lumina-forest',
    index: '01',
    title: 'Lumina: The Forest That Forgot to Smile',
    seriesOrFocus: "Project 03 · Children's Illustrated Storybook",
    statusNote: 'Character Design · Storybook Illustration · Woodland Worldbuilding',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    summary:
      'A children’s storytelling project built around eight-year-old Lumina and her squirrel companion Pip, combining character-led storytelling with imaginative woodland scenes.',
    characters: 'Lumina (sage-green floral dress, wavy chocolate-brown hair, sage ribbon, cream lace socks, brown Mary Janes) & Pip (warm-orange squirrel with acorn pendant)',
    aesthetic: 'Warm, engaging watercolor woodland picture-book aesthetic',
    productionShowcase: [
      'Character reference sheets for Lumina and Pip',
      'Forest environment illustrations & key story scenes',
      'Book cover design & selected interior pages',
    ],
  },
  {
    id: 'book-little-pencil',
    index: '02',
    title: 'The Little Pencil Who Found His Place',
    seriesOrFocus: "Project 05 · Original Children's Story & Illustrated Book",
    statusNote: "Character Creation · Children's Storytelling · Illustration",
    plateVariant: 'dottie',
    summary:
      'An original children’s story exploring a playful stationery world where expressive characters—led by Dottie Pencil and the crayons—communicate a meaningful tale for young readers.',
    characters: 'Dottie Pencil (fixed main character) & Crayon Characters: Berry Pink, Bun Black, Bloo Blue, Sunny Yellow',
    aesthetic: 'Playful expressive character illustration crafted for children’s publishing',
    productionShowcase: [
      'Dottie Pencil & crayon character lineup',
      'Selected story scene illustrations & expressive poses',
      'Book cover & sample interior pages',
    ],
  },
  {
    id: 'book-alora-mermaid',
    index: '03',
    title: 'Alora: The Little Mermaid',
    seriesOrFocus: "Project 06 · Children's Fantasy Story | Illustration | Animation",
    statusNote: 'Fantasy Character Development · Underwater Worldbuilding · Storybook Production',
    plateVariant: 'alora',
    summary:
      'An original children’s fantasy project developed across storytelling, illustrations, animations, and storybook formats exploring a magical mermaid and her underwater world.',
    characters: 'Alora & Underwater World Companions',
    aesthetic: 'Luminous underwater fantasy storybook and animated illustration style',
    productionShowcase: [
      'Alora character artwork & underwater environment illustrations',
      'Selected story scenes & storybook pages',
      'Connected animated storytelling clips',
    ],
  },
  {
    id: 'book-starberry-skies',
    index: '04',
    title: "Aura's Magical Journey in Starberry Skies",
    seriesOrFocus: "Project 07 · Original Children's Fantasy Universe | Teaser",
    statusNote: 'Teaser introduction · Future storybooks & animated stories coming soon',
    plateVariant: 'aura',
    summary:
      'A whimsical fantasy universe where candy cottages, floating clouds, magical friends, and heartwarming adventures come to life to inspire wonder and creativity.',
    characters: 'Aura & Magical Friends of Starberry Skies',
    aesthetic: 'Colorful candy-inspired fantasy landscapes & floating cloud storybook art',
    productionShowcase: [
      'Teaser visual presentation & Aura character artwork',
      'Candy cottages, floating clouds & fantasy environment visuals',
      'Planned original illustrated storybooks & animated stories',
    ],
  },
];

export const ORIGINAL_PROJECT_FILTERS: ProjectFilterGroup[] = [
  'All Projects',
  'Fantasy Universes',
  "Children's Books & Stories",
  'Character & Video',
];

export const ORIGINAL_CREATIVE_PROJECTS: OriginalCreativeProject[] = [
  {
    id: 'project-01-crystal-rose',
    number: 'Project 01',
    title: 'The Crystal Rose Saga',
    category: 'Original Fantasy Storytelling Universe',
    filterGroup: 'Fantasy Universes',
    creativeFocus: 'Fantasy Worldbuilding | Character Development | Visual Storytelling',
    projectType: 'Original Fantasy IP & Interconnected Narrative Universe',
    disciplineTags: [
      'Fantasy Worldbuilding',
      'Character Development',
      'Visual Storytelling',
      'Generative AI Illustration',
      'PETALS Master Painting Style',
    ],
    shortIntro:
      'An interconnected fantasy universe exploring mermaids, ancient magical kingdoms, forgotten memories, family bonds, and emotional redemption.',
    statusBadge: 'Ongoing Universe Development · Completed Key Art',
    summary: [
      'The Crystal Rose Saga is an interconnected fantasy universe exploring mermaids, magical kingdoms, family relationships, forgotten memories, ancient magic, mysteries, emotional conflicts and redemption.',
      'The saga brings together imaginative settings and character-driven storytelling, creating opportunities for rich visual development and interconnected narratives.',
    ],
    creativeVision:
      'To build a luminous, emotionally layered fantasy saga where watercolor-and-gouache elegance anchors underwater kingdoms, ancient magic, and deeply human character arcs.',
    storytellingOverview:
      'Structured as a multi-character saga centered around the Crystal Rose sanctuary, weaving together mystery, fractured memories, sisterly and family dynamics, and transformative redemption across interconnected story arcs.',
    intendedAudience:
      'Fantasy readers, illustrated-fiction enthusiasts, and visual storytelling audiences drawn to character-rich lore and painterly worldbuilding.',
    projectStatus:
      'Ongoing worldbuilding and character development. Core universe lore, Crystal Rose Sanctuary key art, and character foundations for RoseBella, Lumina, and Vespera are established; expanded chapters remain in active development.',
    originalIP: {
      attributionStatement:
        'Original creative universe, story architecture, and character concepts developed under the creative direction of Prerana Kailash Pattnaik and PETALS Creative Studio.',
      ipElements: [
        'Original fantasy universe lore centered on the Crystal Rose sanctuary and underwater kingdoms',
        'Established character canon and narrative arcs for RoseBella, Lumina, and Vespera',
        'Interconnected story themes of forgotten memories, ancient magic, family ties, and redemption',
        'Visual continuity rules uniting character silhouettes and kingdom atmosphere across stories',
      ],
      universeConnection:
        'Serves as a foundational interconnected fantasy universe under PETALS Creative Studio, linking character destinies across multiple realms and story chapters.',
      aiDistinctionNote:
        'All narrative concepts, character identities, lore, and artistic direction are original creative IP; AI-generated illustrations, visual references, and digital refinements serve strictly as visual development expressions of the authored story world.',
    },
    worldbuildingNotes: {
      summary:
        'Visual worldbuilding centers on the sunlit underwater Crystal Rose sanctuary—carved coral archways, refracted surface light beams, pearl-encrusted ruins, and contrasting twilight realms.',
      pillars: [
        {
          title: 'The Crystal Rose Sanctuary',
          detail: 'An ancient underwater shrine cradling the luminous Crystal Rose—a focal point of memory, magic, and kingdom heritage.',
        },
        {
          title: 'Aquatic & Twilight Contrast',
          detail: 'Translucent seafoam-and-emerald underwater realms balanced against deeper dusk and twilight regions tied to ancient mysteries.',
        },
        {
          title: 'Character-Led Continuity',
          detail: 'Environments are composed around emotional character beats rather than isolated backdrops, ensuring every location reflects story tension.',
        },
      ],
    },
    characterSections: [
      {
        heading: 'Key Characters',
        details: ['RoseBella', 'Lumina', 'Vespera'],
      },
    ],
    dossierCharacters: [
      {
        name: 'RoseBella',
        role: 'Key Character — Mermaid Heroine of the Crystal Rose Sanctuary',
        status: 'Established Canon',
        appearance:
          'Ethereal mermaid heroine framed in luminous seafoam-emerald washes, warm rose-copper flowing hair, crystal rose motifs, pearl accents, and translucent underwater fin drapery.',
        relationshipsAndCanon:
          'Anchored in the saga’s core themes of emotional conflict, family relationships, forgotten memories, and redemption within the underwater kingdom.',
        palette: [
          { name: 'Seafoam Teal', hex: '#5A9E96' },
          { name: 'Crystal Rose', hex: '#F3D1C9' },
          { name: 'Pearl Ivory', hex: '#FAF8F4' },
        ],
        imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
        plateVariant: 'rosebella',
      },
      {
        name: 'Vespera',
        role: 'Key Character — Keeper of Dusk & Ancient Mysteries',
        status: 'Established Canon',
        appearance:
          'Dignified twilight silhouette defined by deep slate-forest tones, plum-dusk accents, structured twilight mantle, celestial filigree details, and antique gold highlights.',
        relationshipsAndCanon:
          'Embodies the ancient magic, hidden mysteries, and dramatic tension interwoven throughout The Crystal Rose Saga.',
        palette: [
          { name: 'Twilight Charcoal', hex: '#232D2B' },
          { name: 'Dusk Plum', hex: '#8E7391' },
          { name: 'Antique Gold', hex: '#D9C3A3' },
        ],
        plateVariant: 'vespera',
      },
      {
        name: 'Lumina',
        role: 'Key Character — Interconnected Saga Protagonist',
        status: 'Established Canon',
        appearance:
          'Distinctive narrative presence bridging warmth, light, and curiosity across interconnected PETALS storytelling threads.',
        relationshipsAndCanon:
          'Connects emotional storytelling threads across the saga alongside RoseBella and Vespera within the wider Crystal Rose universe.',
        palette: [
          { name: 'Sage Moss', hex: '#6F8567' },
          { name: 'Warm Chestnut', hex: '#5A3A28' },
          { name: 'Warm Cream', hex: '#F4EFE4' },
        ],
        plateVariant: 'lumina',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: true,
      styleTitle: 'PETALS Master Painting Style — Watercolor & Gouache Hybrid',
      styleSummary:
        'Hand-painted watercolor and gouache hybrid aesthetic featuring translucent seafoam watercolor washes, cold-press paper grain, delicate coral inkwork, and opaque gouache highlights on the glowing Crystal Rose.',
      techniques: [
        'Translucent watercolor washes for underwater depth and caustics',
        'Painterly cold-press paper texture preserving storybook warmth',
        'Delicate illustration linework across coral arches and aquatic flora',
        'Opaque gouache highlights accentuating the luminous Crystal Rose',
      ],
      lightingAndMood:
        'Refracted sunlight streaming through emerald-aqua water onto warm blush-rose crystal petals, creating a serene yet mysterious fairytale mood.',
      palette: [
        { name: 'Lagoon Emerald', hex: '#5A9E96' },
        { name: 'Rose Quartz', hex: '#F3D1C9' },
        { name: 'Deep Twilight', hex: '#232D2B' },
        { name: 'Antique Gold', hex: '#D9C3A3' },
      ],
    },
    creativeDevelopment: [
      'Fantasy universe and story-world development',
      'Character concepts and visual identity',
      'Magical kingdom and environment exploration',
      'Character-led visual storytelling',
      'Fantasy illustrations and scene development',
      'Visual continuity across interconnected stories',
    ],
    aiAssistedWorkflow: [
      'Develop story concepts and organize established story details.',
      'Establish the visual direction of the fantasy universe.',
      'Develop character references and visual identities.',
      'Explore magical environments and important story scenes.',
      'Generate and refine illustrations using AI-assisted workflows.',
      'Curate selected visuals into a cohesive saga presentation.',
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Defined the interconnected fantasy universe themes—mermaids, ancient magic, forgotten memories, and redemption—and anchored it in the PETALS watercolor-gouache aesthetic.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Completed',
        description:
          'Organized established saga lore, kingdom concepts, and aquatic-vs-twilight visual reference boards to guide scene atmosphere.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'In Progress',
        description:
          'Established visual identities, palettes, and motif canons for RoseBella, Lumina, and Vespera across portrait and sanctuary studies.',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'Completed',
        description:
          'Generated Crystal Rose sanctuary key artwork and exploratory kingdom scenes using structured prompting in Google Gemini, Imagen, and Google AI Studio.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Refined painterly edges, color harmony, coral archway geometry, and gouache luminance in Adobe Photoshop to ensure cohesive series quality.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'In Progress',
        description:
          'Curating the title visual, character studies, and sanctuary scenes into a unified saga dossier while expanded story chapters remain in development.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Google AI Studio', 'Adobe Photoshop', 'PETALS Watercolor-Gouache Style'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Narrative & Prompt Architecture',
        purpose: 'Structured story ideation, lore organization, and iterative visual prompt refinement across interconnected saga scenes.',
      },
      {
        name: 'Imagen',
        roleCategory: 'AI Visual Generation',
        purpose: 'Generating painterly underwater sanctuary concepts and fantasy scene compositions aligned with watercolor-gouache direction.',
      },
      {
        name: 'Google AI Studio',
        roleCategory: 'Creative Prototyping',
        purpose: 'Rapidly testing structured style prompts and creative concept iterations for the Crystal Rose universe.',
      },
      {
        name: 'Adobe Photoshop',
        roleCategory: 'Painting & Refinement',
        purpose: 'Color grading, paper-texture balancing, compositional cleanup, and preserving painterly watercolor-gouache fidelity.',
      },
      {
        name: 'PETALS Watercolor-Gouache Style',
        roleCategory: 'Signature Art Direction',
        purpose: 'Studio painting standard governing translucent washes, delicate coral linework, and luminous gouache highlights.',
      },
    ],
    plannedOutputs: [
      'Expanded Crystal Rose Saga illustrated story chapters',
      'Full character consistency turnarounds for RoseBella, Lumina, and Vespera',
      'Magical kingdom architectural plates and story trailer concepts',
    ],
    deliverables: [
      {
        title: 'The Crystal Rose Sanctuary — Key Artwork',
        format: 'Completed Illustration',
        status: 'Completed',
        description: 'Full watercolor-and-gouache underwater sanctuary illustration featuring RoseBella and the glowing Crystal Rose.',
      },
      {
        title: 'RoseBella & Vespera Character Visual Studies',
        format: 'Character Visual Development',
        status: 'Completed',
        description: 'Established colour palettes, motifs, and visual identity studies for the saga’s lead characters.',
      },
      {
        title: 'Interconnected Kingdom & Scene Series',
        format: 'Visual Development Plates',
        status: 'In Progress',
        description: 'Ongoing scene development expanding the underwater realms and dramatic twilight encounters.',
      },
      {
        title: 'Illustrated Saga Chapters & Story Anthology',
        format: 'Publishing Concept',
        status: 'Planned',
        description: 'Planned multi-chapter illustrated storytelling volumes uniting the Crystal Rose character arcs.',
      },
    ],
    portfolioPresentation:
      'Showcase the project through a cinematic title visual, character portraits, fantasy environments and selected story illustrations.',
    creativeSkills:
      'Fantasy Visual Development, Character Development, Worldbuilding, Generative AI Illustration and Visual Storytelling.',
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    relatedIllustrations: [
      { label: 'RoseBella — Crystal Rose Key Art', imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg', plateVariant: 'rosebella' },
      { label: 'Vespera — Twilight Study', plateVariant: 'vespera' },
    ],
    visualShowcase: [
      {
        id: 'cr-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'The Crystal Rose Sanctuary — Key Art',
        caption: 'Watercolor & gouache underwater kingdom centerpiece depicting RoseBella and the luminous Crystal Rose.',
        status: 'Completed',
        imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
        plateVariant: 'rosebella',
      },
      {
        id: 'cr-vespera',
        showcaseGroup: 'Character Portraits & Design Sheets',
        title: 'Vespera — Twilight Character Study',
        caption: 'Established dusk-plum and antique-gold character palette and crescent silhouette study for Vespera.',
        status: 'Concept Study',
        plateVariant: 'vespera',
      },
      {
        id: 'cr-lumina',
        showcaseGroup: 'Character Portraits & Design Sheets',
        title: 'Lumina — Saga Character Reference',
        caption: 'Character identity plate representing Lumina within the interconnected Crystal Rose Saga.',
        status: 'Concept Study',
        plateVariant: 'lumina',
      },
    ],
    videoSectionRef: '#video-animation',
  },
  {
    id: 'project-02-moonlight-veils',
    number: 'Project 02',
    title: 'Moonlight Veils: The MoonMist Series',
    category: 'Original Fantasy Universe',
    filterGroup: 'Fantasy Universes',
    creativeFocus: 'Fantasy Visual Development | Worldbuilding | Character Illustration',
    projectType: 'Original Atmospheric Fantasy Series & Visual Development',
    disciplineTags: [
      'Fantasy Visual Development',
      'Atmospheric Environment Design',
      'Worldbuilding',
      'Mood & Lighting Exploration',
      'AI Motion Studies',
    ],
    shortIntro:
      'An original PETALS Creative Studio fantasy series exploring moonlit sanctuaries, misty enchanted forests, and atmospheric visual storytelling.',
    statusBadge: 'Active Visual Development · Completed Sanctuary Studies',
    summary: [
      'Moonlight Veils belongs to the MoonMist Series, an original fantasy storytelling project developed under PETALS Creative Studio.',
      'The project explores imaginative fantasy storytelling through atmospheric visual environments, distinctive character concepts and illustrated story worlds.',
    ],
    creativeVision:
      'To evoke quiet enchantment and nocturnal mystery through layered moonlight mist, bioluminescent forest flora, and dramatic silver-versus-amber architectural framing.',
    storytellingOverview:
      'Driven by atmosphere and environmental storytelling—where ancient moss-covered stone arches, drifting silver petals, and lone travelers invite viewers into a larger serialized fantasy world.',
    intendedAudience:
      'Fans of atmospheric dark-to-luminous fantasy art, cinematic environment concept art, and serialized visual worldbuilding.',
    projectStatus:
      'Active visual development under PETALS Creative Studio. Primary twilight forest artwork and sanctuary archway studies are completed; motion mood trials and serialized scenes are in progress.',
    originalIP: {
      attributionStatement:
        'Original MoonMist Series world concept, Moonlight Veils narrative tone, and atmospheric visual direction developed under PETALS Creative Studio by Prerana Kailash Pattnaik.',
      ipElements: [
        'Original MoonMist Series fantasy world and Moonlight Veils story setting',
        'Signature twilight sanctuary ecology featuring drifting luminous petals and moonlit flora',
        'Atmospheric traveler and sanctuary threshold visual motifs',
        'Unified series lighting grammar balancing silver moonlight with warm sanctuary amber',
      ],
      universeConnection:
        'Flagship atmospheric fantasy series within PETALS Creative Studio, designed to support serialized illustrated stories and cinematic look-development.',
      aiDistinctionNote:
        'The MoonMist Series concept, story atmosphere, and art direction are original creative IP; AI-generated concept plates, sanctuary stills, and Veo/Flow motion experiments are supporting visual production materials.',
    },
    worldbuildingNotes: {
      summary:
        'Built around nocturnal forest clearings veiled in mist—where crescent moonlight filters over ancient mossed stone portals, glowing blossoms, and floating luminescent petals.',
      pillars: [
        {
          title: 'MoonMist Twilight Canopy',
          detail: 'Layered moss-draped branches, cyan-glowing fungi, and drifting white-pearl petals creating deep spatial atmosphere.',
        },
        {
          title: 'Ancient Sanctuary Archways',
          detail: 'Weathered stone thresholds emerging from misty woodland corridors, signaling passage between familiar and hidden realms.',
        },
        {
          title: 'Dual-Temperature Lighting',
          detail: 'Cool silver-indigo moonlight contrasted with warm golden-amber sanctuary glow to anchor focal tension.',
        },
      ],
    },
    characterSections: [
      {
        heading: 'Atmospheric Character Direction',
        description: 'Character presence within the MoonMist Series emphasizes silhouette, scale, and emotional mood:',
        details: [
          'Cloaked traveler silhouettes framed against ancient illuminated stone portals',
          'Mysterious fantasy characters integrated naturally into misty nocturnal environments',
          'Visual consistency linking character scale to grand twilight woodland architecture',
        ],
      },
    ],
    dossierCharacters: [
      {
        name: 'The Sanctuary Traveler',
        role: 'Atmospheric Series Silhouette — Threshold Explorer',
        status: 'Developing Canon',
        appearance:
          'Cloaked traveler carrying a weathered wooden staff and travel pack, framed in dramatic silhouette before the glowing amber sanctuary arch.',
        relationshipsAndCanon:
          'Serves as the narrative lens guiding viewers through the misty corridors and ancient portals of the MoonMist Series.',
        palette: [
          { name: 'Moonlit Indigo', hex: '#1B2838' },
          { name: 'Sanctuary Amber', hex: '#D48C4E' },
          { name: 'Mist Moss', hex: '#2F483B' },
        ],
        imageUrl: '/src/assets/images/cinema_ai_film_still_1797057874847.jpg',
        plateVariant: 'cinema',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: false,
      styleTitle: 'Cinematic Twilight Fantasy & Painterly Atmosphere',
      styleSummary:
        'Blends lush painterly foliage and luminous bioluminescence with cinematic depth-of-field, volumetric mist, and dramatic chiaroscuro lighting.',
      techniques: [
        'Volumetric silver mist layering for foreground, midground, and distant peaks',
        'Bioluminescent botanical highlights across lilies, orchids, and forest moss',
        'Anamorphic-inspired sanctuary framing with strong focal centerlines',
        'Controlled cool-to-warm color contrast guiding viewer focus',
      ],
      lightingAndMood:
        'Hushed, enchanted, and contemplative—silver crescent moonlight above deep emerald woods, softened by drifting luminous petals and warm amber portal light.',
      palette: [
        { name: 'Crescent Silver', hex: '#DCE6EE' },
        { name: 'Twilight Violet-Blue', hex: '#282E4A' },
        { name: 'Bioluminescent Teal', hex: '#3D9988' },
        { name: 'Portal Amber', hex: '#D48C4E' },
      ],
    },
    creativeDevelopment: [
      'Fantasy world and concept development',
      'Character visual development',
      'Atmospheric environment design',
      'Story-inspired illustration',
      'Colour palette and mood exploration',
      'Visual consistency across a fantasy series',
    ],
    aiAssistedWorkflow: [
      'Establish the story universe and its creative direction.',
      'Develop visual references for characters and environments.',
      'Explore atmosphere, lighting, colour and composition.',
      'Generate fantasy illustrations using appropriate AI tools.',
      'Refine selected visuals to maintain the intended artistic identity.',
      'Organize the artwork into a cohesive visual presentation.',
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Established the MoonMist Series fantasy world under PETALS Creative Studio with a focus on nocturnal mist, mystery, and wonder.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Completed',
        description:
          'Curated lighting, colour-script, and mossy ruin references to define the atmospheric grammar of Moonlight Veils.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'In Progress',
        description:
          'Developed atmospheric traveler silhouettes and series character mood studies aligned with sanctuary scale and lighting.',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'Completed',
        description:
          'Generated twilight forest environments and stone sanctuary keyframes using structured prompting in Google Gemini and Imagen.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Refined mist depth, glowing flora, and tonal balance in Adobe Photoshop while testing slow atmospheric push-ins in Google Veo and Google Flow.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'In Progress',
        description:
          'Organized the hero twilight illustration and cinematic sanctuary study into a cohesive series showcase; expanded series plates ongoing.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Google Veo', 'Google Flow', 'Adobe Photoshop'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Worldbuilding & Prompt Engineering',
        purpose: 'Developing MoonMist setting concepts and precision lighting/atmosphere prompt structures.',
      },
      {
        name: 'Imagen',
        roleCategory: 'Environment Concept Art',
        purpose: 'Synthesizing high-detail moonlit woodland landscapes and glowing floral environment studies.',
      },
      {
        name: 'Google Veo',
        roleCategory: 'Atmospheric Motion Study',
        purpose: 'Exploring gentle camera drift, drifting mist, and glowing petal motion across key twilight scenes.',
      },
      {
        name: 'Google Flow',
        roleCategory: 'Cinematic Scene Sequencing',
        purpose: 'Experimenting with atmospheric transitions and 2.39:1 visual continuity across sanctuary frames.',
      },
      {
        name: 'Adobe Photoshop',
        roleCategory: 'Look-Dev Refinement',
        purpose: 'Harmonizing silver moonlight, amber portal glow, and fine atmospheric mist textures.',
      },
    ],
    plannedOutputs: [
      'Expanded MoonMist Series environment gallery and world plates',
      'Dedicated series character portrait sheets',
      'Full atmospheric MoonMist concept motion reel',
    ],
    deliverables: [
      {
        title: 'MoonMist Twilight Sanctuary — Hero Artwork',
        format: 'Environment Illustration',
        status: 'Completed',
        description: 'Signature nocturnal forest illustration featuring crescent moon, glowing lilies, and drifting petals.',
      },
      {
        title: 'Atmospheric Sanctuary Archway Study',
        format: 'Cinematic Visual Study',
        status: 'Completed',
        description: 'Mood and lighting study showing a cloaked traveler before an ancient mossy stone portal.',
      },
      {
        title: 'MoonMist Series Motion & Lighting Slates',
        format: 'AI Video Exploration',
        status: 'In Progress',
        description: 'Slow 24fps push-in and moonlight atmosphere tests built in Google Veo and Flow.',
      },
      {
        title: 'Serialized MoonMist Illustrated Volumes',
        format: 'Publishing & Series Concept',
        status: 'Planned',
        description: 'Planned multi-part fantasy storytelling releases expanding the Moonlight Veils world.',
      },
    ],
    portfolioPresentation:
      'Present Moonlight Veils through a cinematic hero artwork, fantasy environment gallery, character studies and selected visual-development explorations.',
    creativeSkills:
      'Fantasy Concept Development, Visual Worldbuilding, Character Illustration, AI-Assisted Visual Production and Art Direction.',
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
    relatedIllustrations: [
      { label: 'MoonMist Twilight Sanctuary', imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg', plateVariant: 'moonmist' },
      { label: 'Atmospheric Sanctuary Study', imageUrl: '/src/assets/images/cinema_ai_film_still_1797057874847.jpg', plateVariant: 'cinema' },
    ],
    visualShowcase: [
      {
        id: 'mm-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'MoonMist Twilight Sanctuary',
        caption: 'Hero fantasy environment depicting crescent moonlight, drifting luminescent petals, and ancient mossed trees.',
        status: 'Completed',
        imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
        plateVariant: 'moonmist',
      },
      {
        id: 'mm-archway',
        showcaseGroup: 'Supporting Illustrations & Visual Studies',
        title: 'Atmospheric Sanctuary Study',
        caption: 'Cinematic threshold study balancing forest mist beams with warm amber portal light.',
        status: 'Completed',
        imageUrl: '/src/assets/images/cinema_ai_film_still_1797057874847.jpg',
        plateVariant: 'cinema',
      },
    ],
    videoSectionRef: '#video-animation',
  },
  {
    id: 'project-03-lumina-forest',
    number: 'Project 03',
    title: 'Lumina: The Forest That Forgot to Smile',
    category: "Children's Illustrated Storybook",
    filterGroup: "Children's Books & Stories",
    creativeFocus: 'Character Design | Storybook Illustration | Woodland Worldbuilding',
    projectType: "Original Children's Illustrated Storybook & Character Canon",
    disciplineTags: [
      "Children's Storytelling",
      'Character Design',
      'Character Consistency',
      'Storybook Illustration',
      'Woodland Worldbuilding',
    ],
    shortIntro:
      'A heartwarming children’s storybook following eight-year-old Lumina and her loyal squirrel companion Pip through an enchanted woodland.',
    statusBadge: 'Active Storybook Production · Completed Lead Scene & Canon',
    summary: [
      "The Forest That Forgot to Smile is a children's storytelling project built around Lumina and her woodland world.",
      'The project combines character-led storytelling with imaginative forest environments and illustrated scenes designed to create a warm, engaging storybook experience.',
    ],
    creativeVision:
      'To craft a gentle, heirloom-quality picture book where hand-painted watercolor warmth and unwavering character consistency invite young readers into a forest learning to smile again.',
    storytellingOverview:
      'Centers on an eight-year-old girl named Lumina and her expressive squirrel companion Pip as they journey through mossy roots, sunlit clearings, and quiet woodland mysteries to restore warmth to the forest.',
    intendedAudience:
      'Young readers, parents, educators, and children’s picture-book publishers seeking emotionally tender, visually cohesive illustrated stories.',
    projectStatus:
      'Active storybook production. Character reference specifications for Lumina and Pip and the flagship woodland encounter illustration are completed; sequential interior spreads and cover layouts are in progress.',
    originalIP: {
      attributionStatement:
        'Original children’s story concept, woodland narrative premise, and character designs for Lumina and Pip created by Prerana Kailash Pattnaik.',
      ipElements: [
        'Original story title and premise: The Forest That Forgot to Smile',
        'Established character canon for eight-year-old Lumina (hair, dress, socks, shoes, ribbon)',
        'Established companion canon for Pip (warm-orange squirrel with cream markings and acorn pendant)',
        'Sequential woodland scene choreography and picture-book storytelling structure',
      ],
      universeConnection:
        'A flagship title within PETALS Creative Studio’s Stories That Bloom children’s publishing slate, showcasing strict character continuity.',
      aiDistinctionNote:
        'The story, character designs, costume specifications, and narrative pacing are original creative IP; AI-assisted image generation and digital layout tools support visual execution under strict reference control.',
    },
    worldbuildingNotes: {
      summary:
        'A tactile storybook woodland built around mossy tree roots, fern clearings, soft golden canopy light, and intimate human-and-animal scale.',
      pillars: [
        {
          title: 'Sun-Dappled Moss Clearings',
          detail: 'Warm golden backlight filtering through layered woodland trunks to frame Lumina and Pip’s quiet conversations.',
        },
        {
          title: 'Classic Picture-Book Framing',
          detail: 'Deckled watercolor paper borders and balanced negative space tailored for children’s book typography.',
        },
        {
          title: 'Strict Visual Continuity',
          detail: 'Every costume detail—from Lumina’s sage-green ribbon to Pip’s acorn pendant—is locked across scenes.',
        },
      ],
    },
    characterSections: [
      {
        heading: 'Main Character: Lumina (Eight-Year-Old Girl)',
        description: 'Her established visual identity includes:',
        details: [
          'Long, flowing dark chocolate-brown wavy hair',
          'Sage-green floral dress',
          'Cream lace socks',
          'Brown Mary Jane shoes',
          'Large sage-green ribbon tied at the back of her hair',
        ],
      },
      {
        heading: 'Companion: Pip (Warm-Orange Squirrel)',
        description: 'Pip is a warm-orange squirrel with:',
        details: [
          'Cream muzzle, chest and belly',
          'Large expressive brown eyes',
          'Curled, bushy tail',
          'Thin dark cord necklace',
          'Small brown acorn pendant',
        ],
      },
    ],
    dossierCharacters: [
      {
        name: 'Lumina (Age 8)',
        role: 'Main Character — Eight-Year-Old Explorer',
        status: 'Established Canon',
        appearance:
          'Long, flowing dark chocolate-brown wavy hair with a large sage-green ribbon tied at the back, wearing a sage-green floral dress, cream lace socks, and brown Mary Jane shoes.',
        relationshipsAndCanon:
          'Warm, observant protagonist who forms a close woodland bond with Pip as they uncover why the forest forgot to smile.',
        palette: [
          { name: 'Sage Woodland', hex: '#6F8567' },
          { name: 'Chocolate Brown', hex: '#5A3A28' },
          { name: 'Cream Lace', hex: '#F4EFE4' },
        ],
        imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
        plateVariant: 'lumina',
      },
      {
        name: 'Pip',
        role: 'Companion — Warm-Orange Woodland Squirrel',
        status: 'Established Canon',
        appearance:
          'Warm-orange squirrel with cream muzzle, chest and belly, large expressive brown eyes, curled bushy tail, and a thin dark cord necklace holding a small brown acorn pendant.',
        relationshipsAndCanon:
          'Lumina’s loyal, expressive woodland companion accompanying her across key story scenes and forest discoveries.',
        palette: [
          { name: 'Warm Squirrel Orange', hex: '#D47A42' },
          { name: 'Cream Belly', hex: '#FAF5EA' },
          { name: 'Acorn Umber', hex: '#7A4B2A' },
        ],
        plateVariant: 'pip',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: true,
      styleTitle: 'PETALS Master Painting Style — Classic Watercolor Picture Book',
      styleSummary:
        'Warm, timeless storybook watercolor washes paired with delicate sepia-ink outlines, cold-press paper borders, and soft gouache highlights.',
      techniques: [
        'Translucent olive, moss, and golden-ochre watercolor washes',
        'Crisp storybook ink-and-watercolor character rendering',
        'Natural cold-press paper texture and vignette framing',
        'Gentle gouache accents illuminating woodland light and eyes',
      ],
      lightingAndMood:
        'Nurturing, nostalgic, and inviting—warm morning light breaking softly through mossy woodland trees.',
      palette: [
        { name: 'Moss Sage', hex: '#6F8567' },
        { name: 'Acorn Orange', hex: '#D47A42' },
        { name: 'Bark Brown', hex: '#5A3A28' },
        { name: 'Cold-Press Ivory', hex: '#F4EFE4' },
      ],
    },
    creativeDevelopment: [
      "Children's story development",
      'Character design and reference creation',
      'Character consistency across illustrations',
      'Woodland environment development',
      'Story scene planning',
      'Illustrated storybook production',
    ],
    aiAssistedWorkflow: [
      'Develop the story and identify its key scenes.',
      'Establish approved character references for Lumina and Pip.',
      'Define the woodland environment and artistic direction.',
      'Create visual compositions for important story moments.',
      'Generate and refine illustrations using AI-assisted tools.',
      'Arrange the selected artwork into a cohesive storybook sequence.',
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Created the narrative arc for The Forest That Forgot to Smile and defined its classic watercolor picture-book aesthetic.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Completed',
        description:
          'Identified pivotal woodland story beats and assembled botanical forest and picture-book composition references.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'Completed',
        description:
          'Locked strict visual references for Lumina (hair, sage-green dress, lace socks, Mary Janes, ribbon) and Pip (orange coat, cream chest, acorn pendant).',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'Completed',
        description:
          'Generated woodland encounter scenes and character consistency tests using Google Gemini, Imagen, and Nano Banana.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Refining character costume accuracy, facial expressions, and woodland palette continuity in Adobe Photoshop.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'In Progress',
        description:
          'Sequencing interior storybook spreads and cover layout mockups in Canva toward a complete book presentation.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Nano Banana', 'Adobe Photoshop', 'Canva'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Story & Scene Planning',
        purpose: 'Refining scene descriptions, pacing beats, and character-consistent prompt instructions.',
      },
      {
        name: 'Imagen',
        roleCategory: 'Storybook Illustration Generation',
        purpose: 'Producing warm watercolor woodland environments and character-focused picture-book scenes.',
      },
      {
        name: 'Nano Banana',
        roleCategory: 'Character Consistency Iteration',
        purpose: 'Testing multi-scene character fidelity so Lumina and Pip retain their signature details across pages.',
      },
      {
        name: 'Adobe Photoshop',
        roleCategory: 'Illustration Refinement',
        purpose: 'Retouching costume details, harmonizing paper textures, and polishing scene edges.',
      },
      {
        name: 'Canva',
        roleCategory: 'Book Layout & Spreads',
        purpose: 'Arranging illustrated plates, typography placement, and sample book cover and interior spreads.',
      },
    ],
    plannedOutputs: [
      'Complete illustrated picture-book manuscript',
      'Full cover design and print-ready interior spreads',
      'Digital and print children’s publishing editions',
    ],
    deliverables: [
      {
        title: 'Lumina & Pip Woodland Encounter Illustration',
        format: 'Completed Storybook Plate',
        status: 'Completed',
        description: 'Full watercolor woodland scene showcasing Lumina and Pip in conversation among mossy forest roots.',
      },
      {
        title: 'Lumina & Pip Character Reference Canon',
        format: 'Character Design Sheets',
        status: 'Completed',
        description: 'Approved costume, accessory, and companion consistency specifications across illustrations.',
      },
      {
        title: 'Interior Storybook Spreads & Cover Concepts',
        format: 'Book Layout & Sequencing',
        status: 'In Progress',
        description: 'Ongoing layout sequencing combining scenes and narrative text in Canva.',
      },
      {
        title: 'Complete Illustrated Storybook Edition',
        format: 'Publishing Output',
        status: 'Planned',
        description: 'Planned complete children’s book release under PETALS Creative Studio.',
      },
    ],
    portfolioPresentation:
      'Include character reference sheets, forest environment illustrations, story scenes, book cover design and selected interior pages.',
    creativeSkills:
      "Children's Visual Storytelling, Character Design, Character Consistency, Storybook Illustration and AI-Assisted Creative Production.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    relatedIllustrations: [
      { label: 'Lumina in the Woodland World', imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg', plateVariant: 'lumina' },
      { label: 'Pip — Squirrel Companion Study', plateVariant: 'pip' },
    ],
    visualShowcase: [
      {
        id: 'lum-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'Lumina & Pip in the Woodland World',
        caption: 'Watercolor storybook plate depicting Lumina meeting Pip among sun-dappled forest roots.',
        status: 'Completed',
        imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
        plateVariant: 'lumina',
      },
      {
        id: 'lum-pip',
        showcaseGroup: 'Character Portraits & Design Sheets',
        title: 'Pip — Squirrel Companion Study',
        caption: 'Character visual study detailing Pip’s warm-orange coat, cream chest, bushy tail, and acorn pendant.',
        status: 'Concept Study',
        plateVariant: 'pip',
      },
      {
        id: 'lum-spread',
        showcaseGroup: 'Storybook Artwork & Selected Pages',
        title: 'Storybook Page Layout & Framing Study',
        caption: 'Two-page picture-book composition study balancing full-bleed watercolor art and readable text margins.',
        status: 'In Progress',
        plateVariant: 'storybook_spread',
      },
    ],
  },
  {
    id: 'project-04-flora-whispers',
    number: 'Project 04',
    title: 'Flora: Whispers in the Wind',
    category: 'Character Illustration & Short-Video Project',
    filterGroup: 'Character & Video',
    creativeFocus: 'Character Visual Development | AI Illustration | Short-Form Video',
    projectType: 'Original Character Visual Development & Still-to-Motion Video Study',
    disciplineTags: [
      'Character Visual Development',
      'Generative AI Illustration',
      'Costume & Identity Consistency',
      'Image-to-Video Motion',
      'Botanical Art Direction',
    ],
    shortIntro:
      'A character-focused creative exploration translating Flora’s established botanical identity from still watercolor-inspired portraits into short-form motion.',
    statusBadge: 'Completed Character Study · Short-Video Exploration',
    summary: [
      'Flora: Whispers in the Wind is a character-focused creative project developed through Generative AI illustrations and a short video.',
      'The project explores how an original character can be expressed through distinctive visual identity, expressive illustrations and motion-based storytelling.',
    ],
    creativeVision:
      'To preserve poetic stillness, botanical delicacy, and strict character fidelity when transitioning an original illustrated character from portrait art into gentle wind-swept motion.',
    storytellingOverview:
      'An intimate, mood-driven character study centered on quiet natural movement—breeze through hair and fabric, soft botanical framing, and expressive poise.',
    intendedAudience:
      'Creative directors, animation/AI video collaborators, and art audiences interested in character-consistent still-to-motion storytelling.',
    projectStatus:
      'Character visual identity and botanical watercolor references are established; Generative AI illustrations and short-video motion tests are actively curated together.',
    originalIP: {
      attributionStatement:
        'Original character Flora, her signature visual identity canon, and the Whispers in the Wind creative direction developed by Prerana Kailash Pattnaik.',
      ipElements: [
        'Original character identity and poetic concept for Flora: Whispers in the Wind',
        'Fixed visual traits: dark brown-black hair, long braid, small flower hair accessory, and ivory/off-white dress',
        'Botanical watercolor sensitivity adapted from personal sketchbook practice (@petals.illustrations)',
        'Still-to-motion visual continuity framework ensuring character traits hold in video',
      ],
      universeConnection:
        'Bridges Prerana’s personal botanical watercolor art practice (@petals.illustrations) with AI character animation exploration.',
      aiDistinctionNote:
        'Flora’s character design, appearance rules, and poetic direction are original creative IP; AI-generated character illustrations and image-to-video motion sequences are technical visual executions.',
    },
    worldbuildingNotes: {
      summary:
        'Anchored in serene botanical meadows and soft natural light—where subtle breeze movement brings hair, petals, and ivory fabric gently to life.',
      pillars: [
        {
          title: 'Botanical Sketchbook Grounding',
          detail: 'Informed directly by hand-painted rose and petal watercolor studies to preserve organic color softness.',
        },
        {
          title: 'Identity Lock Across Motion',
          detail: 'Strict preservation of Flora’s long braid, small flower hair accessory, and ivory dress across every still and moving frame.',
        },
        {
          title: 'Poetic Wind Pacing',
          detail: 'Subtle, unhurried movement emphasizing grace, breath, and atmosphere over rapid cuts.',
        },
      ],
    },
    characterSections: [
      {
        heading: "Flora's Established Visual Identity",
        details: [
          'Dark brown-black hair',
          'Long braid',
          'Small flower hair accessory',
          'Ivory/off-white dress',
        ],
      },
    ],
    dossierCharacters: [
      {
        name: 'Flora',
        role: 'Protagonist — Character Illustration & Short-Video Subject',
        status: 'Established Canon',
        appearance:
          'Dark brown-black hair worn in a long braid adorned with a small flower hair accessory, dressed in a flowing ivory/off-white dress.',
        relationshipsAndCanon:
          'Central character of Whispers in the Wind, embodying tranquil botanical grace across portrait illustrations and short-form motion.',
        palette: [
          { name: 'Espresso Braid', hex: '#2B2421' },
          { name: 'Ivory Linen', hex: '#F7F4EC' },
          { name: 'Meadow Sage', hex: '#6F8A75' },
        ],
        plateVariant: 'flora',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: true,
      styleTitle: 'Botanical Watercolor & Lyrical Still-to-Motion Direction',
      styleSummary:
        'Rooted in personal floral watercolor studies—combining warm ivory paper tones, sage foliage, and blush petal accents with delicate motion.',
      techniques: [
        'Botanical watercolor reference pairing from hand-painted sketchbook studies',
        'Clean portrait silhouettes preserving braid and floral hairpiece detail',
        'Gentle natural lighting with soft atmospheric depth',
        'Controlled image-to-video motion preserving costume and facial consistency',
      ],
      lightingAndMood:
        'Airy, poetic, and serene—late-afternoon breeze across soft meadow light and ivory fabric.',
      palette: [
        { name: 'Botanical Sage', hex: '#6F8A75' },
        { name: 'Blush Petal', hex: '#D9A394' },
        { name: 'Ivory Dress', hex: '#F7F4EC' },
        { name: 'Deep Espresso', hex: '#2B2421' },
      ],
    },
    creativeDevelopment: [
      'Character appearance and visual identity',
      'Character illustration',
      'Costume and appearance consistency',
      'Visual exploration and composition',
      'Short-video creative production',
      'Still-to-motion storytelling',
    ],
    aiAssistedWorkflow: [
      "Establish Flora's character identity and visual references.",
      'Explore character poses, expressions and compositions.',
      'Generate character illustrations using appropriate AI tools.',
      'Plan visual moments for the short video.',
      'Explore AI-assisted video generation.',
      'Review the final visuals for character consistency and presentation quality.',
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Defined the poetic short-form character concept and grounded the visual direction in botanical watercolor aesthetics.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Completed',
        description:
          'Curated hand-painted botanical watercolor studies and wind-motion portrait compositions as creative anchors.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'Completed',
        description:
          'Locked Flora’s visual identity—dark brown-black hair in a long braid, small flower hair accessory, and ivory/off-white dress.',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'Completed',
        description:
          'Generated expressive character poses and portrait compositions via Google Gemini and Imagen.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Tested still-to-motion wind animations using Kling AI, Runway, and Google Veo, paired with consistency retouching in Adobe Photoshop.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'In Progress',
        description:
          'Curating Flora’s portrait plates, botanical references, and short-video study into a cohesive character showcase.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Kling AI', 'Runway', 'Google Veo', 'Adobe Photoshop'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Character Prompt Design',
        purpose: 'Structuring consistent character trait prompts for Flora’s braid, flower accessory, and ivory dress.',
      },
      {
        name: 'Imagen',
        roleCategory: 'Character Illustration',
        purpose: 'Generating expressive character portraits and serene botanical composition studies.',
      },
      {
        name: 'Kling AI',
        roleCategory: 'Image-to-Video Motion',
        purpose: 'Testing natural wind motion on hair braids and fabric while maintaining character likeness.',
      },
      {
        name: 'Runway',
        roleCategory: 'AI Video Exploration',
        purpose: 'Experimenting with gentle camera movement and atmospheric breeze pacing for short-form video moments.',
      },
      {
        name: 'Google Veo',
        roleCategory: 'Cinematic Motion Synthesis',
        purpose: 'Exploring smooth still-to-motion visual continuity across expressive character beats.',
      },
      {
        name: 'Adobe Photoshop',
        roleCategory: 'Visual Consistency Refinement',
        purpose: 'Cleaning portrait details and verifying costume and hair-accessory accuracy prior to motion tests.',
      },
    ],
    plannedOutputs: [
      'Final polished short-form character animation reel',
      'Expanded botanical portrait series for @petals.illustrations showcase',
    ],
    deliverables: [
      {
        title: 'Flora Character Identity & Portrait Plate',
        format: 'Character Visual Study',
        status: 'Completed',
        description: 'Established character portrait concept plate codifying Flora’s braid, flower hairpiece, and ivory dress.',
      },
      {
        title: 'Botanical Watercolor Reference Study',
        format: 'Hand-Painted Sketchbook Art',
        status: 'Completed',
        description: 'Original watercolor rose and falling petals study informing Flora’s natural palette and delicate mood.',
      },
      {
        title: 'Whispers in the Wind — Short-Video Motion Study',
        format: 'AI Video Sequence',
        status: 'In Progress',
        description: '4:5 portrait still-to-motion exploration testing subtle wind movement and character consistency.',
      },
      {
        title: 'Final Edited Short-Form Reel',
        format: 'Completed Media Release',
        status: 'Planned',
        description: 'Planned cohesive short-video showcase uniting Flora’s portraits and motion clips.',
      },
    ],
    portfolioPresentation:
      "Show Flora's character portrait, selected illustrations, visual references and the short video together.",
    creativeSkills:
      'Character Visual Development, Generative AI Illustration, Visual Consistency, AI Video Exploration and Creative Production.',
    liveUrl: 'https://www.instagram.com/petals.illustrations/',
    liveLabel: 'Explore Project',
    plateVariant: 'flora',
    relatedIllustrations: [
      { label: 'Flora — Botanical Portrait Plate', plateVariant: 'flora' },
      { label: 'Botanical Watercolor Reference', imageUrl: '/src/assets/images/petals_botanical_watercolor_1797059165370.jpg', plateVariant: 'botanical' },
    ],
    visualShowcase: [
      {
        id: 'fl-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'Flora — Botanical Portrait Plate',
        caption: 'Representative botanical portrait plate expressing Flora’s serene, wind-swept visual theme.',
        status: 'Concept Study',
        plateVariant: 'flora',
      },
      {
        id: 'fl-botanical',
        showcaseGroup: 'Supporting Illustrations & Visual Studies',
        title: 'Botanical Watercolor Reference',
        caption: 'Hand-painted sketchbook watercolor study of blush-copper roses and drifting petals guiding Flora’s palette.',
        status: 'Completed',
        imageUrl: '/src/assets/images/petals_botanical_watercolor_1797059165370.jpg',
        plateVariant: 'botanical',
      },
    ],
    videoSectionRef: '#video-animation',
  },
  {
    id: 'project-05-little-pencil',
    number: 'Project 05',
    title: 'The Little Pencil Who Found His Place',
    category: "Original Children's Story & Illustrated Book",
    filterGroup: "Children's Books & Stories",
    creativeFocus: "Character Creation | Children's Storytelling | Illustration",
    projectType: "Original Children's Story & Character-Led Picture Book",
    disciplineTags: [
      "Children's Storytelling",
      'Character Naming & Creation',
      'Stationery Worldbuilding',
      'Book Illustration',
      'Publishing Layout',
    ],
    shortIntro:
      'An original children’s picture book set in a cheerful stationery world led by Dottie Pencil and four distinctively named crayon friends.',
    statusBadge: 'Active Book Development · Established Cast & Story',
    summary: [
      "The Little Pencil Who Found His Place is an original children's story developed through storytelling, character illustrations and book creation.",
      'The project explores a playful character-based world, using expressive stationery characters and illustrated scenes to communicate a meaningful story for young readers.',
    ],
    creativeVision:
      'To turn everyday drawing tools—a humble pencil and colorful crayons—into endearing, personality-rich storybook characters that teach children every voice has a meaningful place.',
    storytellingOverview:
      'Follows Dottie Pencil as he discovers how his crisp lines and sketches complement the vibrant energy of the crayon companions, celebrating teamwork, individuality, and creative confidence.',
    intendedAudience:
      'Early readers, young children, parents, and elementary classrooms looking for uplifting, character-driven picture books.',
    projectStatus:
      'Active children’s book development. Story narrative, fixed character name Dottie Pencil, and crayon cast (Berry Pink, Bun Black, Bloo Blue, Sunny Yellow) are established; interior page layouts and final illustrations are in progress.',
    originalIP: {
      attributionStatement:
        'Original children’s story, stationery world concept, and character naming system created by Prerana Kailash Pattnaik.',
      ipElements: [
        'Original story narrative: The Little Pencil Who Found His Place',
        'Fixed main character identity: Dottie Pencil',
        'Signature crayon naming convention (cute first name + colour): Berry Pink, Bun Black, Bloo Blue, Sunny Yellow',
        'Expressive character interaction dynamics and picture-book scene structure',
      ],
      universeConnection:
        'Part of PETALS Creative Studio’s Stories That Bloom children’s publishing collection.',
      aiDistinctionNote:
        'All character names, personalities, story dialogue, and book concepts are original creative IP; AI-assisted visual drafts and layout software support illustration and publishing exploration.',
    },
    worldbuildingNotes: {
      summary:
        'A warm, playful desk-and-sketchbook universe scaled to stationery characters—where paper sheets, pencil shavings, and crayon boxes become imaginative story stages.',
      pillars: [
        {
          title: 'Playful Stationery Scale',
          detail: 'Everyday art desks and open sketchpads reimagined as bustling landscapes for Dottie Pencil and his friends.',
        },
        {
          title: 'Color-Coded Personality',
          detail: 'Each crayon’s name and hue—Berry Pink, Bun Black, Bloo Blue, Sunny Yellow—drives clear visual contrast and expressive humor.',
        },
        {
          title: 'Expressive Silhouette Clarity',
          detail: 'Simple, unmistakable silhouettes designed for instant recognition by young readers across every spread.',
        },
      ],
    },
    characterSections: [
      {
        heading: 'Main Character',
        details: ['Dottie Pencil (fixed name of the main pencil character)'],
      },
      {
        heading: 'Crayon Characters',
        description: 'Distinctive naming style: a cute first name followed by the colour name.',
        details: ['Berry Pink', 'Bun Black', 'Bloo Blue', 'Sunny Yellow'],
      },
    ],
    dossierCharacters: [
      {
        name: 'Dottie Pencil',
        role: 'Main Character — Fixed Protagonist',
        status: 'Established Canon',
        appearance:
          'Warm golden-ochre wooden pencil with sharpened graphite tip and rosy pink eraser cap, designed with expressive storybook posture and charm.',
        relationshipsAndCanon:
          'The fixed protagonist whose search for belonging unites him with the crayon crew and reveals the value of every creative tool.',
        palette: [
          { name: 'Pencil Gold', hex: '#F4C768' },
          { name: 'Wood Shaving', hex: '#F5DFC4' },
          { name: 'Eraser Rose', hex: '#E8939A' },
        ],
        plateVariant: 'dottie',
      },
      {
        name: 'Berry Pink, Bun Black, Bloo Blue & Sunny Yellow',
        role: 'Supporting Crayon Cast',
        status: 'Established Canon',
        appearance:
          'Four brightly wrapped crayon companions—each following the distinctive cute first-name + colour naming style with complementary vibrant hues.',
        relationshipsAndCanon:
          'Ensemble companions whose colorful personalities challenge and ultimately celebrate Dottie Pencil’s unique place in the story.',
        palette: [
          { name: 'Berry Pink', hex: '#D96B8A' },
          { name: 'Bun Black', hex: '#2E3230' },
          { name: 'Bloo Blue', hex: '#4A86B8' },
          { name: 'Sunny Yellow', hex: '#F0C04E' },
        ],
        plateVariant: 'dottie',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: false,
      styleTitle: "Playful Storybook Illustration & Clean Children's Publishing Aesthetic",
      styleSummary:
        'Cheerful, high-clarity children’s illustration blending warm textured cream paper backgrounds with crisp silhouettes and joyful crayon hues.',
      techniques: [
        'Bold, child-friendly character silhouettes and expressive poses',
        'Clean vector-supported and hand-refined linework for crisp print clarity',
        'Vibrant yet harmonious stationery color palette against warm ivory spreads',
        'Balanced text-and-art page layouts crafted for early readers',
      ],
      lightingAndMood:
        'Bright, uplifting, and heartwarming—full of curiosity, playful energy, and gentle encouragement.',
      palette: [
        { name: 'Pencil Ochre', hex: '#F4C768' },
        { name: 'Berry Pink', hex: '#D96B8A' },
        { name: 'Bloo Blue', hex: '#4A86B8' },
        { name: 'Warm Sketchbook', hex: '#FAF4EB' },
      ],
    },
    creativeDevelopment: [
      "Original children's story development",
      'Character naming and personality exploration',
      'Character illustration and visual references',
      'Expressive character poses',
      'Story scene illustration',
      'Illustrated book development',
    ],
    aiAssistedWorkflow: [
      'Develop the story concept and narrative sequence.',
      'Establish the main character and supporting cast.',
      'Create visual references for Dottie Pencil and the crayons.',
      'Explore character expressions, interactions and story scenes.',
      'Generate and refine illustrations using AI-assisted workflows.',
      "Arrange the illustrations into a cohesive children's book.",
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Authored the uplifting story concept centered on creativity, belonging, and self-discovery for young readers.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Completed',
        description:
          'Mapped the narrative sequence and defined the playful stationery world tone and color mood.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'Completed',
        description:
          'Locked the fixed protagonist name Dottie Pencil and the four crayon names: Berry Pink, Bun Black, Bloo Blue, and Sunny Yellow.',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'In Progress',
        description:
          'Generating character pose explorations and cheerful stationery scene concepts via Google Gemini and Imagen.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Cleaning character shapes, expressions, and crisp vector/raster details across Adobe Photoshop and Adobe Illustrator.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'In Progress',
        description:
          'Arranging cover drafts and sample interior spreads in Canva toward a complete children’s book edition.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Canva', 'Adobe Photoshop', 'Adobe Illustrator'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Story & Character Ideation',
        purpose: 'Refining narrative flow, dialogue beats, and scene-by-scene character interactions.',
      },
      {
        name: 'Imagen',
        roleCategory: 'Visual Scene Exploration',
        purpose: 'Generating playful stationery-world scene concepts and character expression studies.',
      },
      {
        name: 'Adobe Illustrator',
        roleCategory: 'Crisp Character & Shape Craft',
        purpose: 'Refining clean silhouettes, pencil geometry, and scalable vector-clean character elements.',
      },
      {
        name: 'Adobe Photoshop',
        roleCategory: 'Texturing & Scene Polishing',
        purpose: 'Adding paper warmth, shading adjustments, and expressive character detail fixes.',
      },
      {
        name: 'Canva',
        roleCategory: 'Book Layout & Spread Design',
        purpose: 'Composing cover concepts, typography pairing, and sample two-page storybook spreads.',
      },
    ],
    plannedOutputs: [
      'Complete illustrated children’s picture book',
      'Finalized print and digital book cover & interior spreads',
      'Classroom & young-reader activity companions',
    ],
    deliverables: [
      {
        title: 'Story Manuscript & Character Naming Canon',
        format: 'Story & IP Foundation',
        status: 'Completed',
        description: 'Established narrative sequence and fixed character roster (Dottie Pencil, Berry Pink, Bun Black, Bloo Blue, Sunny Yellow).',
      },
      {
        title: 'Dottie Pencil & The Crayons Character Lineup',
        format: 'Character Concept Plate',
        status: 'Completed',
        description: 'Core visual lineup establishing proportions and color identities across all five stationery characters.',
      },
      {
        title: 'Selected Story Scenes & Spread Layouts',
        format: 'Book Production Drafts',
        status: 'In Progress',
        description: 'Interior sample page spreads and expressive character poses under active refinement.',
      },
      {
        title: 'Published Children’s Book Edition',
        format: 'Publishing Output',
        status: 'Planned',
        description: 'Planned complete illustrated book release for young readers.',
      },
    ],
    portfolioPresentation:
      'Showcase Dottie Pencil, the crayon character lineup, selected story illustrations, book cover and sample interior pages.',
    creativeSkills:
      "Children's Storytelling, Character Design, Character Development, Illustration Direction and Illustrated Publishing.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    plateVariant: 'dottie',
    relatedIllustrations: [
      { label: 'Dottie Pencil & The Crayons Lineup', plateVariant: 'dottie' },
      { label: 'Storybook Spread Layout Study', plateVariant: 'storybook_spread' },
    ],
    visualShowcase: [
      {
        id: 'dp-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'Dottie Pencil & The Crayons Lineup',
        caption: 'Representative character plate introducing Dottie Pencil alongside Berry Pink, Bun Black, Bloo Blue, and Sunny Yellow.',
        status: 'Concept Study',
        plateVariant: 'dottie',
      },
      {
        id: 'dp-spread',
        showcaseGroup: 'Storybook Artwork & Selected Pages',
        title: 'Storybook Spread Layout Study',
        caption: 'Picture-book spread composition balancing character illustration space with early-reader text flow.',
        status: 'In Progress',
        plateVariant: 'storybook_spread',
      },
    ],
  },
  {
    id: 'project-06-alora-mermaid',
    number: 'Project 06',
    title: 'Alora: The Little Mermaid',
    category: "Children's Fantasy Story | Illustration | Animation",
    filterGroup: 'Character & Video',
    creativeFocus: 'Fantasy Character Development | Underwater Worldbuilding | Storybook Production',
    projectType: "Multi-Format Children's Fantasy, Storybook & Animation Exploration",
    disciplineTags: [
      'Fantasy Character Development',
      'Underwater Worldbuilding',
      "Children's Storytelling",
      'Storybook Production',
      'Animation Exploration',
    ],
    shortIntro:
      'An original children’s fantasy project uniting mermaid character development, underwater worldbuilding, storybook layouts, and animation clips.',
    statusBadge: 'Multi-Format Development · Illustration & Motion',
    summary: [
      "Alora: The Little Mermaid is an original children's fantasy project developed across storytelling, illustrations, animations and storybook formats.",
      'The project explores a magical mermaid character and an imaginative underwater world through visual storytelling.',
    ],
    creativeVision:
      'To create a cohesive children’s fantasy experience where one enchanting mermaid character seamlessly inhabits illustrated storybook pages and gentle animated clips.',
    storytellingOverview:
      'Follows young mermaid Alora on imaginative underwater adventures—combining sunlit reef exploration, playful wonder, and gentle emotional storytelling tailored for children.',
    intendedAudience:
      'Young children, families, and animation/publishing collaborators interested in cross-format fantasy storytelling.',
    projectStatus:
      'Multi-format creative development. Alora’s character identity and underwater mood foundations are established; storybook scenes and AI animation trials are in active development.',
    originalIP: {
      attributionStatement:
        'Original children’s fantasy story, protagonist Alora, and underwater world concepts developed by Prerana Kailash Pattnaik under PETALS Creative Studio.',
      ipElements: [
        'Original children’s mermaid character Alora and her sunlit reef story concept',
        'Child-friendly underwater worldbuilding tailored across both book and motion formats',
        'Cohesive cross-medium visual language bridging static spreads and animated clips',
      ],
      universeConnection:
        'Connects PETALS Creative Studio’s storybook publishing craft with emerging AI animation workflows.',
      aiDistinctionNote:
        'Alora’s character concept, story, and cross-format creative direction are original IP; AI-generated visuals and motion clips serve as production explorations.',
    },
    worldbuildingNotes: {
      summary:
        'An approachable, sunlit oceanic reef filled with gentle seafoam currents, pastel coral gardens, and luminous underwater depth designed for young imaginations.',
      pillars: [
        {
          title: 'Sunlit Coral Gardens',
          detail: 'Warm water caustics and soft seafoam-teal washes creating an inviting, non-threatening underwater realm for children.',
        },
        {
          title: 'Cross-Format Continuity',
          detail: 'Character proportions and palette cues harmonized so Alora feels identical on a storybook page and in motion.',
        },
        {
          title: 'Gentle Aquatic Motion',
          detail: 'Fluid swimming arcs, drifting bubbles, and swaying kelp supporting calm animated storytelling.',
        },
      ],
    },
    characterSections: [
      {
        heading: 'Lead Character & Underwater World',
        details: [
          'Alora — imaginative young mermaid protagonist crafted for children’s storytelling',
          'Sunlit reef color palette blending seafoam teal, coral blush, and deep forest-ocean contrast',
          'Underwater world companions framing her ocean discoveries',
        ],
      },
    ],
    dossierCharacters: [
      {
        name: 'Alora',
        role: 'Protagonist — The Little Mermaid',
        status: 'Established Canon',
        appearance:
          'Young children’s fantasy mermaid defined by oceanic seafoam-teal tail tones, warm coral-blush accents, and approachable storybook proportions.',
        relationshipsAndCanon:
          'Curious, gentle hero exploring an imaginative underwater fantasy world across illustrated spreads and short animation clips.',
        palette: [
          { name: 'Reef Seafoam', hex: '#5A9E96' },
          { name: 'Coral Blush', hex: '#F2C6BD' },
          { name: 'Deep Ocean', hex: '#11241C' },
        ],
        plateVariant: 'alora',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: true,
      styleTitle: 'Luminous Underwater Watercolor & Motion Storybook Style',
      styleSummary:
        'Translucent turquoise and seafoam washes accented with coral-peach highlights, designed to preserve storybook charm across both print layouts and After Effects motion compositing.',
      techniques: [
        'Luminous aquatic gradients and soft caustic light rays',
        'Clean, appealing character silhouettes tailored for young audiences',
        'Storybook page framing paired with gentle After Effects parallax and motion',
        'Consistent coral-and-seafoam color grading across stills and video clips',
      ],
      lightingAndMood:
        'Bright, magical, and wondrous—sunbeams dancing beneath calm turquoise waves.',
      palette: [
        { name: 'Seafoam Turquoise', hex: '#5A9E96' },
        { name: 'Shell Blush', hex: '#F2C6BD' },
        { name: 'Abyssal Pine', hex: '#11241C' },
      ],
    },
    creativeDevelopment: [
      'Mermaid character development',
      'Fantasy story exploration',
      'Underwater environment concepts',
      'Character illustrations',
      'Storybook visual development',
      'Animated storytelling',
    ],
    aiAssistedWorkflow: [
      'Develop the story concept and character identity.',
      'Establish the visual direction of the underwater world.',
      'Explore character designs and environment references.',
      'Plan illustrations around the story sequence.',
      'Develop AI-assisted visual and motion content using the tools actually used.',
      'Present the illustrations, book and animation as connected creative outputs.',
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Defined Alora’s children’s fantasy story premise and multi-format direction bridging illustration, books, and animation.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Completed',
        description:
          'Established underwater reef lighting references and cross-referenced aquatic palette studies.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'Completed',
        description:
          'Created Alora’s signature mermaid character identity and palette tailored for young audiences.',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'In Progress',
        description:
          'Generating Alora character illustrations and underwater reef environments using Google Gemini and Imagen.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Developing underwater motion clips in Google Veo and Kling AI, composited in After Effects with storybook layouts prepared in Canva.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'In Progress',
        description:
          'Uniting character art, storybook spreads, and motion trials as connected creative outputs; full book and animation reel ongoing.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Google Veo', 'Kling AI', 'After Effects', 'Canva'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Story & Scene Ideation',
        purpose: 'Shaping child-friendly underwater story beats and consistent scene prompts.',
      },
      {
        name: 'Imagen',
        roleCategory: 'Character & Reef Art',
        purpose: 'Generating luminous underwater environment studies and character scene concepts.',
      },
      {
        name: 'Google Veo',
        roleCategory: 'AI Video Generation',
        purpose: 'Exploring smooth underwater swimming and gentle reef current animations.',
      },
      {
        name: 'Kling AI',
        roleCategory: 'Character Motion Clips',
        purpose: 'Testing expressive character motion and aquatic hair/fin movement from key stills.',
      },
      {
        name: 'After Effects',
        roleCategory: 'Compositing & Motion Polish',
        purpose: 'Combining animated clips, subtle light particles, and storybook motion title elements.',
      },
      {
        name: 'Canva',
        roleCategory: 'Storybook Page Layouts',
        purpose: 'Organizing illustrated story scenes into clean picture-book spreads.',
      },
    ],
    plannedOutputs: [
      'Complete illustrated Alora children’s storybook',
      'Cohesive animated short story sequence',
      'Expanded underwater companion character sheets',
    ],
    deliverables: [
      {
        title: 'Alora Character Visual Study',
        format: 'Character Concept Plate',
        status: 'Completed',
        description: 'Established mermaid character concept plate and underwater palette definition.',
      },
      {
        title: 'Underwater World Mood Reference',
        format: 'Environment Visual Reference',
        status: 'Completed',
        description: 'Watercolor underwater sanctuary reference guiding reef caustics, coral arches, and seafoam tones.',
      },
      {
        title: 'Storybook Pages & Animation Clip Trials',
        format: 'Multi-Format Production',
        status: 'In Progress',
        description: 'Active development of sequential storybook layouts alongside Kling AI and Google Veo motion clips.',
      },
      {
        title: 'Final Alora Book & Animated Story Release',
        format: 'Publishing & Media',
        status: 'Planned',
        description: 'Planned combined storybook and short animated storytelling showcase.',
      },
    ],
    portfolioPresentation:
      "Include Alora's character artwork, underwater environment illustrations, selected story scenes, book pages and available animation clips.",
    creativeSkills:
      "Fantasy Character Development, Environment Design, Children's Visual Storytelling, AI Illustration and Animation Exploration.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    plateVariant: 'alora',
    relatedIllustrations: [
      { label: 'Alora — The Little Mermaid Study', plateVariant: 'alora' },
      { label: 'Underwater World Mood Reference', imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg', plateVariant: 'rosebella' },
    ],
    visualShowcase: [
      {
        id: 'al-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'Alora — The Little Mermaid Study',
        caption: 'Character concept plate establishing Alora’s oceanic silhouette, seafoam hues, and coral accents.',
        status: 'Concept Study',
        plateVariant: 'alora',
      },
      {
        id: 'al-mood',
        showcaseGroup: 'Supporting Illustrations & Visual Studies',
        title: 'Underwater World Mood Reference',
        caption: 'Watercolor underwater lighting and reef palette reference informing Alora’s aquatic environment direction.',
        status: 'Completed',
        imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
        plateVariant: 'rosebella',
      },
    ],
    videoSectionRef: '#video-animation',
  },
  {
    id: 'project-07-starberry-skies',
    number: 'Project 07',
    title: "Aura's Magical Journey in Starberry Skies",
    category: "Original Children's Fantasy Universe | Teaser",
    filterGroup: 'Fantasy Universes',
    creativeFocus: 'Whimsical Worldbuilding | Fantasy Illustration | Animated Storytelling',
    projectType: "Original Children's Fantasy Universe & Teaser Introduction",
    disciplineTags: [
      'Whimsical Worldbuilding',
      'Fantasy Illustration',
      'Teaser Production',
      'Audio-Visual Storytelling',
      "Children's Fantasy IP",
    ],
    shortIntro:
      'A teaser introduction to Starberry Skies—a whimsical fantasy world of candy cottages, floating clouds, Aura, and magical adventures yet to unfold.',
    statusBadge: 'Teaser Introduction · Future Releases Planned',
    summary: [
      "Welcome to Aura's Magical Journey in Starberry Skies—a whimsical fantasy world where candy cottages, floating clouds, magical friends and heartwarming adventures come to life.",
      'This teaser offers the very first glimpse into a story universe created to inspire wonder, imagination and joy for children and dreamers of all ages.',
    ],
    creativeVision:
      'To create a colourful, imaginative fantasy universe filled with charming characters, magical environments and stories that encourage wonder and creativity.',
    storytellingOverview:
      'Currently presented as an introductory teaser—inviting children and dreamers into Starberry Skies ahead of future illustrated storybooks, expanded character worlds, and animated stories.',
    intendedAudience:
      'Children, families, and dreamers of all ages who love whimsical, colorful fantasy realms.',
    projectStatus:
      'Teaser introduction. Initial universe concept, Aura’s visual direction, and teaser media explorations are underway; future storybooks and animated stories are coming soon.',
    originalIP: {
      attributionStatement:
        'Original Starberry Skies universe, protagonist Aura, whimsical candy-cottage worldbuilding, and teaser concept authored by Prerana Kailash Pattnaik under PETALS Creative Studio.',
      ipElements: [
        'Original children’s fantasy universe: Starberry Skies',
        'Protagonist Aura and planned magical companion cast',
        'Signature whimsical motifs: candy cottages, floating clouds, and starlit pastel skies',
        'Multi-format universe roadmap spanning teaser media, storybooks, and animated stories',
      ],
      universeConnection:
        'Newest whimsical children’s fantasy universe under PETALS Creative Studio, introduced first through a curated teaser experience.',
      aiDistinctionNote:
        'Starberry Skies’ world concept, Aura’s story, and creative vision are original IP; AI-generated teaser visuals, motion clips, and Lyria music trials are exploratory production assets.',
    },
    worldbuildingNotes: {
      summary:
        'A joyful skybound realm where pastel candy cottages rest upon soft floating clouds, illuminated by gentle starlight and cheerful color.',
      pillars: [
        {
          title: 'Candy-Inspired Cottages',
          detail: 'Playful storybook architecture crafted with sweet pastel hues and warm, inviting fantasy charm.',
        },
        {
          title: 'Floating Cloud Landscapes',
          detail: 'Sky-island geography drifting through soft blush-and-periwinkle skies that spark imaginative wonder.',
        },
        {
          title: 'Teaser-First Universe Framing',
          detail: 'Designed specifically to introduce the mood and promise of Starberry Skies without overstating finished book/series volumes.',
        },
      ],
    },
    characterSections: [
      {
        heading: 'Teaser Universe Focus',
        details: [
          'Aura — joyful dreamer guiding audiences into Starberry Skies',
          'Magical Friends of Starberry Skies (supporting cast planned for upcoming stories)',
          'Candy cottages, floating clouds, and whimsical sky-island settings',
        ],
      },
    ],
    dossierCharacters: [
      {
        name: 'Aura',
        role: 'Protagonist — Dreamer of Starberry Skies',
        status: 'Developing Canon',
        appearance:
          'Whimsical fantasy protagonist harmonized with pastel starberry-blush, cloud-ivory, and twilight-periwinkle storybook hues.',
        relationshipsAndCanon:
          'The heart of Starberry Skies—welcoming young audiences and dreamers into a universe of magical friends and heartwarming adventures.',
        palette: [
          { name: 'Starberry Blush', hex: '#E9C5C7' },
          { name: 'Sky Periwinkle', hex: '#7F8FA6' },
          { name: 'Cloud Ivory', hex: '#FAF8F4' },
        ],
        plateVariant: 'aura',
      },
    ],
    artDirection: {
      usesPetalsMasterStyle: true,
      styleTitle: 'Whimsical Pastel Watercolor & Dreamy Teaser Direction',
      styleSummary:
        'Combines soft blush-rose, lavender-blue, and warm copper-starlight tones with uplifting teaser pacing and gentle musical atmosphere.',
      techniques: [
        'Pastel watercolor-inspired sky washes and luminous star highlights',
        'Playful architectural silhouettes for candy cottages and cloud islands',
        'Teaser title-card integration and smooth motion transitions',
        'Audio-visual synchronization pairing motion tests with generative score sketches',
      ],
      lightingAndMood:
        'Joyful, dreamy, and wonder-filled—like stepping onto a soft floating cloud at starlit dawn.',
      palette: [
        { name: 'Starberry Pink', hex: '#E9C5C7' },
        { name: 'Twilight Slate-Blue', hex: '#7F8FA6' },
        { name: 'Warm Star Copper', hex: '#B46B43' },
        { name: 'Cloud White', hex: '#FAF8F4' },
      ],
    },
    creativeDevelopment: [
      'Whimsical fantasy worldbuilding',
      'Character and story development',
      'Candy-inspired fantasy environments',
      'Floating cloud and magical landscape concepts',
      'Fantasy illustration',
      'Teaser and animated storytelling exploration',
    ],
    aiAssistedWorkflow: [
      'Establish the creative identity of Starberry Skies.',
      'Develop the visual direction of its magical environments.',
      'Explore Aura and the supporting magical characters.',
      'Create visual scenes that introduce the fantasy universe.',
      'Develop and refine teaser visuals and motion using the tools actually used.',
      'Present the teaser as the introduction to a developing story universe.',
    ],
    workflowTimeline: [
      {
        stageNumber: '01',
        stageTitle: 'Concept & Creative Direction',
        status: 'Completed',
        description:
          'Established the creative vision and joyful identity of Starberry Skies as an introductory universe teaser.',
      },
      {
        stageNumber: '02',
        stageTitle: 'Story Development & Visual References',
        status: 'Teaser Scope',
        description:
          'Defined candy cottages, floating clouds, and pastel sky mood references to frame the teaser world.',
      },
      {
        stageNumber: '03',
        stageTitle: 'Character Design & Consistency',
        status: 'Teaser Scope',
        description:
          'Introduced Aura’s teaser identity while supporting magical friends remain in active character development.',
      },
      {
        stageNumber: '04',
        stageTitle: 'AI-Assisted Visual Generation',
        status: 'Teaser Scope',
        description:
          'Explored whimsical sky-world scenes and teaser concepts using Google Gemini and Imagen.',
      },
      {
        stageNumber: '05',
        stageTitle: 'Refinement & Scene Development',
        status: 'In Progress',
        description:
          'Testing sky-pan motion and teaser soundscapes across Google Flow, Google Veo, Lyria, After Effects, and Adobe Premiere Pro.',
      },
      {
        stageNumber: '06',
        stageTitle: 'Visual Curation & Final Creative Development',
        status: 'Planned',
        description:
          'Presenting the teaser introduction today while full illustrated storybooks, new characters, and animated stories remain planned.',
      },
    ],
    aiToolsAndTech: ['Google Gemini', 'Google Flow', 'Google Veo', 'Imagen', 'Lyria', 'After Effects', 'Adobe Premiere Pro'],
    toolsWithPurpose: [
      {
        name: 'Google Gemini',
        roleCategory: 'Universe & Teaser Ideation',
        purpose: 'Shaping the Starberry Skies teaser narrative, whimsical concepts, and worldbuilding prompts.',
      },
      {
        name: 'Imagen',
        roleCategory: 'Whimsical Concept Visuals',
        purpose: 'Exploring candy cottages, floating cloud landscapes, and Aura’s whimsical environment mood.',
      },
      {
        name: 'Google Flow',
        roleCategory: 'Teaser Scene Flow',
        purpose: 'Sequencing dreamy pastel sky pans and transitional teaser moments.',
      },
      {
        name: 'Google Veo',
        roleCategory: 'AI Motion Exploration',
        purpose: 'Generating gentle cloud-drift and whimsical teaser motion studies.',
      },
      {
        name: 'Lyria',
        roleCategory: 'Generative Music Sketch',
        purpose: 'Exploring magical, uplifting musical motifs to accompany the Starberry Skies teaser.',
      },
      {
        name: 'After Effects',
        roleCategory: 'Title Cards & Effects',
        purpose: 'Designing teaser title cards, sparkle overlays, and motion graphic transitions.',
      },
      {
        name: 'Adobe Premiere Pro',
        roleCategory: 'Teaser Editorial Assembly',
        purpose: 'Editing teaser pacing and synchronizing visual motion clips with sound experiments.',
      },
    ],
    plannedOutputs: [
      'Original illustrated storybooks',
      'Enchanting fantasy illustrations',
      'Magical animated stories',
      'New characters and magical worlds',
      'Further adventures and storytelling experiences',
    ],
    deliverables: [
      {
        title: 'Starberry Skies Universe Teaser Concept',
        format: 'Teaser Introduction',
        status: 'Completed',
        description: 'Core introductory concept, creative vision, and Aura concept plate introducing the universe.',
      },
      {
        title: 'Teaser Motion & Audio-Visual Trials',
        format: 'AI Video & Sound Exploration',
        status: 'In Progress',
        description: '16:9 teaser production trials combining Google Flow, Veo, Lyria, After Effects, and Premiere Pro.',
      },
      {
        title: 'Original Illustrated Storybooks & Animated Stories',
        format: 'Planned Universe Expansion',
        status: 'Planned',
        description: 'Coming soon: full illustrated books, enchanting illustrations, new characters, and animated adventures.',
      },
    ],
    portfolioPresentation:
      "Showcase the teaser, Aura's character artwork, candy cottages, floating clouds and selected fantasy environment visuals.",
    creativeSkills:
      "Whimsical Visual Development, Fantasy Worldbuilding, Children's Creative Storytelling, Generative AI Illustration and Teaser Production.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    plateVariant: 'aura',
    relatedIllustrations: [
      { label: 'Aura — Starberry Skies Concept Plate', plateVariant: 'aura' },
      { label: 'Whimsical Storybook Framing', plateVariant: 'storybook_spread' },
    ],
    visualShowcase: [
      {
        id: 'au-main',
        showcaseGroup: 'Main Representative Artwork',
        title: 'Aura — Starberry Skies Concept Plate',
        caption: 'Teaser visual plate introducing Aura’s dreamy starlight and pastel Starberry Skies world.',
        status: 'Teaser Visual',
        plateVariant: 'aura',
      },
      {
        id: 'au-spread',
        showcaseGroup: 'Storybook Artwork & Selected Pages',
        title: 'Whimsical Storybook Framing Study',
        caption: 'Planned storybook layout framing study anticipating upcoming Starberry Skies illustrated books.',
        status: 'Concept Study',
        plateVariant: 'storybook_spread',
      },
    ],
    videoSectionRef: '#video-animation',
  },
];

export const VIDEO_EXPERIMENTS_CATEGORIES: VideoCategoryProject['category'][] = [
  'Cinematic Experiments',
  'Character Animation',
  'Fantasy Film Development',
  'Storybook Animation',
  'AI Video Production',
];

export const VIDEO_PROJECTS: VideoCategoryProject[] = [
  {
    id: 'vid-cinematic-experiments',
    category: 'Cinematic Experiments',
    title: 'Moonlight Veils: The MoonMist Series — Atmosphere & Lighting Study',
    disciplineFocus: 'Project 02 · Fantasy Visual Development & Camera Exploration',
    aspectLabel: '2.39:1 Anamorphic Slate',
    placeholderStatus: 'Playable Video Placeholder — Motion Concept Slate Ready',
    concept:
      'Exploring atmospheric pacing, moonlight mist transitions, colour palette depth, and acoustic score synchronization for Moonlight Veils.',
    pipeline: ['Imagen Keyframes', 'Google Veo / Flow Motion Pass', 'Lyria Soundscape Sketch', 'DaVinci Resolve Grade'],
    cameraAndLightingNotes: [
      'Slow 24fps forward push-in across MoonMist twilight sanctuaries.',
      'Silver moonlight balanced with warm lantern contrast.',
    ],
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
  },
  {
    id: 'vid-character-animation',
    category: 'Character Animation',
    title: 'Flora: Whispers in the Wind — Short-Video Motion Study',
    disciplineFocus: 'Project 04 · Character Visual Development & Still-to-Motion Storytelling',
    aspectLabel: '4:5 Portrait Motion Slate',
    placeholderStatus: 'Playable Video Placeholder — Short-Video Concept',
    concept:
      "Translating Flora's established visual identity—dark brown-black long braid, small flower hair accessory, and ivory dress—into delicate still-to-motion storytelling.",
    pipeline: ['Flora Visual Reference', 'Kling / Runway Image-to-Video', 'Character Consistency Review', 'Compositing'],
    cameraAndLightingNotes: [
      'Maintain costume and hair-braid consistency across gentle wind-motion frames.',
      'Soft natural breeze pacing across botanical meadow lighting.',
    ],
    plateVariant: 'flora',
  },
  {
    id: 'vid-fantasy-film',
    category: 'Fantasy Film Development',
    title: 'The Crystal Rose Saga — Story Trailer & Scene Concepts',
    disciplineFocus: 'Project 01 · Fantasy Worldbuilding & Character-Led Storytelling',
    aspectLabel: '16:9 Trailer Concept Slate',
    placeholderStatus: 'Playable Video Placeholder — Storyboard & Trailer Concept',
    concept:
      'Developing multi-shot fantasy concepts for The Crystal Rose Saga—featuring RoseBella, Lumina, and Vespera across luminous underwater kingdoms and ancient magic.',
    pipeline: ['Saga Story Details', 'Character & Kingdom Look-Dev', 'Luma / Google Veo Transitions', 'Lyria Ambient Score'],
    cameraAndLightingNotes: [
      'Underwater caustic light ripples across RoseBella’s coral sanctuary.',
      'Visual continuity linking character portraits to magical kingdom vistas.',
    ],
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
  },
  {
    id: 'vid-storybook-animation',
    category: 'Storybook Animation',
    title: 'Alora: The Little Mermaid & Lumina — Storybook Motion',
    disciplineFocus: 'Projects 03 & 06 · Children’s Fantasy & Woodland Storybook Animation',
    aspectLabel: '16:9 Storybook Motion Slate',
    placeholderStatus: 'Playable Video Placeholder — Storybook Animation Study',
    concept:
      'Bringing Alora’s underwater mermaid story and Lumina & Pip’s woodland world to gentle life while preserving hand-painted watercolor texture.',
    pipeline: ['Approved Character References', 'Underwater & Woodland Plates', 'Subtle Motion & Parallax', 'Gentle Narration'],
    cameraAndLightingNotes: [
      'Preserve Lumina and Pip visual consistency during woodland camera pans.',
      'Soft luminous reef motion tailored for Alora: The Little Mermaid.',
    ],
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
  },
  {
    id: 'vid-ai-production',
    category: 'AI Video Production',
    title: "Aura's Magical Journey in Starberry Skies — Universe Teaser",
    disciplineFocus: 'Project 07 · Teaser & Animated Storytelling Exploration',
    aspectLabel: '16:9 Teaser Production Reel',
    placeholderStatus: 'Playable Video Placeholder — Teaser Introduction',
    concept:
      'Combining candy cottages, floating clouds, Aura’s whimsical world, and audio-visual pacing into a joyful teaser introducing Starberry Skies.',
    pipeline: ['Starberry Skies Concept', 'Google Flow & Veo Trials', 'After Effects Title Cards', 'Premiere & Audition Mix'],
    cameraAndLightingNotes: [
      'Bright dreamy pastel sky pans across candy cottages and floating clouds.',
      'Playful teaser pacing inviting future storybooks and animated stories.',
    ],
    plateVariant: 'aura',
  },
];

export const AI_VIDEO_TOOLS_EXPLORED = [
  'Google Veo',
  'Google Flow',
  'Kling',
  'Runway',
  'Luma',
  'Imagen',
  'Nano Banana',
  'Lyria',
];

export const CREATIVE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Idea & Story Development',
    summary: 'Creative inspiration, concept exploration, emotional themes, and narrative world development.',
  },
  {
    step: '02',
    title: 'Creative Direction',
    summary: 'Curated moodboards, visual references, art direction standards, and harmonious color palettes.',
  },
  {
    step: '03',
    title: 'Character & World Development',
    summary: 'Original character design, worldbuilding lore, visual identity, and consistency reference sheets.',
  },
  {
    step: '04',
    title: 'AI Visual Generation',
    summary: 'Structured prompt engineering, generative image synthesis, and controlled visual experimentation.',
  },
  {
    step: '05',
    title: 'Refinement & Consistency',
    summary: 'Compositional balance, lighting keys, painterly watercolor-gouache details, and character fidelity.',
  },
  {
    step: '06',
    title: 'Multimedia Production',
    summary: 'Sequential storyboards, character motion studies, AI video generation, music, and sound pacing.',
  },
  {
    step: '07',
    title: 'Prototype & Deploy',
    summary: 'Interactive AI prototypes, Gemini API apps, rapid multimodal workflows, and live web deployment.',
  },
  {
    step: '08',
    title: 'Final Creative Delivery',
    summary: 'Cohesive illustrations, storybook spreads, concept trailers, brand visuals, and digital experiences.',
  },
];

export const TOOL_WORKFLOW_GROUPS = [
  {
    title: 'AI Image & Art Generation',
    subtitle: 'Models explored for visual synthesis, painterly look-dev, and artistic experimentation.',
    tools: ['Google Gemini', 'Google AI Studio', 'Imagen', 'Nano Banana', 'Adobe Firefly', 'Stable Diffusion'],
  },
  {
    title: 'AI Video & Animation',
    subtitle: 'Moving-image tools explored for scene motion, character tests, and cinematic storytelling.',
    tools: ['Google Veo', 'Google Flow', 'Kling', 'Runway', 'Luma'],
  },
  {
    title: 'Creative Design',
    subtitle: 'Design, digital painting, and publishing environments supporting illustration and brand craft.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Express', 'Canva', 'Figma', 'Krita'],
  },
  {
    title: 'Multimedia & Production',
    subtitle: 'Editing, motion compositing, audio refinement, and generative music tools explored in studio reels.',
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'After Effects', 'Adobe Audition', 'Lyria'],
  },
];

export const SKILLS_SUMMARY = {
  heading: 'Skills Summary',
  lead: 'Generative AI Creative Specialist focused on AI-powered visual development, creative production, animation, cinematic storytelling, and multimedia experiences.',
  groups: [
    {
      category: 'Generative AI & Prompt Engineering',
      items: [
        'AI Image Generation',
        'AI Video Generation',
        'Prompt Engineering',
        'Multimodal AI',
        'Generative AI Workflows',
        'Creative Experimentation',
        'AI-Assisted Content Creation',
      ],
    },
    {
      category: 'AI Visual Development',
      items: [
        'Character Design',
        'Character Consistency',
        'Concept Art',
        'Environment Design',
        'Worldbuilding',
        'Visual Storytelling',
        'Creative Composition',
        'Style Development',
      ],
    },
    {
      category: 'Generative AI Tools',
      items: [
        'Google Gemini',
        'Google Flow',
        'Google Veo',
        'Google Imagen',
        'Google AI Studio',
        'OpenAI Sora',
        'Midjourney',
        'Kling AI',
        'Seedance 2.0',
        'Leonardo AI',
        'Adobe Firefly',
        'OpenArt',
        'ElevenLabs',
      ],
    },
    {
      category: 'AI Video & Animation Production',
      items: [
        'AI Filmmaking',
        'Cinematic Video Generation',
        'Image-to-Video',
        'Text-to-Video',
        '2D Animation',
        'Motion Graphics',
        'Storyboarding',
        'Scene Development',
        'Visual Effects',
      ],
    },
    {
      category: 'Creative Direction & Design',
      items: [
        'Creative Direction',
        'Art Direction',
        'Visual Direction',
        'Brand Identity',
        'Creative Concept Development',
        'Digital Illustration',
        'Watercolor Art',
        'Graphic Design',
      ],
    },
    {
      category: 'Creative Software & Production',
      items: [
        'Adobe Photoshop',
        'Adobe After Effects',
        'Adobe Flash',
        'Wondershare Filmora',
        'KineMaster',
        'Canva',
        'Picsart',
      ],
    },
    {
      category: 'Creative Production & Execution',
      items: [
        'Visual Development Workflows',
        'AI-Assisted Storytelling',
        'Character Development',
        'Multimedia Production',
        'Video Editing',
        'AI Voice Generation',
        'Creative Asset Development',
        'End-to-End Creative Production',
      ],
    },
    {
      category: 'AI Creative Prototyping & Deployment',
      items: [
        'Google AI Studio',
        'Gemini',
        'Creative Concept Prototyping',
        'Rapid Prototyping',
        'Prototype Deployment',
      ],
    },
  ],
};

export interface EducationCredential {
  id: string;
  index: string;
  type: 'degree' | 'certification';
  category: string;
  title: string;
  institutionOrIssuer: string;
  meta: string;
}

export const EDUCATION_CREDENTIALS: EducationCredential[] = [
  {
    id: 'mca-berhampur',
    index: '01',
    type: 'degree',
    category: 'Postgraduate Degree',
    title: 'Master of Computer Applications (MCA)',
    institutionOrIssuer: 'Berhampur University',
    meta: 'Berhampur University | 74% | 2009',
  },
  {
    id: 'ba-math-khalikote',
    index: '02',
    type: 'degree',
    category: 'Undergraduate Honours',
    title: 'B.A. Mathematics (Hons)',
    institutionOrIssuer: 'Khalikote (Auto) College',
    meta: 'Khalikote (Auto) College | 60% | 2006',
  },
  {
    id: 'adobe-genai-specialization',
    index: '03',
    type: 'certification',
    category: 'Specialization',
    title: 'Adobe',
    institutionOrIssuer: 'Adobe',
    meta: 'Generative AI for Creative Workflows Specialization',
  },
  {
    id: 'ibm-prompt-engineering',
    index: '04',
    type: 'certification',
    category: 'Certification',
    title: 'IBM',
    institutionOrIssuer: 'IBM',
    meta: 'Prompt Engineering for Generative AI: Build Better AI Prompts',
  },
  {
    id: 'ibm-creative-critical-thinking',
    index: '05',
    type: 'certification',
    category: 'Certification',
    title: 'IBM',
    institutionOrIssuer: 'IBM',
    meta: 'Solving Problems with Creative and Critical Thinking',
  },
  {
    id: 'ibm-genai-essentials',
    index: '06',
    type: 'certification',
    category: 'Certification',
    title: 'IBM',
    institutionOrIssuer: 'IBM',
    meta: 'Generative AI Essentials: From Fundamentals to Real-World Applications',
  },
  {
    id: 'google-startups-prompt-to-prototype',
    index: '07',
    type: 'certification',
    category: 'Startup School',
    title: 'Google for Startups',
    institutionOrIssuer: 'Google for Startups',
    meta: 'Google for Startups – Startup School: Prompt to Prototype',
  },
];

