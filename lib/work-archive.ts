import { projects } from './projects';

export type Collection = 'Professional' | 'Academic' | 'Independent';
export const collections: Collection[] = ['Professional', 'Academic', 'Independent'];

type SourceLink = { label: string; url: string };
type RecordLink = SourceLink & {
  id: string; title: string; date: string; sortDate: string; types: string[]; detail: string;
  additionalSources?: SourceLink[];
};
type Study = {
  slug: string; title: string; collection: Collection; place: string; period: string; practice: string;
  role: string; image: string; caption: string; tags: string[]; overview: string; contribution: string;
  subtitle: string;
  video?: string;
  animationId?: string;
  openingView?: { image: string; caption: string };
  galleryLayout?: 'thermal' | 'pair' | 'exhibition' | 'garden';
  closingView?: { image: string; caption: string };
  gallerySource?: { url: string; label: string };
  fullImage?: { src: string; width: number; height: number };
  gallery?: { image: string; width: number; height: number; title?: string; caption: string; hideCaption?: boolean }[];
  boards?: { image: string; caption: string }[];
  records: RecordLink[]; extra?: { image: string; caption: string };
};
const asset = (name: string) => '/images/archive/' + name + '.webp';
export const studies: Study[] = [
  {
    slug:'aquarden', title:'Aquarden', subtitle:'Thermal park expansion', collection:'Professional',
    place:'Valpolicella, Italy', period:'2026', practice:'BIG', role:'Landscape design lead',
    image:asset('aquarden-aerial'), caption:'Aerial view of the proposed thermal baths expansion.',
    tags:['Hospitality','Thermal baths','Water','Masterplanning','Competition','Aquardens Terme'],
    overview:'The expansion of Aquardens thermal park near Verona brings new hospitality and wellness buildings together beneath a continuous canopy. Themed pools, gardens and shaded paths give each part of the park its own bathing experience. The masterplan works with changes in level to keep routes accessible as the park grows in phases.',
    contribution:'I led the landscape zoning and spatial framework, shaping how guests move between pools. The bends of the Adige River informed the hotel pool, while vineyard terraces inspired the event pool. I developed the grading and accessible routes and produced CGI views to communicate the design.', records:[],
    galleryLayout:'thermal',
    gallery:[
      {image:asset('aquarden-plan-revised'),width:4000,height:2829,caption:'Aquardens thermal park expansion, BIG. Photorealistic masterplan drawn and rendered by Yizhan (Eden) Zhang.'},
      {image:asset('aquarden-river'),width:2000,height:2000,caption:'The river-inspired pool beside the hotel.'},
      {image:asset('aquarden-terraces'),width:2000,height:1116,caption:'Wine tasting beside the terraced event pool.'},
      {image:asset('aquarden-terracotta'),width:2100,height:1156,caption:'The terracotta canopy curves around the pools and gardens.'}
    ]
  },
  {
    slug: 'fast-and-furious', title: 'Fast and Furious', subtitle:'Drifting Dragon Boat Flume Landscape Design', collection: 'Academic',
    place: 'Diejiao, Foshan, China', period: '2021', practice: 'IFLA Europe student competition',
    role: 'Team lead',
    image: '/images/archive/dragon-original.webp',
    gallery:[{image:asset('dragon-competition-trimmed'),width:2856,height:1981,caption:'Full IFLA Europe competition board. Open the drawing to explore the racecourse and spectator routes.'}],
    caption: 'Dongsheng racecourse, Diejiao. The plan follows the boats around the bend and shows where spectators can walk, cross the water and watch from the banks.',
    tags: ['Dragon boat', 'Drifting Dragon Boat Flume Landscape Design', 'Waterways', 'Spectator safety', 'Competition', 'IFLA Europe'],
    overview: 'In Diejiao, crews of 50 steer 25-metre dragon boats around bends in waterways averaging just six metres wide. Drawing on the rules of motor drifting, we mapped the racing line through S-, C- and L-shaped turns. Spectators gather close to the banks to see the boats drift, leaving little room for people to pass. Our proposal reorganised routes and viewing areas around the turns.',
    contribution: 'I led the team behind Drifting Dragon Boat Flume Landscape Design. We studied where people gather to watch a race and designed safer ways to reach and move between viewing areas along the course.',
    records: [{id:'ifla',sortDate:'2021-10',types:['International award'],title:'IFLA Europe · Special mention, Category A',date:'October 2021',label:'View the IFLA Europe competition entry',url:'https://ifla.webnology.be/index.php/youth/entry/fast-and-furiousaa-drifting-dragon-boat-flume-landscape-design-60ce03f5083a99.71966852',detail:'The team received a special mention for graphics in the IFLA Europe Student and Young Professionals Competition.'}]
  },
  {
    slug: 'sanya-dadonghai', title: 'Sanya Dadonghai Urban Renewal', subtitle:'Coastal public realm masterplan', collection: 'Professional',
    place: 'Sanya, China', period: '2026', practice: 'BIG · competition consortium',
    role: 'Principal landscape designer, pre-qualification team', image: asset('sanya-aerial'),
    caption: 'Aerial view of the proposed waterfront at Dadonghai Bay.',
    gallery: [
      {image:asset('sanya-plan'),width:2100,height:1451, caption:'Competition masterplan for Sanya Dadonghai. BIG-led consortium, 2026. Photorealistic masterplan drawn and rendered by Yizhan (Eden) Zhang.'},
      {image:asset('sanya-retail-courtyard'),width:2100,height:1181, hideCaption:true, caption:'The retail village opens onto a planted courtyard with water jets and shaded seating.'},
      {image:asset('sanya-view'),width:2100,height:1181, hideCaption:true, caption:'A view corridor opens from the shaded courtyards towards the sea.'},
      {image:asset('sanya-promenade'),width:2100,height:1172, hideCaption:true, caption:'Planted terraces along the beachfront promenade. Visualisation by Yizhan (Eden) Zhang.'},
      {image:asset('sanya-sports-boulevard'),width:2100,height:1181, hideCaption:true, caption:'A palm-lined boulevard connects the sports district to the beach.'}
    ],
    closingView:{image:asset('sanya-sea-panorama'),caption:'Dadonghai Bay seen from the sea at night. Visualisation by Yizhan (Eden) Zhang.'},
    tags: ['Coastal landscape', 'Competition', 'Masterplanning', 'Waterfront'],
    overview: 'A 2.9 km promenade links the city, mountains and beach along Dadonghai Bay. The proposal connects neighbourhood routes to parks and cultural destinations across a 126.8-hectare coastal district. Shaded courtyards frame views of the sea as visitors approach the shore. Along the beach, planted terraces give people places to pause beside the promenade.',
    contribution: 'I was one of two principal designers throughout the two-stage competition, including pre-qualification. I developed the landscape concept and drawings, coordinated the handover from Copenhagen to London, and worked with Shanghai and our local partner on the final submission.',
    records: [{id:'sanya',sortDate:'2026-06',types:['International award'],title:'Dadonghai competition · Excellence Award',date:'June 2026',label:'Pre-qualification announcement',url:'https://www.archiposition.com/items/f604b8e9c4',detail:'The June certificate records an Excellence Award for the consortium led by BIG. The March announcement documents the earlier shortlist of five teams.'}]
  },
  {
    slug:'athuraya-city',title:'A’Thuraya City', subtitle:'Bausher Heights landscape masterplan',collection:'Professional',place:'Muscat, Oman',period:'2024–2026',practice:'BIG',role:'Landscape design lead',
    image:asset('athuraya-plateau'),caption:'Aerial view of A’Thuraya City on the plateaus of Bausher Heights. Masterplan by BIG.',
    galleryLayout:'pair',
    gallery:[
      {image:asset('athuraya-courtyard'),width:1920,height:1080,caption:'Stepped seating and trees surround a water feature in a neighbourhood courtyard.'},
      {image:asset('athuraya-arcade'),width:1919,height:1080,caption:'Shaded arcades open onto a pedestrian square planted with palms.'}
    ],
    tags:['Masterplanning','Terrain','Public realm','Circulation','MIPIM'],
    overview:'At Bausher Heights in Muscat, a series of plateaus and cliffs sets the levels for new neighbourhoods. Streets follow the slopes, while pedestrian routes link shaded courtyards, planted squares and arcades. Changes in elevation shape the public realm at both scales, from the alignment of a hillside road to the steps and terraces where people sit together.',
    contribution:'I led the landscape framework for the first two concept phases, developing the zoning, public spaces and pedestrian network. Later I tested alternative road alignments for two hillside plots, giving the design and engineering teams a way to compare gradients, entrances and developable land.',
    records:[{id:'athuraya',sortDate:'2026-03-12',types:['International award'],title:'MIPIM Awards · finalist',date:'12 March 2026',label:'MIPIM conference programme',url:'https://www.mipim.com/content/dam/sitebuilder/rm/mipim/2026/pdf/MIPIM%202026%20Conference%20Programme.pdf.coredownload.727324155.pdf#page=29',detail:'The team’s masterplan was shortlisted for Best New Mega Development in Cannes.'}]
  },
  {
    slug:'oxagon',title:'OXAGON', subtitle:'North and South Cluster structure plan',collection:'Professional',place:'Saudi Arabia',period:'2022–2023',practice:'BIG',role:'Junior Urban Designer · North & South Cluster study',
    image:asset('oxagon-port'),caption:'An aerial perspective of the OXAGON port masterplan on the Red Sea coast. Project by BIG.',
    extra:{image:asset('venice'),caption:'Exhibition display in Venice, 2023. Project coverage by Dezeen.'},
    tags:['Masterplanning','Mobility','Ecology','Exhibition','GIS','Venice'],
    overview:'Two industrial districts flank the proposed Red Sea port. The study examined where ground conditions could support development and how ecological corridors could shape the roads and boundaries between plots.',
    contribution:'I prepared the landscape and mobility chapter, produced the diagrams and developed the structure plan framework. My regional analysis and framework were shown in Zero Gravity Urbanism in Venice.',
    records:[{
      id:'venice', sortDate:'2023-05-20', date:'20 May–24 September 2023',
      types:['International exhibition','International media recognition'], title:'Zero Gravity Urbanism · Venice',
      detail:'The Venice exhibition included my structure plan and regional analysis for OXAGON. In May 2023, Dezeen and Parametric Architecture covered BIG’s appointment as masterplanner.',
      label:'Exhibition announcement', url:'https://www.e-flux.com/announcements/533862/zero-gravity-urbanism-principles-for-a-new-livability',
      additionalSources:[{label:'Read the coverage in Dezeen',url:'https://www.dezeen.com/2023/05/20/big-neom-octagonal-port-city/'}]
    }]
  },
  {
    slug:'masterplanet',title:'Masterplanet', subtitle:'Masterplanning for a living planet',collection:'Professional',place:'Global research',period:'2022',practice:'BIG',role:'Design Assistant',image:asset('masterplanet-district'),
    caption:'District axonometric from BIG’s Masterplanet research, showing planting, mobility and energy systems together.',
    gallery:[{image:asset('masterplanet-formgiving'),width:1620,height:1080,caption:'Plan for the Planet, published in BIG’s book FORMGIVING.'}],
    tags:['Research','Energy','Axonometric','Visualisation','Publication'],
    overview:'Masterplanet asks what a masterplan could do at the scale of the planet. BIG traced how renewable electricity could power hydrogen production and steelmaking, then brought the same question down to the scale of a neighbourhood. A district drawing shows how streets can accommodate electric transport, collect rainwater and give people shade beneath a continuous tree canopy.',
    contribution:'I developed 3D models, diagrams and animation sequences explaining how renewable electricity could support hydrogen production and steelmaking. I also worked on the modelling and graphics for the district axonometric published in BIG’s sustainability report.',
    records:[{id:'masterplanet-report',sortDate:'2023-06-14',types:['International publication'],title:'BIG Annual Sustainability Report 2022',date:'14 June 2023',label:'Read the report · printed page 15',url:'https://pixel.big.dk/wp-content/uploads/2023/06/BJARKE-INGELS-GROUP-2022-ESG-REPORT.pdf',detail:'I worked on the district drawing in 2022. BIG published it on page 15 of its Annual Sustainability Report 2022 the following June.'}]
  },
  {
    slug:'pumping-heterotopia',title:'Pumping Heterotopia',subtitle:'Re-Imagine “The Fun Palace”',collection:'Academic',place:'London, UK',period:'2021–2022',practice:'The Bartlett · UCL',role:'Individual MLA graduation project',
    image:asset('pumping-guide'),caption:'Project guide map for Abbey Mills Pumping Station. Yizhan Zhang.',
    animationId:'746948451',
    openingView:{image:'/images/heterotopia.webp',caption:'Rendered site plan'},
    galleryLayout:'exhibition',
    gallery:[
      {image:asset('pumping-studio-page-60'),width:2263,height:3200,title:'Project Hero Image',caption:''},
      {image:asset('pumping-show-guide'),width:2600,height:2015,title:'Physical Guide Map',caption:'This map provides visitors with hierarchical site information including site location, history, iterations, accessibility, useful services, and attractions. It explores visitor’s needs and links interactive and educational aspects of the project.'},
      {image:asset('pumping-show-models'),width:2600,height:1480,title:'Collection of Physical Models',caption:'Models demonstrate the dynamic, physical interaction during the design process. The 1:1000 model is built on the analytical base. The 1:200 model focuses on the zone of Turbine Square. The 1:50 model is a cut-out of the Grand Stairs.'}
    ],
    tags:['Infrastructure','Exhibition','Model making','Hydropower','London'],
    overview:'At Abbey Mills Pumping Station in East London, the machinery that keeps the city running is largely hidden from view. Inspired by Cedric Price’s Fun Palace, I imagined the station grounds as a park where visitors could explore how that machinery works. The design draws on the 66-metre drop inside the shaft, air moving through the vents and the effort of visitors themselves to set water features and installations in motion.',
    contribution:'Alongside my individual design, I helped curate and install Studio 2’s exhibition, managed the display budget and coordinated with the sponsor.',
    records:[{id:'bartlett',sortDate:'2022-09-27',types:['International exhibition'],title:'The Bartlett Autumn Show',date:'27 September–7 October 2022',label:'View the official show entry',url:'https://autumn2022.bartlettarchucl.com/ds2-experimental-disruptions/yizhan-eden-zhangs-project',detail:'The Bartlett exhibited my individual project in London and online, with drawings, physical models and animation.'}]
  },
  {
    slug:'medawar-garden',title:'UCL Medawar Garden', subtitle:'Student-led rewilding garden',collection:'Academic',place:'Bloomsbury, London',period:'2022',practice:'Student-led initiative · Sustainable UCL',role:'Planting design, installation & photography',
    image:asset('medawar-maple-cover'),caption:'The newly planted bed beneath the maple at UCL Medawar Garden. Photograph by Aude Vuilliomenet.',
    galleryLayout:'garden',
    gallery:[
      {image:asset('medawar-team-framed'),width:1900,height:1245,caption:'Students and staff gather around the maple at the opening of the garden. Drone photograph by Yizhan (Eden) Zhang.'},
      {image:asset('medawar-volunteers'),width:640,height:512,caption:'Student volunteers beside a raised bed during a gardening session. Photograph by Aude Vuilliomenet.'},
      {image:asset('garden-planting'),width:1600,height:1198,caption:'Volunteers at work in the raised beds. Photograph by Yizhan (Eden) Zhang.'},
      {image:asset('medawar-clearing'),width:1602,height:936,caption:'Holly and Dow lift slate from the bed, Elena prunes the Mexican orange blossom and Julia clears fallen leaves. Photographs by Aude Vuilliomenet.'},
      {image:asset('medawar-planting-session'),width:1606,height:934,caption:'Emma divides a Bergenia, Zoe and Niamh discuss where the plants should go, and Ji plants yarrow. Photographs by Aude Vuilliomenet.'},
      {image:asset('medawar-maple-bed'),width:827,height:1182,caption:'Foliage and flowers fill the bed beneath the maple. Photograph by Yizhan (Eden) Zhang.'},
      {image:asset('garden-finished'),width:827,height:1177,caption:'The planted border beside the garden path. Photograph by Yizhan (Eden) Zhang.'}
    ],
    tags:['Planting','Rewilding','Community','Photography','London'],
    overview:'Students, volunteers and UCL gardeners worked over four sessions to replant an underused campus garden. Herbs and flowering perennials brought seasonal colour and food for pollinators.',
    contribution:'I helped develop the planting scheme, prepared and planted the beds with volunteers and photographed the sessions to invite more students and staff to take part.',
    gallerySource:{url:'https://medium.com/@aude.vuilli/ucl-medawar-gardens-students-rewilding-initiative-cd6159dac53f',label:'Aude Vuilliomenet’s illustrated account of the gardening sessions'},
    records:[{
      id:'medawar', sortDate:'2022-05-23', date:'23 May 2022', types:['International publication'],
      title:'Student-led rewilding in Bloomsbury',
      detail:'Aude Vuilliomenet documented the students’ work during the May–June 2022 gardening sessions. UCL revisited the garden in a case study on 13 May 2026.',
      label:'Read the 2022 gardening account',url:'https://medium.com/@aude.vuilli/ucl-medawar-gardens-students-rewilding-initiative-cd6159dac53f',
      additionalSources:[{label:'UCL’s 2026 retrospective',url:'https://www.ucl.ac.uk/about/case-studies/2026/may/medawar-garden-student-led-rewilding-bloomsbury'}]
    }]
  },
  {
    slug:'jincheng-station',title:'Jincheng Station Front Plaza', subtitle:'First Prize of Jincheng Youth Design Competition for Urban Micro-Renewal',collection:'Independent',place:'Jincheng, China',period:'2026',practice:'Independent competition entry',role:'Sole designer',image:asset('jincheng-water-feature'),video:'/video/jincheng-station-film.mp4',
    caption:'Jincheng Station Front Plaza. Full competition film by Yizhan (Eden) Zhang.',
    gallery:[
      {image:asset('jincheng-aerial'),width:2000,height:1115,caption:'The station forecourt seen from above, with direct routes to the entrance and shaded places for programmes.'},
      {image:asset('jincheng-arrival'),width:2000,height:1123,caption:'The main arrival and drop-off, looking along the planted axis towards the station.'},
      {image:asset('jincheng-play'),width:2000,height:1125,caption:'The children’s play area sits beside shaded seating for families.'},
      {image:asset('jincheng-social-loop'),width:2000,height:1125,caption:'The social loop brings seating and gathering spaces beneath a continuous canopy.'},
      {image:asset('jincheng-water-feature'),width:2000,height:1125,caption:'The luggage belt water feature on the arrival axis frames the view towards the flying horse sculpture.'},
      {image:asset('jincheng-museum'),width:2000,height:1118,caption:'The railway museum and its forecourt at dusk.'},
      {image:asset('jincheng-events-plaza'),width:2000,height:1125,caption:'The octagonal plaza at night, designed for markets, open-air films and performances.'}
    ],
    boards:[
      {image:asset('jincheng-board-1'),caption:'Site context, railway history and the daily rhythms of passengers and residents.'},
      {image:asset('jincheng-board-2'),caption:'The landscape plan, railway museum and octagonal events plaza.'},
      {image:asset('jincheng-board-3'),caption:'The arrival axis, paving, shade and public spaces.'},
      {image:asset('jincheng-board-4'),caption:'Movement, seasonal planting and connections to the neighbourhood.'}
    ],
    tags:['Public realm','Competition','Railway','GIS','Urban regeneration'],
    overview:'At Jincheng’s old railway station, passengers hurry to their trains while neighbours come to spend time in the square. I designed the forecourt as an outdoor living room for both. Paths follow the lines of the railway, giving passengers a direct route to the station. Beside them, pockets of space offer somewhere to wait for a relative, play, meet friends or sit in the shade. The tracks, water tower and flying horse sculpture keep the station’s history visible. Rows of trees and bands of paving carry the rhythm of the rails through the square, welcoming people coming home and those who use it every day.',
    contribution:'I was the sole designer and author, working towards an 80-hour target alongside my full-time job. I mapped terrain, land use and movement in GIS to develop an ‘urban living room’ for passengers and neighbours. I designed the spaces, built the 3D model and made the animation, using AI to test ideas and refine the visuals. I presented the film and answered the jury’s questions.',
    records:[{id:'jincheng',sortDate:'2026-09-11',types:['Individual award'],title:'First prize · Hewei Cup',date:'11 September 2026',label:'Read the municipal award announcement',url:'https://jcgov.gov.cn/dtxx/jcdt/202609/t20260911_2390476.shtml',detail:'Jincheng’s municipal announcement lists Yizhan Zhang’s proposal for the old railway station as a first-prize entry.'}]
  }
];

export const studyHref = (slug: string) => '/work#project-' + slug;

export const catalogue: (Omit<Study, 'records'> & {href:string; records?:RecordLink[]})[] = [
  ...studies.map(s => ({...s, href:studyHref(s.slug)})),
  ...projects.filter(p => p.slug !== 'pumping-heterotopia').map(p => ({
    slug:p.slug, title:p.title, subtitle:p.subtitle, collection:'Professional' as Collection, place:p.location,
    period:p.year, practice:'BIG', role:p.role, image:p.cover?.image ?? '/images/' + p.key + '.webp',
    fullImage:p.cover?.drawing,
    caption:p.cover?.caption ?? p.title, tags:[p.category, p.subtitle], overview:p.description, contribution:p.tasks,
    href:studyHref(p.slug)
  }))
];

const latestYear = (period:string) => Math.max(...(period.match(/\d{4}/g) ?? ['0']).map(Number));
catalogue.sort((a,b)=>latestYear(b.period)-latestYear(a.period));
