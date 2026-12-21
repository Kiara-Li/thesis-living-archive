/*
  LIVING ARCHIVE — content file
  ------------------------------------------------------------
  Everything on the process map comes from this file.
  Edit text here; the map re-lays itself out automatically.

  Node fields
    id        unique, used in links:  index.html#w5-nyabf
    label     text on the map
    kind      'root' | 'week' | 'step' | 'work' | 'future'
    date      MM.DD  (weeks only — children inherit it)
    tag       assignment name (weeks only)
    text      short description, in my own words
    todo      what still needs to be added (shows as a dashed box)
    images    ['book/b10', 'bookfair/f7016', ...]  → assets/img/<folder>/{thumb,full}/<file>.jpg
    links     [{ label, url }]
    entries   [{ img: [...], source, url, about, text, layout: 'column', more: { label, text, notes: [{ text, url }] } }]
              → one block per image (or pair): caption text is mine, as written
    title     longer heading shown in the panel (label stays short on the map)
    blocks    [{ title, text }]          → headed paragraphs (e.g. the four questions)
    sections  [{ title, items: [...] }]  → numbered list, numbering runs on across sections
    href      works only — the page to open (a full URL opens in a new tab)
    icon      override the map icon: 'mail', 'chat', 'video', 'page', 'image', 'list', 'links', 'doc', 'folder'
    hidden    true = kept here but not shown on the map (not ready yet)
    embed     a page to show live inside the panel, e.g. 'trace/' or a full URL
    embedAllow  extra iframe permissions, e.g. 'camera; microphone'
    video     a YouTube id to show in the panel
    table     { head: [..], rows: [[..], ..] } → a ruled table in the panel
    story     true = entries read text first, then their photos
    island    true = grows as a separate cluster, joined by a long dotted line
    children  [ ...nodes ]
*/

(() => {
  const FAIR = [7016, 7017, 7022, 7023, 7026, 7027, 7028, 7032, 7036, 7038, 7039, 7040,
    7041, 7046, 7047, 7048, 7049, 7051, 7053, 7054, 7055, 7061, 7062, 7066, 7067, 7071,
    7072, 7073, 7074, 7075, 7076, 7077, 7078, 7080].map((n) => `bookfair/f${n}`);

  window.ARCHIVE = {
    meta: {
      author: 'Kiara Li',
      course: 'BFA Communication Design — Thesis 1, Fall 2026',
      updated: '12.21',
    },
    images: { FAIR },

    // Finished pieces — the WORKS menu on the map, each with its own page.
    // `trail`: the process nodes that belong to it, in the order they play
    // when the work is ticked in the menu (their branches open one by one).
    works: [
      { id: '256', title: 'Installation Heights of Street Furniture and Observed Pigeon Use, New York City', kind: 'Printed book', date: '09.25', href: '256/', process: 'w4-256', cover: 'covers/c-256',
        trail: ['w1-images', 'w3-proto', 'w4-256'] },
      { id: 'prototype-1', title: 'Prototype 1 — Look Up', kind: 'Iterations 01–05', date: '10.23', href: 'prototype-1/', process: 'w8-lookup-site', cover: 'covers/c-prototype-1',
        trail: [
          'w5-oyster', 'w5-rooftop', 'w5-posters',
          'w5-trace-p1', 'w5-trace-responses', 'w5-trace-feedback', 'w5-trace-reading', 'w5-trace-show', 'w5-trace-refs',
          'w6-want', 'w6-websites', 'w6-thinking', 'w6-apis', 'w6-sightline', 'w6-demo', 'w6-gaze', 'w6-viewfinder', 'w6-sound', 'w6-later',
          'w8-proto1b', 'w8-fieldkit', 'w8-poster', 'w8-feather', 'w8-question', 'w8-lookup', 'w8-midway', 'w8-sections', 'w8-figma', 'w8-lookup-site',
          'w9-whatif', 'w9-responses', 'w9-reflection',
        ] },
      { id: 'prototype-2a', title: 'Prototype 2.A — NOTICE', kind: 'Chrome extension', date: '11.16', href: 'prototype-2/a/', process: 'w14-notice', cover: 'covers/c-prototype-2a',
        trail: ['w14-notice', 'w14-notice-refs'] },
      { id: 'prototype-2', title: 'Prototype 2.B — Stickers', kind: 'Stickers', date: '11.21', href: 'prototype-2/b/', process: 'w14-stickers', cover: 'covers/c-prototype-2',
        trail: ['w12-sticker', 'w12-sticker-refs', 'w14-notice', 'w14-notice-refs', 'w14-stickers'] },
      { id: 'prototype-2c', title: 'Prototype 2.C — Pull to Refresh', final: true, kind: 'Paper', date: '12.05', href: 'prototype-2/c/', process: 'w15-p2c', cover: 'covers/c-prototype-2c',
        trail: ['w15-coming-back', 'w15-pull', 'w15-directions', 'w15-turn', 'w15-form', 'w15-sources', 'w15-p2c', 'w15-crit', 'w15-try', 'w15-direction'] },
    ],

    // Summary lines in the WORKS menu: a line under `after`, opening a page
    // that sums up the works above it.
    summaries: [
      { after: 'prototype-1', title: 'Summary: 256 Book + Prototype 1', href: 'project-1/', cover: 'project-1/project-1-a' },
    ],

    // PLAY → Themes: what each week was about, in a few words taken from the
    // week's own nodes. The same word in two weeks is one thread; `related`
    // joins a theme to the one it led to.
    themes: {
      weeks: {
        w1: ['pigeons', 'the city'],
        w2: ['pigeons', 'anti-bird spikes', 'unseen actions'],
        w3: ['unseen actions', 'anti-bird spikes', 'AI'],
        w4: ['evolution', 'coexistence', 'pattern and chance', 'future bodies'],
        w5: ['evolution', 'the city', 'multispecies time', 'human attempts', 'memory'],
        w6: ['pigeons', 'looking up', 'gesture'],
        w7: ['pigeons', 'how pigeons see'],
        w8: ['looking up', 'height', 'noticing other lives', 'the city'],
        w9: ['the city', 'pigeons'],
        w10: ['unseen actions', 'habit', 'the body', 'AI', 'game'],
        w11: ['AI', 'the body', 'habit'],
        w12: ['AI', 'the body', 'meaningless actions', 'teaching', 'stickers'],
        w14: ['small gestures', 'habit', 'AI', 'umwelt', 'stickers', 'data'],
        w15: ['small gestures', 'animals', 'pull to refresh', 'interfaces'],
        't2-proposal': ['gesture migration', 'animals', 'interfaces', 'paper'],
        't1-final': ['animals', 'interfaces', 'paper'],
        'winter-break': ['gesture', 'game', 'light and music', 'drawing'],
      },
      related: [
        ['anti-bird spikes', 'human attempts'],
        ['coexistence', 'multispecies time'],
        ['pigeons', 'noticing other lives'],
        ['how pigeons see', 'looking up'],
        ['gesture', 'the body'],
        ['future bodies', 'the body'],
        ['unseen actions', 'small gestures'],
        ['meaningless actions', 'small gestures'],
        ['how pigeons see', 'umwelt'],
        ['pigeons', 'animals'],
        ['small gestures', 'pull to refresh'],
        ['pull to refresh', 'gesture migration'],
      ],
    },

    // The Living Archive overview handed out in class: each line as it was
    // written, and the nodes on the map it points at. Ticking a line plays
    // those nodes the same way ticking a work does.
    checklist: [
      {
        week: 'Weeks 1–2', title: 'Visual Narrative',
        items: [
          { text: 'The 12 images you collected, with sources and short captions explaining why you chose them.',
            trail: ['w1-images'] },
        ],
      },
      {
        week: 'Week 3', title: '256 Book',
        items: [
          { text: 'Photos or scans of pages or spreads from your final printed book.',
            trail: ['w4-256'], href: 'works/256/' },
          { text: 'Drafts, sequencing experiments, or other process material that shows how the book developed.',
            trail: ['w1-orders', 'w3-proto'] },
        ],
      },
      {
        week: 'Week 4', title: 'Unseen Actions and Research Map',
        items: [
          { text: 'Unseen Actions: Photograph of an object, list of 10 unseen actions, and 200-word reflection.',
            trail: ['w2-object', 'w2-actions', 'w2-reflection', 'w3-human', 'w3-archive', 'w3-ai'] },
          { text: 'Research Map: Your map of personal experience, access and resources, communication design methods, and possible subtopics. Include revisions if you made them.',
            trail: ['w1-mindmap', 'w3-mindmap'] },
          { text: 'Three possible directions: Add your three typeset proposals. Each should show what or whom you would engage, what you wanted to find out, how you might document or share it, and who might be interested.',
            trail: ['w4-dir-1', 'w4-dir-2', 'w4-dir-3'] },
        ],
      },
      {
        week: 'Week 5', title: 'Research activities and precedents',
        items: [
          { text: 'Documentation of your two research activities: what you did, what each activity produced, and relevant notes, drafts, sketches, or experiments.',
            trail: ['w5-oyster', 'w5-rooftop', 'w5-posters', 'w5-trace-p1', 'w5-trace-responses', 'w5-trace-feedback', 'w5-trace-reading', 'w5-trace-show', 'w5-trace-refs'] },
          { text: 'The 10 questions that came up while doing the work.',
            trail: ['w5-questions'] },
          { text: 'The 10 communication design precedents (Art Book Fair or other opportunity) you photographed, with your 200-word reflection on what they showed you about the possibilities of communication design.',
            trail: ['w4-abf'] },
        ],
      },
      {
        week: 'Week 6', title: 'From research to prototyping',
        items: [
          { text: 'Early sketches, tests, or iterations that show how your research activities led to Prototype 1.',
            trail: ['w6-websites', 'w6-thinking', 'w6-apis', 'w6-sightline', 'w6-gaze', 'w6-viewfinder', 'w6-sound'] },
          { text: 'A short note on what you wanted the prototype to help you find out.',
            trail: ['w6-want'] },
        ],
      },
      {
        week: 'Week 7', title: 'Prototype 1 and “What if?” feedback',
        items: [
          { text: 'Documentation of Prototype 1, the question it explored, and what you learned through making and sharing it.',
            trail: ['w8-question', 'w8-lookup', 'w8-midway', 'w8-sections', 'w8-figma', 'w8-lookup-site'], href: 'works/prototype-1/' },
          { text: 'The “What if?” suggestions you received. Identify which possibilities you chose to pursue and why.',
            trail: ['w9-whatif', 'w9-responses', 'w9-dir-interaction', 'w9-dir-swap', 'w9-dir-habitats'] },
          { text: 'The presentation you shared in class, as a link or images.',
            trail: ['w8-lookup-site'], href: 'works/prototype-1/' },
        ],
      },
      {
        week: 'Week 8', title: 'Prototype 2 and further research',
        items: [
          { text: 'Documentation of Prototype 2. Explain what the new medium let you investigate.',
            trail: ['w10-needs', 'w10-impostors', 'w10-imp-hypothesis', 'w10-imp-why', 'w10-imp-players', 'w10-imp-impostors', 'w10-imp-handbook', 'w10-imp-levels', 'w10-imp-detective'] },
          { text: 'The two additional precedent projects and two articles you found, with source details and notes on how they informed your inquiry.',
            trail: ['w10-refs'] },
          { text: 'Three process visuals, such as a setup, materials in use, fieldwork, an interview, or a test. Add a short caption explaining what each shows. You can choose whether to appear in the images.',
            trail: ['w10-playtest', 'w10-annet', 'w10-game', 'w10-playtest-reflection'] },
        ],
      },
      {
        week: 'Week 9', title: 'Writing, looking, and presenting',
        items: [
          { text: 'Your 200-word research question paragraph incorporating the two quotations you selected, with both sources credited.',
            trail: ['w10-question', 'w10-refs'] },
          { text: 'Photos or notes from the books you explored, showing what you found useful or inspiring for your process.',
            trail: ['w10-books'] },
        ],
      },
      {
        week: 'Nov 6', title: 'Thesis Exchange 2',
        items: [
          { text: 'Link or images of your presentation.',
            trail: ['w11-deck'], href: 'exchange-2/' },
          { text: 'Documentation of feedback (can be notes written after the presentation).',
            trail: ['w11-question', 'w11-received', 'w11-fb-blossom', 'w11-fb-priyamvada', 'w11-fb-abby', 'w11-fb-jihyun', 'w11-fb-yeonjoo', 'w11-fb-myungwon', 'w11-fb-sharanya', 'w11-fb-taylor', 'w11-fb-gahyun'] },
        ],
      },
    ],

    root: {
      id: 'root',
      kind: 'root',
      label: 'LIVING ARCHIVE',
      text: 'A record of the thesis as it grows.',
      children: [
        /* ───────────────────────── WEEK 1 ───────────────────────── */
        {
          id: 'w1', kind: 'week', label: 'From Interest to Question',
          date: '08.28', tag: '256 · Image Collection',
          children: [
            {
              id: 'w1-mindmap', kind: 'step', label: 'Mindmap',
              images: ['w1-mindmap/mindmap'],
            },
            {
              id: 'w1-images', kind: 'step', label: '12 Images',
              // one entry per image (or pair) — caption text is mine, as written
              entries: [
                {
                  img: ['w1-images/17'],
                  source: 'Instagram post by 40_who, 2006',
                  about: `While passing through a quarry in Sweden, the photographer noticed a strange shape in the snow. As he approached, he discovered an eagle lying there, leaving behind the trace of its final moments.`,
                  text: `This image reflects themes of nature, death, and trace. Rather than depicting the animal itself in a dramatic way, it focuses on the quiet imprint left behind, emphasizing absence, fragility, and the passage of life. The image resonates with my interest in slowness, care, and non-spectacular ways of seeing nature, where meaning emerges through subtle marks rather than visual excess.`,
                },
                {
                  img: ['w1-images/09'],
                  source: 'Ghost Forest',
                  text: `Ghost Forest addresses the fragile relationship between humans and nature by bringing dead trees into public urban space.`,
                },
                {
                  img: ['w1-images/18'],
                  source: 'Cannupa Hanska Luger, Mirror Shield Project, 2016, Oceti Sakowin camp, Standing Rock, ND',
                  text: `This project represents a gentle form of protest that uses reflection instead of confrontation. The mirror becomes a nonviolent tool, emphasizing environmental protection and respect for local culture.`,
                  more: {
                    label: 'Annotation',
                    text: `Cannupa Hanska Luger’s Mirror Shield Project transforms visibility into a tactical, relational tool of resistance, using reflective surfaces to compel militarized actors to confront their own bodies and the institutions they represent. The shields operate as “relational technologies,” reorganizing how vision and power interact: the traditional one-way gaze of authority is disrupted, and the perpetrator’s context is appropriated and inverted, exposing the ethical and structural violence embedded in their actions. By reflecting the observer back onto themselves, the project enacts a form of context reversal, making visible the social, political, and historical frameworks that sustain settler-colonial power. Simultaneously, the shields foster communal recognition among protestors, materializing collective responsibility and care. In this way, the project demonstrates how visibility can be redirected, manipulated, and ethically reconfigured to reveal hidden hierarchies and redistribute agency.`,
                    notes: [
                      { text: 'Corina L. Apostol and Nato Thompson, “Cannupa Hanska Luger,” Making Another World Possible, October 11, 2019, 102.', url: 'https://doi.org/10.4324/9780429468988' },
                      { text: 'Robyn Lee, “Art, Affect, and Social Media in the ‘No Dakota Access Pipeline’ Movement,” Theory, Culture & Society 40, no. 7–8 (March 1, 2023): 92.', url: 'https://doi.org/10.1177/02632764221146715' },
                      { text: 'Emilie Luckett, Radical Care in Precarious Times: The Socially Engaged Art of Cannupa Hanska Luger and STTLMNT, PhD diss., University of Colorado at Boulder, 2022, 11.', url: 'https://www.proquest.com/dissertations-theses/radical-care-precarious-times-socially-engaged/docview/2678514033/se-2' },
                    ],
                  },
                },
                {
                  img: ['w1-images/11', 'w1-images/12'],
                  source: 'D’Arcy Thompson, On Growth and Form (1917)',
                },
                {
                  img: ['w1-images/10'],
                  source: 'The Last Whole Earth Catalog',
                  url: 'https://wholeearth.info/p/the-last-whole-earth-catalog-january-1971?format=grid&index=437',
                  text: `The top half is a passage on geese migration. Since the Ice Age, every March the geese’s route has tied distant places into one whole — “from the China Sea to the Siberian Steppe, from the Euphrates to the Volga” — carrying the corn left in Illinois fields up to the Arctic tundra. The line below, “We all strive for safety, prosperity, comfort, long life, and dullness,” is the ending of Leopold’s other essay, Thinking Like a Mountain: people killed the wolves thinking it would help the deer, the deer overpopulated and ate the plants bare, and the whole mountain paid a bigger price.`,
                },
                {
                  img: ['w1-images/13'],
                  source: 'The Last Whole Earth Catalog — Wildlife Nurseries catalog ad',
                  text: `“If you got open water, you can plant various goodies that will attract ducks, as well as muskrats and fish.” A mail-order catalog selling things for making wildlife habitat, from Oshkosh, Wisconsin. The “-SB” at the end is Stewart Brand recommending it himself. People changing the environment on purpose to “invite” other species in.`,
                },
                {
                  img: ['w1-images/14'],
                  source: 'The Last Whole Earth Catalog — Polled Herefords',
                  text: `Top left: a pig with its parts labelled (SHOULDER, LOIN, RUMP…). The text is the breeding history of the Polled Hereford: in 1900 Warren Gammon wrote to Hereford breeders all over the US and found 13 purebred cattle born without horns, and bred a whole hornless breed from them — a case of people selecting on purpose to change a species.`,
                },
                {
                  img: ['w1-images/05'],
                  source: 'Smithsonian Institution Archives — “Dynamics of Evolution,” National Museum of Natural History',
                  url: 'https://siarchives.si.edu/collections/siris_sic_11643',
                  about: `The "Dynamics of Evolution" exhibit in the Smithsonian's National Museum of Natural History seen from above. A group of Smithsonian staff members pose for a photograph next to the "People Tower" and the "Dog Tower." The "People Tower" is covered with more than 100 larger than life-size photos of faces showing genetic traits, such as blue or brown eyes, or black or blond hair. The "Dog Tower" illustrates how "artificial" selection by human beings has influenced an animal's evolutionary history.`,
                },
                {
                  img: ['w1-images/03'],
                  text: `I usually think of birds at the beach as part of the scenery, but this made me notice how much they are already adapting to spaces shaped by humans. They are living around us even when we are not really paying attention to them.`,
                },
                {
                  img: ['w1-images/04'],
                  text: `Pigeons seem almost inseparable from the city now. I find it interesting that we built this environment for ourselves, but other species learned how to use it too, sometimes better than we expected.`,
                },
                {
                  img: ['w1-images/02'],
                  text: `Seeing pigeons standing together in the snow made me think about how much effort animals put into simply surviving conditions that we usually ignore. They look ordinary because we see them every day, but their lives are not necessarily easy.`,
                },
                {
                  img: ['w1-images/16'],
                  source: 'Giacomo Balla, Street Light',
                  text: `This painting transforms ordinary street lamps into beams of dancing light, capturing the rhythm, energy, and vitality of the city. Balla uses abstraction and motion to depict an idealized, utopian future, where light embodies hope, freedom, and possibility. The work resonates with my interest in how visual form can convey emotion and imagination, turning everyday phenomena into a medium for exploring future worlds and human experience.`,
                  more: {
                    label: 'Longer notes',
                    text: `Seeing Giacomo Balla’s Street Light left me truly amazed. The beams of light in the painting seem to dance, as if the city itself is breathing, and I can almost feel the rhythm and energy of the night. The light does more than illuminate the streets—it seems to depict an ideal future world: fast, free, and full of vitality. Balla captures the movement of light in an abstract way, turning street lamps into dancing forms, making the city feel alive. Calm or stillness are not his goals; instead, through speed, rhythm, and the pulse of light, he transforms the city into a vibrant, energetic organism. I am deeply moved by the idealized future world it envisions—a utopia that is fast, free, and full of hope.

Connecting it to the idea of “utopia,” I feel this painting sketches a possible future: every beam of light guides the way, every flicker symbolizes hope and energy. It makes me imagine—if the city could flow like light, would life feel lighter, freer? In Balla’s world, light is both order and imagination, a way for us to touch a future ideal.

From this painting, I’ve learned that art can go beyond reality to express a possible way of living and feeling. Light and motion are not only physical phenomena; they can also carry thought and emotion. Through abstraction and form, we can imagine an ideal city and world, even if it doesn’t yet exist in reality. Art allows us to experience a future utopia, awakening both imagination and the senses. Balla teaches me that even the most ordinary street lamps can, in an artist’s hands, become a medium for exploring the future and expressing hope.`,
                  },
                },
                {
                  img: ['w1-images/15'],
                  source: 'Louise Bourgeois, Maman (1999)',
                  text: `This monumental spider sculpture embodies themes of care, protection, and maternal strength. It resonates with my interest in cross-species perspectives and femininity, transforming the familiar (a spider) into a symbol of both vulnerability and power, and inviting viewers to reflect on relational bonds, memory, and the emotional presence of nature in art.`,
                },
                {
                  img: ['w1-images/08'],
                  source: 'Ideonella sakaiensis',
                  text: `I find it fascinating that a bacteria has evolved to break down a material that humans only invented recently. It feels like nature is already reacting to our waste, even though plastic was never supposed to be part of its environment.`,
                },
                {
                  img: ['w1-images/martha'],
                  source: 'Martha on display in 1985 in the National Museum of Natural History, by Carl Hansen, Smithsonian Institution, neg. no. 2002-3499.',
                  url: 'https://siarchives.si.edu/blog/martha-cold-and-lonely-last-migration',
                  text: `I think it is strange that a species can go from being extremely common to only existing as a specimen in a museum. It makes extinction feel much less distant because Martha was once just a normal bird.`,
                },
              ],
            },
            {
              id: 'w1-orders', kind: 'step', label: 'Orders',
              images: Array.from({ length: 16 }, (_, i) => `w1-orders/o${String(i + 1).padStart(2, '0')}`),
            },
          ],
        },

        /* ───────────────────────── WEEK 2 ───────────────────────── */
        {
          id: 'w2', kind: 'week', label: 'Sequence → Category → Book',
          date: '09.04', tag: '256 · Book Development',
          children: [
            {
              id: 'w2-unseen', kind: 'step', label: 'Unseen Actions',
              children: [
                {
                  id: 'w2-object', kind: 'step', label: 'Anti-bird Spikes',
                  images: ['w2-unseen/spikes'],
                },
                {
                  id: 'w2-actions', kind: 'step', label: '31 Actions',
                  title: 'The Unseen Actions Behind a Strip of Anti-Bird Spikes',
                  sections: [
                    {
                      title: 'I. The Metal',
                      items: [
                        'Chromite ore is mined in places such as South Africa and Kazakhstan. Chromium helps stainless steel resist rust outdoors.',
                        'Nickel may come from Indonesia or the Philippines. It improves the steel’s resistance to rain, salt, pollution, and bird droppings.',
                        'Iron, chromium, and nickel are melted together above 1,500°C. At this point, the steel could still become many different products.',
                        'The steel is drawn through smaller and smaller dies until it becomes wire about one millimetre thick.',
                        'The wire is cut and sharpened. The point needs to discourage birds from landing without being designed to injure them.',
                      ],
                    },
                    {
                      title: 'II. The Plastic',
                      items: [
                        'The plastic base begins with crude oil, refining, and petrochemical processing.',
                        'Benzene and propylene are used to make bisphenol A, which is used in polycarbonate plastic.',
                        'Polycarbonate production can involve phosgene, a toxic chemical that is now widely used in industry.',
                        'UV stabilisers are added so the plastic does not become brittle after long exposure to sunlight.',
                        'The bases are mass-produced by injection moulding. Much of the production cost comes from making the mould itself.',
                      ],
                    },
                    {
                      title: 'III. Adhesion and Mounting',
                      items: [
                        'Bird spikes are often attached with silicone or polyurethane adhesive.',
                        'Silicone begins with quartz processed into silicon, while polyurethane comes from a separate petrochemical process.',
                        'The adhesive is applied with a caulking gun, and the strip is often glued directly onto the building rather than bolted down.',
                        'Over time, the adhesive can weaken. When the strip is removed, dried glue may remain on the surface.',
                        'Some versions use ferrite or neodymium magnets instead. Much of the world’s rare-earth refining takes place in China.',
                        'The strip must also stay attached during strong wind so that it does not fall from the building.',
                        'Spikes may be chosen over netting because they interfere less with airflow, drainage, and access to rooftop equipment.',
                      ],
                    },
                    {
                      title: 'IV. Labour and Commerce',
                      items: [
                        'The materials and finished spikes may pass through several countries before reaching the building where they are installed.',
                        'In some factories, the metal pins are still inserted into the plastic base by hand.',
                        'Bird spikes are sold as ordinary building hardware and can be bought without special training or a licence.',
                        'Someone may need to clean bird droppings before installation, and clean the area again if the spikes do not work.',
                        'This maintenance labour is easy to overlook because it does not produce a new object.',
                        'The decision to install spikes is usually made by landlords, property managers, or building staff rather than the people living below them.',
                      ],
                    },
                    {
                      title: 'V. Why It Is Installed at All',
                      items: [
                        'Bird droppings can gradually damage stone, metal, paint, and other building materials.',
                        'Large accumulations of droppings can also create health risks, especially when they are disturbed during cleaning.',
                        'This is why bird control is often connected to cleaning, maintenance, public health, and building protection.',
                        'In 1979, Barnard student Grace Gold was killed by falling masonry in Morningside Heights.',
                        'New York City later introduced façade inspection laws requiring taller buildings to be checked regularly.',
                        'Sidewalk sheds are often installed during inspection or repair work. Their beams and covered surfaces can also create new places for pigeons to perch.',
                        'Building safety measures can therefore unintentionally create new bird habitat, which may later lead to more spikes being installed.',
                        'The final row of spikes comes from many separate systems: mining, manufacturing, shipping, maintenance, building management, safety regulations, and attempts to control how birds use urban space.',
                      ],
                    },
                  ],
                },
                {
                  id: 'w2-reflection', kind: 'step', label: 'Reflection',
                  title: 'Reflection — Anti-bird Spikes',
                  text: `I started with two sides of this object: why humans install spikes, and how birds respond to them. What became more interesting through the research was everything in between.

A lot of it comes down to rules and authority. The decision is usually made by a landlord or property manager, not the person living underneath. Some things are carefully regulated: for example, the strip has to stay attached so it does not fall and injure someone. But other parts, such as how sharp the pins should be, are much less clearly defined.

The same logic also appears in other forms of hostile design, such as benches designed to stop people from lying down. A situation is identified as a problem, then turned into a rule or design solution, which makes the same response easier to repeat.

What interests me is that everyone knows the spikes are meant for pigeons, but pigeons often find ways around them, and the spikes keep being installed anyway.

I want the book to show both procedures: how humans build a system to control a space, and how birds respond to that system. The reader should be able to follow the human logic from beginning to end.`,
                },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 3 ───────────────────────── */
        {
          id: 'w3', kind: 'week', label: 'From 256 to Research Inquiry',
          date: '09.11', tag: 'Unseen Actions II',
          children: [
            {
              id: 'w3-encounters', kind: 'step', label: 'Unseen Actions',
              children: [
                {
                  id: 'w3-human', kind: 'step', label: 'A Human',
                  title: 'A Human — Trader Joe’s store manager',
                  // translated from Kiara's note (Chinese)
                  text: 'The manager of the Trader Joe’s on 14th St by NYU, because it is the only one with bird spikes installed above it.',
                  links: [{ label: 'Trader Joe’s, 14th St', url: 'https://locations.traderjoes.com/ny/new-york/540/' }],
                },
                {
                  id: 'w3-archive', kind: 'step', label: 'An Archive',
                  title: 'An Archive — eBird',
                  links: [{ label: 'eBird', url: 'https://ebird.org/home' }],
                },
                {
                  id: 'w3-ai', kind: 'step', label: 'An AI Prompt',
                  sections: [
                    { title: 'Prompt A', items: ['Design a device to prevent pigeons from resting on a storefront ledge.'] },
                    { title: 'Prompt B', items: ['Design a device to prevent humans from resting on a storefront ledge.'] },
                  ],
                },
              ],
            },
            {
              id: 'w3-proto', kind: 'step', label: '256 Prototype',
              images: Array.from({ length: 12 }, (_, i) => `w3-prototype/p${String(i + 1).padStart(2, '0')}`),
            },
            {
              id: 'w3-mindmap', kind: 'step', label: 'Mindmap',
              images: ['w3-mindmap/mindmap'],
            },
          ],
        },

        /* ───────────────────────── WEEK 4 ───────────────────────── */
        {
          id: 'w4', kind: 'week', label: 'What Do I Want to Do Next?',
          date: '09.18', tag: 'Research Map',
          children: [
            {
              id: 'w4-directions', kind: 'step', label: 'Three Directions',
              children: [
                {
                  id: 'w4-dir-1', kind: 'step', label: 'Coexistence',
                  title: 'Direction One — Coexistence',
                  images: ['w4-directions/d1'],
                  text: `My thesis topic is evolution. One direction I want to explore is coexistence. I put coexistence under evolution because it can be connected to survival, choice, chance, and opportunity. Coexistence can include humans and animals, humans and AI, humans and the environment, and even our relationship with civilizations or beings that we cannot understand. It can move from a very small scale to a very large scale.`,
                  blocks: [
                    { title: '1 Which resource do I want to interact with', text: `I want to do field trips, interviews, and attend talks. I am interested in projects such as sea turtle education activities, bird rescue centers, and public projects in New York that grow shellfish to help clean the riverbed. I want to interview the people who work on these projects and listen to them explain their work.` },
                    { title: '2 What do I want to find out', text: `Humans and other living things have always existed together. I want to know what this relationship may become in the future. I want to understand the connections between humans and animals, humans and other humans, humans and AI, and humans and wider forms of life or civilization. What is the value of these connections? What have we gained from them? What will we have to face together? I am also interested in what the future relationship between humans and AI may be, but AI does not have to be the main subject.` },
                    { title: '3 How will I document and circulate what I find', text: `This topic could work as science communication because it may show perspectives that people do not usually see. I could make a video or short videos. I could also make a publication, science textbook, science magazine, science posts, or something connected to natural history. If I make science communication, I want the information to be as accurate as possible.` },
                    { title: '4 Who could be interested in this', text: `I think this could reach a broad audience because it is still about us and the relationships in our daily lives. My pigeon project also used another point of view, but it was about the environment around us and the birds we see. I want this project to have the same feeling of something people can reach in everyday life. People who are interested in research, natural history, nature, and environmental protection may be especially interested.` },
                  ],
                },
                {
                  id: 'w4-dir-2', kind: 'step', label: 'Pattern and Chance',
                  title: 'Direction Two — Evolution as Pattern and Chance',
                  images: ['w4-directions/d2'],
                  text: `This direction is about accumulation, DNA, mistakes, choices, chances, and opportunities. It may not be the direction I am most interested in, but I think it could become an interesting project. Evolution can be considered not only through biology, but also through human history and technological development.`,
                  blocks: [
                    { title: '1 Which resource do I want to interact with', text: `I want to talk with someone who studies this area. I also want to talk with many people and see how they understand evolution. Evolution is difficult to project onto one person, so I want to hear how different people understand major historical opportunities, personal opportunities, painful growth, and transformation. I also want to look at this question through scientific research.` },
                    { title: '2 What do I want to find out', text: `Each stage of evolution may involve meeting errors, correcting something like a program, leaving some things behind, and moving into a new stage. At the same time, the new stage has traces that can be followed, and history can repeat in cycles. Biological evolution, technological evolution, and human history may follow similar patterns. I want to understand these mechanisms, rules, and opportunities. I also want to know how people understand chances that may change their lives. From a larger view, I want to ask how earlier forms of evolution can be used to make reasonable guesses about later forms of evolution.` },
                    { title: '3 How will I document and circulate what I find', text: `I would like to make a very thick and heavy book that records many things. I could also make commercial motion graphics because this topic can use abstract metaphors, geometric forms, black and white, and light and dark. Another possibility is a small interactive product, such as a website or app. It does not have to help people directly. It can simply be interesting and allow people to interact with the idea.` },
                    { title: '4 Who could be interested in this', text: `I think everyone could be interested because it connects large ideas about evolution and history with personal chances, growth, pain, transformation, and changes in a person's life. I have not decided on a more specific audience yet.` },
                  ],
                },
                {
                  id: 'w4-dir-3', kind: 'step', label: 'Future Bodies',
                  title: 'Direction Three — Biological Evolution and Future Bodies',
                  images: ['w4-directions/d3'],
                  text: `I want my thesis to be about evolution, so it is difficult for me to create a third direction that tries to avoid this subject. This direction stays with evolution and looks more directly at biological change, the future of this generation, and what humans and other living things may become. AI can be part of the discussion, but I do not want AI to be the main topic.`,
                  blocks: [
                    { title: '1 Which resource do I want to interact with', text: `I want to talk with researchers. I could also use research archives, books, libraries, and online archives. The resources would be related to biology and possibly pharmacology.` },
                    { title: '2 What do I want to find out', text: `I want to look at how human bodies and other living things are still changing in modern society. Some changes may be called degeneration and some may be called evolution. I am interested in the example I heard about insects connected to plastic, and I want to understand what has actually evolved. I want to ask what humans and other living things may eventually evolve into. I also want to consider the comment I mentioned about humans being unable to understand AI and AI killing us, but I do not want AI to be the main topic. I am also interested in the example we discussed in which an idea about the path of human evolution came from a printing error. This makes me think about the role of the author in science media and about the limits of science communication design.` },
                    { title: '3 How will I document and circulate what I find', text: `Evolution could be made into a game. Pokemon presents evolution as something that cannot be reversed, changes appearance, and makes a character stronger, although people do not always like every evolution. I think a game could use a more enjoyable form to discuss how people understand evolution.` },
                    { title: '4 Who could be interested in this', text: `I have not decided on the specific audience for this direction yet.` },
                  ],
                },
              ],
            },
            {
              id: 'w4-256', kind: 'work', label: 'The 256 Project',
              href: 'works/256/',
              images: ['256-show/h9', '256-show/h7', '256-show/h8', '256-show/s1', '256-show/s2', '256-show/s3', '256-show/s4', '256-show/s5', '256-show/s6'],
            },
            {
              id: 'w4-abf', kind: 'step', label: 'Art Book Fair', island: true,
              text: `During my visit to the bookfair, I noticed how many books use material to communicate their ideas before I even open them. One cover used fabric that looked like leaves. Another used PVC plastic arranged in a grid. Other covers also made me want to touch them and think about why those particular materials had been chosen. The material was doing more than decorating the book. It gave me an immediate sense of its subject and changed how I approached it.

In my own bookmaking, I have usually focused on structure: how a book opens, how its pages are organized, and how its form can express the content. This visit made me realize that I have paid much less attention to the material itself. Paper, fabric, and plastic can create a feeling or suggest an idea before the reader gets to the words and images. I want to think more carefully about these choices in my future work, especially when making books.

I also felt encouraged to be bolder with my ideas. I do not always need to follow an expected way of making something. I want to enjoy experimenting with materials and feel more excited and free while designing.`,
              images: FAIR,
            },
          ],
        },

        /* ───────────────────────── WEEK 5 ───────────────────────── */
        {
          id: 'w5', kind: 'week', label: 'From Direction to Action',
          date: '09.25', tag: 'Research Activities',
          children: [
            {
              id: 'w5-direction', kind: 'step', label: 'Direction',
              children: [
                {
                  id: 'w5-now', kind: 'step', label: 'Where I Am Now',
                  title: 'Where I Am Now (Current Topic)',
                  // translated from Kiara's note (Chinese), 09.30
                  text: `The evolutionary timescale of the city, and the way time is perceived in a city — maybe not only from an animal's point of view, but from a human one as well. The focus may be on the city itself: treating the city as a new kind of ecological environment and studying it the way we would study a marsh or a mudflat.

Roughly, the thesis asks: if the city is treated as an ecological environment, how is it different from traditional environments? How does it open new opportunities for evolution, and how does it affect the way different species perceive time? How is every member living in this ecosystem affected — the species that live in the city, and the city's structures themselves? How do they adapt to each other, understand each other, or fail to? And could this lead to better solutions and new opportunities in the future?

In short: if we treat the city as a new ecological environment, how does it change time for every member living in it — both the species and the structures of the city itself? And how do they adapt to one another, or misunderstand one another?`,
                },
                {
                  id: 'w5-changed', kind: 'step', label: 'How the Direction Changed',
                  text: `Week 4: Three directions: (1) Coexistence, (2) Evolution as Pattern and Chance, (3) Biological Evolution and Future Bodies.

Week 4–5: Two research activities planned under "evolution as a pattern of change": an archive of NYC environmental projects, and TRACE (people drawing their life as one line).

This week: Went back to why I chose this thesis in the first place, then read about multispecies time. Narrowed down to two options:

1. The city as a new ecological environment, including how the city perceives and holds time, from both animal and human sides.

2. Multispecies time and how different futures are woven together.

For now I am going with option 1. Option 2 becomes a way of looking inside option 1, not a separate topic.`,
                },
                {
                  id: 'w5-why', kind: 'step', label: 'Why I Started',
                  text: `I first chose this thesis because birds can see colors humans cannot see. Later it became about human efforts to repair nature. What I actually want is not to feel sorry for other species from a human point of view, but to put humans back into the ecosystem and look at nature, and our own future, as a whole.`,
                },
              ],
            },
            {
              id: 'w5-documented', kind: 'step', label: 'What I Have Documented',
              text: `Billion Oyster Project, Governors Island

Rooftop greening in NYC

These are the starting cases for my archive of human attempts to repair or reshape the city.`,
            },
            {
              id: 'w5-readings', kind: 'step', label: 'Readings and References',
              children: [
                {
                  id: 'w5-butterfly', kind: 'step', label: 'Living in the Time of the Butterfly',
                  title: 'González-Duarte, C. & Méndez-Arreola, R. "Living in the time of the butterfly": Engaging more-than-human temporalities to rethink biodiversity conservation. Journal of Political Ecology.',
                  text: `I found this myself. It is about the Mazahua and Otomi communities in the Monarch Butterfly Biosphere Reserve in Mexico. Their time moves in cycles shared between rain, corn, butterflies, and ancestors, while conservation brought in a linear, single-species timeline.

It made me think that life and change might be understood differently across species too. That is why I say humans are still evolving.

Columba González-Duarte teaches anthropology at The New School for Social Research. I hope to contact her for an interview.`,
                  links: [
                    { label: 'doi.org/10.2458/jpe.5015', url: 'https://doi.org/10.2458/jpe.5015' },
                    { label: 'Columba González-Duarte, The New School', url: 'https://www.newschool.edu/nssr/faculty/columba-gonz%C3%A1lez-duarte/' },
                  ],
                },
                {
                  id: 'w5-email', kind: 'step', icon: 'mail', label: 'Email to Prof. González-Duarte',
                  title: 'Next step — email to Professor González-Duarte',
                  text: `gonzalc2@newschool.edu

Subject: Parsons thesis student — request for a short conversation

Dear Professor González-Duarte,

My name is Kiara Li, and I'm a senior in the BFA Communication Design program at Parsons, currently in Thesis 1.

I recently read your article with Roberto Méndez-Arreola, "Living in the time of the butterfly," and it changed how I'm thinking about my thesis. The idea that rain, corn, butterflies, and people share rhythms that don't fit a linear, single-species conservation timeline stayed with me.

My thesis looks at New York City as a new kind of habitat, and at how the city shapes the time of the species and structures living in it. I'm documenting local projects like the Billion Oyster Project and green roofs, and comparing human project timelines with the life cycles of the species they are meant to help.

Would you have 20–30 minutes in the coming weeks for a short conversation? I'm happy to meet at your office or over Zoom, whichever is easier for you.

Thank you for your time.

Best,
Kiara Li
BFA Communication Design, Parsons School of Design`,
                },
                {
                  id: 'w5-urban', kind: 'step', label: 'Urban Evolution in New York',
                  text: `Atlantic tomcod in the Hudson River evolved resistance to PCB pollution within about 50–100 years. The river cleanup could now be a problem for them.

White-footed mice in NYC parks and rats in Manhattan show genetic differences shaped by the city. Johnson, M.T.J. & Munshi-South, J. (2017). Evolution of life in urban environments. Science.`,
                  links: [
                    { label: 'WHOI — Pollution triggers genetic resistance in a coastal fish', url: 'https://www.whoi.edu/press-room/news-release/pollution-triggers-genetic-resistance-mechanism-in-a-coastal-fish' },
                    { label: 'Science — Evolution of life in urban environments', url: 'https://www.science.org/doi/10.1126/science.aam8327' },
                  ],
                },
                {
                  id: 'w5-ipbes', kind: 'step', label: 'Nature Futures Framework',
                  title: 'IPBES — Nature Futures Framework',
                  text: `A framework for imagining futures for nature through three values: nature for nature, nature for society, nature as culture. The future is not one line.`,
                  links: [{ label: 'zenodo.org/records/8171339', url: 'https://zenodo.org/records/8171339' }],
                },
                {
                  id: 'w5-interspecies', kind: 'step', label: 'Interspecies Library',
                  title: 'Oscar Salguero — Interspecies Library',
                  text: `An archive of artists' books about interspecies futures, based in Brooklyn.`,
                  links: [{ label: 'interspecieslibrary.com', url: 'https://interspecieslibrary.com/' }],
                },
                {
                  id: 'w5-pollinator', kind: 'step', label: 'Pollinator Pathmaker',
                  title: 'Alexandra Daisy Ginsberg — Pollinator Pathmaker',
                  text: `A garden designed for pollinating insects, not for the human eye. The planting algorithm is public.

My reaction: I really liked it. It feels like the same kind of thing as the oyster project and the rooftop gardens I documented.`,
                  links: [
                    { label: 'Museum für Naturkunde Berlin', url: 'https://www.museumfuernaturkunde.berlin/en/programme/pollinator-pathmaker' },
                    { label: 'pollinator.art', url: 'https://pollinator.art/' },
                  ],
                },
              ],
            },
            {
              id: 'w5-activities', kind: 'step', label: 'Research Activities',
              children: [
                {
                  id: 'w5-act-1', kind: 'step', label: 'Practice 1 — Archive of Human Attempts',
                  text: `This week, I will visit the Billion Oyster Project on Governors Island and a green roof project in New York in order to make a photo archive and two collage posters, and investigate how projects that try to repair or reshape the city become habitats for the species around them.

Human efforts to repair, improve, reshape, or imagine our relationship with the environment and other living things. Starting with the oyster project and rooftop gardens. Pollinator Pathmaker and the Hudson tomcod could go in as well.`,
                  children: [
                    {
                      id: 'w5-practice1', kind: 'step', label: 'Oyster and Rooftop',
                      // translated from Kiara's notes (Chinese)
                      text: `This time I changed Practice 1. I focused on the two projects I actually went to in person: Oyster and Rooftop. I went through the photos I took there one by one, and I noticed something.`,
                      children: [
                        {
                          id: 'w5-oyster', kind: 'step', label: 'Oyster',
                          story: true,
                          text: `This project uses oysters to protect the environment. But when I went on the field trip that day, what I felt wasn't only about oysters.`,
                          entries: [
                            { img: ['w5-oyster/oy01', 'w5-oyster/oy02'] },
                            { text: `I saw chestnuts on the island, the wild kind.`, img: ['w5-oyster/oy03', 'w5-oyster/oy04', 'w5-oyster/oy05'] },
                            { text: `It was raining that day. The grass was long and green, and it felt like being out in the wild.`, img: ['w5-oyster/oy06', 'w5-oyster/oy07', 'w5-oyster/oy08', 'w5-oyster/oy09'] },
                            { text: `The staff made us tea with wild herbs. It was really good. It was cold because of the rain, so the warm tea is something I remember well.`, img: ['w5-oyster/oy10'] },
                            { text: `And these are the oysters.`, img: ['w5-oyster/oy11', 'w5-oyster/oy12', 'w5-oyster/oy13', 'w5-oyster/oy14', 'w5-oyster/oy15', 'w5-oyster/oy16', 'w5-oyster/oy17'] },
                            { text: `There was also a place introducing the river and the fish that live in it.`, img: ['w5-oyster/oy18', 'w5-oyster/oy19', 'w5-oyster/oy20'] },
                            { text: `There was an exhibition on the island at the time, about something to do with whale hearts.`, img: ['w5-oyster/oy21', 'w5-oyster/oy22', 'w5-oyster/oy23', 'w5-oyster/oy24', 'w5-oyster/oy25', 'w5-oyster/oy26', 'w5-oyster/oy27'] },
                            {
                              text: `There are many projects on the island, like recycling plastic into furniture and putting it out around New York City.

So it isn't only an organization that uses oysters to help the environment. Put together, all of this felt like a habitat. Overall it felt close to nature, and calm.`,
                              img: ['w5-posters/poster-oyster'],
                            },
                          ],
                        },
                        {
                          id: 'w5-rooftop', kind: 'step', label: 'Rooftop',
                          story: true,
                          text: `Rooftop was the same. It's a green, environmental project on rooftops, but the area felt a bit like an industrial park, surrounded by big buildings, many of them still under construction.`,
                          entries: [
                            { img: ['w5-rooftop/rt01', 'w5-rooftop/rt02'] },
                            { text: `We climbed up to the rooftop and looked out at the New York skyline. We could also see a lot of places still being built.`, img: ['w5-rooftop/rt03', 'w5-rooftop/rt04', 'w5-rooftop/rt05', 'w5-rooftop/rt06', 'w5-rooftop/rt07'] },
                            { text: `Next to it is a landfill. Boats bring in waste and fill it into land, so the land can be used again.`, img: ['w5-rooftop/rt08', 'w5-rooftop/rt09'] },
                            { text: `They caught some small fish, shrimp, and crabs from the water to show us what lives in this river. They also explained New York's water cycle and water treatment.`, img: ['w5-rooftop/rt10', 'w5-rooftop/rt11', 'w5-rooftop/rt12'] },
                            { text: `And New York's birds, with some things about protecting them.`, img: ['w5-rooftop/rt13', 'w5-rooftop/rt14'] },
                            { text: `On the rooftop they had already finished, we saw bees and flowers. That surprised me. I didn't expect so much life on top of such grey buildings.`, img: ['w5-rooftop/rt15', 'w5-rooftop/rt16', 'w5-rooftop/rt17', 'w5-rooftop/rt18', 'w5-rooftop/rt19', 'w5-rooftop/rt20', 'w5-rooftop/rt21', 'w5-rooftop/rt22'] },
                            { img: ['w5-posters/poster-rooftop'] },
                          ],
                        },
                        {
                          id: 'w5-posters', kind: 'step', label: 'Two Posters',
                          story: true,
                          text: `At both Oyster and Rooftop, what I learned wasn't one single piece of knowledge, but a whole ecosystem woven together.

So I made a collage poster for each project. One is what I went through, came across, and saw at Oyster; the other is Rooftop. Whether it's the water cycle or something else, I think they form a complete system, a habitat. Just looking at the two posters, you can feel how much these two projects actually cover.`,
                          entries: [
                            { img: ['w5-posters/poster-oyster'] },
                            { img: ['w5-posters/poster-rooftop'] },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'w5-act-2', kind: 'step', label: 'Practice 2 — TRACE',
                  text: `This week, I will ask classmates and friends to draw their time in each city they have lived in in order to make TRACE, a website that turns each person's answers into one image, and investigate how people remember their cities and the animals and plants they lived alongside.

Participants draw their life as one continuous line and mark moments with a limited set of scanned objects. I don't tell them the project is about evolution. I plan to start with a paper version before building the website. This may change to fit the city direction.`,
                  children: [
                    {
                      id: 'w5-trace-p1', kind: 'step', label: 'Survey Website',
                      title: 'TRACE — Survey Website',
                      // translated from Kiara's notes (Chinese)
                      text: `TRACE is a website. Participants fill in one page for each city they have lived in:

— the city, how many years they lived there, and whether they still live there
— one line, drawn from "arrived" to "now" or "left." What to draw is up to them.
— "What the line shows," which they can fill in or leave empty
— the animals and plants they remember, and when they first noticed them

At the end it exports as one image with all the answers on it. There is an English and a Chinese version.

I purposely didn't say what the line means. For example, I didn't ask about mood directly, because I didn't want people to be pushed back into bad memories. So each person chooses what their line stands for.`,
                      embed: 'trace/',
                      embedHint: 'Live — you can draw and fill it in right here.',
                      links: [{ label: 'TRACE — open the survey', url: 'https://kiara-li.github.io/thesis-living-archive/trace/' }],
                    },
                    {
                      id: 'w5-trace-responses', kind: 'step', label: 'Collected Responses',
                      images: ['w5-trace/trace-t-6p6e', 'w5-trace/trace-t-7d3a', 'w5-trace/trace-t-hxuv', 'w5-trace/trace-t-jxb5', 'w5-trace/trace-t-snld', 'w5-trace/trace-t-utlh', 'w5-trace/trace-t-vtmy', 'w5-trace/trace-t-xw68', 'w5-trace/zz-f973'],
                    },
                    {
                      id: 'w5-trace-feedback', kind: 'step', icon: 'chat', label: 'Feedback',
                      blocks: [
                        { title: 'Participants', text: `Almost everyone said it was fun and that they liked doing it. In the group critique I asked who wanted to fill it in. Some people came up on their own, and afterwards they also said they liked the experiment.

A friend told me after filling it in that Edinburgh was the happiest place he had lived, and also the place where he remembered the most species.` },
                        { title: 'Classmates', text: `They couldn't see a connection between the line and the animals and plants that come after it. They suggested fixing the drawing area, or even putting the questions first: ask which animals people met, then explain what kind of human–animal relationship the drawing is about.` },
                        { title: 'My response', text: `Not seeing the connection isn't necessarily a bad thing. I wanted it to be open-ended, not just a way to collect data. I think putting the questions first and fixing the y-axis would make it boring. I want the project to be rigorous, but first it has to be interesting. At the same time, I don't want to make the kind of imaginative piece that says "imagine you are a pigeon."` },
                        { title: 'Pascal', text: `Everyone really liked interacting with it, which shows the interaction part works.

The question is whether I really need this much data. Maybe people don't need to fill in so much other information, and could use only the line to do one thing, focusing on drawing the line itself.

I could think about what drawing a line means, and how to use it best in the work. Maybe with lines drawn by many people.` },
                        { title: 'My understanding', text: `Using a line to answer a question: what in that act itself is worth looking into? For example, how someone's feelings change while they draw. I'm not sure if that is what he meant.` },
                        { title: 'My reservation', text: `If I study the act of drawing a line, it might turn into another topic, different from what the thesis is discussing now. So for now I'm holding back, but I hope his comment can give me ideas for where to go later.` },
                      ],
                    },
                    {
                      id: 'w5-trace-reading', kind: 'step', label: 'Reading the Forms',
                      text: `I looked at the first few forms as soon as they came in. By the later ones, I was actually a little scared to open new ones.

There was a very sad feeling. When I designed it, I already expected that some people would have bad memories, so I didn't put mood and the city directly together, and let everyone choose what the line shows. Some wrote landscape, some wrote presence. But after reading them I still felt really sad. I know some of the people who filled it in, and when I saw their lines going down, I thought about what they really went through during that time.

People I don't know wrote a lot of animals and plants from home. Someone wrote horses, and there were species I had never heard of. That's when I realized how far away everyone came from.

Seeing someone move back and forth between cities, going back to a city and leaving again, going somewhere new, or staying somewhere only for a short time, gave me a feeling of drifting. Putting that drifting next to animals and plants that stay put made me a little sad. For example, New York will always have this many pigeons: before I came, while I'm here, after I leave, and decades or hundreds of years from now, there will still be this many pigeons here. They don't change with people arriving and leaving.

Maybe I'm putting my own feelings onto these forms, but there really is so much emotion in them that it scared me a bit.

Because some of them are people I know, I know how they built a connection with the city. For example, one person works in a park and later saw a lot of animals and plants there, so he wrote in a lot of detail. Things like this move me in a way I can't quite explain.`,
                    },
                    {
                      id: 'w5-trace-show', kind: 'step', label: 'What the Forms Show',
                      text: `These are only observations from 9 forms, not conclusions.`,
                      sections: [
                        {
                          title: 'Observations',
                          items: [
                            '"What the line shows": about half of the city pages have it filled in; the other half are "—". The answers include love, life, hope, my presence, landscape, my memories, money I spent, and a few about socializing and being happy.',
                            '"First noticed": only 3–4 forms have it. The rest are "—".',
                            'City, years, animals and plants: everyone filled these in, and very specifically.',
                            'The species lists for New York overlap a lot: pigeons, squirrels, rats, sparrows, cockroaches, raccoons, maples, and sycamores come up again and again. But the New York lines are very different from each other.',
                            'The same person in different cities: in the Suzhou → Melbourne → New York form, each city has a completely different list, and the New York list is close to everyone else\'s New York list.',
                            'The lines fall into a few kinds: one stroke like a signature, smooth waves, on/off like a square wave, a line that only rises, and lines broken into pieces.',
                            'Every city\'s line takes up the same width: 41 years and 2.4 months are the same length on the page.',
                          ],
                        },
                      ],
                    },
                    {
                      id: 'w5-trace-refs', kind: 'step', label: 'References',
                      children: [
                        {
                          id: 'w5-ref-ingold', kind: 'step', label: 'Tim Ingold — Lines',
                          title: 'Tim Ingold, Lines: A Brief History (Routledge, 2007)',
                          text: `Trace and thread: a thread is a physical strand that can be wound or woven; a trace is the lasting mark a continuous movement leaves on a surface. A line drawn in one stroke on the screen is a trace.

Wayfaring and transport: a wayfarer lives along the way, noticing, adjusting, and stopping on the road. Transport goes from A to B, and the way in between is a gap to cross as quickly as possible.

For TRACE: the axis on the form has two ends, arrived and left / now, which is a point-to-point frame, but people draw into it in one stroke. The Yakutsk form wrote "my presence" for what the line shows. About the drifting I felt reading the forms: in Ingold's terms, a wayfarer isn't homeless, the path itself is where they belong. That's another reading that can sit next to mine.`,
                          links: [
                            { label: 'Lines — Routledge Classics edition', url: 'https://www.waterstones.com/book/lines/tim-ingold/9781138640399' },
                            { label: 'Paul Klee, Pedagogical Sketchbook (1925)', url: 'https://www.thecollector.com/what-was-paul-klee-pedagogical-sketchbook/' },
                            { label: 'Richard Long, A Line Made by Walking (1967), Tate', url: 'https://www.tate.org.uk/art/artworks/long-a-line-made-by-walking-p07149' },
                          ],
                        },
                        {
                          id: 'w5-ref-elicitation', kind: 'step', label: 'Graphic Elicitation',
                          title: 'Graphic elicitation — Anna Bagnoli (2009)',
                          text: `A method from social research: people draw first (relational maps, timelines, self-portraits), then talk about the drawing. The structure is: draw → the person explains → the researcher records both.

For TRACE: letting people decide what the line means is the same as the lifeline method. But many people left that field empty, so I'm looking at drawings without explanations. Part of the sadness I felt reading them is me explaining those falling lines for them. What my friend told me about Edinburgh is the "conversation after the drawing."`,
                          links: [
                            { label: 'Bagnoli (2009), Beyond the standard interview, Qualitative Research', url: 'https://doi.org/10.1177/1468794109343625' },
                            { label: 'Abstract (NCRM)', url: 'https://eprints.ncrm.ac.uk/774' },
                            { label: 'Diagrams and Relational Maps, IJQM', url: 'https://journals.library.ualberta.ca/ijqm/index.php/IJQM/article/view/10259/14542' },
                          ],
                        },
                        {
                          id: 'w5-ref-maps', kind: 'step', label: 'Lynch and Wood',
                          title: 'Kevin Lynch, The Image of the City (1960) · Denis Wood, Everything Sings (2010)',
                          text: `Lynch asked residents to draw their city from memory, then overlaid many sketches into one shared image. He looked at what overlaps, not at single people. In my forms, the New York lines are very different from each other, but the New York species lists overlap a lot.

Wood mapped his neighborhood again and again, one thing per map: streetlight halos, jack-o'-lanterns, wind chimes. One map alone is almost useless; together they show the neighborhood. One drawing doing one thing, and the meaning coming from putting many together, is the same structure as my 256 book.`,
                          links: [
                            { label: 'Lynch, Consensus of 32 Sketch Maps, Boston (MIT)', url: 'https://dome.mit.edu/handle/1721.3/36504' },
                            { label: 'Wood, Everything Sings — three maps', url: 'https://makingmaps.net/2010/10/26/out-now-denis-wood-everything-sings/' },
                            { label: 'Wood, Everything Sings — more maps', url: 'https://www.themarginalian.org/2011/09/06/everything-sings-david-wood/' },
                          ],
                        },
                        {
                          id: 'w5-ref-baseline', kind: 'step', label: 'Extinction of Experience',
                          title: 'Extinction of experience and shifting baselines',
                          text: `Robert Michael Pyle, The Thunder Tree (1993): "extinction of experience," the loss of everyday contact with nature. Daniel Pauly (1995): "shifting baseline syndrome," where each generation takes what it first saw as normal, so long-term decline is quietly accepted. Soga & Gaston (2016) reviewed the causes and effects of the extinction of experience; urbanization is one of the main causes they discuss.

For TRACE: shifting baselines is about how people perceive time, which is close to TRACE. Everyone draws a line starting from their own memory and can't see what happened before it. The "animals and plants remembered" field is about people meeting other species in a city.

What these forms can't show: that experience is decreasing (they measure memory, not how often people meet nature, and there are too few of them), or differences between generations (age and city are mixed together). Three things I can see but can't separate yet: the city itself (the New York lists are close), the person's state there (my friend in Edinburgh), and daily chances to meet nature (the person who works in a park).`,
                          links: [
                            { label: 'Pauly (1995), Trends in Ecology & Evolution', url: 'https://doi.org/10.1016/S0169-5347(00)89171-5' },
                            { label: 'Soga & Gaston (2016), Frontiers in Ecology and the Environment', url: 'https://doi.org/10.1002/fee.1225' },
                            { label: 'Gaston & Soga (2020), People and Nature', url: 'https://doi.org/10.1002/pan3.10118' },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'w5-questions', kind: 'step', label: '10 Questions',
                  sections: [
                    {
                      title: 'Questions',
                      items: [
                        'What does "the city" mean to different people? Do we even imagine the same thing when we use that word?',
                        'Some of my research suggests that evolution can happen faster in cities. Why might that be, and under what conditions is it true?',
                        'From a broader perspective, what can studying evolution in cities help us understand?',
                        'How can I begin with a personal experience or the perspective of one species, then open it up into a fairer discussion of the larger subject?',
                        'How do environmental projects in New York respond to the ecological conditions we are living with now? Can they also change those conditions?',
                        'How have the goals and methods of environmental projects in New York changed from the past to the present?',
                        'What might these projects need to respond to in the future?',
                        'Do humans, other species, and the city itself experience change at different speeds? How could I make those differences visible?',
                        'How can I show evolution as a process of change without suggesting that every change is progress?',
                        'What can communication design do to help people notice these changes and consider perspectives beyond their own?',
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w5-earlier', kind: 'step', label: 'Earlier Work', island: true,
              children: [
                {
                  id: 'w5-sustainability', kind: 'step', label: 'Sustainability Course',
                  text: `These two pieces are from a sustainability class I took before. Looking back, they were already about the same questions.`,
                  entries: [
                    {
                      img: ['w5-earlier/water'],
                      source: 'Water',
                      text: `A digital painting with hand-lettered text about water from a Lakota understanding. Mni is the Lakota word for water.`,
                    },
                    {
                      img: ['w5-earlier/turtle'],
                      source: 'Skywoman and the turtle',
                      text: `A collage made from cut paper and cut-out text, based on the Skywoman creation story, where the geese, the muskrat, and a great turtle help make the land.`,
                    },
                  ],
                },
                {
                  id: 'w5-fluffy', kind: 'step', label: 'Fluffy New Yorker',
                  // translated from Kiara's note (Chinese)
                  text: `A website I made in the fall semester of my sophomore year.`,
                  links: [{ label: 'Fluffy New Yorker', url: 'https://kiara-li.github.io/fluffy-new-yorker/' }],
                },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 6 ───────────────────────── */
        {
          id: 'w6', kind: 'week', label: 'Prototyping',
          date: '10.02', tag: 'Prototype 1',
          children: [
            {
              id: 'w6-want', kind: 'step', label: 'What I Want This Prototype to Be',
              // translated from Kiara's notes (Chinese), 10.06
              text: `This time the prototype has to be really interesting. I want to use the colorful palette I've been wanting to use, and not limit myself to one color like before. I want to try everything I want to try.

For example, I want to combine digital with something on paper: a spread, a small booklet, or a small fill-out sheet. Small, nice-looking things that people can really take home, beautiful and not expensive. And the paper and the digital should work together perfectly. Not two outputs, but one: only when both exist does it become the prototype.

I don't want the project to become preachy, telling people they need to pay more attention to the animals in their city or protect them better. I just want to bring up an idea: that the city doesn't only belong to humans. It's what I mentioned before: how other species perceive time, and what is different when we treat the city as a habitat.

The way in has to be really interactive, not a big fancy concept thrown out there. I want people to actually have fun, and through that, notice the idea. But it also shouldn't be like a game showing a live camera image. It should be something designed, something actually useful.

For this prototype I'm only using New York as the test field, since everyone here lives in New York. Later it could be other cities. And it's not only about different points of view, it's also about city memory and the animals and plants, like what I collected in the forms that moved me. Someone said the more they liked a city, the more animals they remembered. How can people really feel what it's like to live in a city on Earth, in a space shared with other living things? Maybe it also has to do with when people interact, like rats coming out at night. I haven't figured it out yet.

There could be many ways to interact. For now I'm trying to draw them out, even quick snapshots. Just keeping my mind open.`,
            },
            {
              id: 'w6-websites', kind: 'step', label: 'Websites I Like',
              links: [
                { label: 'Privateer — Wayfinder', url: 'https://wayfinder.privateer.com/?noradId=19077' },
                { label: 'Common Dimensions — Library', url: 'https://commondimensions.com/library/' },
                { label: 'Beetle Land Maibara', url: 'https://www.beetleland-maibara.com' },
                { label: 'Space Trash Signs — The Unavailable Forecast', url: 'https://spacetrashsigns.org/the-unavailable-forecast/' },
                { label: 'MáLà Project — Dinner menu', url: 'https://www.malaproject.com/menu/dinner' },
              ],
            },
            {
              id: 'w6-thinking', kind: 'step', label: 'Thinking About the Website',
              text: `What is the website, exactly? The one thing I'm sure of: I want it to interact with the user, and through that change something. Maybe the user learns something, notices something, or feels something. That's the most important part.

But could it also be an archive? I've found a lot of interesting archives. What I make can be completely different from them, but I'm wondering whether that way of showing data could match what I want to show through the interaction. For example, the user does something and reaches something, and what they reach is the data that their action found.

Or could the user's action be marked on the website? These are two different logics: one is output to the user, the other is the user putting something in.

I'm also looking for APIs I could get data from.

For now New York is the test site. Maybe it opens with a map of New York. I haven't decided. It might be this, it might be something completely different.`,
              children: [
                {
                  id: 'w6-apis', kind: 'step', label: 'Possible APIs',
                  // translated from Kiara's notes (Chinese)
                  sections: [
                    {
                      title: 'Species observations',
                      items: [
                        'iNaturalist API — species observations photographed and uploaded by ordinary people, with photos, coordinates, date and time. Reading it needs no key. There are a lot of records for New York, from pigeons and rats to all kinds of insects and plants. Note: the licenses on the photos vary, so each one has to be checked before showing it publicly.',
                        'eBird API — Cornell University\'s birdwatching records. Needs a free key. You can ask which birds have appeared in an area in the last 30 days; Manhattan\'s region code is US-NY-061. The data is more standardised than iNaturalist, but it is only birds.',
                        'GBIF API — a global aggregate of species records, including the data from iNaturalist and eBird. Good for looking at records over long spans of time.',
                      ],
                    },
                    {
                      title: 'NYC Open Data — all readable through an API',
                      items: [
                        '2015 Street Tree Census — every street tree in New York, with species, location and trunk size, about 680,000 trees.',
                        'Rat Sightings — rat complaints from the 311 line, updated continuously, with time and address. It is a record of people noticing rats, which is also data about the relationship between people and animals.',
                        '2018 Central Park Squirrel Census — over three thousand squirrel sightings recorded by volunteers, with fur color, behavior (eating, running, calling) and whether it was morning or afternoon.',
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w6-sightline', kind: 'work', label: 'Prototype · Iteration 03',
              title: 'Pigeon Sightline — Prototype 1',
              href: 'https://kiara-li.github.io/prototype1/',
              text: `I decided to try one thing first, using the pigeon book I already finished.

How does the site know which group of photos to show? By how high people are looking. If you want to see a pigeon somewhere very high, you have to lift your head a lot. So I ask people to pretend they're looking at a pigeon, and the height of their gaze decides what they see. Looking all the way up is different from looking straight ahead, looking down, or looking slightly down.

The visual elements and the photos all follow the original book. The layout follows the groups in the book.

Then I narrowed it down: this prototype only does gaze, a hand gesture, and voice. The rest I'll look into later.

It asks for your camera and microphone, and loads about 20 MB of tracking models first, so it takes a little while before it starts.`,
              children: [
                {
                  id: 'w6-demo', kind: 'step', label: 'Demo',
                  title: 'Pigeon Sightline — process demo',
                  video: 'sIyvNgUktqA',
                  links: [{ label: 'Watch on YouTube', url: 'https://youtu.be/sIyvNgUktqA' }],
                },
                {
                  id: 'w6-gaze', kind: 'step', label: 'Sightline',
                  text: `Lift your head or lower it, and the site turns to the group in the book at that height.`,
                },
                {
                  id: 'w6-viewfinder', kind: 'step', label: 'Viewfinder',
                  text: `Instead of people imitating animals, maybe there is one fixed gesture: the camera frame. Thumb and index finger make a right angle, and the other hand does the same, flipped. The pretend-to-take-a-photo gesture. Every time the user makes it, it zooms in and shows more detail of the area inside the frame. Maybe inside the viewfinder it could show the animal's point of view.`,
                },
                {
                  id: 'w6-sound', kind: 'step', label: 'Sound',
                  text: `People imitate an animal call, like "coo coo," and it's recorded and left in the city. Maybe the user writes what the call is, like "pigeon."

I haven't decided how it should show up: a real photo of a pigeon, just text like a label with "pigeon" and its call, or a pigeon PNG.`,
                },
              ],
            },
            {
              id: 'w6-later', kind: 'step', label: 'Ideas for Later',
              blocks: [
                { title: 'Drawing', text: `Ask people to draw an animal that left an impression on them in the city. When they hold the paper up to the computer, it gets scanned, the animal is cut out and goes into the city. Like the museum thing where kids draw a fish and it shows up in the ocean. They keep the paper.` },
                { title: 'From empty to lively', text: `As more people take part, it goes from nothing to slowly getting lively. People could share good memories: "Oh, you saw squirrels too," "I saw this and that."` },
                { title: 'Place', text: `It would be good to connect the animals with the places better. Could they really be placed where people saw them, on a base like Google Maps with the streets? Or is that not needed, and it's just different areas, and you open each area to see the animals?` },
                { title: 'Time', text: `Time is really important.` },
                { title: 'Imitating animal postures', text: `For example, rats stand up when they fight at night, so I could show a posture people can copy, and it becomes a chance to tell people about animal behavior. But I feel this might get too playful.` },
                { title: 'A printed booklet', text: `Something that tells people what they can activate. For example, what you would see if you make a bird-flying pose.` },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 7 ───────────────────────── */
        {
          id: 'w7', kind: 'week', label: 'Thesis Exchange',
          date: '10.09', tag: 'Prototype 1',
          children: [
            {
              id: 'w7-exchange', kind: 'step', icon: 'chat', label: 'Thesis Exchange',
              children: [
                {
                  id: 'w7-reflection', kind: 'step', label: 'My Reflection',
                  text: `I learned two main things from this Thesis Exchange.

First, one student brought up a really interesting idea. If I'm now looking at cities as habitats, could I also look at forests as cities? For example, I could explore this idea from the perspectives of Indigenous communities living in close connection with nature. She also mentioned abandoned spaces in cities and places where nature has gradually taken over. Another interesting point she brought up was that pigeons in India tend to be afraid of humans, while pigeons in New York are much less afraid because they have adapted to living in such busy environments. The behavior of animals in a city can actually reflect the conditions and characteristics of that city, which I found really fascinating. She also pointed out that the interactions on my computer screen could be seen as a form of feedback that reflects our interactions with real animals.

Second, another student mentioned that she actually preferred my survey over my current prototype because the survey directly shows how people's experiences and relationships with cities change over time. She really enjoyed looking at the results. She also felt that although my current prototype was interesting and fun, the lack of written explanations made it difficult to understand the main idea I wanted to communicate. This made me think that perhaps I should reconsider how I use design elements to communicate my concept more clearly.

There was also another student who shared her idea of having visitors collaborate to complete something during her thesis exhibition, or even allowing different people to take home different pieces of her work until nothing was left. I found this idea incredibly interesting and inspiring. I really want to learn from her enthusiasm for her own project and maintain that same level of excitement about mine. I hope I can find equally creative and engaging ways to execute my thesis and bring my ideas to life.`,
                },
                {
                  id: 'w7-received', kind: 'step', icon: 'chat', label: 'Feedback Received',
                  children: [
                    {
                      id: 'w7-fb-gahyun', kind: 'step', icon: 'chat', label: 'Gahyun Nam',
                      title: 'Gahyun Nam — Group I / Amy Fang',
                      blocks: [
                        { title: 'How they understood my direction', text: `She has a clear sense of her interests and goals. She is very interested in animals, especially pigeons, and she also pays attention to how people react to them. I think her thesis is motivated by her personal interest in pigeons and her curiosity about how people perceive and respond to them.` },
                        { title: 'What drew them in', text: `Her Prototype 1 was impressive! She used photography and different coding techniques to create interactive web pages that I could experience firsthand. Being able to interact with her work made it more engaging and sparked my curiosity about how she will further develop her ideas and what she wants to communicate through her thesis.` },
                        { title: 'References / observations', text: `One reference was her first web page, which used camera tracking to detect the user's head movements. Moving their head up or down allowed them to navigate between pages. Another example used hand gesture recognition to change the height and width of a frame based on the shape of the user's hand gesture. Moving the hand closer or farther away also zoomed the content within the frame in and out. These interactive features were interesting examples of how camera-based technology can create engaging user experiences.` },
                      ],
                    },
                    {
                      id: 'w7-fb-olivia', kind: 'step', icon: 'chat', label: 'Olivia Lam',
                      title: 'Olivia Lam — Group C / Ingrid Chou & Prin Limphongpand',
                      blocks: [
                        { title: 'How they understood my direction', text: `I think my partner's concept is very intriguing. I really enjoyed her idea of exploring the city with different perspectives through the lense of the pigeons. I like how interactive her prototype is and her overall idea is very strong. I think there are certain elements that could be added to make the intention feel more obvious as well as personal.` },
                        { title: 'What drew them in', text: `I am drawn to how she chose to execute the project from the different ways people may perceive or interact with pigeons. I am curious to see where she continues to take this project.` },
                        { title: 'References', text: `(left blank)` },
                      ],
                    },
                    {
                      id: 'w7-fb-priyamvada', kind: 'step', icon: 'chat', label: 'Priyamvada Mundhra',
                      title: 'Priyamvada Mundhra — Group J / Emre Parlak',
                      blocks: [
                        { title: 'How they understood my direction', text: `They're interested in the relationship between humans and animals. Motivated by the question of how the 2 coexist together in urban cities.` },
                        { title: 'What drew them in', text: `More than the concept I was excited by the execution and the way she explored her idea — literally using the idea of how do humans and the digital work interact. I think the way she embodied her idea into the digital system drew parallels between the two, taking a very physical naturally existing relationship to the digital world and keeping it interactive.` },
                        { title: 'References / questions', text: `Shared in class — how do pigeons perceive humans from different angles? Right now the project focuses on animals in urban areas — what if we reverse that: humans in jungles and forests?` },
                      ],
                      links: [{ label: 'Video she shared (YouTube)', url: 'https://youtu.be/cVWCBeE5NSo' }],
                    },
                    {
                      id: 'w7-fb-katie', kind: 'step', icon: 'chat', label: 'Katie Herskowitz',
                      title: 'Katie Herskowitz — Group D / Ben Denzer',
                      blocks: [
                        { title: 'How they understood my direction', text: `Different perspectives of animals and people. How are you feeling in the city you are in, what animals did you see? See how feelings and memories change over time. From this idea, made a website that tracks where the eye looks or arm from a pigeon's height. Want people to pay more attention to animals. Very interactive concepts. Brings people and animals together.` },
                        { title: 'What drew them in', text: `Her website ideas were incredibly detailed and so unique. Her clear through-path also really helped me follow along and want to know more.` },
                        { title: 'References', text: `Installations of city heights from pigeons` },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w7-pigeon-vision', kind: 'step', icon: 'video', label: 'Pigeon Vision',
              // translated from Kiara's note (Chinese)
              text: `A video about pigeon vision, roughly about how pigeons see continuously.`,
              links: [{ label: 'Video on Weibo', url: 'https://weibo.com/5949358756/5352231877484783' }],
            },
            {
              id: 'w7-learned', kind: 'step', icon: 'chat', label: 'What I Learned',
              // translated from Kiara's note (Chinese)
              text: `After talking with Pascal about where I am now, the question is how to make a package that holds everything and hands it to the audience. For example, if it's a book for the audience, they could scan it at home, open the link, and interact with the website. If it's shown in a museum or at an exhibition, what would it look like then? And what if I'm not there? This might change where it's used and who it involves. What we design shouldn't only exist at the thesis fair; it should interact more with society. Starting from this, I want to think about how to make something that connects the three practices. Maybe the way I thought about combining physical prints and digital before could be used here?

I want something like this: when people put the book down and move through the city again, something has changed. Maybe this is what I want to do. Now I need to think about what the trigger is. I think Pascal's metaphor of a package is really accurate, because that's exactly what it is: something handed into the audience's hands.`,
            },
            {
              id: 'w7-rubric', kind: 'step', icon: 'list', label: 'Assessment Rubric',
              title: 'Communication Design Work Assessment Rubric',
              table: {
                head: ['Criteria', 'Exceeds | Strong Evidence'],
                rows: [
                  ['1 — Concept & Position', 'The work shows a distinctive and well-articulated idea, question, or position that meaningfully extends the research inquiry. The work moves beyond familiar or readily available ideas and develops a clear point of view through design.'],
                  ['2 — Connecting, Synthesizing & Transforming', 'Creates unexpected and meaningful relationships among research, ideas, contexts, references, and forms. These connections transform existing material into a coherent new proposition or way of understanding the subject.'],
                  ['3 — Context & Relevance', 'Demonstrates a nuanced understanding of audience or publics, cultural context, precedents, access, consequences, and the conditions in which the work will operate. These considerations meaningfully shape the work.'],
                  ['4 — Form, Organization & Communication', 'Formal decisions work together with exceptional clarity and intentionality. Hierarchy, composition, image, material, motion, interaction, sound, or other relevant elements strengthen meaning and the experience of the work.'],
                  ['5 — Research Process', 'Research is sustained, purposeful, and critically interpreted. Sources, observations, precedents, fieldwork, conversations, or other methods actively change, complicate, or redirect the inquiry. Sources, tools, and significant decisions are documented and reflected upon.'],
                  ['6 — Methods, Experimentation & Iteration', 'Uses purposeful methods to test substantially different possibilities. Learns from uncertainty, failure, or unexpected results and uses those discoveries to redirect or deepen the work.'],
                  ['7 — Typography', 'Typographic choices and relationships are highly intentional and substantially contribute to meaning, hierarchy, voice, and experience.'],
                ],
              },
              story: true,
              entries: [{ img: ['w7-rubric/rubric'] }],
            },
          ],
        },

        /* ───────────────────────── WEEK 8 ───────────────────────── */
        {
          id: 'w8', kind: 'week', label: 'Prototype I Workshop',
          date: '10.16', tag: 'Prototype 1',
          children: [
            {
              id: 'w8-proto1b', kind: 'step', label: 'Prototype 1, Continued',
              children: [
                {
                  id: 'w8-fieldkit', kind: 'step', label: 'Field Kit · Iteration 04',
                  // translated from Kiara's note (Chinese)
                  text: `These are the prototype experiments I did this week. The goal is for them to echo the online part, so the audience can do activities offline. For example, the activity cards: each one has a different task, and they encourage people to look at the city from different angles, echoing the gesture part of the website. There is also a small booklet introducing the project, with the website links on it, and a card that asks people to record the sounds around them and make a phone call.

    But after making all of these, I felt they didn't solve the question of how to make a "delivery package" for the work. I know people will probably look at the website at home, but I still feel something is missing.`,
                  story: true,
                  entries: [
                    { img: ['w7-kit/k1-set'] },
                    { img: ['w7-kit/k2-card1', 'w7-kit/k3-card2', 'w7-kit/k4-card3'], layout: 'column' },
                    { img: ['w7-kit/k5-booklet'] },
                    { img: ['w7-kit/k6-call'] },
                  ],
                  children: [
                    {
                      id: 'w8-poster', kind: 'step', label: 'Poster',
                      // translated from Kiara's note (Chinese)
                      text: `In the group critique I told everyone my concern. Sammi and Jhyun said I could put up posters, something like asking people whether they want to become a bird, to catch attention, and then put the website link on them. This made me think of this famous meme, so I think it's also a good way, with something like "Are you tired of being a human" written on it.`,
                      story: true,
                      entries: [
                        { img: ['w7-poster/p1-meme'] },
                        { img: ['w7-poster/p2-draft'] },
                      ],
                    },
                    {
                      id: 'w8-feather', kind: 'step', label: 'Paper Feather',
                      // translated from Kiara's note (Chinese)
                      text: `Also in the group critique, I saw other people's work. One was made like the order menu of an old TV shopping program, and another made a book like a flip phone. I found these really interesting, borrowing physical objects to catch people's attention. This made me think of bird feathers, which are everywhere. Sometimes I even pick up a nice pigeon feather when I see one. So I'm thinking maybe I could make the prints into origami feathers.

        This is my small exercise. Right now it's my favorite, because imagine picking up a feather from the ground, opening it, and entering the world of becoming a pigeon! (Even though my website isn't all like that.) The concept itself is really interesting.`,
                      story: true,
                      entries: [
                        { img: ['w7-feather/f1-feather'] },
                        { img: ['w7-feather/f2-paper'] },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w8-question', kind: 'step', label: 'Finding the Question',
              title: '10.19 · Finding the question',
              // translated from Kiara's notes (Chinese)
              blocks: [
                { title: "What I was stuck on", text: "I kept asking myself what the project is really about. I didn't want it to be preachy, and I didn't want it to be only my personal feelings. I also didn't want it to be like my older work, very research-heavy and full of evidence. But I felt it needed something solid to stand on." },
                { title: "The question I landed on", text: "How does noticing the other lives that share the city with us change our relationship with the city?\n\nThe first half (noticing other lives) is what I have already been doing: the pigeon book, Oyster, Rooftop, TRACE.\nThe second half (how the relationship changes) is what I still need to research. This could be the line between Prototype I and Prototype II.\n\nMy own evidence for the second half so far:\n— the squirrel moments on my good days\n— a friend said Edinburgh was the happiest place he lived, and also where he remembers the most species\n— the participant who works in a park and listed the park's species in detail" },
                { title: "Something interesting that doesn't go into this project (for now)", text: "Species are moving because of warming. When a species disappears or arrives, the way people connect to a place changes. It's interesting, but it doesn't fit the current project. I already have some material on this side: Oyster (oysters disappeared from NY Harbor and are being brought back), and pigeons (brought to North America in the early 1600s)." },
                { title: "References for the second half", text: "Shum, E., Adams, V. M., & Gurney, G. G. (2025). Species as placemakers: the role of species in place attachment. Applied Geography, 182, 103697.\nA review of 30 studies. Six roles species play in people's attachment to a place: identification, association, interaction, knowledge, kinship, actors. Only 30 studies, so this is still a new area. It cites a study on NYC oyster gardeners (Krasny et al., 2014), which connects to my Oyster visit.\n\nDallimer, M., et al. (2012). Biodiversity and the feel-good factor. BioScience, 62(1), 47–55.\nSheffield riverside greenspaces. Visitors' well-being had no consistent link to how many species were actually there, but was linked to how many species they thought were there. Over a quarter of visitors could not identify any of the common birds shown to them.\n\nCox, D. T. C., et al. (2017). Doses of neighborhood nature. BioScience, 67.\n263 people in Milton Keynes, Luton and Bedford. More birds around the home in the afternoon was linked to lower depression, anxiety and stress. Correlation only.\n\nRichardson, M., & Sheffield, D. (2017). Three good things in nature: Noticing nearby nature brings sustained increases in connection with nature. PsyEcology, 8(1).\n92 adults. One group wrote three good things in nature every day for five days, the other wrote three facts. The nature group's connection to nature went up and was still higher two months later. It measures connection to nature, not to the city.\n\nRichardson, M., Hallam, J., & Lumber, R. (2015). One thousand good things in nature. Environmental Values.\nWhat people wrote down: sensations, change over time, active wildlife, beauty, weather, colour, good feelings, specific things in nature. Close to how I read the TRACE forms.\n\nCity Nature Challenge (since 2016, Natural History Museum of LA County + California Academy of Sciences). 2025: 669 cities, 102,945 people. 2026: 747 cities, 107,906 people, 5,628 rare, endangered or threatened species recorded. NYC takes part.\nA mass \"noticing\" event. I didn't find research on whether taking part changes how people feel about their city. Next one: April 30 – May 3, 2027, during Thesis 2." },
                { title: "Books to read later", text: "Colin Jerolmack, The Global Pigeon (2013) and \"How Pigeons Became Rats\" (2008); Alexandra Horowitz, On Looking (2013); Jenny Odell, How to Do Nothing (2019). Method: Kusenbach (2003), the go-along." },
              ],
              links: [
                { label: "Shum, Adams & Gurney (2025) — Species as placemakers", url: "https://researchonline.jcu.edu.au/87794/" },
                { label: "Dallimer et al. (2012) — Biodiversity and the feel-good factor", url: "https://kar.kent.ac.uk/28709" },
                { label: "Cox et al. (2017) — Doses of neighborhood nature", url: "https://ore.exeter.ac.uk/repository/handle/10871/24523" },
                { label: "Richardson & Sheffield (2017) — Three good things in nature", url: "https://journals.sagepub.com/doi/10.1080/21711976.2016.1267136" },
                { label: "Richardson, Hallam & Lumber (2015) — One thousand good things in nature", url: "https://repository.derby.ac.uk/item/93039/" },
                { label: "City Nature Challenge", url: "https://nhm.org/citynaturechallenge" },
              ],
              children: [
                {
                  id: 'w8-lookup', kind: 'step', label: 'Look Up',
                  title: '10.19 · Look Up: height and observation',
                  blocks: [
                    { title: "Where I was", text: "I wanted this to be really good, and different from my first book. My ideas at that point: origami as a medium, the sound of wings flapping, gradients, the blurry gradient color of a pigeon's chest (sad), riso prints. What do people get from each interaction? What changes when they come back? How does it end? I wanted to treat it as a complete story, not open-ended.\n\nWhat I want people to feel: you lift your head to look at pigeons, and you feel the city more deeply, from the bird's side. Even if you stand still, you can feel connected to somewhere very high or very far. Like lying in bed and a flock of birds flies over very high up, and they came across half the earth. We are not that different from other species.\n\nI didn't want to replace my photos. Reshooting from the bottom to the top felt too risky, and there would be stretches with no pigeons. I needed something I could reach, not starting over.\n\nThe thing I couldn't solve: what does looking at pigeons give the user?" },
                    { title: "What I decided", text: "— Two keywords only: height and observation. Everything else is there to make these two make sense.\n— Keep my height-sorted pigeon photos. Remove the historical photos of people. No human silhouettes — with people in it, it becomes \"how people use this, how pigeons use this\" again, which is what the book did. Only pigeons.\n— How it's different from the book: the book is like a drawing, an elevation, measured, seen from the side. This one is standing in one place and looking up from below. The book measures; this one looks.\n— Pigeons lead your eyes up. The last group in my photos is pigeons flying. You follow them past the rooftops into the sky.\n— Sound goes from loud to quiet. When pigeons are high enough, you can't hear their wings anymore.\n— Sitting at the computer, not the whole body. Someone finds the feather on the street and opens the site at home. Head angle controls speed, not height.\n— The sound-recording part is cut. Sightline and viewfinder become one mechanism.\n— Ending: a feather falls. The user prints a square sheet and folds their own feather, following my folding steps.\n— At the end, users can email their feather to a pigeon. The pigeon replies with only \"coo\" (or 咕咕, 구구, in their language). No meaning. The pigeon is me, and this is how I collect the answers. Say this clearly in small text.\n— Other people's ideas I am leaving aside for now: animals in a city show how the people there treat them (fish and tadpoles in the water, birds that don't fly away). Interesting, but not connected to what I'm doing now." },
                    { title: "The sentence", text: "Pigeons live at every height of the city, but we rarely look above eye level. Follow them up, one height at a time, and they carry your eyes past the rooftops into the open sky. Without moving, you are connected to something much larger than the street." },
                    { title: "Soft fascination — the meaning of the project", text: "Kaplan & Kaplan, The Experience of Nature (1989). Attention Restoration Theory: being away (out of daily routine), extent (a bigger world to explore), soft fascination (effortless attention, like watching clouds or leaves).\n\nKeltner & Haidt (2003), \"Approaching awe\": awe = something vast + having to adjust your understanding to take it in.\n\nPiff, P. et al. (2015), Journal of Personality and Social Psychology. People looked up at a grove of tall eucalyptus trees for one minute, others looked at a building. The tree group helped pick up more dropped pens. Awe made people feel smaller and less self-focused.\n\nSturm, V. E., et al. (2022). Big smile, small self: Awe walks promote prosocial positive emotions in older adults. Emotion, 22(5), 1044–1058. 60 people, 15-minute walks for 8 weeks. In the awe group, people took up less of their own selfies over time." },
                    { title: "Height facts", text: "— 60″: eye level.\n— City pigeons come from rock doves, which nested on sea-cliff ledges.\n— On spring nights, migrating birds often fly above 1,000 m, sometimes above 1,500 m (BirdCast radar)." },
                  ],
                  links: [
                    { label: "Attention restoration theory", url: "https://en.wikipedia.org/wiki/Attention_restoration_theory" },
                    { label: "Piff et al. (2015) — How awe makes us generous", url: "https://greatergood.berkeley.edu/article/item/how_awe_makes_us_generous" },
                    { label: "Sturm et al. (2022) — Big smile, small self", url: "https://escholarship.org/uc/item/4c62428x" },
                    { label: "Rock doves — Smithsonian's National Zoo", url: "https://nationalzoo.si.edu/node/9474" },
                    { label: "BirdCast — flight altitudes of nocturnal migrants", url: "https://birdcast.org/migration-analysis-flight-altitudes-of-nocturnally-migrating-birds-in-late-may/" },
                  ],
                  children: [
                    {
                      id: 'w8-midway', kind: 'step', label: 'Midway Thoughts',
                      // translated from Kiara's notes (Chinese), line by line
                      text: `Origami as a medium, built into the design, something like imitating, getting close to
The sound of wings flapping
Gradient design
Gestures, the peace dove hand gesture
Next project: printmaking, motion, riso prints
Blurry gradient, the color of a pigeon's chest, moving, emotion, stands for sadness
If I think about it this way: what do they get from each interaction, what changes, what will be different when they come back to the dashboard? What does the website change based on? The traces users leave.
How to do the navigation, how to divide the levels, for example what the point of view is, getting gradually smaller, maybe the pigeon's motion-compensated view that Amy sent me. How the emotion bursts out.
How to go from quiet to loud. How to end. Treat it as a complete story instead of open.

What is it actually supposed to bring? What is this website for? Maybe at the end it still ends with a feather.

Maybe it shouldn't be imitating the pigeon's call.
Color changes, faster and faster, maybe the colors get richer and richer, and in the end become something like a bird's colors. Memory, the shapes seen, the world.
Maybe the movements should be continuous, for example first look up, then make the window gesture to zoom in, and then the whole website feels like rising from the bottom up, and at the end you see a deep blue sky. Or they alternate, for example first look up, then zoom in, then look up again. Anyway, no longer the scale of the book like now, but longer and longer, and while rising you can zoom in with the gesture to look at the photos at any time. And then maybe the background? gets richer and richer, the higher up the more colors, gradually turning into the feeling of a pigeon? Or it could, for example, become more and more blurry color blocks, more and more abstract feelings? The sound also gets more and more. Still use height as the website's navigation system.
At a certain height it becomes a city that is strange to us, right? Maybe after reaching certain heights, show certain memories, for example at balcony height there are quilts hung out to dry, then streetlights, anyway more memories about the city?`,
                      children: [
                        {
                          id: 'w8-sections', kind: 'step', label: 'From Rise to Sections',
                          title: '10.21–22 · From one continuous rise to sections',
                          text: "It's no longer just lifting your head and rising. It becomes section by section. Each section has a question. Finding pigeons comes later and is not the whole thing. More text. I want the whole piece to feel artistic.\n\nI still needed an excuse for why looking at pigeons matters. My idea: ask questions that are not about pigeons. A pigeon on a park railing → which park did you last go to. A windowsill → what can you see from your window. Pigeons stand on the things we use every day, so when you see them you think of your own life, because their lives overlap with yours.\n\nSeven objects. Everything below eye level (60″) is removed. The objects have to tell a story and make sense. Heights are the median from my record table. Each section: the object, who it was designed for and why, drawings, finding pigeons, and one sentence to fill in.",
                          table: { head: ['Height', 'Object'], rows: [["120″", "Awning"], ["159″", "Sign"], ["180″", "Ledge & sill"], ["216″", "Traffic signal"], ["300″", "Fire escape"], ["348″", "Streetlight"], ["960″", "In flight"]] },
                          blocks: [
                            { title: "The questions", text: "One blank each so it's easy to write. Must be a memory, not \"if\". The object becomes the pigeon picture.\n\n960″  In flight — The last time I looked up at the [ ], the sky was ___.\n348″  Streetlight — Late one night, under the [ ], I was walking to ___.\n300″  Fire escape — I've seen people use the [ ] to ___.\n216″  Traffic signal — Waiting for the [ ] to turn green, I thought about ___.\n180″  Ledge & sill — Past the [ ] outside my window, I can see ___.\n159″  Sign — Every day I walk past the [ ] of ___.\n120″  Awning — I waited out the rain under the [ ] of a ___." },
                            { title: "Things I dropped while writing them", text: "\"I read a sign that says ___\" (nobody remembers what a sign says), \"I would leave ___ on the ledge\" (nobody leaves things there), \"if I had a fire escape\" (that's imagining, not remembering)." },
                            { title: "Finding pigeons", text: "When you frame a pigeon with your hands, that piece flips over like a card and shows the color underneath. Everything you frame gets cut out. At the end, the cut pieces go into your sentences, like a collage." },
                          ],
                          children: [
                            {
                              id: 'w8-figma', kind: 'step', label: 'Figma Design',
                              // translated from Kiara's message (Chinese)
                              text: "Before the website, I designed it in Figma: the image processing, how the text moves, how each frame is laid out, and some sketches of the animation. Then I sent these to Claude for live coding.",
                              entries: [
                                { img: ['w8-figma/1-pigeons'], text: 'Image processing: the pigeons.' },
                                { img: ['w8-figma/2-type'], text: 'How the text moves: LOOK UP.' },
                                { img: ['w8-figma/3-frames'], text: 'Frames: how each screen is laid out.' },
                                { img: ['w8-figma/4-animation'], text: 'Animation sketches, frame by frame.' },
                                { img: ['w8-figma/5-poster-feathers'], text: 'Image processing: the poster and the paper feathers.' },
                              ],
                              children: [
                                {
                                  id: 'w8-lookup-site', kind: 'work', label: 'Look Up · Iteration 05',
                                  title: 'Look Up — Prototype 1',
                                  href: 'works/prototype-1/',
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 9 ───────────────────────── */
        {
          id: 'w9', kind: 'week', label: 'What If',
          date: '10.23', tag: 'Prototype 2',
          children: [
            {
              id: 'w9-whatif', kind: 'step', icon: 'chat', label: 'What If Feedback',
              title: '"What if" feedback on Prototype 1',
              sections: [
                {
                  title: 'Written on the notes',
                  items: [
                    'What if the pigeons are human, and human are pigeons?',
                    'What if there is no interaction needed for viewing the website',
                    'What if you connect your project to multiple cities? Is it about a specific city or can it be expanded to fit different ones?',
                    "What if: I know using the hand is a big part of the experience, but what we don't use hands? Only the gesture of our head and eyesight?",
                    'There is so much going on I think it is a bit hard to naviage around. But I love your website so much interaction I love it ♡',
                    'What if the texts stay a little bit longer? I feel like some of the informations disappear little fast.',
                    'What if your website contains more interactive user based activity? Because I really love user can enter text and happens steps from your website! I love your concept/website design overall!',
                    'What if the website is an open source where people can upload their own photos of the pigeons they saw?',
                    'What if you narrowed your topic a bit? It feels kind of overwhelming. Maybe. Very cool interactions and storytelling though.',
                  ],
                },
              ],
              story: true,
              entries: [
                { img: ['w9-whatif/note1', 'w9-whatif/note2', 'w9-whatif/note3', 'w9-whatif/note4', 'w9-whatif/note5', 'w9-whatif/note6', 'w9-whatif/note7', 'w9-whatif/note8'] },
              ],
              children: [
                {
                  id: 'w9-responses', kind: 'step', icon: 'chat', label: 'My Responses',
                  title: 'Responding to the “What if”s',
                  blocks: [
                    { title: "1. “What if you connect your project to multiple cities? Is it about a specific system city or can it be expanded to fit different ones?”", text: "I think this one is good. I feel like it connects a bit with what the girl at the thesis exchange said, and what my friend said before, that the state of animals and humans reflects the state of the city. It makes me think of what Nancy said, that pigeons are dirty because New York is dirty. Pretty good." },
                    { title: "2. “What if the pigeons are human, and human are pigeons?”", text: "This one is pretty good. It makes me think of the question about anti-bird spikes I asked AI when I did Daily Object. What I wrote was inventing a device to get rid of humans that doesn’t hurt humans. But this might become anthropomorphizing? If I do this, I need a lot of research to avoid anthropomorphism." },
                    { title: "3. “What if there is no interaction needed for viewing the website?”", text: "Then why would that website exist? A website with no interaction is completely a “window”, just to present the information exactly as it is. Maybe it’s also kind of interesting, but it feels a little far." },
                    { title: "4. “I know using the hand is a big part of the experience, but what if we don’t use hands? Only the gesture of our head and eyesight?”", text: "I thought about this too, but it’s too specific a UI/UX change, more suitable for improving Prototype 1." },
                    { title: "5. “There is so much going on, I think it is a bit hard to navigate around. But I like your website, so much interaction, I love it ♡”", text: "Same reason as above." },
                    { title: "6. “What if the texts stay a little bit longer? I feel like some of the informations disappear little fast.”", text: "Same, a specific change suggestion." },
                    { title: "7. “What if your website contains more interactive user-based activity? Because I really love user can enter text and [things] happen step by step from your website! I love your concept/website design overall!”", text: "Same as above." },
                    { title: "8. “What if the website is an open source where people can upload their own photos of the pigeons they saw?”", text: "If it’s a specific website improvement, I think it’s pretty good. About letting everyone participate, upload photos, build a city animal and plant archive together, or the feeling of an event, it reminds me of something I saw when I was doing research before: https://www.newschannel6now.com/2026/07/21/city-nature-challenge-documents-over-170-species-need-conservation/ Actually it’s pretty good, maybe it could be made into that kind of event/branding design, but I can kind of imagine it’s missing that touch of unexpected, fantastical color." },
                    { title: "9. “What if you narrowed your topic a bit? It feels kind of overwhelming maybe. Very cool interactions and storytelling though.”", text: "" },
                  ],
                  links: [{ label: 'City Nature Challenge — News Channel 6', url: 'https://www.newschannel6now.com/2026/07/21/city-nature-challenge-documents-over-170-species-need-conservation/' }],
                  children: [
                    {
                      id: 'w9-directions', kind: 'step', label: 'Three Directions',
                      title: '10.27 · What If: three directions for Prototype 2',
                      text: `From the "What If" feedback on Prototype 1, I picked three directions that open possibilities.`,
                      children: [
                        {
                          id: 'w9-dir-interaction', kind: 'step', label: 'Interaction Languages',
                          title: 'Direction 1 · Interaction languages',
                          blocks: [
                            { title: 'The idea', text: `Can, or can't, the interaction between people and screens represent the interaction between people and nature? Screen interaction, full-body interaction, typing, one-way input, all kinds of methods. What do these interaction languages have in common with the interaction language of the natural world, and how are they different?

Connected to: the note "What if there is no interaction needed for viewing the website?" (a website without interaction is completely a "window"), Pascal's question, and the contradiction that Prototype 1 is a screen telling people to look up and away from the screen.` },
                            { title: 'Threads I mentioned', text: `• Things people do actively: turning the page of a book, scrolling down a website to keep getting information, walking in nature and looking forward. Maybe I take "active" as the way in, the feeling of actively interacting.
• How people in the past interacted with machines or media. The big map from my AI class: how do you define interaction between people and machines? People may need to adapt to or cooperate with these things to make the interaction work.
• Using tools: if people drive a horse carriage over the land, they need flat ground and round wheels. More about body language, or people's natural movements.
• From ancient ways of interacting all the way to sitting in front of a computer. Like a pigeon landing on a windowsill.
• The meme: what would people do once they invented the computer? It turns out they just watch cat videos on it.
• Reading behaviors and actions, and translating them out like a language or code. Something like semiotics, or summarizing. For example, I look at many, many images and extract an action from each. Say, just guessing, with no research yet, there are 10 actions in human history that could sum up the whole process of human evolution, whether interacting with tools or the body language we use when we talk. Only these 10 things could define our existence.
• Text as a product of interaction is an interesting thing in itself. Typeface design. A girl I met at the Thesis Exchange made letters out of real objects. She said we use typefaces without knowing where they come from, just like we eat food without knowing its history: some recipes were made by very, very poor people, and once they reached big cities they became limited dishes in Michelin restaurants.
• The project that turns emotions into symbols, like giving emotions an exchange rate.
• Starting from something a bit dry or serious and academic, but ending with outcomes that are more fun.
• Evolution: from monkeys coming down from the trees and learning to walk upright. The human ancestor was a fish that looked a lot like a giant salamander, and it slowly evolved into the shape of a human. Looking for the things that haven't changed all these years.
• Animal experiments: scientists getting crows to cooperate using tools to open nuts or get a reward; chimpanzees stacking boxes to reach a banana. I did a survey before about the emotions of lab mice. Animal IQ tests. Training your own dog to learn tricks. A dog pressing buttons to say it wants to eat or go out to play, which in some way might be the same thing as people pressing a computer screen.
• People actively learning how to interact with computers, symbol systems, a dog pressing a button: these might be the same thing.` },
                            { title: 'Possible forms', text: `Research-led; a methodology; a book. Might involve branding or typeface design.` },
                            { title: 'What interests me about it?', text: `I really enjoy making interactions. I look forward to people interacting in different ways, the feeling of "wow, it can actually go this far," an interaction beyond imagination, using interaction itself as a medium to reach an unexpected effect. If it were only about the meaning of interaction, like looking at screen gestures, it wouldn't attract me that much. What attracts me is that it also involves interaction between nature and people, and evolution. It feels a bit like a game: I explore, I do research, and in my own way I give a conclusion. Whether that conclusion is correct, I don't know. Because it is so abstract and I can't imagine at all how to make it, it's more interesting to me than a project where I can see the end at a glance.` },
                            { title: 'How does it connect to my inquiry?', text: `What I was doing before was how pigeons use the city's buildings, and using is interacting. So people using computers and pigeons using streetlights are, plainly, the same thing. It also connects quite directly to my first research direction, evolution. It can connect to pigeons too, but it does go further away.` },
                            { title: 'What would I need to find out before pursuing it?', text: `It is too general. Right now it feels like everything in the world could fit into this set of rules. I need to know what should be inside the scope of the project and what should be kicked out. First I need to filter these directions, then find academic papers, and find out whether anyone has done similar research before.` },
                            { title: 'Questions I asked while thinking', text: `• Why can, or why can't, the interaction between people and screens represent the interaction between people and nature?
• What do screen, full-body, typing and one-way-input interactions have in common with the interaction language of the natural world, and how are they different?
• How do we define interaction between people and machines?
• What would people do once they invented the computer?
• How do I get across this boundary, from ancient ways of interacting all the way to sitting in front of a computer?
• Could 10 actions in human history sum up the whole process of human evolution and define our existence?
• What history is behind the typefaces we use?
• Is a dog pressing a button to say it wants to eat the same thing as a person pressing a computer screen?` },
                          ],
                          children: [
                            {
                              id: 'w9-dir-research', kind: 'step', label: 'About Research',
                              text: `The research in Direction 1 is different from the kind of research I don't like. What I don't like is data-type research: for example, I investigate a city, say Beijing, and "XX research shows that so many people in Beijing are actually afraid of birds," or "some people have some kind of allergy," and then the data shows this. The kind where you collect data materials or APIs to make information design. I don't mean I won't use APIs. I mean designs made from this direction are the kind of research I've done many times already. What I'm thinking about is how research can become interesting.`,
                            },
                            {
                              id: 'w9-oneonone', kind: 'step', icon: 'chat', label: 'One-on-One',
                              title: '10.28 · One-on-one with Pascal Glissmann',
                              blocks: [
                                { title: 'The feather', text: `I showed the photos of my paper feather placed in different places around New York. I didn't expect pigeons to come so close; some of them even walked over the feather. Pascal pointed out that my earlier projects were always looking for the distance between me and pigeons, and that this is also a kind of distance.` },
                                { title: 'Prototype 1', text: `I said I knew some parts were missing, for example I didn't show how I experimented. But I didn't think there was much more I could do on the website itself, so I moved on to Prototype 2.` },
                                { title: 'What I presented', text: `I talked about how each creature has its own way of interacting with things or with its environment, and how that extends to humans. I also showed Calculating Empires (Kate Crawford and Vladan Joler, 2023).

Pascal asked why I took one section out of that map. My answer: next to it there is a section about AI. Before seeing this map, I never thought that interaction could mean people actively taking steps to interact with machines or equipment, and that on the other side there is something passive, like machines detecting the environment around us.

Pascal said that this alone, active and passive interaction, "flesh and machine communication," could be a thesis topic, and that it connects back to my first book about pigeons and city buildings. He also brought up the idea that text itself is an interface, a system: reading and writing are both interactions.` },
                                { title: 'My choice', text: `Pascal asked whether I'm more interested in animals and their environment, or people and machines. I'd like to do both, but for Prototype 2 I chose people and machines / interfaces. There is time for another project later in the course, so the animal side can wait.` },
                                { title: 'Next step', text: `Pascal's suggestion: before thinking about a visual language, collect a lot of materials, then play around with them in class.` },
                              ],
                              children: [
                                {
                                  id: 'w9-flesh', kind: 'step', label: 'Flesh and Machine',
                                  title: '10.29 · Prototype 2 research log: flesh and machine',
                                  children: [
                                    {
                                      id: 'w9-flesh-now', kind: 'step', label: 'Where My Thinking Is Now',
                                      blocks: [
                                        { title: 'Every creature has its own built-in way of interacting', text: `A moth's body tells it how to fly: keep your back toward the brightest light, because in nature that is the sky. Street lights confuse that rule. Pigeons can live in the city because the heights of buildings and the corners they hide in fit the cliffs that rock doves originally lived on. Humans have this too. Laptops and screens make people adapt to them by using people's most basic mechanisms.` },
                                        { title: 'Active and passive', text: `Sometimes I take steps to use a machine: typing, pressing, scrolling. Sometimes a machine reads me without me doing anything: a camera, a sensor, an automatic door.` },
                                        { title: 'Text is an interface too', text: `Pascal brought up that reading and writing are both interactions with a system. As someone whose first language isn't English, I notice this a lot. Sometimes I read an English text, I understand every word, but nothing stays in my head. I just looked through it. It's only on the second read, when I'm really into it, that I understand what it says. That doesn't mean I can't read it; it means I read it but it didn't leave anything. This feels like a third state, between active and passive.` },
                                        { title: 'The judgment in that moment', text: `Whether a sign or an instruction works or not isn't about whether it's well designed. It's about for whom, at what moment, in what state. It's the judgment in that instant, not the objective conditions.

This connects to a question I keep thinking about: when we design an interface, are we designing an object, or a set of possibilities for action between a body and its environment?` },
                                      ],
                                      entries: [
                                        { img: ['w9-flesh/interfaces'], source: 'Calculating Empires (Kate Crawford and Vladan Joler, 2023)', text: 'The "Interfaces" section, headed "Communication between flesh and machines."' },
                                      ],
                                      children: [
                                        {
                                          id: 'w9-flesh-collect', kind: 'step', label: "What I'm Collecting",
                                          text: `I plan to collect three kinds of things.`,
                                          blocks: [
                                            { title: '1. Text', text: `Signs and instruction texts around me, like "Push" on a door or "Stand clear of the closing doors" on the subway, plus my own moments of reading without anything staying. For each one I want to note when it caused an effective interaction and when it didn't, and for whom, in what moment.` },
                                            { title: '2. Interfaces in history', text: `An extension of the Calculating Empires map: things that have been called interfaces before, like typewriters, telegraph keys, rotary phones, and diagrams that tell the body how to use a machine. I'll read more about this, so I'm not just guessing on my own.` },
                                            { title: '3. Interfaces in daily life', text: `Observations from my own life rather than from archives: using a laptop, using a phone, sitting on a chair, walking, driving on the road. For each one, whether I'm acting on it, or it's reading me.` },
                                          ],
                                          entries: [
                                            { img: ['w9-flesh/running'], text: 'A sequence of running movements, broken into numbered positions.' },
                                          ],
                                        },
                                      ],
                                    },
                                    {
                                      id: 'w9-flesh-microwave', kind: 'step', icon: 'doc', label: 'Earlier Work: Microwave Paper',
                                      title: 'The 30-Second Turn: Reimagining the Microwave’s Power Dynamic',
                                      text: `A paper I wrote earlier about the interface of the microwave. I think it’s related to this direction.`,
                                      blocks: [
                                        { title: 'From the paper', text: `This paper argues that the UI/UX of the modern microwave, structured around automation and preset programming, reinforces a mode of consumption that prioritizes efficiency over engagement, convenience over comprehension. In doing so, it does more than merely cook food—it reshapes domestic labor, reconfigures family dynamics, and alters the very way individuals relate to what they eat. Through a critical design lens informed by Marxist theories of commodification, Nudge Theory, and user-centered design, this study examines how the microwave’s interface functions as both an enabler and a limiter of user agency. By rethinking its UI/UX, we can challenge the notion that convenience must come at the expense of control, instead imagining a microwave that fosters empowerment rather than passive acquiescence.` },
                                      ],
                                      links: [
                                        { label: 'Read the paper (PDF, 9 pages)', url: 'assets/docs/the-30-second-turn.pdf' },
                                      ],
                                    },
                                    {
                                      id: 'w9-flesh-readings', kind: 'step', label: 'Readings So Far',
                                      blocks: [
                                        { title: 'Fabian, Sondhi, Allen, Theobald & Lin (2024). "Why flying insects gather at artificial light." Nature Communications, 15, 689.', text: `Insects tend to keep their backs toward the brightest light, which in nature is the sky. Using motion capture, the researchers found that around artificial lights, insects don't fly straight toward the light; they orbit it, stall, or flip over, because the light confuses the rule they use to stay upright.

What I took from it: the moth didn't change. The light only changed the condition its built-in rule depends on.` },
                                        { title: 'Warren (1984). "Perceiving affordances: Visual guidance of stair climbing." Journal of Experimental Psychology: Human Perception and Performance, 10(5), 683–703.', text: `Whether people judged a stair as climbable, and which height felt most comfortable, depended less on the stair's absolute height and more on its ratio to their own leg length. The same stair is not the same stair for different bodies.

What I took from it: "use" might already happen before the action, in the relationship between a body and its environment.` },
                                        { title: 'Iriki, Tanaka & Iwamura (1996). "Coding of modified body schema during tool use by macaque postcentral neurones." NeuroReport, 7(14), 2325–2330.', text: `Monkeys were trained to use a rake to reach food. When they actively used the rake, some neurons that respond to the space near the hand started responding to space along the tool. When they only held the rake without using it, this wasn't observed. Whether this means the tool becomes part of the body is still debated (see Makin & Krakauer, 2023, eLife).

What I took from it: having a tool and using a tool are different, which connects to active and passive.` },
                                      ],
                                      entries: [
                                        { img: ['w9-flesh/insects'], source: 'Fabian et al. (2024), Fig. 1', text: 'Orbiting, stalling and inverting behaviours around a light source.' },
                                      ],
                                      links: [
                                        { label: 'Fabian et al. (2024), Why flying insects gather at artificial light (open access)', url: 'https://www.nature.com/articles/s41467-024-44785-3' },
                                      ],
                                    },
                                    {
                                      id: 'w9-flesh-later', kind: 'step', label: 'Directions Kept for Later',
                                      text: `• Animals and their environment: how animals interact with tools and environments, like dogs pressing soundboard buttons, crows using tools, pigeons living on buildings.
• Pigeon–human swap: what if pigeons were human and humans were pigeons; anti-pigeon spikes and being pushed away.
• Multiple cities, multiple habitats: migratory birds that move between cities, and birds that stay in one city.`,
                                      entries: [
                                        { img: ['w9-flesh/flyway'], text: 'The East Asian–Australasian Flyway, one of the routes migratory waterbirds travel across many countries.' },
                                      ],
                                    },
                                    {
                                      id: 'w9-flesh-questions', kind: 'step', icon: 'list', label: "Questions I'm Carrying",
                                      sections: [
                                        {
                                          title: "Questions I'm carrying",
                                          items: [
                                            'When does an interaction feel active, when passive, and when is it something in between?',
                                            'What makes a piece of text an effective interaction for one person in one moment, and not for another?',
                                            'When we design an interface, are we designing an object, or a set of possibilities for action between a body and its environment?',
                                            'From the earliest tools to the screen, what has changed in how our bodies interact, and what has stayed the same?',
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          id: 'w9-dir-swap', kind: 'step', label: 'Pigeon–Human Swap',
                          title: 'Direction 2 · Pigeon–human swap',
                          blocks: [
                            { title: 'The idea', text: `From the note "What if the pigeons are human, and humans are pigeons?" It gives a very big direction. The method of swapping, of putting yourself in the other's place, is itself already a research method.` },
                            { title: 'Threads I mentioned', text: `• Anti-bird spikes. When I did Daily Object, I asked AI about them, and what I wrote was inventing a device to get rid of humans that doesn't hurt humans. The concept of "get rid of human": how do you get rid of humans?
• People staying or leaving: a person lives in a city for a while, and for some reason has to leave; some people stay.
• Bird ecology: please stop feeding the gulls near the city, because if they think food is plentiful, they will stay here, but they don't know that the food people give them isn't the food they really want. This is like big companies and big cities, especially New York: there are many job opportunities that look attractive, but once you go you find you can't do it for long. Is this really what you want to do? In China this is called 北漂 ("drifting to Beijing"): young people are drawn to a certain city for some reason, but don't plan their future, their career, what they're really interested in, or what work is good for them in the long run.
• A researcher said the pigeon's only mistake is being disliked by people. It's the same with people: our flaws are endlessly magnified by the city. Both pigeons and people chose to live in this kind of environment, so they must have sacrificed some things, had to adapt, and given some things up.
• Taking a step back: suppose people lived like pigeons, in the pigeon's situation. I don't want to suppose aliens, something more advanced than people, looking at people the way we look at pigeons.
• Researching the traits of birds, what position birds are in, what position people are in, and why swap the two. What does birds' reaction to people stand for, and what does people's reaction to birds stand for?
• New York as the test field: what is people's attitude toward pigeons, really?
• When I was taking photos, more than once I saw a flock of pigeons eating bread on the ground, and some people would deliberately walk through the flock just to scare them off, and then the pigeons would come back. These people are really, really bad. But maybe this is also a direction I want.
• Does this direction need to relate to interaction? If it does, it might involve AI: being driven away might mean being driven away by AI. The relationship between people and AI, people and the computer screen, or people and themselves, and our relationship with birds, or birds and their environment: what can be compared, or what do they share?
• The main direction might be finding an analogy or a common point, really finding something like a window or a platform that lets the two communicate.
• Position, or niche: the niche on Earth, the niche in each other's minds, in the eyes of other animals, or in the whole of Earth's civilization. For the Earth, is it more meaningful that birds evolved, or that humans evolved? Of course, maybe neither has any meaning at all.` },
                            { title: "What I don't want", text: `• Supposing literally that people are pigeons and pigeons are people: too abstract.
• Comparing people to migratory birds: a bit too literary.
• A sad or melancholy atmosphere.` },
                            { title: 'Possible forms', text: `An event design, where I invite people and they come and take part, or something that guides people to think from the other's position. Might involve branding, motion graphics, posters, event planning. Speculative design. This kind of project doesn't suit one-way presentation; I'd rather see each person's own reaction and their own answer to this question, letting people take part and keep building their own ideas. (This is quite like Prototype 1, which didn't manage to get across my intention of wanting everyone to come and think about this question with me.) The difference from Direction 1: Direction 1 could be a book, a methodology, research results shown in a form.` },
                            { title: 'What interests me about it?', text: `The method of swapping, of changing places, is really hard, but quite interesting.` },
                            { title: 'How does it connect to my inquiry?', text: `It's simple: they're all birds. It's a continuation of the two animals' perspectives from before, just with the perspective switched.` },
                            { title: 'What would I need to find out before pursuing it?', text: `The position the two are in, whether the niche on Earth, in each other's minds, or in civilization. The traits of birds. New Yorkers' attitude toward pigeons.` },
                            { title: 'Questions I asked while thinking', text: `• What if the pigeons are human, and humans are pigeons?
• How do you get rid of humans?
• Is this really what you want to do?
• Why swap the two?
• What does birds' reaction to people stand for, and what does people's reaction to birds stand for?
• What is New Yorkers' attitude toward pigeons, really?
• Does this direction need to relate to interaction?
• What can be compared, or what is shared, between people and AI, people and screens, or people and themselves, and our relationship with birds, or birds and their environment?
• How do I make this project real?
• What position do the two hold: on Earth, in each other's minds, in the eyes of other animals, in Earth's civilization?
• For the Earth, is it more meaningful that birds evolved, or that humans evolved? Or does neither have any meaning?` },
                          ],
                        },
                        {
                          id: 'w9-dir-habitats', kind: 'step', label: 'Multiple Habitats',
                          title: 'Direction 3 · Multiple cities / multiple habitats',
                          blocks: [
                            { title: 'The idea', text: `From the notes "What if you connect your project to multiple cities?" and "What if the website is an open source where people can upload their own photos of the pigeons they saw?" What I mainly want to explore is how the state of animals and people reflects the state of the city. This is even a big concept, still the idea of habitat: when you live in a habitat, some of your habits or ways are endlessly magnified, or quietly changed. Like I discussed in Prototype 1, the traces you find, and you who follow the traces, also become the traces themselves.` },
                            { title: 'Threads I mentioned', text: `• Why are pigeons dirty? Like my friend said, pigeons are dirty because New York is dirty. Pigeons even get their feet worn down from walking on the ground; many pigeons have problems with their feet, even injured feet. People may be like pigeons too: for money, or to survive, you know you shouldn't stay up at night, but you keep working overtime. I'm not saying I want to make a metaphor.
• "Multiple cities" first makes me think of multiple cultures, or multiple environments and fields. In my understanding, multiple cities can be translated as multiple habitats.
• Something a friend told me this morning, about the SDGs: why is world food distribution said to be unfair? In some places, land can produce ten loaves of bread worth of value; in others, the land produces only 0.1 of a loaf and can't feed the population. That's about how rich the land itself is, and has nothing to do with people's effort. I answered him: if there were no territories or borders, if the concept of the city didn't exist, people should be able to move freely. If this place isn't good, I'd go and live on richer land; I could just cross the line.
• Why are birds freer than people? Many migratory birds cross half the Earth when they migrate. For them, territories and national borders don't exist; they just look for the next place they know they want, like a breeding ground, or a place where they can refuel.
• Multiple cities makes me think of migratory birds, because they move around between many cities. In strong contrast, a bird that stays in the same city becomes something like a citizen of that city. The contrast between these two kinds of birds is already interesting. And it's not only birds: fish also migrate, swimming back upstream. Just doing research on these creatures would already be quite interesting; I'd need to read some science reporting.
• Urban management might be a fairly interesting topic, like the structure and construction of a city.
• People actively feeding migratory birds, so that they can't migrate.
• Black-headed gulls in China: in recent years, a lot of people in China have started birdwatching. Some coastal cities use the gulls as part of their tourism and promote going to see them; this only became popular in the last few years. Some cities tell people not to feed them, but others even make feeding the gulls bread a way to make money. I think it's quite a negative thing. Maybe I could follow a black-headed gull as it goes through these cities: what connects these cities to each other? Connecting it with birdwatching.` },
                            { title: "What I don't want", text: `• Cultural differences: it gets too lost.
• The behavior of residents in each city: I'm not sure I'm interested, and it might be offensive.
• Information design: I've done a lot of it, and I don't want to do it again.
• Doing event planning for all three directions.` },
                            { title: 'Possible forms', text: `An event held in multiple cities. A marathon running along a migratory bird route, a worldwide marathon with migratory birds as its theme (an environmental kind of idea). Speculative design: what if people could move like migratory birds? What would happen without international borders or boundaries? What would multiple cities look like mapped onto a map? A collective archive.` },
                            { title: 'What interests me about it?', text: `I really like the concept that the state of animals reflects the state of the city. A lot of my designs involve the city: I live in the city, so it's convenient for research, and the concept of the city itself is interesting (I did a project before about the unexpected risks people take on in the city). If it's about cultural differences, I don't want to do that. Translating multiple cities as multiple habitats, and researching and understanding it that way, would be more interesting.` },
                            { title: 'How does it connect to my inquiry?', text: `I researched New York before, people's collective memory of New York. So I start from the city plus birds, and go deeper from there.` },
                            { title: 'What would I need to find out before pursuing it?', text: `Which cities to choose. How exactly to do my research.` },
                            { title: 'Questions I asked while thinking', text: `• Why are pigeons dirty?
• When you hear "multiple cities," what do you think of first?
• Why is world food distribution said to be unfair?
• Why are birds freer than people?
• What other possible directions are there?
• What if people could move like migratory birds?
• What would happen without international borders or boundaries?
• What would multiple cities look like mapped onto a map?
• How should we understand multiple cities and multiple habitats?
• Which cities should I choose?
• How exactly should I do my research?
• What connects these cities to each other?
• How can research become interesting?` },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w9-reflection', kind: 'step', label: 'Reflection',
              text: `I kind of don't know what I'm doing anymore. Afterwards I did think carefully about why the thing I made for Prototype 1 is something I myself really don't feel very satisfied with, and why it's now very tricky for me to deal with. First I want to say that I really do change how I see my work a lot because of other people's comments. If all the feedback I got was positive, maybe I wouldn't even look back and reflect on this work, or even my whole creative path and approach, although I could vaguely feel that the problems were there. When I design, I really want the audience to feel something, and sometimes I even trick myself. Even if the logic doesn't hold together, or even goes completely against my first idea, I would, without noticing, convince myself to go make that thing. So just like the feedback I got in class, I didn't really think carefully about my original topic, and what kind of experiment to use to test what kind of thing. When I was making this prototype, there were two feelings that were real. One was wanting a really fun interactive guide. While making it, I was thinking of something like those interactive science installations in museums for kids to play with, where everyone has so much fun and is a little surprised that it can go this far! And the other one is the lines from Practice 1, where everyone responded to the city. I think it's a little bit like taking a shortcut. I guess I felt that even if I didn't design anything, just putting these people's sincere answers together, you could already feel so much emotion, so I wanted to borrow that kind of power. I hoped for something like being by the window on a rainy day, everyone remembering how this city feels. I wanted to get these answers. So you can see, even though I really do love pigeons, just for this project, I didn't have anything I wanted to ask or say about pigeons. Of course maybe it's because I didn't research enough, though I want to say it doesn't seem like that, because when I like something I go and learn about it. But if I see things like pigeons were actually brought to this city by humans, or pigeons' feet get hurt by uneven ground, or pigeons still court each other even after being married for many years, I don't really feel especially touched anymore. I myself clearly like fun projects more, but I can't make them, and I feel really troubled about it. After seeing a lot of people's Prototype 1, and the books at the book fair, and talking with friends about thesis, I feel like maybe first, I still need to think more fully in my life and write my ideas down. And although maybe I'm taking a bit of a shortcut, I feel like if I compare something to something, maybe it would be better! Anyway, let's design more boldly. Maybe I can also try speculative design, I don't think I've done it before. For the next project I want to fully use all kinds of skills I learned before, branding, motion graphics, typography design, and I hope I can make a work that I'm happy with.`,
            },
          ],
        },

        /* ───────────────────────── WEEK 10 ───────────────────────── */
        {
          id: 'w10', kind: 'week', label: 'Research Question',
          date: '10.30', tag: 'Prototype 2',
          children: [
            {
              id: 'w10-question', kind: 'step', icon: 'doc', label: 'Research Question',
              blocks: [
                { title: 'Research Question', text: `Every day we press elevator buttons, push open doors, and wait for the bus doors to part, countless times and almost without noticing. In each of these moments, a decision is made. How much of it do we actually make? And how much do we quietly hand over, or leave to habit and common sense?

As one creature among many, we are guided by instinct and judgment, finding our way through a chaotic world by sight. In Warren’s experiment, Perceiving Affordances: Visual Guidance of Stair Climbing, people could tell at a glance how high a step their legs could climb. This perception is so ordinary that we hardly notice it. Yet in Don Norman’s terms, the height of the stair is itself a signifier, since the part of an affordance we can perceive is exactly what signifies. In Signifiers, not Affordances, signifiers are the clues we search for in a vast world, “whether it is flags waving in the wind, the difference between empty or crowded train platforms, or the desire lines illustrated by footprints in the fields that suggest paths to follow.”

A stair speaks through its shape. A door may speak through words: PUSH, PULL. But some things do not need to speak at all. A button, simply by being there, wakes a habit in us and moves the hand before the mind arrives.

These artificial signifiers never taught themselves to us. Over the years, we learned them, willingly and actively, until we had learned not to judge at all. The reward is obvious: the time for thinking and deciding shrinks to almost nothing. But what is the cost?

This brings me back to a paper I once wrote about the microwave’s buttons and the agency they quietly take: What if the microwave wasn’t the director, but the stage? Perhaps, at some point, we will want to take back the small decisions that everyday life has worn away.` },
              ],
            },
            {
              id: 'w10-books', kind: 'step', icon: 'image', label: 'Explore the Books',
              entries: [
                { img: ['w10-books/b01'], text: 'The puzzle of people in the bottom left is really interesting.' },
                { img: ['w10-books/b02'], text: 'What was taken away from the grass?' },
                { img: ['w10-books/b03'], text: 'Braille, a very clean white page.' },
                { img: ['w10-books/b04'], text: 'An explosion of inspiration.' },
                { img: ['w10-books/b05'], text: 'Guiding the eye.' },
                { img: ['w10-books/b06'], text: 'This page feels very fresh, very wet, very full of life.' },
                { img: ['w10-books/b07'], text: 'It feels a bit like Resident Evil, the letters crawling out of the book, twisted.' },
                { img: ['w10-books/b08'], text: 'Sticky.' },
                { img: ['w10-books/b09', 'w10-books/b10'], text: 'I think this one is so romantic.' },
                { img: ['w10-books/b11'], text: 'An interesting cover.' },
              ],
            },
            {
              id: 'w10-playtest', kind: 'step', icon: 'image', label: 'Playtest',
              title: 'Playtest: cards with no rules (11/2–11/3)',
              blocks: [
                { title: 'Cards with no rules', text: `I gave the first version of the cards to four people without any rules, and asked them to play. Everyone invented a different game.` },
              ],
              table: {
                head: ['Player', 'What they did', 'What it explores'],
                rows: [
                  ['Player 1', 'Shuffled scenario, state and condition cards (e.g. 20 m from the bus + can’t see clearly)', 'Does our judgment stay the same when the situation changes?'],
                  ['Player 2', 'Drew a few cards and told a story with them, taking turns', 'Cards as a way to start conversation'],
                  ['Player 3', 'Laid out all the cards as a “bridge,” from complete refusal (e.g. No Loitering) to things you can touch without words', 'Distance and trust between people and objects'],
                  ['Player 4', 'Played an action card like PUSH, then looked for things that can be pushed', 'Which objects one verb can apply to'],
                ],
              },
              entries: [
                { img: ['w10-p2/board-playtest'] },
              ],
              children: [
                {
                  id: 'w10-annet', kind: 'step', icon: 'image', label: "Annet's Arrangement",
                  entries: [
                    { img: ['w10-cards/annet'], text: `What Annet laid out. She said this is a bridge, from complete refusal to something you can touch even without words. Because there is complete agreement, you can interact even in a hurry, or when you can't see clearly. Only by gradually moving toward the left can you take action.` },
                  ],
                },
                {
                  id: 'w10-game', kind: 'step', icon: 'image', label: 'A Card Game',
                  entries: [
                    { img: ['w10-cards/game'], text: `Without knowing which picture cards the other player has, play an action card. Based on the action, players choose a picture card from their hand. For example, after Look for, you can play a picture you have to look for before you can interact with it, like an elevator button, not a warning sign. Whoever can't play a card loses.` },
                  ],
                },
                {
                  id: 'w10-playtest-reflection', kind: 'step', label: 'My Reflection',
                  text: `I was surprised by all of them. I didn't think of any of these ways to play, and each of them makes sense. I would want to play the first two myself. But none of them answered my own question: what do I want to get from this game, and what can players take away? I think I need to answer that for myself before testing more.`,
                },
              ],
            },
            {
              id: 'w10-needs', kind: 'step', icon: 'list', label: 'What the Game Needs',
              title: 'What the game needs (11/2)',
              sections: [
                {
                  title: 'What the game needs',
                  items: [
                    'A surface layer that is fun: winning, cooperating, talking with friends. Telling players to “take back agency” would be boring. Agency is also too big for this prototype.',
                    'Rasmussen’s three levels (skill-based, rule-based, knowledge-based) are something I want to build into the game.',
                    'I like Guess Who because the result is clear and visible on the table.',
                    'I don’t want to say people should take back control of their habits. Habits form for good reasons. I’m more interested in the wonder of it: noticing how many judgments we already make without realizing.',
                  ],
                },
              ],
            },
            {
              id: 'w10-say', kind: 'step', label: 'Looking for What I Want to Say',
              title: 'Looking for what I want to say (11/4)',
              children: [
                {
                  id: 'w10-say-dropped', kind: 'step', icon: 'list', label: 'Directions I Tried and Dropped',
                  sections: [
                    {
                      title: 'Directions I tried and dropped',
                      items: [
                        'A booklet where each group writes rules for the next group.',
                        'A game about how notices and signs come to exist.',
                        'A booklet where players write the rules while playing. Too confusing.',
                        'Describing sizes with things in the city instead of units. This was a friend’s idea, so I left it.',
                      ],
                    },
                  ],
                },
                {
                  id: 'w10-say-themes', kind: 'step', icon: 'list', label: 'Four Themes I Considered',
                  sections: [
                    {
                      title: 'Four themes I considered',
                      items: [
                        'The body reads an object before the text does.',
                        'An object suggests a verb, but not always the right one (like a milk carton that looks like it opens one way, but opens another).',
                        'Verbs are learned, not natural.',
                        'Instructions are not carried out, they are interpreted.',
                      ],
                    },
                  ],
                },
                {
                  id: 'w10-say-observed', kind: 'step', icon: 'list', label: 'What I Actually Observed',
                  sections: [
                    {
                      title: 'What I actually observed',
                      items: [
                        'Knowing when to pull the cord on the bus, without thinking.',
                        'When you know a place well enough, you can relax, get lost in your own thoughts, and let your intuition and your feet take you.',
                        'Reacting to a warning sign when you are still some distance away.',
                      ],
                    },
                  ],
                },
                {
                  id: 'w10-say-nyc', kind: 'step', label: 'New York’s Own Interactions',
                  text: `I found some ways New Yorkers interact with the city that might be different from other cities. I see them as signifiers of the city: information we already know, telling us what to do next, without thinking.`,
                  blocks: [
                    { title: '1. Crosswalk buttons that don’t work', text: `In 2014, a New York City DOT spokesperson said only about 9 percent of crosswalk buttons in New York actually work. 99% Invisible puts it as around 100 buttons that still work citywide, with close to 1,000 more that do nothing. When the New York Times revealed in 2004 that most of the buttons didn’t work, about 750 were still operational. Few city-dwellers still believe in them, yet many press them out of habit.` },
                    { title: '2. The bus’s yellow tape strips and rear doors', text: `MTA’s own guidance: when your stop is approaching, push a mounted yellow tape strip, pull a yellow cord along the windows, or press a red stop button on a grab bar, then exit through the rear doors. Once the bus stops, a green light over the rear doors shows they can be opened; on some buses, the doors open when you press the tape strip on them. On a New York transit forum, riders complain about figuring out how hard or how lightly to press the “touch tape to open door” strip.` },
                    { title: '3. Separate uptown and downtown subway entrances', text: `Many stations have separate street entrances for each direction, and once you’re on the wrong side, you often can’t cross over without exiting and paying again. For example, on the 4/5/6, the Downtown Only entrances are on the west side of Lexington Avenue and the Uptown Only entrances on the east side.` },
                    { title: '4. Taxi roof lights', text: `The old roof light had four combinations: medallion number on and off-duty light off meant available; both off meant a passenger was inside; and two more combinations meant off duty, with or without a “going my way” pickup. In a 2012 TLC survey of 7,353 passengers, 37% said the roof light did not clearly show availability. From 2013, the off-duty light was eliminated: a lit medallion number means available, a dark one means unavailable.` },
                    { title: '5. The MetroCard swipe', text: `Getting the angle and speed of the swipe just right became a point of pride that separated real New Yorkers from visitors. Now OMNY has replaced it: the MTA stopped selling MetroCards at the end of 2025, and existing cards can be used until the end of 2026.` },
                  ],
                  entries: [
                    { img: ['w10-p2/board-nyc'] },
                  ],
                },
                {
                  id: 'w10-say-sentence', kind: 'step', label: 'The Sentence I’m Keeping',
                  text: `“The city has more information than we could ever think through. We survive because our bodies act like a detective who doesn’t need to think, and reads what to do at a glance.”

Everything else can change. This stays.`,
                },
              ],
            },
            {
              id: 'w10-impostors', kind: 'step', icon: 'image', label: 'Game Draft: Impostors',
              title: 'Game draft: Impostors (11/4)',
              entries: [
                { img: ['w10-p2/board-impostors'] },
              ],
              children: [
                {
                  id: 'w10-imp-hypothesis', kind: 'step', label: 'The Hypothesis',
                  blocks: [
                    { title: 'The hypothesis', text: `Imagine this: it is a hypothesis for discussion. We need to think in reverse. What would it be like if we had to spend a lot of time and effort on things that have already become things we don’t need to think about?

The city is full of all kinds of information. Because we can read signifiers naturally and react without being aware of it, we don’t need to put extra effort into this. But what if we did?` },
                  ],
                  children: [
                    {
                      id: 'w10-imp-why', kind: 'step', label: 'Why a Board Game',
                      blocks: [
                        { title: 'Why a board game', text: `I think that because when we do these things, we don’t need to use any thinking. But when we play a game, play a board game, we unconsciously start to think, and even communicate. I want to use the mechanism of playing a board game as the opposite of our not thinking, to let people explore these things again.` },
                      ],
                      entries: [
                        { img: ['w10-p2/board-why'] },
                      ],
                      children: [
                        {
                          id: 'w10-imp-players', kind: 'step', label: 'Players',
                          children: [
                            {
                              id: 'w10-imp-impostors', kind: 'step', label: 'The Impostors',
                              title: 'Player 1, 2, 3: The Impostors',
                              blocks: [
                                { title: 'Player 1, 2, 3: The Impostors', text: `You look human. You are not. You have no body that already knows the city. Every button, cord and sign is a puzzle to you. You can unfold clues, read the shared handbook, watch each other, and whisper. Work together to reach the destination without being caught.` },
                              ],
                              children: [
                                {
                                  id: 'w10-imp-handbook', kind: 'step', label: 'The Handbook',
                                  blocks: [
                                    { title: 'The handbook', text: `This handbook is written together by the Impostors. Its purpose is to turn what they have learned into habits. After using something a certain number of times, they can use it the way humans do, like pushing a button or opening a door, without checking the handbook again.

A Field Guide to Passing as Human in New York

Each page:
• What it is: ______
• What humans do: ______
• When: ______
• Written by: ______
• □ Used once □ Used twice` },
                                  ],
                                  children: [
                                    {
                                      id: 'w10-imp-levels', kind: 'step', label: 'Three Levels',
                                      title: 'Three levels (Jens Rasmussen, 1983)',
                                      blocks: [
                                        { title: 'Knowledge-based', text: 'Something new, no rule yet. You have to stop and work it out.' },
                                        { title: 'Rule-based', text: 'You follow a rule. If it says PULL, you pull.' },
                                        { title: 'Skill-based', text: 'Your body does it without thinking.' },
                                        { title: 'With practice', text: 'With practice, things move from knowledge to rule to skill. For the Detective, everything is already skill. For the Impostors, everything starts as knowledge.' },
                                      ],
                                      children: [
                                        {
                                          id: 'w10-imp-shift', kind: 'step', label: 'A Shift I Noticed',
                                          text: `At the beginning I was thinking about “interaction happens before we interact”: our judgment starts before we touch anything. Now I’m thinking more about “interaction happens before thinking”. I’m not sure yet which one is better.`,
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              id: 'w10-imp-detective', kind: 'step', label: 'The Detective',
                              title: 'Player 4: The Detective',
                              text: `You are human. You live here. You never think about any of this.`,
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w10-oneonone', kind: 'step', icon: 'chat', label: '1:1 Feedback',
              title: '1:1 feedback with Pascal Glissmann (11/4)',
              sections: [
                {
                  title: '1:1 feedback',
                  items: [
                    'Pascal said the Impostors feel a lot like AI training. When he asked why I made them, I said I wanted to take skill and knowledge away from a person, and that reminded us both of AI.',
                    'Pascal said the three levels are right, and could be used as lenses to look at things.',
                    'Pascal suggested it could become a speculative educational project: training AI, teaching an algorithm, for example how to open a door, between human and non-human. Teaching things that don’t make sense.',
                    'We talked about unconscious actions, like playing with the tag of a tea bag while talking, or what we do while waiting for the subway. Would a machine need to learn these?',
                    'I mentioned that AI companies record people’s hand movements to train robots, and that this training is for profit, so it only covers useful movements. No one trains the meaningless movements and language, like sitting under a tree eating an apple. Pascal said this is an interesting concept, and it could be speculative design.',
                    'Pascal said the line “You have no body that already knows the city” is interesting.',
                    'Other notes from the talk: how humans and AI respond to the world; affordance and interface; thinking about the world in three layers; code.',
                    'I wrote down Fluxus event scores next to these notes.',
                  ],
                },
              ],
            },
            {
              id: 'w10-now', kind: 'step', label: 'Where I Am Now',
              title: 'Where I am now (11/5)',
              text: `I think I will play the teacher, and the student is an AI. An AI without a body, not a robot arm. I’m happy I can finally do speculative design. The rest I’m still not sure about. I’m still deciding whether to teach completely meaningless actions, like playing with a tea bag tag, or habits we learned and no longer need to think about, like opening a door or pressing an elevator button.`,
            },
            {
              id: 'w10-refs', kind: 'step', icon: 'links', label: 'References',
              sections: [
                {
                  title: 'Designers and artists',
                  items: [
                    'Naoto Fukasawa, Without Thought workshops (from 1999)',
                    'Jane Fulton Suri, Thoughtless Acts? (IDEO, 2005)',
                    'Katerina Kamprani, The Uncomfortable (from 2011)',
                    'Jacques Carelman, Catalogue of Unfindable Objects (1969)',
                    'George Brecht, Drip Music (1959–62), event scores',
                    'Yoko Ono, Grapefruit (1964)',
                  ],
                },
                {
                  title: 'Theory',
                  items: [
                    'Jens Rasmussen, “Skills, Rules, and Knowledge; Signals, Signs, and Symbols…” (1983)',
                    'Don Norman, “Signifiers, not affordances” (2008)',
                    'Marcel Mauss, “Techniques of the Body” (1934)',
                    'Georg Simmel, “The Metropolis and Mental Life” (1903)',
                    'Stanley Milgram, “The Experience of Living in Cities” (1970)',
                  ],
                },
                {
                  title: 'Games',
                  items: [
                    'Guess Who (Bald Edition), Spyfall, A Fake Artist Goes to New York, Scotland Yard, Mao',
                  ],
                },
              ],
              entries: [
                { img: ['w10-p2/board-refs'] },
              ],
              links: [
                { label: 'Katerina Kamprani, The Uncomfortable: theuncomfortable.com', url: 'https://www.theuncomfortable.com' },
                { label: 'Jacques Carelman: Don Norman on unusable objects', url: 'https://jnd.org/unusable-objects/' },
                { label: 'George Brecht, Drip Music: Getty, The Scores Project', url: 'https://www.getty.edu/publications/scores/06/commentary/' },
                { label: 'ABC News, “Why the Crosswalk Buttons in Your City May Not Work” (2014)', url: 'https://abcnews.com/Business/idea-citys-crosswalk-buttons-work/story?id=24796722' },
                { label: '99% Invisible, placebo buttons', url: 'https://99percentinvisible.org/?p=13948' },
                { label: 'Tribeca Citizen', url: 'https://tribecacitizen.com/2020/11/06/seen-heard-lambert-fils-at-duane/' },
                { label: 'Untapped Cities, “Do Crosswalk Buttons in NYC Actually Work?”', url: 'https://untappedcities.com/?p=406476' },
                { label: 'MTA, Riding the bus', url: 'https://new2stg3.mta.info/guides/riding-the-bus' },
                { label: 'ny.com, How to ride NYC buses', url: 'https://ny.com/transportation/buses/ridebuses.html' },
                { label: 'NYC Transit Forums', url: 'https://www.nyctransitforums.com/topic/39018-subway-fare-sign-is-unfriendly-to-tourists/page/2/' },
                { label: 'nycmoov, Uptown vs Downtown entrances', url: 'https://nycmoov.com/guide/uptown-vs-downtown-nyc-subway-don-t-pick-the-wrong-entrance' },
                { label: 'Fodor’s forum, NYC subway entrances', url: 'https://www.fodors.com/community/united-states/new-york-subway-routes-241828-printthread/' },
                { label: 'NYC TLC, roof light rules (PDF)', url: 'https://www.nyc.gov/assets/tlc/downloads/pdf/archived_public_notices/public_notice_rules_packet.pdf' },
                { label: 'NYC TLC, Industry Notice #12-56 (PDF)', url: 'https://www.nyc.gov/assets/tlc/downloads/pdf/archived_industry_notices/industry_notice_12_56.pdf' },
                { label: 'NBC New York, MetroCard era ends', url: 'https://www.nbcnewyork.com/news/local/new-york-subway-ends-metrocard-era-switches-fully-tap-go-fares/6436123/' },
                { label: 'Gothamist, MTA to stop selling MetroCards', url: 'https://api-prod.gothamist.com/news/mta-to-stop-selling-metrocards-by-end-of-2025-as-nyc-transit-fares-move-to-omny' },
                { label: 'SiliconANGLE, China’s “cyber laborers” train humanoid robots (2026)', url: 'https://siliconangle.com/?p=727269' },
                { label: 'DEV, Robot training data is turning labor into infrastructure', url: 'https://dev.to/simon_paxton/robot-training-data-is-turning-labor-into-infrastructure-2ebd' },
                { label: 'remio, Workers wear motion trackers to teach robots', url: 'https://www.remio.ai/post/workers-wear-motion-trackers-to-teach-robots-the-jobs-humans-already-know' },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 11 ───────────────────────── */
        {
          id: 'w11', kind: 'week', label: 'Thesis Exchange 2',
          date: '11.06', tag: 'Prototype 2',
          children: [
            {
              id: 'w11-deck', kind: 'work', label: 'What I Presented',
              title: 'No Body Knows the City — Thesis Exchange 2 slides',
              href: 'exchange-2/',
            },
            {
              id: 'w11-question', kind: 'step', icon: 'chat', label: 'The Question I Asked',
              blocks: [
                { title: 'My question', text: `If you had to teach an AI with no body one thing you do without thinking, what would you teach it first?` },
              ],
              children: [
                {
                  id: 'w11-received', kind: 'step', icon: 'chat', label: 'Feedback Received',
                  children: [
                    {
                      id: 'w11-fb-blossom', kind: 'step', icon: 'chat', label: 'Blossom Marquez',
                      blocks: [
                        { title: 'Teaching an AI with no body', text: `I’d teach it to stare off into space. Let it sit there and just stare.` },
                      ],
                    },
                    {
                      id: 'w11-fb-priyamvada', kind: 'step', icon: 'chat', label: 'Priyamvada Mundhra',
                      blocks: [
                        { title: 'On my project', text: `I ike the idea of a tangible poster` },
                        { title: 'Teaching an AI with no body', text: `I think the idea of trusting one's gut or instincts is inherently human. By instinct i mean subconscious ability to process past experiences, emotions, memories, and logic in a moment or in the “gut” and arrive at a feeling before you can logically explain it or conclude if it's the right move. It may not always be rational or right, but there's something about being able to sense something without knowing exactly why.` },
                      ],
                    },
                    {
                      id: 'w11-fb-abby', kind: 'step', icon: 'chat', label: 'Abby Kim',
                      blocks: [
                        { title: 'On my project', text: `I would definitely consider adding a qr code instead of the website link for tangible posters/flyers so people feel more inclined to visit and experience your website.` },
                        { title: 'Teaching an AI with no body', text: `I think one thing that is intricately human that I could teach personally is the awareness of one’s self in comparison to others. I think something that I’ve rarely thought about and have now been made aware of is the simplicity in others living their lives and coexisting with my own life and routine. The idea of chance of running into strangers and people and the simple aspect of noticing those interruptions/overlappings. This also ties into your city observations but it goes outside of what you could alone possibly take note of and instead puts yourself in the perspective of awareness regarding other perspectives kind of like how you are doing it with the pigeon perspective? This could also lead into a more human interaction and a theme of what to take from these observations? I like the pigeons. It feels unique for something so known as a symbol of the city.` },
                      ],
                    },
                    {
                      id: 'w11-fb-jihyun', kind: 'step', icon: 'chat', label: 'Jihyun Lee',
                      blocks: [
                        { title: 'On my project', text: `This development of seeing your work progress in class with Pascal to now is nice to see in Prototype 2 🙂 I feel that your use of meaningless could be used in the opposite way and add a layer to your project as well.` },
                        { title: 'Teaching an AI with no body', text: `I think I would teach AI how to hear tone and intonation in speech and decipher for itself what a person means despite what they say. I think this naturally moves into thinking about how pigeons think and feel emotion, so this could also be a layer between people, human, and AI.` },
                      ],
                    },
                    {
                      id: 'w11-fb-yeonjoo', kind: 'step', icon: 'chat', label: 'Yeonjoo Noh',
                      blocks: [
                        { title: 'Teaching an AI with no body', text: `I think I would teach AI not to invade the essential emotional area of humans because I believe there is a field where AI excels and humans excel at and i don’t think the way people processing their emotion is not the field where ai can be involved, seeing all the consequences happened due to ai start touching upon those things.` },
                      ],
                    },
                    {
                      id: 'w11-fb-myungwon', kind: 'step', icon: 'chat', label: 'Myungwon Lee',
                      blocks: [
                        { title: 'On my project', text: `I think it would be interesting to see how different people create their own rules. Maybe you could expand the project by collecting and comparing the different games people come up with. I think that could make the project even more interesting.` },
                        { title: 'Teaching an AI with no body', text: `I would teach it how to read people's facial expressions because we often understand how someone feels without them saying anything.` },
                      ],
                    },
                    {
                      id: 'w11-fb-sharanya', kind: 'step', icon: 'chat', label: 'Sharanya Khemka',
                      blocks: [
                        { title: 'On my project', text: `You could document all the unconscious decisions we make with other people and our surroundings, like adjusting our walking speed or making space for someone since it related back to “no body knowing the city” physically.` },
                      ],
                    },
                    {
                      id: 'w11-fb-taylor', kind: 'step', icon: 'chat', label: 'Taylor McKelvey',
                      blocks: [
                        { title: 'On my project', text: `I love the pigeon game!` },
                        { title: 'Teaching an AI with no body', text: `If I have to teach an AI with no body one thing I do without thinking I would first teach it to read body language? I’m still confused by the question a bit. I think very very few things that we do are meaningless so it’s hard for me to think of something meaningless to teach.` },
                      ],
                    },
                    {
                      id: 'w11-fb-gahyun', kind: 'step', icon: 'chat', label: 'Gahyun Nam',
                      blocks: [
                        { title: 'On my project', text: `I really liked how you made the project interactive, as I think it helps engage users and makes the overall experience more interesting. One thing I would suggest is putting a little more focus on the visual design. At the moment, the outcome feels more AI and technology driven than design-focused. I think there is an opportunity to develop the visual language further and make the design feel more intentional. Also, when looking at the website and the card game, they seem a little disconnected visually. It might be helpful to establish a stronger visual connection between the two through consistent typography, colors, or graphic elements so they feel like parts of the same project.` },
                      ],
                    },
                    {
                      id: 'w11-noticed', kind: 'step', icon: 'doc', label: 'What I Noticed',
                      blocks: [
                        { title: 'What I noticed', text: `Almost nobody answered with an action like pressing a button or opening a door. Most answers were about reading other people, instinct, or doing nothing.` },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 12 ───────────────────────── */
        {
          id: 'w12', kind: 'week', label: 'Teaching a Mind With No Body',
          date: '11.13', tag: 'Prototype 2',
          children: [
            {
              id: 'w12-meaningless', kind: 'step', icon: 'doc', label: 'Rethinking “Meaningless”',
              title: 'Rethinking “meaningless” (11/6)',
              text: `A hug, or rubbing your hands when you're nervous, is not meaningless. Maybe what I mean is: actions that have meaning but no use, or no profit.`,
              children: [
                {
                  id: 'w12-reading', kind: 'step', icon: 'list', label: 'What I’m Reading',
                  children: [
                    {
                      id: 'w12-read-bodies', kind: 'step', icon: 'list', label: 'Bodies and AI',
                      sections: [
                        {
                          title: 'Bodies and AI',
                          items: [
                            'Moravec’s paradox: what is easy for humans (walking, grasping) is hardest for machines.',
                            'Rodney Brooks, “Elephants Don’t Play Chess” (1990) and “Intelligence Without Representation” (1991)',
                            'Hubert Dreyfus, What Computers Can’t Do (1972)',
                            'Stevan Harnad, the symbol grounding problem (1990)',
                          ],
                        },
                      ],
                    },
                    {
                      id: 'w12-read-touch', kind: 'step', icon: 'list', label: 'Touch and Small Movements',
                      sections: [
                        {
                          title: 'Touch and small movements',
                          items: [
                            'Ekman & Friesen (1969): “adaptors”, like rubbing hands or touching your hair',
                            'Harry Harlow, “The Nature of Love” (1958)',
                            'Löken et al. (2009): nerves in the skin that respond to slow, gentle touch',
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w12-materials', kind: 'step', icon: 'doc', label: 'Teaching Materials, in the City',
              title: 'Teaching materials, in the city (11/6–11/9)',
              text: `I want to make physical teaching materials for an AI with no body. No AI feel: colorful, designed, printed (riso, silkscreen, typography), and the form has to carry the meaning. I want it to happen in the city, and I want it to make sense.

One idea: each person teaches their own AI, the one that already has their memory.

I got feedback that teaching an AI could connect to role-play, like how we ask AI to “act as” someone. I don't want the AI to play a pigeon, but role-play itself is interesting.`,
            },
            {
              id: 'w12-material-refs', kind: 'step', icon: 'list', label: 'References for the Teaching Materials',
              title: 'References for the teaching materials (11/13)',
              sections: [
                {
                  title: 'References',
                  items: [
                    'Corita Kent, Immaculate Heart College Art Department Rules, and her “finder” for looking',
                    'Bruno Munari, Supplemento al dizionario italiano (1958): a dictionary of hand gestures',
                    'Bruno Munari, Libri illeggibili: books with no words, read by hand and eye',
                    'Desmond Morris, Manwatching (1977): a field guide to human behavior',
                    'Georges Perec, An Attempt at Exhausting a Place in Paris (1975): the “infra-ordinary”',
                    'Stephanie Dinkins, Conversations with Bina48 (2014–)',
                  ],
                },
              ],
            },
            {
              id: 'w12-ideas', kind: 'step', icon: 'folder', label: 'Ideas I Explored',
              title: 'Ideas I explored (11/13)',
              children: [
                {
                  id: 'w12-idea-teaching', kind: 'step', icon: 'list', label: 'Teaching',
                  sections: [
                    {
                      title: 'Teaching',
                      items: [
                        'Classic teaching methods and experiments, re-run with an AI as the student: Helen Keller and the water pump, the kitten carousel (Held & Hein), Mary’s Room, Clever Hans, The Ignorant Schoolmaster, the Leitner box, Comenius’s Orbis Pictus.',
                        'Things people already do to AI as “teachers” without realizing it: giving it a role, giving examples, thumbs up and down, reCAPTCHA.',
                      ],
                    },
                  ],
                },
                {
                  id: 'w12-idea-prompt', kind: 'step', icon: 'doc', label: 'Prompt',
                  text: `A prompt means different things in different places: a theater prompter, the command-line prompt (where the machine prompts the human), prompting and fading in behavior teaching, Oblique Strategies, a writing prompt.`,
                },
                {
                  id: 'w12-idea-tangible', kind: 'step', icon: 'doc', label: 'Tangible Interfaces',
                  text: `Physical materials for a non-physical student: the Jacquard loom's punched cards, Cubetto, Tern, AlgoBlock, Dynamicland, Durrell Bishop's Marble Answering Machine, Papert's LOGO turtle.`,
                },
                {
                  id: 'w12-idea-storyboard', kind: 'step', icon: 'image', label: 'Storyboard',
                  text: `Green stickers: people find them in the city, scan, and write a prompt about what they're doing. The prompts become an action guide for their AI. Red stickers: the AI sends instructions back, and people follow them at the same places.`,
                  images: ['w12-story/storyboard'],
                },
                {
                  id: 'w12-idea-speculative', kind: 'step', icon: 'doc', label: 'Speculative Idea',
                  text: `After people train their AI with their own body, the AI turns around and uses people's bodies: it tells them what to do. The AI's words have to really come from each person's own AI.`,
                },
              ],
            },
            {
              id: 'w12-happening', kind: 'step', icon: 'list', label: 'What’s Already Happening',
              title: 'What’s already happening (11/13)',
              sections: [
                {
                  title: 'Already happening',
                  items: [
                    'AI hiring humans: RentAHuman (2026), where AI agents hire people for physical tasks. It calls them “meatworkers.”',
                    'GPT-4 and TaskRabbit (2023): in a safety test, the model hired a person to solve a CAPTCHA for it.',
                    'Amazon’s wristband patents (2018): tracking warehouse workers’ hands and guiding them with vibrations.',
                    'Algorithmic management: delivery riders’ routes and pace decided by apps.',
                    'The EU Platform Work Directive (2024): platforms may not process workers’ emotional or psychological state.',
                  ],
                },
              ],
              blocks: [
                { title: 'What I keep thinking about', text: `The law protects our emotional body data from platforms, but people might hand it to their own AI for free.` },
              ],
            },
            {
              id: 'w12-narrowing', kind: 'step', icon: 'chat', label: 'Feedback and Narrowing Down',
              title: 'Feedback and narrowing down (11/13)',
              text: `I got feedback that the whole idea was too complicated and built on too many assumptions, and that I should focus on one part. I agree it felt forced.`,
              children: [
                {
                  id: 'w12-sticker', kind: 'step', icon: 'doc', label: 'The Sticker',
                  text: `What I'm interested in: when you see a cup, you just pick it up. You don't think. But if there's a small sticker on it with something written, your brain has to stop and read it. A small piece of paper makes you think.

Most of us already assume our conscious thoughts and designs are used as training data. If even the things we don't think about are taken too, both the conscious and the unconscious mind are occupied. It's ironic.`,
                },
                {
                  id: 'w12-next', kind: 'step', icon: 'list', label: 'Next Step',
                  text: `Design three different stickers, put them in the real world on simple body actions, like climbing stairs, and watch how people react.`,
                  sections: [
                    {
                      title: 'Possible directions for the three',
                      items: [
                        'Telling you you’re being recorded',
                        'Telling you what to do',
                        'Asking you to teach',
                      ],
                    },
                  ],
                },
                {
                  id: 'w12-sticker-refs', kind: 'step', icon: 'image', label: 'Sticker References',
                  sections: [
                    {
                      title: 'Sticker references',
                      items: [
                        'Signs that say “camera on, please smile”: telling you you’re being recorded, in a friendly way.',
                        'The watching-eyes study (Bateson, Nettle & Roberts, 2006): a picture of eyes above an honesty box changed how much people paid. Later studies found mixed results.',
                        'Handwritten “out of order” notes taped on machines.',
                      ],
                    },
                  ],
                  images: ['w12-notes/elevator', 'w12-notes/broken-stairs', 'w12-notes/atm'],
                },
                {
                  id: 'w12-group-notes', kind: 'step', icon: 'list', label: 'Notes From My Group',
                  sections: [
                    {
                      title: 'Notes from my group',
                      items: [
                        'Chat to GPT as a real person',
                        'Where patterns come from',
                        'Things not human but real human',
                        'Observation',
                        'Human autonomy',
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w12-refs', kind: 'step', icon: 'links', label: 'References',
              sections: [
                {
                  title: 'Reading',
                  items: [
                    'Shoshana Zuboff, The Age of Surveillance Capitalism (2019): “behavioral surplus”',
                    'Bateson, Nettle & Roberts, “Cues of being watched enhance cooperation in a real-world setting” (2006)',
                    'Northover et al., “Artificial surveillance cues do not increase generosity” (2017)',
                  ],
                },
              ],
              links: [
                { label: 'Built In, RentAHuman and “meatworkers”', url: 'https://builtin.com/articles/what-is-rentahuman' },
                { label: 'AI Guide, fact-check of the GPT-4 TaskRabbit story', url: 'https://aiguide.substack.com/p/did-gpt-4-hire-and-then-lie-to-a' },
                { label: 'NPR, Amazon wristband patents (2018)', url: 'https://www.npr.org/sections/thetwo-way/2018/02/01/582370715/wrist-watching-amazon-patents-system-to-track-guide-employees-hands' },
                { label: 'Beyond Datafied Labor (delivery riders)', url: 'https://nhsjs.com/?p=25906' },
                { label: 'Seonok Lee, “The AI Mode” (2024)', url: 'https://illej.unibo.it/article/view/20869' },
                { label: 'EU-OSHA, Directive 2024/2831', url: 'https://osha.europa.eu/en/legislation/directive/directive-20242831eu-platform-work' },
                { label: 'SiliconANGLE, “cyber laborers” training humanoid robots', url: 'https://siliconangle.com/?p=727269' },
                { label: 'Getty, George Brecht’s Drip Music', url: 'https://www.getty.edu/publications/scores/06/commentary/' },
                { label: 'Corita Kent’s finders (Ackland Art Museum)', url: 'https://ackland.org/?p=21162' },
                { label: 'Munari, Speak Italian (The Marginalian)', url: 'https://www.themarginalian.org/2012/12/13/bruno-munari-speak-italian-gestures/' },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 13 ───────────────────────── */
        {
          id: 'w13', kind: 'week', label: 'Taking a Moment',
          date: '11.14', tag: 'Prototype 2',
          children: [
            {
              id: 'w13-plan', kind: 'step', icon: 'list', label: 'Three-Week Production Plan',
              title: 'Three-week production plan (11/14–12/4)',
              text: `November 14 — December 4, 2026

Prototype 2 → Physical Extension → Documentation & Demonstration`,
              table: {
                head: ['Week', 'Focus', 'Main Outcome'],
                rows: [
                  ['01', 'Prototype & Feedback', 'Completed Prototype 2'],
                  ['02', 'Physical Exploration', 'Physical extension + documentation'],
                  ['03', 'Finalize & Demonstrate', 'Finished work + portfolio + presentation'],
                ],
              },
              children: [
                {
                  id: 'w13-p1', kind: 'step', icon: 'list', label: '01 · Prototype 2',
                  title: '01 / Prototype 2 — Nov 14–20 · Week One',
                  text: `Goal: Complete Prototype 2, gather feedback, and refine the final version.`,
                  table: {
                    head: ['Date', 'Tasks'],
                    rows: [
                      ['SAT · NOV 14', 'Develop the sticker concept and prepare the first version. Bring paper to the Hub for printing in the afternoon or evening.'],
                      ['SUN · NOV 15', 'Share the stickers with people, gather feedback, and identify what needs improvement.'],
                      ['MON · NOV 16', 'Further develop the Thesis concept and refine the direction of Prototype 2.'],
                      ['WED · NOV 18', 'Present a completed Prototype 2 and collect feedback.'],
                      ['THU · NOV 19', 'Revise the prototype based on Wednesday’s feedback. Continue working in the evening and, if possible, print the updated version at the Hub.'],
                      ['FRI · NOV 20', 'Bring the revised Prototype 2 for review.'],
                    ],
                  },
                  sections: [
                    {
                      title: 'End-of-week milestone',
                      items: [
                        'Sticker prototype produced and tested',
                        'Feedback collected and incorporated',
                        'Prototype 2 completed and refined',
                      ],
                    },
                  ],
                  children: [
                    {
                      id: 'w13-p2', kind: 'step', icon: 'list', label: '02 · Physical Extension',
                      title: '02 / Physical Extension — Nov 21–27 · Week Two',
                      text: `Goal: Build upon Prototype 2 through physical experimentation, while documenting the results of the first prototype.

Assuming Week One is completed as planned.`,
                      sections: [
                        {
                          title: 'Physical development',
                          items: [
                            'Determine how Prototype 2 could extend into a physical form.',
                            'Book time at the Laser Lab or Design Lab in advance.',
                            'Develop and produce physical experiments.',
                          ],
                        },
                        {
                          title: 'Documentation & portfolio',
                          items: [
                            'Organize the results and feedback from Prototype 2.',
                            'Update the Thesis website with the prototype and its results.',
                            'Add Prototype 2 and its process to the portfolio.',
                          ],
                        },
                        {
                          title: 'End-of-week milestone',
                          items: [
                            'Physical extension developed',
                            'Prototype 2 documented on the website',
                            'Portfolio updated with Prototype 2',
                          ],
                        },
                      ],
                      children: [
                        {
                          id: 'w13-p3', kind: 'step', icon: 'list', label: '03 · Finalization & Demonstration',
                          title: '03 / Finalization & Demonstration — Nov 28 – Dec 4 · Week Three',
                          text: `Goal: Finalize the physical work from Week Two, demonstrate the outcome, and integrate the results into the portfolio.`,
                          sections: [
                            {
                              title: 'Final production',
                              items: [
                                'Finish the physical experiments developed during Week Two.',
                                'Prepare and demonstrate the completed work.',
                              ],
                            },
                            {
                              title: 'Documentation & presentation',
                              items: [
                                'Document the physical outcomes and demonstration.',
                                'Add the physical extension and its results to the Thesis portfolio.',
                                'Prepare the final presentation.',
                              ],
                            },
                            {
                              title: 'End-of-week milestone',
                              items: [
                                'Physical extension finalized',
                                'Demonstration completed',
                                'Thesis portfolio updated',
                                'Final presentation prepared',
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        /* ───────────────────────── WEEK 14 ───────────────────────── */
        // Process text translated from Kiara's notes and conversations (Chinese), 11.21
        {
          id: 'w14', kind: 'week', label: 'Small Gestures and AI',
          date: '11.16', tag: 'Prototype 2',
          children: [
            {
              id: 'w14-notice', kind: 'step', icon: 'page', label: 'Prototype 2.a · NOTICE',
              title: 'Prototype 2.a — NOTICE (11.16–11.21)',
              images: ['w14/notice-figma', 'w14/notice-screen-1'],
              video: '_AqPwxEZxcc',
              links: [{ label: 'Prototype 2.A — the work page', url: 'works/prototype-2/a/' }],
              children: [
                {
                  id: 'w14-notice-refs', kind: 'step', icon: 'image', label: 'References',
                  images: ['w14-notice-refs/01-location', 'w14-notice-refs/02-tracking', 'w14-notice-refs/03-terms', 'w14-notice-refs/04-feedback'],
                },
              ],
            },
            {
              id: 'w14-moodboard', kind: 'step', icon: 'image', label: 'Moodboard',
              images: ['w14/moodboard'],
            },
            {
              id: 'w14-keller', kind: 'step', icon: 'doc', label: 'An AI With No Body',
              title: 'An AI with no body',
              images: ['w14/keller-photo', 'w14/keller-alphabet'],
              text: `It's like what's told in Helen Keller's book. When the teacher was teaching her, it was because she didn't know there was the word water, but she could feel this wide world, so the teacher let her touch water to let her feel water. And I'm kind of reversing this: an AI that has no body. Or, how to say, it doesn't have real human perception. An AI without real human perception has no way to really feel things in the outside world, so it can only learn by observing others, or it knows the word, but it can't match it with the sensation. And I want to look at the world from this perspective.`,
              blocks: [
                { quote: true, text: `“I knew then that ‘w-a-t-e-r’ meant the wonderful cool something that was flowing over my hand.”

— Helen Keller, The Story of My Life (1903)` },
              ],
              children: [
                {
                  id: 'w14-umwelt', kind: 'step', icon: 'doc', label: 'Can AI Become Human?',
                  title: 'Can AI become human?',
                  blocks: [
                    { quote: true, text: `An umwelt (plural: umwelten) is the specific, subjective perceptual world that an organism inhabits, shaped by its unique sensory organs, physiology, and behavioral needs.` },
                    { text: `I even feel I could tell this kind of story through a hypothetical, fictional AI, just like in Helen Keller. A robot that wants to learn, wants to become human. The robot has learned everything, so the AI asks a human: to become human, what else do I need? The human says what AI doesn't understand is when people are idle, when they don't even know what they themselves are doing. Because AI is learning how humans think, but AI didn't realize that sometimes, the moments when humans feel most human are when humans aren't thinking and act subconsciously, that is, following the reactions of the “heart.” The AI says I can learn, I need to observe and then learn a lot. And so this bodiless AI begins its journey of learning? This is just something I randomly thought of.

One amazing point: if none of us can become pigeons, why do we think AI can become human? If we keep judging what an actor is by its behavior, then as AI can copy more and more behaviors, are we actually coming to know AI, or redefining what we see as “human”?` },
                    { quote: true, text: `New York will always have this many pigeons. Before I came, while I'm here, after I leave, decades from now. They don't change with people arriving and leaving.

The city doesn't only belong to us.` },
                  ],
                  children: [
                    {
                      id: 'w14-meaningless', kind: 'step', icon: 'doc', label: 'Meaningless Actions',
                      images: ['w14/meaningless-comic', 'w14/meaningless-diagram', 'w14/meaningless-photos', 'w14/meaningless-paper', 'w14/meaningless-agent'],
                      text: `Maybe I'll first go find like 10 of these meaningless things, like why do you pull your hair when you're nervous, and then label them by some category, and use the robot's language to interpret them, break this thing down layer by layer. Each one broken down to a very fine level, to the level that's enough for the robot to fully learn it. And maybe the final effect is like people looking at an AI's learning record or learning notes.

I want to know: has anyone actually trained AI to learn this kind of displacement action? Whether learning from animals or from humans, has anyone trained AI to do this?`,
                      blocks: [
                        { title: 'Robots that imitate small gestures', text: `If AI is made to imitate these postures, including the experiments these people did before, it's actually to make people feel at ease. Because once AI, like humans, has these behavioral features, it lets the other side faintly sense that the other side is human. But for these actions themselves, for AI they have no purpose at all, right? For me, doing these actions may bring benefits to me, but for AI, there's no way to benefit from the action itself.` },
                      ],
                      children: [
                        {
                          id: 'w14-experiment', kind: 'step', icon: 'doc', label: 'Asking People About Their Gestures',
                          images: ['w14/experiment-face', 'w14/experiment-hands'],
                          text: `I would ask people to describe their mood at that moment, or what they were thinking while they were doing these unconscious movements. Like, for this experiment, I might not even tell them specifically that I'm doing an experiment. Instead, I just casually chat with someone, and while we're chatting, I look at the other person's body language, and then I suddenly point it out and say, “Can you explain this to me?” It's roughly this kind of experiment design.`,
                          blocks: [
                            { title: 'Trying it on myself', text: `Do you think, if I go, like, very very hard, to explain to the robot, like, what action I'm going to do and for what reason. For example, right now when I'm talking to you, my hands, like, my left hand is propped on my right hand, and then my body leans forward, and I talk like this. Maybe let me try to explain it now. Maybe it's because I have a meeting soon, so I'm a little nervous, and then. Because my right hand is warm, so I put the back of my hand, which is a little cold, on top of it, so that it feels a little warmer. And then I lean my body forward, like this, so what I say is easier to be recorded into Claude's listening. So I lean my body forward, and then, and then because I'm nervous, so I use the back of my left hand to rub the palm of my right hand, and then a little bit, the weight of my body presses a little on the back of my right hand, so there's a tiny bit of pain. I don't know, maybe it's because I'm really anxious, so I have this behavior, roughly like this. Even if I describe to the AI in this much detail, this kind of action, what do I think it might mean for the AI? I don't know. Like, if it could completely understand these actions of mine, what could it bring?` },
                          ],
                          children: [
                            {
                              id: 'w14-breakdown', kind: 'step', icon: 'doc', label: 'Breaking Actions Into Steps',
                              title: 'Breaking actions into steps',
                              images: ['w14/breakdown-therbligs', 'w14/breakdown-gestures-1', 'w14/breakdown-gestures-2', 'w14/breakdown-teachable-machine', 'w14/breakdown-dtpr', 'w14/breakdown-cctv'],
                              text: `For example, like the 3 layers (skill-based, rule-based, knowledge-based), used to locate, or how to accurately map it to that kind of code situation. I don't want to make that kind of really fake thing, but I do want to make that kind of feeling of further breaking it down or learning it.

On DTPR: I've decided, I want to learn its method, not just the result of its design. I do also quite like its classification, but what I want to learn is the act of classifying itself.

In the real world, for example where there's CCTV, I found these things are explicit, there are clear regulations that they have to be made very visible.`,
                              children: [
                                {
                                  id: 'w14-book', kind: 'step', icon: 'doc', label: 'The Book',
                                  title: 'The book',
                                  text: `I got feedback that the stair sticker could make people aware of their everyday small actions, and how they relate to AI, or how AI can't relate to these actions they do every day. I actually think this is kind of right. I have a vague idea about AI and creation, or people actively thinking, interacting and using tools, and people handing over power, whether to intuition, bodily reactions, subconscious behavior, or to AI. To what degree? To let AI learn, imitate, copy? To become, to what degree? But that's impossible and also useless, just like even every person, every moment, every reaction is different. People can't become pigeons. Like the AI that is the reverse of Helen Keller: an AI that can't touch water with a warm hand can't feel. And even another person, or a person in another state, doesn't feel the same, right? Like butterflies living in butterfly time. I don't know.

I hope that “every person, every moment, every reaction is different” and handing things over to the body (intuition, the subconscious, muscle memory) are talking about the same thing.

I actually hope this book, although it takes AI as the entry point, is really talking about “us.” Of course I don't mean humans are better, and I don't mean “us” doesn't include AI. I just don't want to be limited to the broad current situation or form. I want something closer to the inner, and of course this also includes AI.

I got feedback to think of the book as a reader, or an annotated reader: existing texts, combined with my own experiments. I don't want to make this book educational. Rather, I want to raise an open-ended question, so readers can have their own opinion on this topic.

I want this book, if it were a real research paper, to also be able to stand up to some degree.

(Choosing between two directions: the reader noticing their own small movements, or the reader realizing these movements could be taken without being asked.)

Honestly, however I look at it, the second one feels easier to discuss and has more direction. Although I like the first one more, it feels like writing a novel and can't land. So the second one.`,
                                  todo: 'Table of contents · 2–3 trial spreads',
                                  blocks: [
                                    { title: 'How the book might look', text: `First, I think this book should have at least two layers. I think it's roughly a book for learning. I feel this whole project of mine is about thinking, or learning, active or passive perceiving. The simplest version: I list all these texts, and then I add the AI's layer, how it looks at these works, or if I really teach these works to it, how it would learn them, and what it can learn from the examples I give it.

I can completely decide what goes into this book, what kind of material. So I shouldn't do it from the perspective of “I already have these materials and I'll find a way to string them together,” but more like I'm an editor, and these materials should serve my narrative.

I have an idea to make it in a collage style. In the blurb I mentioned it imitating, observing, learning; actually it's about what it takes away. I think this could be answered with some kind of artistic language, and even the layout could be part of this research. Taken, copied, or borrowed: so I really want to make it like a collage, because it's like moving other people's thoughts over. So the whole book could be shown as a form of appropriation, considering it's about AI consent.

But I think the key word of this book should still be “meaningless,” in quotes: the subconscious reactions people make when they aren't thinking or actively thinking, the reactions that only happen because there is this body, this person, this moment. AI is just a clue, or just a perspective we use to enter and look at this.` },
                                    { title: 'Blurb (draft)', quote: true, text: `People say that AI is learning our wisdom, imitating our emotions, observing our every gesture, and that one day it will become “us.” But before that day comes, how much of ourselves must we give away? Before we give anything away, we are supposed to be asked: Agree, or Disagree. Yet the part we cannot understand or explain even to ourselves, the nearly thoughtless, reflexive responses that belong only to one person, one instant, one body, happens before we notice it. How could we agree to give away what we never knew we did?

This book explores so-called “meaningless” gestures, the way AI learns, and the question of consent between them, inviting readers to look afresh at the countless unconscious exchanges between themselves and the world.

The book takes its inspiration from Helen Keller, who learned the word water by feeling it run over her hand. For an AI, it is the reverse: it knows the word water, yet has never felt water. Here, an AI student sets out to learn what humans feel, hoping at last to become human. It begins with gestures, reaching toward feeling. Its teacher, too, is human. This book is the record of its learning, its research, and its progress, interwoven with real experiments.` },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'w14-refs', kind: 'step', icon: 'list', label: 'References',
              sections: [
                {
                  title: 'References',
                  items: [
                    'Helen Keller, The Story of My Life (1903)',
                    'Jakob von Uexküll, Umwelt',
                    'Displacement activity (illustration); Bonus Context comic',
                    'Everyday “thoughtless” photographs',
                    'Raymond H. Cuijpers & Marco A. M. H. Knops, “Motions of Robots Matter! The Social Effects of Idle and Meaningful Motions,” Social Robotics (ICSR 2015)',
                    'Virtual agent performing self-adaptors',
                    'Paul Ekman & Wallace V. Friesen (1969)',
                    'Gesture phases: preparation, stroke, retraction',
                    'Jens Rasmussen, skill-based / rule-based / knowledge-based behavior',
                    'Frank & Lillian Gilbreth, therbligs',
                    'Digital Trust for Places & Routines (DTPR)',
                    'Google, Teachable Machine',
                  ],
                },
              ],
            },
            {
              id: 'w14-stickers', kind: 'step', icon: 'image', label: 'Prototype 2.b',
              title: 'Prototype 2.b',
              images: ['w14/stickers-toggle', 'w14/stickers-labels'],
              links: [{ label: 'Prototype 2.B — the work page', url: 'works/prototype-2/b/' }],
            },
            {
              id: 'w14-influences', kind: 'step', icon: 'doc', label: 'What’s Been Influencing My Thesis',
              title: 'What’s been influencing my thesis',
              text: `Recently a few things have been influencing how I think about my thesis. I don't have a clear conclusion yet, so I'm writing them down first.

These are the things influencing my thesis recently. Anyway, I'm recording them here first.`,
              children: [
                {
                  id: 'w14-inf-class', kind: 'step', icon: 'image', label: 'Slides From My AI Class',
                  title: 'Slides from my AI class',
                  text: `In the recitation of my Artificial Intelligence, Creativity and Society class, I saw a slide quoting Levy Lorenzo, roughly: how much cement a bridge needs has a right or wrong answer, but there's no problem to solve in music; it's something intangible and unquantifiable. I really love this idea. I think design is actually like this too. For example, now many vibe-coding people are competing for a limited number of users willing to pay, and they are actually creating needs, not thinking of products based on needs. So it's getting harder and harder to think of products starting from needs. I think this is quite an interesting point.

Another slide from the same recitation asked: to what degree does it count as music, to what degree does it count as creation? This is also a direction I was thinking about before. For example, those "meaningless" interactions: I was thinking before about whether they have some kind of copyright too. A lot of AI takes other people's paintings and other people's designs to train on, and this is seen as copying other people's ideas. But if it's the movements I'm not even thinking about that get taken by AI to imitate and learn, in what situation can I say "I don't want you to learn this"?

There's also one point that really moved me: after you do these movements and then you're asked to retell the movement, you can't even describe it clearly yourself, and while you're retelling it, that one moment of the movement has already disappeared. That moment is what I want to look for.

These places feel like they have a kind of tension to me, even though I haven't thought deeply about them yet.`,
                  images: ['w14-influences/slide-music', 'w14-influences/slide-instrument'],
                },
                {
                  id: 'w14-inf-yorushika', kind: 'step', icon: 'video', label: 'Yorushika, 盗作 Live',
                  title: 'Yorushika, 盗作 (Plagiarism) live, 2025',
                  text: `Recently I've also been listening to “強盗と花束” (Robber and Bouquet), “盗作” (Plagiarism) and “Replicant” from the Japanese band Yorushika's 2025 live “盗作 再演”, and thinking about similar questions: the things that were stolen, how much of them still belongs to the creator's original heart?`,
                  entries: [
                    { img: ['w14-influences/yorushika-1', 'w14-influences/yorushika-2'], text: `Why I took these two screenshots: I think they are about how gestures relate to each other.

In one, the hand is raised high in a fist, which means picking up a kitchen knife. It is about to slash down, about to stab. It's the classic gesture of a robber, and it makes the whole moment very tense.

In the other, the hand holds out flowers. This is a very slow gesture.

The difference is only in the hand: whether the fist faces up or faces down. That alone separates two completely different gestures.

And both are also waiting. One is waiting to give you the bouquet, so the other person waits to receive it. The other is waiting to be stabbed.

So it's just this: how big or small a body movement is, and these small differences, make connections I find really interesting.` },
                  ],
                  video: 'tWez_36Zs6I',
                  links: [
                    { label: '盗作 (Plagiarism), LIVE TOUR 2025 “盗作 再演” ver.', url: 'https://www.youtube.com/watch?v=WwOyV_iXKgM' },
                    { label: '強盗と花束 (Robber and Bouquet)', url: 'https://www.youtube.com/watch?v=qi1x1qgXbO8' },
                    { label: 'レプリカント (Replicant), live', url: 'https://www.youtube.com/watch?v=tWez_36Zs6I' },
                    { label: 'LIVE TOUR 2025 “盗作 再演”, trailer', url: 'https://www.youtube.com/watch?v=Mpyj4Bxw7lY' },
                  ],
                },
                {
                  id: 'w14-inf-drip', kind: 'step', icon: 'image', label: 'Drip Music, Translated',
                  title: 'Drip Music, translated',
                  text: `And there's a project I saw on Xiaohongshu by a Central Saint Martins student, translating George Brecht's Drip Music: Fluxus turned ordinary actions into events anyone could interpret, but in the streaming era, algorithms quietly pull those interpretations back into a controllable range.`,
                  images: ['w14-influences/drip-music'],
                  links: [{ label: '4天能做什么 · Tao (Xiaohongshu)', url: 'https://www.xiaohongshu.com/discovery/item/690fd086000000000301848f?xsec_token=ABD1prp7KM6SwPEAhQ6g2HkUgYCxRkCEdu6KZN1fQeOkM=&xsec_source=pc_share' }],
                },
              ],
            },
          ],
        },
        {
          id: 'w15', kind: 'week', label: 'Pull to Refresh',
          date: '12.02', tag: 'Prototype 2',
          children: [
            {
              id: 'w15-coming-back', kind: 'step', label: 'Things I Keep Coming Back To',
              title: '12.2 · Things I keep coming back to',
              text: `I saw a post where a teacher in a lab said a student's hand motion path (动线) was bad, so the student would cause trouble in the lab. Leaving the teacher aside, I didn't know labs look at hand motion paths at all. This is a field I never touched, and I find it very interesting.

Gestures and unconscious actions are interesting on their own. With or without AI, they can stand.

I still really want to do something with animals, like enrichment (丰容) or lab animals. Maybe I should follow my nature and do animals. But I also hope this project can bring me something, maybe for grad school. Sometimes I think giving up one side for the other is OK, but I always want everything. Maybe too greedy.

On Levy Lorenzo's "there's no problem to solve in music": in some way it is right, but if I don't listen to music I fall into panic. Even when I'm most nervous I listen to music. So its value definitely exists. I can't say unconscious gestures have no value either.`,
              children: [
                {
                  id: 'w15-pull', kind: 'step', label: 'Pull to Refresh: The Action',
                  title: '12.3 · Pull to refresh: the action',
                  text: `I wanted to make a paper mechanism people can actually move, where pulling something turns the pages. The pull is the action and it is the key. The pages turning one by one is also a key. I thought it could talk about something hidden inside an unconscious action: maybe the effort hidden in it, or what is hidden through training.

I wanted the pull to connect to a real pull in daily life. I like Naoto Fukasawa's CD player for MUJI: he borrowed the pull cord of a ventilation fan and put it on something else. Borrowing a gesture and putting it on other things — I really like this idea. From my earlier list I like the bus pull cord.`,
                  links: [{ label: 'Naoto Fukasawa, Christophorus interview', url: 'https://porsche.com/uk/aboutporsche/christophorusmagazine/archive/380/articleoverview/article01' }],
                  children: [
                    {
                      id: 'w15-directions', kind: 'step', icon: 'list', label: 'Two Directions I Considered',
                      sections: [{ title: 'Two directions I considered', items: [
                        "I put the object down and don't say anything, and people know it can be pulled. When they pull, what unfolds tells them why they thought it could be pulled. It's like you don't need to think, but there is still some thinking inside, like solving a puzzle.",
                        "AI and the action itself, but not data learning. Now it is a physical thing. Data learning mostly happens when you touch things online. If I just borrow this mechanism onto a paper book, what is the benefit? If I can't find a strong turning point, it would be better to make a plugin online. The decisive moment is: why bring this to paper for the experiment?",
                      ] }],
                      children: [
                        {
                          id: 'w15-turn', kind: 'step', label: 'The Turn',
                          text: `Now UI design tries every way to connect old gestures to new things, even future things. Apple's frosted glass (Liquid Glass) is preparing for the future, maybe for VR-style interaction where glass separates us from physical objects. They still take inspiration from real life, and bring people's behaviors — unconscious or learned — into interaction.

I want to reverse it. Take a very common interaction and keep tracing it back.

I chose pull to refresh. I also thought about the future: if this generation all thinks pulling down means refreshing, what happens later? When people look at future interaction design and trace it back, will they think of what people before went through? Like skeuomorphic design — we still know why it was designed that way. But tech has already extended it: pull down to refresh, the gesture for phone calls. If it keeps going, will the original meaning be lost one day?

To keep this project clear, I go only from now back to the past. Doing just this is already very interesting. The future I will think about when the thesis goes further.`,
                          children: [
                            {
                              id: 'w15-form', kind: 'step', icon: 'image', label: 'The Form',
                              text: `A phone-sized paper object. The phone is already the whole form, so the first layer is not the phone.

7 layers. Every layer is a downward pull that brings something new. From now back to the past: Wall-Mounted CD Player (Naoto Fukasawa for MUJI, 1999) → Zipper (Gideon Sundback, 1913) → Liberty Bell Slot Machine (Charles Fey, 1899) → Spring Shade Roller (Stewart Hartshorn, 1864) → Fire Alarm Telegraph (Channing & Farmer, 1852) → Exultet Roll (Monte Cassino, c. 1075–1080) → The Fall (Genesis 3:6).

The last layer: a hand picking the apple (Genesis / paintings). I'm not making a critique. People can read it however they want. I just want to say: pull down, and something refreshes.

Every text is a quotation from an article, a book, a patent or a court record. I don't write my own sentences. Front: one quote. Back: the concept, with sources.

Some verbs on the back are replaced by UI icons. Colors: the basic HTML colors.

No photos of my own.`,
                              images: ['p2c-print/for-prints',
                                'p2c-cards/obj-01-front', 'p2c-cards/obj-01-back', 'p2c-cards/obj-02-front', 'p2c-cards/obj-02-back',
                                'p2c-cards/obj-03-front', 'p2c-cards/obj-03-back', 'p2c-cards/obj-04-front', 'p2c-cards/obj-04-back',
                                'p2c-cards/obj-05-front', 'p2c-cards/obj-05-back', 'p2c-cards/obj-06-front', 'p2c-cards/obj-06-back',
                                'p2c-cards/obj-07-front', 'p2c-cards/obj-07-back'],
                              children: [
                                {
                                  id: 'w15-sources', kind: 'step', icon: 'links', label: 'Sources for the Layers',
                                  links: [
                                    { label: 'Pull to refresh · Wikipedia', url: 'https://en.wikipedia.org/wiki/Pull-to-refresh' },
                                    { label: 'Loren Brichter in The Guardian (2017), via Longreads', url: 'https://longreads.com/2017/10/10/immature-architects/' },
                                    { label: 'Slot machine · Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/slot-machine' },
                                    { label: 'Tristan Harris, via Business Insider', url: 'https://businessinsider.in/ex-googler-slams-designers-for-making-apps-addictive-like-slot-machines/amp_articleshow/52441130.cms' },
                                    { label: 'Wall-Mounted CD Player · Naoto Fukasawa, Christophorus interview', url: 'https://porsche.com/uk/aboutporsche/christophorusmagazine/archive/380/articleoverview/article01' },
                                    { label: 'Wall-Mounted CD Player · Google Arts & Culture', url: 'https://artsandculture.google.com/asset/naoto-fukusawa-on-why-objects-shouldn%E2%80%99t-stand-out-too-much-naoto-fukasawa/NgF4SgnDUKwxiQ' },
                                    { label: 'Zipper · Lemelson-MIT, Whitcomb Judson', url: 'https://lemelson.mit.edu/resources/whitcomb-judson' },
                                    { label: 'Fire alarm · IEEE Milestone, Electric Fire Alarm System, 1852', url: 'https://ethw.org/Milestones:Electric_Fire_Alarm_System,_1852' },
                                    { label: 'Fire alarm · Ingenium, fire alarm box', url: 'https://collection.ingenium.ca/en/id/1967.0045.001' },
                                    { label: 'Fire alarm · Apple Support, Emergency SOS', url: 'https://support.apple.com/102262' },
                                    { label: 'Spring shade roller / notification shade · Android Open Source Project commit', url: 'https://android.googlesource.com/platform/frameworks/base/+/484130bf1fc3' },
                                    { label: 'Exultet Roll · Wikipedia', url: 'https://en.wikipedia.org/wiki/Exultet_roll' },
                                    { label: 'Exultet Roll · British Library Add MS 30337, via Medieval Writing', url: 'https://medievalwritings.atillo.com.au/exercises/exultet/flexultet.htm' },
                                    { label: 'The Fall · Albrecht Dürer, Adam and Eve (1504), National Gallery of Art', url: 'https://drupal-prerelease.nga.gov/artworks/35102-adam-and-eve' },
                                  ],
                                  text: `Skeuomorphs as "threshold devices": N. Katherine Hayles, How We Became Posthuman (1999).`,
                                  todo: 'Hartshorn v. Tripp link',
                                },
                                {
                                  id: 'w15-p2c', kind: 'work', label: 'Prototype 2.C · Pull to Refresh', href: 'works/prototype-2/c/',
                                  children: [
                                    {
                                      id: 'w15-crit', kind: 'step', icon: 'chat', label: 'Crit',
                                      title: '12.4 · Crit and what’s next',
                                      sections: [
                                        { title: 'Feedback I got', items: [
                                          'I got feedback that as an object it is very successful, and the way it sits on the table makes people want to pick it up.',
                                          'I got feedback that the connections work: modern app design (scroll, refresh), the Bible, and the human instinct to pull or try, which feels very human.',
                                          'I got feedback that it was hard to tell what my opinion is on it. I also got feedback that leaving it this way is fine.',
                                          'I got feedback wishing the ending tells something — when you pull to the end, you find something that surprises you.',
                                          'I got feedback that I could make 7 or 10 of these to test, and that there are many ways to do it.',
                                          'I got feedback about building it inside a phone screen so it can be an infinite scroll.',
                                          'I got feedback to think about how this gesture would pass through mobile UX if we move to a new interface.',
                                          'Feedback for everyone: by March–April, we should have a position and an impact. And don’t leave digital to the end — start thinking now about what the digital part is, so it is a hybrid process and not a translation at the end, without leaving the physical behind.',
                                        ] },
                                        { title: 'My own note', items: ['Don’t forget to make more things close to real life. Try both.'] },
                                      ],
                                      children: [
                                        {
                                          id: 'w15-try', kind: 'step', label: 'What I Want to Try',
                                          text: 'Some speculative design: now the UI is like this, but in the future it could be something like this.',
                                        },
                                        {
                                          id: 'w15-direction', kind: 'step', label: 'Direction',
                                          text: `My final thesis direction is settled: I want to research these interaction gestures — pull to refresh, the slot machine pull, "Pictures Under Glass" (Bret Victor), and what real interaction is.

I still want to ask whether this can connect with animals, for example zoo enrichment: keepers design objects that invite animals to pull, push or search for food, so they can keep using their natural behaviors.`,
                                          links: [{ label: 'Bret Victor, "A Brief Rant on the Future of Interaction Design", via Daring Fireball', url: 'https://daringfireball.net/linked/2011/11/08/brief-rant' }],
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 't2-proposal', kind: 'week', label: 'Thesis 2 Proposal',
          date: '12.07', tag: 'Thesis 2 Proposal',
          children: [
            {
              id: 't2-q1', kind: 'step', label: 'Q1 · Research Topic',
              text: `The larger area I'm interested in is how actions migrate in interaction design: how gestures we already know from the physical world, like pulling, swiping, and hovering, ended up on screens as everyday user gestures, and how we've adapted to using them there.

The part I want to dig into is what happens if that same kind of migration is based on animals instead: their senses, their movements, and the way they respond to physical objects. What new directions could interaction take from there? And how could those interactions be built with real objects that give real, physical feedback?`,
            },
            {
              id: 't2-q2', kind: 'step', label: 'Q2 · Subtopics',
              children: [
                { id: 't2-q2-1', kind: 'step', icon: 'list', label: 'Human Gesture Migration',
                  sections: [{ title: 'Human gesture migration', items: [
                    'Where gestures come from: what real-world action each one (pull, swipe, hover, scroll…) originally came from',
                    'Skeuomorphism: we have "desktop" and "folder" as design language because real desks and real folders existed first',
                    'How we adapt to these gestures on screen',
                    'Design intent: who came up with them, and whether they were made for convenience, to be addictive, or to work with algorithms',
                  ] }] },
                { id: 't2-q2-2', kind: 'step', icon: 'list', label: 'Body and Perception',
                  sections: [{ title: 'Body and perception (Umwelt: how other species perceive the world beyond the human point of view)', items: [
                    'Starting from my pigeon book: humans and pigeons have different body sizes, so they use the same object differently in terms of height, scale, and other physical factors',
                    'Different senses',
                    'How different bodies respond to the same physical object',
                  ] }] },
                { id: 't2-q2-3', kind: 'step', icon: 'list', label: 'Habit and Learning',
                  sections: [{ title: 'Habit and learning', items: [
                    'Unconscious behavior, perception, reactions, and reflexes',
                    'Active learning vs. passive learning (depending on how an object gets remembered)',
                  ] }] },
                { id: 't2-q2-4', kind: 'step', icon: 'list', label: 'Animal Interaction Languages',
                  sections: [{ title: 'Animal interaction languages', items: [
                    'Existing pet interactions: videos made for parrots and cats, buttons for dogs to press',
                    'Stepping outside the human perspective: should a dog even have the concept of a "button"?',
                    'Only choosing species I can actually test with (for example, not crows)',
                  ] }] },
                { id: 't2-q2-5', kind: 'step', icon: 'list', label: 'Everyday Interaction',
                  sections: [{ title: 'Everyday interaction', items: [
                    'My connection to daily life: things like climbing stairs or pushing a door',
                  ] }] },
                { id: 't2-q2-6', kind: 'step', icon: 'list', label: 'Materials and Form',
                  sections: [{ title: 'Materials and form', items: [
                    'Add-on devices that use what people already have (computers, phones)',
                    'Cheap, easy-to-find materials (cardboard, plastic, maybe eco-friendly materials), without ruling out Arduino',
                    'Phone sensors (like the gyroscope): building extensions on top of devices we already own instead of introducing entirely new concepts (inspired by Nintendo Labo)',
                  ] }] },
              ],
            },
            {
              id: 't2-q3', kind: 'step', icon: 'list', label: 'Q3 · Questions',
              sections: [{ title: 'Questions', items: [
                'If we step outside the human perspective: buttons exist because humans have the idea of pressing a button. If we looked at how animals interact with machines from their own point of view, maybe they shouldn\'t have buttons at all. Maybe they\'d have an interaction language that fits their body size and movements better. What would that be?',
                '"Interface" usually means the interaction between a person and a tool. If we defined interaction from the animal\'s side, on equal terms, what insight could we bring back to the human side?',
                'What is the real logic behind the screen interactions we use today? We have desktop and folder designs because real desktops and real folders existed. In the same way, maybe swiping down could be moved into the computer environment and actually work there because swiping down already existed as a physical action.',
                'Who came up with the interaction languages that are popular today? What were they trying to do: make things more convenient, make them addictive, or tie them to algorithms? What role have they played historically? And how do interaction designers judge them?',
                'This can also get really specific: How far should you have to swipe? What\'s a comfortable range of motion for the human hand? How does that differ from person to person?',
                'What I hope to learn and get from the audience: a joyful interaction experience; using cheap, easy-to-find materials; building extensions on top of devices people already have, so users can use their imagination and come back with more interesting responses to the topic.',
              ] }],
            },
            {
              id: 't2-q4', kind: 'step', icon: 'image', label: 'Q4 · Context and References',
              entries: [
                { img: ['t2-refs/1-norman'], source: 'Don Norman, "Signifiers, Not Affordances" (2008)', url: 'https://jnd.org/signifiers-not-affordances/',
                  text: `Norman writes about how people unconsciously read and make sense of the world around them. It's about interaction, but mostly physical interaction, and I find it really interesting that these ideas were already being discussed before screens. I'm using it as one of the anchors for my research.`,
                  more: { label: 'Image', notes: [{ text: 'jnd.org, Signifiers, not affordances (screenshot)', url: 'https://jnd.org/signifiers-not-affordances/' }] } },
                { img: ['t2-refs/2-fukasawa'], source: 'Naoto Fukasawa, Wall-Mounted CD Player for MUJI (1999)', url: 'https://www.moma.org/collection/works/94351',
                  text: `You turn the CD player on by pulling a cord. Fukasawa takes a gesture people already have a habit of doing and uses it in a different product. It's a physical response to gesture migration from outside the interaction design field, and I think that kind of response could even work as an exploration of new interaction forms. I want my project to reach that level: taking habitual actions people barely notice and turning them into a new interaction language, which in a way challenges what kinds of interaction could exist beyond today's screen interfaces. I might run some experiments or make responses to this in my project.`,
                  more: { label: 'Image', notes: [{ text: 'Victoria and Albert Museum, CD player, Naoto Fukasawa', url: 'https://collections.vam.ac.uk/item/O1227135/cd-player-fukasawa-naoto/' }] } },
                { img: ['t2-refs/3-drip-music'], source: 'George Brecht, Drip Music (1959), and Fluxus event scores', url: 'https://www.getty.edu/publications/scores/object-index/346/',
                  text: `Brecht turned dripping water into an instrument, and event scores gave people prompts to go and do something. I'm interested in this as a research method and in how much the audience participates, and I want to respond to it in my own work. Once a piece like this exists, it makes people start reflecting on similar things in their own lives. If I move animal interaction into interfaces, even though the two things seem unrelated, it might make people connect it back to their own lives too.`,
                  more: { label: 'Image', notes: [{ text: 'Getty Research Institute, The Scores Project, Drip Music (Drip Event)', url: 'https://www.getty.edu/publications/scores/object-index/346/' }] } },
                { img: ['t2-refs/4-parrot'], source: 'Kleinberger et al., parrot touchscreen study (CHI 2024), and other animal-computer interaction research', url: 'https://news.northeastern.edu/2024/03/20/parrots-playing-tablet-games',
                  text: `This study stands for a whole set of experiments, like dogs using buttons, where animals use human screens and researchers watch how they interact and how the screen interface could be improved. In this one, pet parrots played a simple tablet game, mostly tapping with their tongues, and the team tested whether Fitts' Law, a formula for human pointing, applies to parrots. I can use this kind of research as a foundation for my experiments. But the direction I want to explore starts from the animal's point of view instead. For example, parrots are good at gripping things tightly with their feet, so one possible interaction could connect sensors to their grip. (This is still a very rough idea.)`,
                  more: { label: 'Image', notes: [{ text: 'Northeastern Global News, Parrot_1400.jpg', url: 'https://news.northeastern.edu/wp-content/uploads/2024/03/Parrot_1400.jpg' }] } },
                { img: ['t2-refs/5-labo'], source: 'Nintendo Labo', url: 'https://www.nintendo.com/au/news-and-articles/nintendo-labo-developer-interview-part-2-prototyping-and-development/',
                  text: `I want to fully reference this form: cheap materials plus an existing device, turned into a new possibility. It opens up a possibility for the audience, and at the same time gives them the chance to respond and make their own new possibilities. It's also really lively and fun.`,
                  more: { label: 'Image', notes: [{ text: 'Wikimedia Commons, Nintendo Labo construction.jpeg (CC0)', url: 'https://commons.wikimedia.org/wiki/File:Nintendo_Labo_construction.jpeg' }] } },
                { img: ['t2-refs/6-victor'], source: 'Bret Victor, "A Brief Rant on the Future of Interaction Design" (2011)', url: 'https://worrydream.com/ABriefRantOnTheFutureOfInteractionDesign/',
                  text: `Victor calls touchscreen interaction "Pictures Under Glass." Its basic gesture is just sliding a finger across a flat surface, which gives up all the tactile richness of using our hands; he calls it "an interaction paradigm of permanent numbness." He sees it as a transitional technology and asks us to start using our hands again. I'm using this as a stand-in for other interesting interaction concepts and things designers have said, like Tristan Harris comparing pulling to refresh your email to playing a slot machine. Borrowing other people's thinking helps me understand the interaction forms we have now, and where there might be room to break through.`,
                  more: { label: 'Image', notes: [{ text: 'worrydream.com, Hands.jpg', url: 'https://worrydream.com/ABriefRantOnTheFutureOfInteractionDesign/Images/Hands.jpg' }] } },
              ],
            },
            {
              id: 't2-q5', kind: 'step', label: 'Q5 · What Prototypes 1 and 2 Helped Me Discover',
              children: [
                { id: 't2-q5-p1', kind: 'step', label: 'Prototype 1',
                  blocks: [
                    { title: 'What I discovered', text: `One moment from the critique really stuck with me. I was asked why people interacting with a screen could stand for people interacting with nature, or with pigeons. That was part of where I went wrong: the form didn't really follow my intention. But it also kept me thinking: why can't it stand for that kind of interaction? What I want to extend is an exploration of interfaces that go beyond ordinary interaction, whether through hand gestures or lifting your head, so that people respond with their whole body. I also keep asking myself why something like this should exist, and what it can and can't stand for.` },
                    { title: 'What I want to carry forward', text: `I want my final work to still show multiple perspectives, and the interaction languages that grow out of them.` },
                    { title: "What I'm unsure about", text: `I don't really like Prototype 2. It felt too artsy. I want my design to be more functional, so I want to boldly explore a real possibility, whether it fails or not, and make something users can actually use. Since I haven't made it yet, I don't know whether these new forms of interaction will actually work, for animals or for people, or whether this kind of exploration is valuable.` },
                  ] },
                { id: 't2-q5-p2', kind: 'step', label: 'Prototype 2',
                  blocks: [
                    { title: 'What I discovered', text: `I think it was a really successful experiment. I used a paper-based form of interaction to tell a story I wanted to tell, and I think it told that story well, which made me really happy. But it also showed me that I didn't really put my own position into the project.` },
                    { title: 'What I want to carry forward', text: `I want to keep this form: using something made of paper to stand for a kind of digital interaction, and exploring what paper-based interaction can do.` },
                    { title: "What I'm unsure about", text: `I don't want it to end up feeling like I'm just organizing research. So if I keep going this way, I want to think about what interaction design could look like in the future, which means adding a layer of my own point of view. Right now that point of view is the animal Umwelt direction, but I'm worried that adding it might make things messy. My earlier research direction had really solid research behind it, but if I try to make something nobody has done before, I could easily end up being led by my own assumptions. Still, I think it's worth exploring.` },
                  ] },
              ],
            },
            {
              id: 't2-q6', kind: 'step', label: 'Q6 · Why Me',
              text: `This project has three keywords: interface, simple everyday actions (closer to reactions than to conscious thinking), and multiple species.`,
              blocks: [
                { title: 'Everyday actions', text: `I'm someone who really likes finding inspiration in daily life. A lot of my designs start from things I've noticed around me.` },
                { title: 'Multiple species', text: `I really love pigeons, and animals in general. This part means a lot to me.` },
                { title: 'Interaction', text: `I want to become an interaction designer; that's the path I want to take. I want to use interaction to get people to engage actively and push toward a conclusion together. Interaction design cares a lot about people's input, whether that's choosing to interact at all or the content users put in, and the final form keeps changing based on it. I find that constant change really interesting. The result isn't something you can predict ahead of time, and it isn't me just broadcasting something one-way. It's more like inviting users to talk about the same topic with me. It's also really functional. So I hope my thesis can point toward a real direction. I don't mean that in a self-satisfied way; I just hope it has some actual value in the real world.` },
                { title: 'How I work', text: `Starting from my feather project, I've been exploring paper-based interaction. At the Offset Book Fair I learned that, compared to heavy, dense book design, people seem to like paper pieces with little mechanisms and little challenges much more. I think interacting through paper is a form of interaction in itself, and really worth exploring. It's a bit of a shame I didn't realize this in my earlier years. So I hope my final project can combine this kind of paper interaction with screen interaction, so that both produce results through interaction, instead of one being a physical book and the other a screen. Whether it's physical or digital, I want it to do everything it can to respond to, encourage, and meet what users expect.` },
                { title: 'Games', text: `I love playing games, like on the Nintendo Switch. I really value how much people want things to be fun, and I hope to bring that spirit into my thesis.` },
              ],
            },
            {
              id: 't2-q7', kind: 'step', label: 'Q7 · What I Can Reach',
              blocks: [
                { title: 'Zoos', text: `I really want to look into enrichment at zoos. I'm not sure yet if it will directly shape my project, but I go to different zoos in New York several times a year, so next time I'll pay attention to this, along with things like animals' body sizes.` },
                { title: "Friends' pets", text: `A lot of my friends have dogs, parrots, and cats. If I go in the animal direction, they can give me real users to test with.` },
                { title: 'Interaction faculty at my school', text: `We have a lot of great interaction professors, and their classes have given me insights from many different directions: Juliet on microwave interaction; Eric on skeuomorphic interaction design; and Casper on non-places, like airports and gas stations, and the repetitive template landing pages that tech companies use more and more. These keep shaping how I understand interaction.` },
                { title: 'Harpreet Sareen', text: `He's an Associate Professor of Interaction and Media Design at Parsons and worked on TamagoPhone (ACI 2022), an animal-computer interaction project with Rébecca Kleinberger, the same researcher behind the parrot study in my references. He's someone at my own school I could reach out to.` },
                { title: 'Talks', text: `There are a lot of related talks and lectures in New York that I can go to.` },
                { title: 'Archives and libraries', text: `This direction is fairly new, but for the history of how actions have migrated and changed, I can draw on research in psychology and movement studies, as well as historical design inventions. New York has a lot of archives, and The New School library is also available to me.` },
              ],
              links: [
                { label: 'Harpreet Sareen · The New School', url: 'https://www.newschool.edu/parsons/faculty/harpreet-sareen' },
                { label: 'TamagoPhone (ACI 2022)', url: 'https://hdl.handle.net/1721.1/150346' },
              ],
            },
            {
              id: 't2-q8', kind: 'step', label: 'Q8 · Communication Design as a Lens',
              text: `Even though I hope this object can actually be used with animals, so that people can attach it and really interact with the animals they live with, the people coming to see the exhibition are humans, not animals. So communication design plays two roles in this project.

The first is translation, which is exactly what my paper phone did. For people who come to see the project to walk away with fresh insights, those insights have to come through visual presentation and visual guidance. I'll use traditional graphic design and layout to explain my ideas clearly, while bringing in what I know about interaction design.

The second is that the process of translating is research in itself. To lay out the seven layers of my paper phone, I first had to figure out where each gesture came from: what came right before pull-to-refresh, and what came before that. The window shade, the fire alarm pull lever, the medieval scroll — I only found those while I was laying the piece out. In the same way, designing interaction cues for an unfamiliar body will force me to understand that body first. So I'm not finishing the research and then wrapping it in design; I'm researching by making.

Branding or motion graphics feel more like add-ons than the main part. If I do make motion graphics, ideally they'd be part of the work itself and also help promote it. What can really test my topic is building extensions on top of my phone.

Overall, this isn't a project that relies purely on visual direction or visual experiments. It's closer to a functional design language, and the design is there to explain my concept clearly.`,
            },
            {
              id: 't2-q9', kind: 'step', label: 'Q9 · Two Ways Prototype 2 Could Develop',
              children: [
                { id: 't2-q9-d1', kind: 'step', label: 'Direction 1',
                  text: `Following a suggestion I got from Pascal, I could make many more pieces like this and explore how gestures have changed over time in interaction design. This would give me some pretty clear insights. For example: why did we choose these particular gestures in the first place? Why did these gestures win out over others? I could look at that from the angle of capital, human psychology, or how people adapt, and I think a lot of interesting directions would come out of it.` },
                { id: 't2-q9-d2', kind: 'step', label: 'Direction 2',
                  text: `Prototype 2 used a really cheap material, paper, to create a machine-like form of interaction. I really want to keep exploring that: using paper mechanisms, watching how people respond when they pull or move them, and studying how people see these objects. I think this connects to curiosity, that feeling of "I want to try it, I want to pull it, I want to make it move."` },
              ],
            },
            {
              id: 't2-q10', kind: 'step', label: 'Q10 · Audience',
              text: `My audience is pretty broad. Anyone who wants to play and interact is invited. The clearest picture I have is a family at a science museum: parents bringing their kid, and their dog, who might even be there that day. I'll also focus on people who have cats, dogs, parrots, or other birds at home. They might benefit from it directly, because in a way this is also a kind of product design. Other people can still take something away from it too. It'll be presented in a bright, colorful way, so it can bring a little bit of relief to people's busy lives.`,
            },
            {
              id: 't2-q11', kind: 'step', label: 'Q11 · Impact',
              text: `It's not meant to be a heavy realization. I really want the whole project to feel like playing with Nintendo Labo: something joyful that offers people a "what if" perspective.`,
              blocks: [
                { title: 'First', text: `When people see my project, I hope they realize that the gestures we use — refreshing a webpage, and even interacting with LLMs now, whether by typing or speaking — were already being used long before. Refreshing, swiping, hovering: they all come from somewhere. I want to bring that whole story to people. I think for most people, interacting with a screen doesn't feel like something worth thinking about (and I don't think that's just my ego talking). It's basically interacting with a sheet of glass. Screens give us a huge amount of freedom, almost like magic, but physically they let us do very little. The magic happens behind glass, and the glass itself never changes shape. So I want to show people that the decisions behind this unchanging thing actually came from our interactions with real objects, and that this could even lead us to imagine what we might see once we move beyond this kind of technology.` },
                { title: 'Second', text: `I hope people realize that everything we have now is designed around humans. If we design for animals, we can't just copy human dimensions. Through my project, people can clearly feel that we can't simply copy human things, and we can't simply copy animal things either. If we really understand why a screen is a screen and why a computer looks the way it does, we find a whole logic and story behind it. So maybe that's how we could design interactions for animals too.` },
                { title: 'The most direct benefit', text: `I hope I can use cheap materials, eco-friendly materials, or even reused materials, together with technology we already have, like the gyroscope, to create new opportunities for interaction. I'm not trying to build a new program, just make use of what's already there. These could be new ways for pet owners and their pets to interact, or something just for the pets or other animals. I think that alone is already the impact of this work. At the same time, it invites people to think from the perspective of different species, and to see humans' place in the world, and our ecological niche, on more equal terms.` },
              ],
            },
            {
              id: 't2-q12', kind: 'step', label: 'Q12 · How the Work Circulates',
              blocks: [
                { title: 'Where', text: `In a way this is a product design exploration. I'd love for it to show up in places like the hands-on science museums in Japan where you can touch and try everything, a children's science museum, or a zoo: educational institutions people already trust. I hope it can bring those places a new perspective and more fun forms of interaction.` },
                { title: 'What it looks like', text: `Some places have a table where kids can smell different scents. In the same way, a science museum or children's science museum could have a table with little pull-out mechanisms to play with, plus some cardboard pieces, which are also part of my interaction design. If people want, they can take one home, connect it to their phone or computer, and it turns into something like a little robot, a new form of interaction. That's also my concept: using really simple things, plus the capabilities phones already have, to make a small object people can use in their everyday lives.` },
                { title: 'How people find it', text: `People would come across it while they're out learning about science without any specific goal, the way you'd stumble onto a fun little station. If I made a user profile, the first one I'd picture is a family: parents bringing their kid, and their dog, who might even be there that day. The kid and parents finish building the device together. It's a really family-friendly project.` },
              ],
            },
            {
              id: 't2-q13', kind: 'step', label: 'Q13 · My Position as a Designer',
              text: `My position is this: we humans got to the interaction forms we have today because of the experience we built up interacting with physical objects. We turned that experience into a language, and that language shaped the way we interact now. If we extend that forward into the future, I believe we can do much more than the screen.

The way interaction works now is also because humans are the ones standing in this position. But if we think about how animals interact with equipment, machines, and tools, and answer the question of what an interface is from their point of view, we could see a much richer, more colorful range of final forms. I want to open up that kind of direction for people, and show that future interaction can be built much more on imagination.

I think we're in exactly that moment right now. We're moving away from the screen, toward VR, toward the future, and I think everything about interaction might get redefined. In this moment, I want to remind people that we're not the only ones who exist in this world; there are animals and other living things too. So through this project, I want people to really think about what interaction is, and to explore our future in a positive, optimistic, joyful way: a future that doesn't only include humans.`,
            },
            {
              id: 't2-q14', kind: 'step', label: 'Q14 · One Small Thing to Test',
              text: `I want to look into the phone's gyroscope and the other sensors and ports I could use. Nintendo Switch, for example, uses sensors built into its controllers to recognize what you're doing when you attach something to it. I want to see what phones, computers, and other products I already have on hand can do in this direction. I also want to check whether anyone has already made a similar product.`,
              children: [
                { id: 't2-q14-labo', kind: 'step', label: 'Nintendo Labo',
                  text: `The right Joy-Con has an IR Motion Camera. Strips of reflective tape on the cardboard (for example, behind each piano key) move when you press, and the camera reads that movement. The Joy-Cons also have gyroscopes and accelerometers for motion, and HD Rumble that can make a cardboard car move. The cardboard itself only carries the reflective stickers.`,
                  links: [
                    { label: 'TechCrunch', url: 'https://techcrunch.com/2018/02/01/i-spent-the-morning-playing-with-the-nintendo-labo' },
                    { label: 'Interesting Engineering', url: 'https://interestingengineering.com/innovation/nintendos-new-labo-lets-you-build-cardboard-toys-for-the-switch' },
                    { label: 'Nintendo developer interview', url: 'https://www.nintendo.com/au/news-and-articles/nintendo-labo-developer-interview-part-2-prototyping-and-development/' },
                  ] },
                { id: 't2-q14-cardboard', kind: 'step', label: 'Google Cardboard (2014)',
                  text: `A fold-out cardboard viewer you slide a phone into. It uses the phone's own sensors to track head movement, so cheap material plus a device people already own becomes a VR headset.`,
                  links: [
                    { label: 'Google Developers', url: 'https://developers.google.com/vr/discover/cardboard' },
                    { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Google_Cardboard' },
                  ] },
              ],
            },
            {
              id: 't2-q15', kind: 'step', label: 'Q15 · Professional Future',
              text: `This part feels really clear to me. I want to work in design, and I want to become a PM in the future, which I think comes through in my application statements too. So I want to see how people respond to interaction design that keeps changing, and how a design decision ends up shaping their own decisions. In that sense, this project is an experiment for me.

If I go on to study design engineering or interaction design, I also think I need to get my hands on physical things. Once it's made, this project will sit somewhere between product design and graphic or communication design. It gives me a platform to put my own ideas out there.`,
            },
          ],
        },
        {
          id: 't2-schedule', kind: 'week', label: 'Spring 2027 Schedule',
          date: '12.07', tag: 'Thesis 2 Proposal', icon: 'list',
          text: `The first thing I'll do in January is a cardboard + phone test of what the built-in sensors can detect through paper. This is a first draft and will change as the work develops.`,
          table: {
            head: ['When', 'Course session', 'Phase', 'My plan'],
            rows: [
              ['Dec 12 – Jan 4', 'Winter break', 'Research', 'Read the TamagoPhone paper; list 10–20 gestures to trace; ask friends with dogs, cats, and parrots if I can visit'],
              ['Week of Jan 5', '—', 'Test', 'First thing: cardboard + phone sensor test — what can the gyroscope, accelerometer, camera, and mic pick up through paper?'],
              ['Jan 12 – 21', '—', 'Research', "Watch and film friends' pets; note each species' body actions; reach out to Harpreet Sareen"],
              ['Jan 22 (Wk 1)', 'Kickoff', 'Share', 'Show the sensor test and pet observations; pick 2–3 species'],
              ['Jan 29 (Wk 2)', 'Iteration', 'Make', 'Expand the gesture history: new paper mechanisms for more gestures'],
              ['Feb 5 (Wk 3)', 'Iteration', 'Make + Test', "First animal interaction prototype (cardboard + phone) for one species; test with a friend's pet"],
              ['Feb 12 (Wk 4)', 'Thesis Exchange', 'Share', 'Share the first tests and collect feedback'],
              ['Feb 19 (Wk 5)', 'Iteration', 'Revise + Test', 'Revise; add a second species; test the human version (people using animal gestures)'],
              ['Feb 26 (Wk 6)', 'Iteration', 'Make + Test', 'Take-home cardboard kit: dielines and printed cues; test with friends and families'],
              ['Mar 5 (Wk 7)', 'Iteration', 'Revise', 'Visual system, the translation layer, and the layout of the science-museum-style table'],
              ['Mar 12 (Wk 8)', 'Final due, dry submission', 'Share', 'Submit the full set'],
              ['Mar 13 – 25', 'Spring break', 'Revise', 'Fix what the dry submission showed; document everything'],
              ['Mar 26 (Wk 9)', 'Final catalog submission', 'Share', 'Photos and writing for the catalog'],
              ['Apr 2 – 9 (Wk 10–11)', 'Presentations', 'Share', 'Present; try one public test in a hands-on setting if possible'],
              ['Apr 16 (Wk 12)', 'Final reviews with guest critics', 'Share', 'Final review'],
              ['Apr 23 (Wk 13)', 'Thesis Fair', 'Share', 'The table: mechanisms to play with, kits to take home'],
              ['Apr 30 – May 7 (Wk 14–15)', 'Professional Practice', 'Share', 'Portfolio pages and documentation'],
            ],
          },
        },
        {
          id: 't1-final', kind: 'week', label: 'See You in Spring',
          date: '12.11', tag: 'Thesis 1 Final',
          children: [
            {
              id: 't1-final-pres', kind: 'step', label: 'Final Presentation',
              embed: 'https://kiara-li.github.io/prototype1/thesis1/#cover',
              links: [{ label: 'Thesis 1 Final Presentation', url: 'https://kiara-li.github.io/prototype1/thesis1/#cover' }],
              children: [
                {
                  id: 't1-final-notes', kind: 'step', icon: 'image', label: 'Notes from Everyone',
                  entries: [
                    { img: ['final-notes/note-1'], about: 'Kiara ♡♡ Seeing the connections your board game created for me was really engaging. I hope you push it further. Also digital → analog omg!!!' },
                    { img: ['final-notes/note-2'], about: 'I really like how diverse your projects are. I feel like you can also incorporate this element into your thesis! Have different kinds of things into 1.' },
                    { img: ['final-notes/note-3'], about: "Really love how consistent your thoughts and workflows during the whole Thesis 1. I really love how you involve so many ways of interactions, website, card games, warning posters and scrolling paper installation, creating something that's playful is really great." },
                    { img: ['final-notes/note-4'], about: 'I really loved all your interactive experiments that conform your work. Look into: A Cyborg Manifesto by Donna Haraway. Explores the relationship between human & tech and human & animal.' },
                    { img: ['final-notes/note-5'], about: 'Seeing a live interaction of people/audience interactions w/ your work in a physical space could also be interesting to see alongside the digital you want to create.' },
                    { img: ['final-notes/note-6'], about: 'I would love to see more variation of pigeon feather you did! If you are planning to continue to work on other animal related, I would love to see more of like feather thing that you did!' },
                    { img: ['final-notes/note-7'], about: 'Kiara — Look into animal communication experiments/technologies (buttons, sounds, physical reactions).' },
                    { img: ['final-notes/note-8'], about: 'Kiara — In January I would try out motion capture? or space projection mapping. Think about common actions through different species.' },
                    { img: ['final-notes/note-9'], about: "I love your phone reload thing it's so cool! I can't wait to see what you do next with animals." },
                    { img: ['final-notes/note-10'], about: 'Kiara — Decide on what the processes that animals do that helps us interact with them (dogs → lick to show love?) like how can you reach them.' },
                    { img: ['final-notes/note-11'], source: 'Nancy', about: `One thing really loved: Book. Typesetting. One thing could be done in Jan. — Focusing down on minimum. The time would be really fast. Personal starts. (Develop your own criteria for design system.) A series of investigation (for thesis either works).` },
                  ],
                },
                {
                  id: 't1-final-mine', kind: 'step', icon: 'list', label: 'My Notes from the Crit',
                  // translated from Kiara's handwritten notes (Chinese + English)
                  images: ['final-notes/my-notes'],
                  sections: [{ title: 'My notes from the crit', items: [
                    'Thesis can actually be a series of things, really. The book as the summary. Maybe don’t leave Prototype 1 behind, put it in.',
                    'Still that question: how to verify it?',
                    'The presentation needs personal attachment!',
                    'It doesn’t have to be one big thing.',
                    'I still need to think about the interaction actions of human interfaces.',
                    'Pull → what does it correspond to for animals?',
                    'But I still want my own approach.',
                    'Animals, non-human: things in this field really need to be thought about.',
                    'Unique approach, stand out.',
                    'What is one thing you want to do 20 times? One aspect, and make that good.',
                    'Don’t stop, keep making without a break. In the end, continuity is also a way?',
                    'You don’t have to provide a solution for that. Pointing at a thing is a designer’s… How do you respond to it?',
                    '“For example monkeys, how do they use pull? Put this in a small device like a box??” I didn’t understand this part, but maybe it’s the same.',
                    'Physical interaction, starting from the animal’s side?',
                    'Pigeon: pull the poster. “Don’t want to be bird?”',
                    'How have animals used interfaces in history? Does it count as altruism?',
                  ] }],
                },
                {
                  id: 't1-final-all', kind: 'step', icon: 'list', label: 'Learning from Everyone’s Crit',
                  title: 'What I can learn from the feedback to everyone',
                  // written by Claude at Kiara's request: feedback given to everyone (and to other projects), turned into general points, no project details
                  sections: [
                    { title: 'Iterate', items: [
                      'After the break, redesign the same spread every day. Aim for around 30 versions.',
                      'Keep the font and the content the same and only change the layout, so each version teaches you something.',
                      'Accessible and minimal does not have to mean boring. Look for constraints inside your own topic that make it exciting and still readable.',
                    ] },
                    { title: 'When it feels flat', items: [
                      'Borrow a metaphor or an analogy from something unrelated.',
                      'Change the place you work in. Your brain works differently in a different context.',
                      'Start from a form or a way of making (by hand, ceramics, anything) and see how your topic fits into it.',
                    ] },
                    { title: 'Position', items: [
                      '“I want to explore…” is a researcher’s position. A position also says why you care about the topic and why the conversation matters.',
                      'Ask yourself: would I still do this work if school didn’t ask for it?',
                    ] },
                    { title: 'Over the break', items: [
                      'Take two weeks off first.',
                      'Then decide the first thing you want to do when you come back.',
                    ] },
                    { title: 'Translation', items: [
                      'Communication design is good at translation: taking an experience that only happens in one room and turning it into something that can travel to people anywhere.',
                      'Think about how the work can go beyond the one object made for thesis: a series, an edition, something that keeps living after.',
                    ] },
                    { title: 'From feedback to other projects', items: [
                      'Make a big, abstract idea felt by starting from something people feel in their daily life, then go up layer by layer to the big idea.',
                      'If one form already started good conversations, ask yourself why you are leaving it before you move on.',
                      'Use the access only you have: a place, people, or material no one else in the room can reach.',
                      'Look at past students’ thesis work as references.',
                    ] },
                    { title: 'Presenting', items: [
                      'If you use a template, change everything that isn’t yours, like wrong titles and dates.',
                      'Don’t put paragraphs on slides that you are going to say out loud anyway.',
                      'Be very precise with language.',
                    ] },
                  ],
                },
              ],
            },
          ],
        },
        {
          // not a class week: things I collected over the winter break
          id: 'winter-break', kind: 'week', label: 'Winter Break',
          date: '12.19', tag: 'Inspiration',
          children: [
            {
              // translated from Kiara's notes (Chinese); titles and makers from the show's project list
              id: 'winter-show', kind: 'step', label: 'ITP/IMA Winter Show',
              title: 'NYU ITP/IMA Winter Show 2026',
              links: [{ label: 'ITP/IMA Winter Show 2026', url: 'https://itp.nyu.edu/shows/winter2026/' }],
              entries: [
                { img: ['winter-show/00-poster'], source: 'Winter Show 2026 poster, NYU ITP/IMA', url: 'https://itp.nyu.edu/shows/winter2026/' },
              ],
              children: [
                {
                  id: 'ws-fate', kind: 'step', icon: 'image', label: 'Fate in Hand',
                  text: `You wear a glove and make hand gestures, like the ones for fortune-telling, and the screen behind you brings up this chart. I think it is roughly about reading your luck.

I'm keeping this one mainly because the technique is interesting. You make an ordinary gesture, something very touchable and real, and the screen behind you changes. It goes from something real to how the information is shown. I think it's an interesting way to interact.`,
                  images: ['winter-show/01-fate-a', 'winter-show/01-fate-b', 'winter-show/01-fate-c'],
                  links: [{ label: 'Fate in Hand, Xiaoyuan Chen', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12672-fate-in-hand' }],
                },
                {
                  id: 'ws-meal', kind: 'step', icon: 'image', label: 'Shared Meal',
                  text: `People draw something, it gets scanned, and then it is projected onto the table. I think it uses Arduino.

The theme is interesting too. It asks people to share a food that is memorable to them. Drawing is a good medium because everyone can join in, and a lot of people really were playing with it, so I think the project works. It puts nice things together: drawing, talking to each other, sharing food. It's a very cute project.

I like the technique: Arduino, a projector, and letting the audience make something on the spot, even with just pen and paper. They could even take something away. It doesn't feel especially hard to make, and it has a lot of potential.`,
                  images: ['winter-show/02-meal'],
                  links: [{ label: 'Shared Meal, Cola Shi', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12789-shared-meal' }],
                },
                {
                  id: 'ws-shark', kind: 'step', icon: 'image', label: 'Flying Shark',
                  text: `It's basically a balloon, probably connected to an Arduino board. People can control the shark and it goes all over the venue.

I think it's a very humorous way to do a project. In a show it really catches your eye. It made me think of those Hollywood killer shark movies, even though that isn't its theme. And it can fly right over the visitors' heads. This kind of form would be fun to explore.`,
                  images: ['winter-show/03-shark-a', 'winter-show/03-shark-b'],
                  links: [{ label: 'Flying Shark, Yulan Shen', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12750-flying-shark' }],
                },
                {
                  id: 'ws-lux', kind: 'step', icon: 'image', label: 'LUX-13',
                  text: `Of everything I saw at this show, this was the most functional. Wherever the light hits, it makes a sound, and the sounds are different, so you can use light to DJ.

It combines the maker's own passion for music with a really good use of light. I don't see light and music together very often in creative work. The materials are cheap and light and easy to carry, so you could put it on your back, go anywhere and perform.

This may not even be the final form of the idea. If you keep pushing it, I think there would be a lot of interesting ideas. Technically it looks complicated, but it uses something that receives light, which reminded me of the Raspberry Pi elective I took. We touched on this a little.`,
                  images: ['winter-show/04-lux'],
                  links: [{ label: 'LUX-13, Oliver Huang and Emmanuel Marquet Melis', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12753-lux-13' }],
                },
                {
                  id: 'ws-music', kind: 'step', icon: 'image', label: 'Music = Dance = Music',
                  text: `It's a little rough, but I really like the concept. It might be the closest one to the direction I'm exploring now.

It uses the gyroscope in the Nintendo Switch controller. You wave it up and down to control the light and make visual effects. It's quite simple. But they had a DJ playing music there, and a lot of people together made this strange dance, so it's called Music = Dance = Music.

The device and the theme they want to express are not that easy to get. But I like how it can bring up the mood of the whole room, and how it takes a technology that already exists and builds on it.`,
                  images: ['winter-show/05-music-dance'],
                },
                {
                  id: 'ws-birdcall', kind: 'step', icon: 'image', label: 'BirdCall',
                  text: `You get a phone call, and the call is from a bird somewhere in the world at that moment. Then it prints a piece of paper that tells you which bird called you.

The way it's made is a bit rough, but I really like the theme. When I was there, the printer kept spitting out paper, which doesn't really fit an environmental point of view. There may be a better way to show the theme. But I love birdwatching, so getting a call from a bird is fun to me.

It borrows an old telephone. We can also use something that really exists in life, or an old object, and make it part of the interaction in a work, even if it never had that function before.`,
                  images: ['winter-show/06-birdcall'],
                  links: [{ label: 'BirdCall: It’s Always Dawning Somewhere, Sofia Bernasconi Le Roy', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12604-birdcall' }],
                },
                {
                  id: 'ws-eyedropper', kind: 'step', icon: 'image', label: 'Eyedropper Tool',
                  text: `It touches a real object and picks up its color, like the eyedropper tool, and then you can paint with it straight onto the canvas.

I think this concept is quite powerful and could do more. The way it is now is already good, and cute. Technically it probably isn't that hard. Later I also saw people do this with the camera built into a computer, to check colors. I think more and more people will do this kind of thing. Maybe I can do a similar small experiment.`,
                  images: ['winter-show/07-eyedropper'],
                  links: [{ label: 'Eyedropper Tool, Madeleine Andersen', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12685-eyedropper-tool' }],
                },
                {
                  id: 'ws-nature', kind: 'step', icon: 'image', label: 'Human Nature',
                  text: `This one doesn't rely on an external device. It's about the same as the pigeon website I made before: p5.js and hand gestures. You use them to grow a farm.

I think choosing farming for the game has potential. If Stardew Valley made a VR version, a lot of people would probably play it.`,
                  images: ['winter-show/08-human-nature'],
                  links: [{ label: 'Human Nature, Samuel Oge', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12809-human-nature' }],
                },
                {
                  id: 'ws-draw', kind: 'step', icon: 'image', label: 'Draw (Literally) Anything',
                  text: `It won the MoMA x Anthropic competition. It's purely software, and it's really fun. It's a game where kids draw whatever they want and use their imagination to solve problems. The style fits the reason it was designed.

I drew an elephant, a cat and so on, and it really recognized them. I was surprised by how open it is. It really can encourage kids to use their odd ideas to solve problems. I think it's a very mature project.`,
                  images: ['winter-show/09-draw-a', 'winter-show/09-draw-b', 'winter-show/09-draw-c'],
                  links: [{ label: 'Draw (Literally) Anything, Kiha Ahn', url: 'https://drawliterallyanything.com' }],
                },
                {
                  id: 'ws-endless', kind: 'step', icon: 'image', label: 'My Endless New York',
                  text: `It's a bit like an illustration project. First you pick a few cards. Then you use a flashlight to search a dark map for the characters you just picked.

I think it combines real life and the game really well. It's a good way to guide people in.`,
                  images: ['winter-show/10-endless-ny'],
                  links: [{ label: 'My Endless New York, Riya Lalchandani', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12749-my-endless-new-york' }],
                },
                {
                  id: 'ws-wrong', kind: 'step', icon: 'image', label: 'Wrong Number',
                  text: `This one isn't really about the project. It's more of a general thing I noticed about curating.

When I was there, a kid was having a great time with it. It may not be what they intended, but the table is very low, exactly the height of a child, so the kid could really touch it. The dad was kneeling on the carpet, and the kid was excited, playing with the phone. I don't think it was made for children.

The other works were on tall tables. We might not notice, but for kids at a show like this, especially if you do one in a museum, you have to think about their height. Can your audience physically reach it?`,
                  images: ['winter-show/11-wrong-number'],
                  links: [{ label: 'Wrong Number, Chenyue Zhuang and Serena Liu', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12720-wrong-number' }],
                },
                {
                  id: 'ws-maestro', kind: 'step', icon: 'image', label: 'Maestro of New York',
                  text: `My biggest thought after seeing this is that I could also do some laser cutting, something with wood, because it looks really beautiful. If I engrave graphic design on wood and then piece it together and glue it, it would probably look very clean.

It's like being a conductor. You wave the baton and the city slowly lights up. The concept is quite simple, but the effect is really great. It feels like a fairy tale, and the audience gets to really experience it.`,
                  images: ['winter-show/12-maestro'],
                  links: [{ label: 'Maestro of New York, Doha Lee', url: 'https://itp.nyu.edu/shows/winter2026/projects/#12705-maestro-of-new-york' }],
                },
              ],
            },
          ],
        },
      ],
    },
  };
})();
