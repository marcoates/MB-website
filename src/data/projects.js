import ExternalLink from "../components/ExternalLink";

// The pictures of a project ("images") are written as rows, from top to bottom:
//
//   picture                          one picture, as wide as the page
//   [picture, picture]               side by side, all with the same height
//   [picture, [picture, picture]]    one picture next to two, one above the other
//
// A picture is { src, ratio }, a video is { video, ratio }. The ratio is the width / height of the file:
// with it the page keeps the right space while the picture is loading. The widths are calculated from the
// ratios, so nothing is ever cropped and there is no CSS to write (see ProjectImages.jsx).
//
// "cutout: true" is for a figure on a transparent background: it has no outline and stands on the page
// (on a light plate in the dark theme).
export const projects = [
  {
    url: "ation-flow",
    title: "Ation Tech | Flow",
    location: "Milan, Italy",
    tags: ["Software Development", "UI", "UX", "Web Development"],
    client: "Avid Technology",
    cover: require("../assets/Ation-Flow_Avatar.webp"),
    images: [
      { src: require("../assets/Ation-Flow_Homepage.webp"), ratio: 2160 / 1110 },
      { src: require("../assets/Ation-Flow_Case-Studies.webp"), ratio: 2160 / 1116 },
    ],
    embeds: [
      {
        url: "https://www.youtube.com/live/YjeigoVSguw",
        title: "Avid NEXIS + Flow | Webinar",
        subtitle: "The webinar that presents Ation Flow, with a live demo of the product.",
        thumbnail: require("../assets/Ation-Flow_Webinar-thumbnail.webp"),
      },
      {
        post: true,
        url: "https://www.linkedin.com/posts/ation-tech_ationtech-ationflow-mediacomposer-activity-7534526995188334592-2E2X",
        title: "The Ation Flow panel for Media Composer",
        subtitle: "Ation Flow inside Avid Media Composer. I worked on the front end of the panel.",
        thumbnail: require("../assets/Ation-Tech-Service-Platform_Video-thumbnail.webp"),
      },
      {
        post: true,
        url: "https://www.linkedin.com/posts/ation-tech_ationtech-ationflow-mediaworkflow-activity-7524501655917379584-IKZY",
        title: "How much editing time goes into preparing files?",
        subtitle: "Phone clips, drone footage, mixed formats: what Ation Flow does before the edit begins.",
        thumbnail: require("../assets/Ation-Tech-Service-Platform_Video-thumbnail.webp"),
      },
    ],
    graphicTools: ["Figma"],
    codingTools: ["HTML", "CSS", "JavaScript", "Vue"],
    description: [
      <>
        Visit the <ExternalLink to="https://ation.it/flow/">Ation Flow page</ExternalLink> to learn more about the
        product, or use the links above to watch the webinar and read the posts published on LinkedIn.
      </>,
      "Ation Flow is a media workflow automation platform for broadcasters and post-production companies. It notices the files that come in, analyses them, converts every format into the one the team works with and makes the material ready for editing in the Avid environment, without anyone having to do it by hand.",
      "I work on Flow as part of my full-time role at Ation Tech, a division of Avid Technology. I take care of the user experience and the interface, and I build the front end in Vue. I also contribute to the back end, although design and front end remain my main focus. For the panel that brings Ation Flow inside Avid Media Composer I worked on the front end only.",
      "The challenge is to make something complex feel simple: a workflow made of many technical steps has to be clear at a glance to people whose job is editing video, not configuring software.",
      "All work on this project is carried out as part of my employment at Avid Technology (Avid Italy Srl). All intellectual property and product rights belong to the company.",
    ],
  },
  {
    url: "ation-tech-service-platform",
    title: "Ation Tech | Service Platform",
    location: "Milan, Italy",
    tags: ["Software Development", "UI", "UX", "Web Development"],
    client: "Avid Technology",
    cover: require("../assets/Ation-Tech-Service-Platform_Avatar.webp"),
    images: [
      { src: require("../assets/Ation-Tech-Service-Platform_Homepage.webp"), ratio: 2160 / 1110 },
      [
        { src: require("../assets/Ation-Tech-Service-Platform_Results.webp"), ratio: 2160 / 1154 },
        { src: require("../assets/Ation-Tech-Service-Platform_Impact.webp"), ratio: 2160 / 1154 },
      ],
    ],
    embeds: [
      {
        url: "https://www.linkedin.com/posts/ation-tech_the-future-of-broadcast-automation-activity-7406996601010864128-AE_K",
        title: "Ation Tech continues to evolve",
        subtitle:
          "Expanding the Ation Service Platform into a broader ecosystem of automation, intelligence, and scalability.",
        thumbnail: require("../assets/Ation-Tech-Service-Platform_Video-thumbnail.webp"),
      },
      {
        url: "https://www.linkedin.com/posts/ation-tech_ation-service-platform-202511-activity-7404467738313846784-_402",
        title: "Ation Tech | Service Platform - latest release",
        subtitle: "The latest release introduces major upgrades designed for modern broadcast infrastructures.",
        thumbnail: require("../assets/Ation-Tech-Service-Platform_Video-thumbnail.webp"),
      },
      {
        url: "https://www.linkedin.com/posts/ation-tech_automation-you-can-trust-activity-7400111232554401792-7DQk",
        title: "Reliability and security, the core of Ation Tech.",
        subtitle:
          "Every automation routine — from reboots to validation checks — is designed to ensure consistency, transparency, and control.",
        thumbnail: require("../assets/Ation-Tech-Service-Platform_Video-thumbnail.webp"),
      },
    ],
    graphicTools: ["Figma"],
    codingTools: ["HTML", "CSS", "JavaScript", "Vue", "Git", "Golang", "PostgreSQL", "Docker", "Linux"],
    description: [
      <>
        Visit the <ExternalLink to="https://ation.it/service-platform/">Service Platform page</ExternalLink> on the
        Ation Tech website to learn more about the product (I also designed and built most of that page), or use the
        links above to watch the short presentations published on LinkedIn.
      </>,
      "The Service Platform is enterprise software, in production, that helps the technical support teams of Avid look after the customers of Avid products and their infrastructure, with a focus on MediaCentral and Cloud UX. I joined the project in 2024 as a Junior Software Developer, in a small team, and I follow it today as UI/UX Designer & Front-End Developer of Ation Tech.",
      "My main responsibility is the front end, from the design to the code. I define the flows and turn the needs of the support teams into clear interfaces that fit the way they really work. On the back end I maintain and improve some of the APIs and make sure they work well with the interface.",
      "I work side by side with a senior developer, so I am involved in many parts of the system and follow each feature from the design to the release. Along the way I learned to work with Linux, virtual machines and containers, as in any professional infrastructure: experience that takes me beyond the front end, without losing sight of usability and reliability.",
      "All work on this project is carried out as part of my employment at Avid Technology (Avid Italy Srl). All intellectual property and product rights belong to the company.",
    ],
  },
  {
    url: "ation-tech-website",
    title: "Ation Tech | Website",
    location: "Milan, Italy",
    tags: ["Web Development", "UI", "UX"],
    client: "Avid Technology",
    cover: require("../assets/Ation-Website_Avatar.webp"),
    images: [
      { src: require("../assets/Ation-Website_Homepage.webp"), ratio: 2160 / 1110 },
      { src: require("../assets/Ation-Website_Products.webp"), ratio: 2160 / 1357 },
      [
        { src: require("../assets/Ation-Website_About.webp"), ratio: 2160 / 1154 },
        { src: require("../assets/Ation-Website_Case-Studies.webp"), ratio: 2160 / 1154 },
      ],
    ],
    graphicTools: ["Figma"],
    codingTools: ["WordPress", "HTML", "CSS", "JavaScript"],
    description: [
      <>
        Visit <ExternalLink to="https://ation.it">ation.it</ExternalLink> to see the website live.
      </>,
      "This is the company website of Ation Tech, the division of Avid Technology that makes automation software for broadcasters and post-production. It presents the two products, Ation Flow and the Service Platform, with their pricing, the case studies of the clients and the pages to request a demo.",
      "An external agency started the project. I then took it over, and most of what is online today is my work, from the design of the pages to the front end. The website is built on WordPress with a custom theme.",
      "Working on both the products and the website has an advantage: the features are explained by someone who helped build them.",
      "All work on this project is carried out as part of my employment at Avid Technology (Avid Italy Srl).",
    ],
  },
  {
    url: "ysbr-website",
    title: "YSBR: Website",
    location: "Milan, Italy",
    tags: ["Web Development", "UI", "UX"],
    client: "YSBR",
    cover: require("../assets/YSBR-Website_Avatar.webp"),
    slideshow: [
      { image: require("../assets/YSBR-Website_Home-Snow.webp"), caption: "Home video: snow" },
      { image: require("../assets/YSBR-Website_Home-Party.webp"), caption: "Home video: party" },
      { image: require("../assets/YSBR-Website_Home-Lake.webp"), caption: "Home video: lake" },
      { image: require("../assets/YSBR-Website_Home-Sea.webp"), caption: "Home video: sea" },
      { image: require("../assets/YSBR-Website_About-Fam.webp"), caption: "About us: the Fam" },
      { image: require("../assets/YSBR-Website_About-Music.webp"), caption: "About us: music" },
      { image: require("../assets/YSBR-Website_About-Nature.webp"), caption: "About us: nature" },
      { image: require("../assets/YSBR-Website_Kitesurf-Story.webp"), caption: "Kitesurf school" },
    ],
    images: [
      [
        { src: require("../assets/YSBR-Website_Kitesurf.webp"), ratio: 1320 / 897 },
        { src: require("../assets/YSBR-Website_Phones.webp"), ratio: 2160 / 1468 },
      ],
    ],
    graphicTools: [],
    codingTools: ["React", "JavaScript", "HTML", "CSS", "Vite", "Framer Motion", "Git"],
    description: [
      <>
        Visit <ExternalLink to="https://www.ysbr.it">ysbr.it</ExternalLink> to see the website live.
      </>,
      "YSBR is the community of YESBRO ASD, an amateur sports association that brings together sport, music and nature between Milan and Lake Como, from snowboarding to kitesurfing. I had already drawn illustrations and a flag for them: this time I worked on their website.",
      "The project started in 2025 together with another developer, who laid the foundations of the first version. In 2026 I carried it forward on my own: a complete restyling, the Italian and English versions, the events calendar with its filters, the courses section and a landing page for the kitesurf school.",
      "I paid special attention to animations, to how the website behaves on a phone and to search engines: titles, descriptions and prices are read from the same texts shown on the pages, so what Google sees is always up to date.",
    ],
  },
  {
    url: "ysbr-logo",
    title: "YSBR: Logo",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "YSBR",
    cover: require("../assets/YSBR-Logo_Pattern.webp"),
    images: [
      { src: require("../assets/YSBR-Logo_Negative.webp"), ratio: 2160 / 1080 },
      [
        { src: require("../assets/YSBR-Logo_Positive.webp"), ratio: 1400 / 900 },
        { src: require("../assets/YSBR-Logo_Pattern.webp"), ratio: 1400 / 900 },
      ],
      { src: require("../assets/YSBR-Website_Home-Sea.webp"), ratio: 1800 / 1092 },
    ],
    graphicTools: ["Adobe Illustrator"],
    codingTools: [],
    description: [
      <>
        See the logo at work on the <ExternalLink to="https://www.ysbr.it">YSBR website</ExternalLink> or on the{" "}
        <ExternalLink to="https://www.instagram.com/ysbrfam/">YSBR Instagram page</ExternalLink>.
      </>,
      "This is the logo I designed for YSBR, the community of YESBRO ASD that brings together sport, music and nature. It speaks the urban, street language of people who live for sports like kitesurfing and snowboarding, the same world the brand belongs to.",
      "The letters recall the bombing style of graffiti: round, inflated shapes that lean on each other, drawn as a single sign and held together by one thick outline.",
      "With no shades and no small details to lose along the way, it works in positive and in negative, on a plain colour or on top of a picture, and it stays readable even when it is small, as in the header of the website.",
      "It lives next to the other works I did for them: the Alien Surfer illustration, the YesBro flag and the website itself.",
    ],
  },
  {
    url: "european-aerosols-magazine-advert",
    title: "European Aerosols: Magazine Advert",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "European Aerosols",
    cover: require("../assets/covers/Ruco_AD_Avatar.webp"),
    images: [
      [
        { src: require("../assets/Ruco_AD_Graphic.webp"), ratio: 2000 / 1356 },
        { src: require("../assets/Ruco_AD_Mockup.webp"), ratio: 2000 / 2000 },
      ],
      [
        { src: require("../assets/Ruco_AD_Links.webp"), ratio: 2000 / 2828, cutout: true },
        { video: require("../assets/Ruco_AD_Video.mov"), ratio: 1576 / 1078 },
      ],
    ],
    graphicTools: ["Adobe Photoshop", "Adobe InDesign"],
    codingTools: [],
    description: [
      "A magazine advert for the partnership between the Swiss division of European Aerosols and its client, Ruco.",
      "The challenge was to show the spray cans in a real setting without any 3D software. In Photoshop I cut out every product and adjusted its size, light and colour until it sat naturally in a still-life photo.",
      "Everything is made with 2D retouching only, and the result reads as a single photograph, with the products at the centre of the scene.",
    ],
  },
  {
    url: "ysbr-alien-surfer-illustration",
    title: "YSBR: Alien Surfer Illustration",
    location: "Milan, Italy",
    tags: ["Branding", "Illustration"],
    client: "YSBR",
    cover: require("../assets/covers/YSBR_Alien-Surfer_Mockup-08.webp"),
    images: [
      [
        { src: require("../assets/YSBR_Alien-Surfer_Mockup-08.webp"), ratio: 2000 / 1812 },
        { src: require("../assets/YSBR_Alien-Surfer_Mockup-07.webp"), ratio: 2000 / 1811 },
      ],
      [
        { src: require("../assets/YSBR_Alien-Surfer_Mockup-01.webp"), ratio: 1628 / 2442 },
        { src: require("../assets/YSBR_Alien-Surfer_Mockup-02.webp"), ratio: 1628 / 2442 },
        { src: require("../assets/YSBR_Alien-Surfer_Mockup-03.webp"), ratio: 1628 / 2442 },
        { src: require("../assets/YSBR_Alien-Surfer_Mockup-04.webp"), ratio: 1628 / 2442 },
      ],
    ],
    graphicTools: ["Procreate", "Adobe Illustrator"],
    codingTools: [],
    description: [
      "An illustration for the merchandise of YSBR, the community that organises outdoor sports events, from snowboarding to kitesurfing.",
      <>
        <ExternalLink to="https://www.instagram.com/ysbrfam/">Visit the YSBR Instagram page!</ExternalLink>
      </>,
      "An alien surfs the waves, pulled by a UFO instead of a kite.",
      "As the client asked, it uses only two colours, so it can be printed in any colour combination. It was drawn for fabric, to end up on t-shirts and jumpers.",
    ],
  },
  {
    url: "ysbr-yesbro-flag",
    title: "YSBR: YesBro Flag",
    location: "Milan, Italy",
    tags: ["Branding", "Illustration"],
    client: "YSBR",
    cover: require("../assets/covers/YSBR_Dripping-B_W_Flag_Rendering.webp"),
    images: [
      [
        { src: require("../assets/YSBR_Dripping-B_W_Flag.webp"), ratio: 698 / 1700, cutout: true },
        { video: require("../assets/YSBR_Dripping-B_W_Flag_Still-Life-Video.mov"), ratio: 530 / 942 },
        { src: require("../assets/YSBR_Dripping-B_W_Flag_Rendering.webp"), ratio: 596 / 950 },
      ],
    ],
    graphicTools: ["Procreate", "Adobe Illustrator"],
    codingTools: [],
    description: [
      "A flag for YSBR, to make the community easy to spot at its events. I drew it in Procreate, working closely with them on their idea.",
      <>
        <ExternalLink to="https://www.instagram.com/ysbrfam/">Visit the YSBR Instagram page!</ExternalLink>
      </>,
      "The client asked for black and white: I used the negative version, which stands out against the snow of their ski events and parties.",
      "Then I prepared the print files, following the printer's guidelines to the letter. The finished flag is in the pictures above: I hope you like it!",
    ],
  },
  {
    url: "product-display-rendering",
    title: "Montana Cans: Product Display Rendering",
    location: "Milan, Italy",
    tags: ["Branding", "Illustration"],
    client: "European Aerosols",
    cover: require("../assets/covers/Rendering-Avatar.webp"),
    images: [
      { src: require("../assets/Rendering-Mockup-2.webp"), ratio: 2000 / 1335 },
      [
        { src: require("../assets/MONTANA-CAN-RACK-1METER-00.webp"), ratio: 1000 / 1500 },
        { src: require("../assets/MONTANA_Rendering-2.webp"), ratio: 2000 / 4097, cutout: true },
        { src: require("../assets/MONTANA_Rendering-1.webp"), ratio: 2000 / 4097, cutout: true },
        { src: require("../assets/Montana-Can.webp"), ratio: 998 / 2266 },
        { src: require("../assets/Can-Rendering.webp"), ratio: 2000 / 1999, cutout: true },
      ],
      [
        { src: require("../assets/Rendering-Mockup-1.webp"), ratio: 2000 / 1299 },
        { src: require("../assets/Rendering-Mockup-3.webp"), ratio: 2000 / 1500 },
      ],
    ],
    graphicTools: ["Adobe Illustrator"],
    codingTools: [],
    description: [
      "A rendering that shows how the spray cans of Montana Cans, a brand of European Aerosols, would look on display in a client's shop.",
      "Renderings like this one show a display project in its real context, with the products, the merchandise and the marketing materials around it, so that the client can see it before it is built. The colours of the products and the overall look of the display come first.",
      "Among the pictures above there is a typical Montana Cans display, which my colleagues gave me as a reference: the cans are shown without their caps, for example. I drew the rendering on the very racks the client would use, so that it is faithful to the real thing.",
    ],
  },

  {
    url: "jat-job-applications-tracker",
    title: "JAT: Job Application Tracker",
    location: "Milan, Italy",
    tags: ["Branding", "UI", "UX", "Web Development"],
    client: "JAT",
    cover: require("../assets/covers/JAT-Website-2.webp"),
    images: [
      { src: require("../assets/JAT-Website.webp"), ratio: 2000 / 1018 },
      [
        { src: require("../assets/JAT-Website-1.webp"), ratio: 2000 / 1017 },
        { src: require("../assets/JAT_Pattern.png"), ratio: 1366 / 768 },
      ],
      [
        { src: require("../assets/JAT_logo_B_W-Positive.svg").default, ratio: 1180 / 679, cutout: true },
        { src: require("../assets/JAT_logo_B_W-Negative.svg").default, ratio: 1180 / 679 },
        { src: require("../assets/JAT_logo_claim.svg").default, ratio: 1180 / 863, cutout: true },
      ],
    ],
    graphicTools: ["Adobe Illustrator"],
    codingTools: ["HTML", "CSS", "JavaScript", "React"],
    description: [
      "JAT, short for Job Application Tracker, was born from a personal need: while I was looking for a job, I wanted a simple way to keep track of the CVs I had sent and of where each application stood.",
      "I designed everything, from the name and the logo to the interface, and built it in React. The logo is a magnifying glass with a tick in the middle: a search that ends well. The green gives a sense of trust, and the black keeps it serious, as a job search is.",
      "This version is a demo: it works without a back end or a database, to show the idea.",
      <>
        <ExternalLink to="https://marcoates.github.io/JAT-Job-Application-Tracker/">
          <b>Try JAT: Job Application Tracker!</b>
        </ExternalLink>
      </>,
    ],
  },

  {
    url: "abkc-american-bully-kennel-club-pitbull-mascots-illustrations",
    title: "ABKC American Bully Kennel Club: Pitbull Mascot Illustrations",
    location: "Milan, Italy",
    tags: ["Illustration", "Branding"],
    client: "ABKC American Bully Kennel Club",
    cover: require("../assets/covers/Tattooed-Pit-photo-1.webp"),
    images: [
      [
        { src: require("../assets/Tattooed-Pit.webp"), ratio: 1382 / 1504 },
        { src: require("../assets/Gladiator-Pit.webp"), ratio: 1258 / 1422 },
      ],
      [
        { src: require("../assets/Tattooed-Pit-photo-1.webp"), ratio: 1536 / 1536 },
        { src: require("../assets/Tattooed-Pit-photo-2.webp"), ratio: 1365 / 2048 },
        { src: require("../assets/Tattooed-Pit-mug-mockup.webp"), ratio: 776 / 648 },
      ],
      [
        { src: require("../assets/Gladiator-Pit-photo-1.webp"), ratio: 1086 / 724 },
        { src: require("../assets/Gladiator-Pit-photo-2.webp"), ratio: 1086 / 724 },
      ],
    ],
    graphicTools: ["Procreate", "Adobe Illustrator"],
    codingTools: [],
    description: [
      "Two pitbull mascots for the Italian event of the ABKC, the American Bully Kennel Club: a tattooed pitbull face, strong and edgy, and a fearless pitbull gladiator.",
      "The client wanted them on all kinds of merchandise, and the gladiator was also designed to become a 3D trophy for the winner of the American Bully show.",
      "Attendees and participants took them as symbols of the spirit of the breed, and I am proud to have been part of the event.",
    ],
  },

  {
    url: "dupli-color-il-ritocco-muri-product-label",
    title: "Dupli-Color Il Ritocco Muri: Product Label",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "European Aerosols",
    cover: require("../assets/covers/Il-Ritocco-Muri_Mockup.webp"),
    images: [
      [
        { src: require("../assets/Il-Ritocco-Muri_Mockup.webp"), ratio: 1448 / 2048 },
        { src: require("../assets/Il-Ritocco-Muri-Label.webp"), ratio: 1536 / 1048 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "The label of “Il Ritocco Muri”, a Dupli-Color spray for walls that isolates and covers stains, preparing the surface for painting. It had to catch the eye and explain the product at a glance.",
      "It follows the label of “Il Copri Macchie”, which you can also find in my portfolio: the same clean graphic elements and carefully chosen pictures tie the two products together, and the key benefits come first.",
    ],
  },
  {
    url: "dupli-color-il-copri-macchie-product-label",
    title: "Dupli-Color Il Copri Macchie: Product Label",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "European Aerosols",
    cover: require("../assets/covers/Il-Coprimacchie_Mockup.webp"),
    images: [
      [
        { src: require("../assets/Il-Coprimacchie_Mockup.webp"), ratio: 1536 / 1536 },
        { src: require("../assets/Il-Coprimacchie_Label.webp"), ratio: 1536 / 1196 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "An eye-catching and informative label for “Il Copri Macchie”, a Dupli-Color white spray paint that isolates and covers any kind of stain on a wall, so that it can be painted.",
      "I created an icon for its “Macchia Block” formula, which blocks the stains and even keeps mould from coming back.",
      "Pictures and texts work together, so that the answers customers look for are right on the front of the can.",
    ],
  },

  {
    url: "breis-beats-logo",
    title: "Breis Beats: Logo",
    location: "Milan, Italy",
    tags: ["Branding", "Illustration"],
    client: "Breis Beats",
    cover: require("../assets/covers/Breis-Logo_Negative.webp"),
    images: [
      [
        { src: require("../assets/Breis-Logo_Positive.png"), ratio: 1536 / 938, cutout: true },
        { src: require("../assets/Breis-Logo_Negative.webp"), ratio: 1536 / 938 },
      ],
      { src: require("../assets/Breis_Youtube.webp"), ratio: 1233 / 598 },
    ],
    graphicTools: ["Procreate", "Adobe Illustrator"],
    codingTools: [],
    description: [
      "A logo for my friend Breis, who produces some seriously sick rap beats. He wanted something simple and recognisable, a signature: so I took his own signature and turned it into a clean logo in Illustrator.",
      <>
        To see it in action,{" "}
        <ExternalLink to="https://www.youtube.com/@breis_official/videos">check out his YouTube channel</ExternalLink>{" "}
        and listen to his productions. You won't be disappointed!
      </>,
    ],
  },

  {
    url: "green-magic-cbd-packaging-illustrations",
    title: "Green Magic: CBD Packaging Illustrations",
    location: "Milan, Italy",
    tags: ["Branding", "Illustration"],
    client: "Green Magic",
    cover: require("../assets/CBD-Packaging-Illustrations_Avatar.webp"),
    images: [
      [
        { src: require("../assets/CBD-Packaging-Illustrations_Multiple_Mockup.webp"), ratio: 2000 / 2000 },
        [
          { src: require("../assets/CBD-Packaging-Illustrations_Mockup-Single-Gorilla.webp"), ratio: 1000 / 1000 },
          { src: require("../assets/CBD-Packaging-Illustrations_Mockup-Single-Doctor-Seed.webp"), ratio: 1000 / 1000 },
        ],
      ],
      [
        { src: require("../assets/CBD-Packaging-Illustrations_Mockup-Single-Lemon.webp"), ratio: 1000 / 1000 },
        { src: require("../assets/CBD-Packaging-Illustrations_Mockup-Single-Strawberry.webp"), ratio: 1000 / 1000 },
        { src: require("../assets/CBD-Packaging-Illustrations_Mockup-Single-Trinciato.webp"), ratio: 1000 / 1000 },
        { src: require("../assets/CBD-Packaging-Illustrations_Mockup-Single-Back.webp"), ratio: 1000 / 1000 },
      ],
    ],
    graphicTools: ["Procreate", "Adobe Illustrator"],
    codingTools: [],
    description: [
      "A set of illustrations for the packaging of Green Magic, my friend Italo's farm in Milan, which specialises in CBD products.",
      "He wanted them fun, cartoonish and memorable, so I used bold lines and flat colours for a light, playful mood.",
      "Italo loved the result, and he plans to use the mockups for his online shop too: something to help Green Magic stand out in a crowded market.",
    ],
  },

  {
    url: "paola-and-filippo-animated-wedding-invitation",
    title: "Paola and Filippo: Animated Wedding Invitation",
    location: "Milan, Italy",
    tags: ["Illustration", "Animation"],
    client: "Paola & Filippo",
    cover: require("../assets/Paola_Filippo_Invitation_Avatar.webp"),
    youtube: {
      id: "6792wYmTENc",
      cover: require("../assets/Paola_Filippo_Video-Cover.webp"),
    },
    images: [
      [
        { src: require("../assets/Paola_Filippo_Postman_3-4_Walking.webp"), ratio: 720 / 510 },
        { src: require("../assets/Paola_Filippo_Postman_3-4_Putting-Letter.webp"), ratio: 720 / 510 },
        { src: require("../assets/Paola_Filippo_Postman_3-4_Surprised.webp"), ratio: 720 / 510 },
      ],
      [
        { src: require("../assets/Paola_Filippo_Post-Box_Rotation.webp"), ratio: 720 / 510 },
        { src: require("../assets/Paola_Filippo_Post-Box_Rotation-2.webp"), ratio: 720 / 510 },
        { src: require("../assets/Paola_Filippo_Invitation-Title-Animation.webp"), ratio: 720 / 510 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe After Effects"],
    codingTools: [],
    description: [
      "A truly special project: a short animated film to invite the guests to Paola and Filippo's wedding, in a way they would remember.",
      "Time was short and the couple wanted something simple, so we kept the graphics minimal: it met the deadline and left all the room to their story, with a glimpse of the joy of the day to come.",
      "Balancing their wishes, a clean design and a tight schedule was a lovely challenge, and the result is something I'm proud of. I hope you enjoy it as much as I enjoyed making it!",
    ],
  },

  {
    url: "drv-logo",
    title: "DRV: Logo",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "DRV Trasporti",
    cover: require("../assets/covers/DRV_Logo.webp"),
    images: [
      [
        { src: require("../assets/DRV_Logo.png"), ratio: 1536 / 1101, cutout: true },
        { src: require("../assets/DRV-Mockup-2.webp"), ratio: 802 / 370, cutout: true },
      ],
      [
        { src: require("../assets/DRV-Mockup-1.webp"), ratio: 1500 / 1101 },
        { src: require("../assets/DRV-Photo-3.jpeg"), ratio: 1536 / 2048 },
      ],
      [
        { src: require("../assets/DRV-Photo-2.webp"), ratio: 1536 / 1152 },
        { src: require("../assets/DRV-Photo-1.webp"), ratio: 1536 / 1152 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "A logo for DRV Trasporti, a transport company based in Milan.",
      "We chose its shape and colours together with the client. It had to be easy to recognise, work on any surface and say at once what the company does: clear and straightforward.",
    ],
  },

  {
    url: "dupli-color-all-season-spray-graphics",
    title: "Dupli-Color: All Season Spray Graphics",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "European Aerosols",
    cover: require("../assets/covers/All-Season-Flyer-Mockup-1.webp"),
    images: [
      [
        { src: require("../assets/All-Season_Rendering.webp"), ratio: 1089 / 3334, cutout: true },
        { src: require("../assets/All-Season_Crowner.webp"), ratio: 1980 / 1234 },
      ],
      [
        { src: require("../assets/All-Season-Flyer-Mockup-1.webp"), ratio: 2000 / 1334 },
        [
          { src: require("../assets/All-Season-Flyer-Mockup-2.webp"), ratio: 2000 / 1334 },
          { src: require("../assets/All-Season-Flyer-Mockup-3.webp"), ratio: 2000 / 1334 },
        ],
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "A complete promotional package for All Season, the star product of Dupli-Color, a brand of European Aerosols: a spray paint for outdoor use, recognised as one of the best on the market.",
      "The concept is inspired by the outdoors, with clouds, grass and sunshine, to bring to mind life in the open air, and a children's toy shows that the paint is safe for everyone.",
      "Besides the leaflet with all the colours and features, I drew in Illustrator a rendering of the All Season range on the shelves of a shop, and a crowner, the sign on top of the racks, in the same style. The result is a ready-made graphic pack for the shops, designed to sell the product.",
    ],
  },

  {
    url: "dupli-color-pricing-list-catalog",
    title: "Dupli-Color: Price List Catalogue",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "European Aerosols",
    cover: require("../assets/covers/Dupli-Color-Pricing-List-Catalog_Mockup-1.webp"),
    images: [
      [
        { src: require("../assets/Dupli-Color-Pricing-List-Catalog_Mockup-1.webp"), ratio: 2000 / 1500 },
        [
          { src: require("../assets/Dupli-Color-Pricing-List-Catalog_Mockup-2.webp"), ratio: 1536 / 1152 },
          { src: require("../assets/Dupli-Color-Pricing-List-Catalog_Mockup-3.webp"), ratio: 1536 / 1152 },
        ],
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "The price list catalogue of Dupli-Color, a brand of European Aerosols. The challenge was to show every product with its price, description and picture in a format that is pleasant and easy to read.",
      "The corporate colours tie it to the product catalogue, and the layout helps customers find what they are looking for quickly and choose with all the information in front of them.",
    ],
  },

  {
    url: "dupli-color-products-catalog",
    title: "Dupli-Color: Product Catalogue",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "European Aerosols",
    cover: require("../assets/covers/Dupli-Color-Product-Catalog_Mockup-2.webp"),
    images: [
      [
        { src: require("../assets/Dupli-Color-Product-Catalog_Mockup-1.webp"), ratio: 2000 / 1334 },
        [
          { src: require("../assets/Dupli-Color-Product-Catalog_Mockup-2.webp"), ratio: 1536 / 1024 },
          { src: require("../assets/Dupli-Color-Product-Catalog_Mockup-3.webp"), ratio: 1536 / 1024 },
        ],
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "The product catalogue of Dupli-Color, a brand of European Aerosols: a layout that presents the features, the colour shades and the description of every product, with high-quality pictures.",
      "The corporate colours run through the whole catalogue and connect it to the price list catalogue.",
    ],
  },

  {
    url: "settimo-tricot-club-logo",
    title: "Settimo Tricot Club: Logo",
    location: "Milan, Italy",
    tags: ["Branding"],
    client: "Settimo Tricot Club",
    cover: require("../assets/covers/Settimo-Tricot-Club_Mockup-1.webp"),
    images: [
      [
        { src: require("../assets/Settimo-Tricot-Club_Logo.webp"), ratio: 1180 / 1168, cutout: true },
        { src: require("../assets/Settimo-Tricot-Club_Mockup-3.webp"), ratio: 500 / 749 },
      ],
      [
        { src: require("../assets/Settimo-Tricot-Club_Mockup-1.webp"), ratio: 500 / 500 },
        { src: require("../assets/Settimo-Tricot-Club_Mockup-2.webp"), ratio: 750 / 501 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "A logo for Settimo Tricot Club, a knitting club in Milan: a ball of wool, recognisable at first sight.",
      "The vintage colours recall the old art of knitting and connect past and present, in a mark that is easy to remember.",
    ],
  },

  {
    url: "urmet-iuvs-plus-app",
    title: "Urmet: Iuvs Plus App",
    location: "Milan, Italy",
    tags: ["UI"],
    client: "Urmet",
    cover: require("../assets/covers/Urmet-Iuvs-Plus_Logo.webp"),
    youtube: {
      id: "IH4V_e08UhA",
      cover: require("../assets/Urmet-Iuvs-Plus_Video-Cover.webp"),
    },
    images: [],
    graphicTools: ["Adobe Illustrator", "Sketch"],
    codingTools: [],
    description: [
      "Iuvs Plus is the home automation app of Urmet, an Italian company that makes intercom and security systems for buildings.",
      "As the UI designer, I worked closely with the UX designer and designed all the icons and buttons of the app, with the brand and the colours of the client. I worked remotely, in constant contact with the developers, so that the app came out as it had been designed.",
      "The client and the people who use the app appreciated its clear interface and simple navigation.",
    ],
  },

  {
    url: "pixxa-challenge-blackboard-and-instructions-flyer",
    title: "Pixxa: Challenge Blackboard and Instructions Flyer",
    location: "London, UK",
    tags: ["Branding", "Illustration"],
    client: "Pixxa Ltd",
    cover: require("../assets/covers/Pixxa-Challenge_Board_Photo-1.webp"),
    images: [
      [
        { src: require("../assets/Pixxa-Challenge_Board.webp"), ratio: 1447 / 2048 },
        [
          { src: require("../assets/Pixxa-Challenge_Board_Photo-1.webp"), ratio: 2000 / 1500 },
          { src: require("../assets/Pixxa-Challenge_Board_Photo-2.webp"), ratio: 1536 / 1152 },
        ],
      ],
      [
        { src: require("../assets/Pixxa-Challenge_Rules-Flyer_Photo-1.webp"), ratio: 1536 / 1152 },
        { src: require("../assets/Pixxa-Challenge_Rules-Flyer.webp"), ratio: 1200 / 1692 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "A board and a flyer for PIXXA, a pizza-by-the-slice restaurant in London.",
      "Icons and characters present the PIXXA Challenge: eat 6 slices in 9 minutes, beat the record on the board and win 6 free slices.",
      "For a rustic look that suits the restaurant, I printed the graphic on vinyl with a plotter and applied it to a wooden board painted black. The flyers with the rules were printed on plasticised paper: cheap to make, and customers could take them home.",
    ],
  },

  {
    url: "pixxa-journey-blackboard",
    title: "Pixxa: Journey Blackboard",
    location: "London, UK",
    tags: ["Branding", "Illustration"],
    client: "Pixxa Ltd",
    cover: require("../assets/covers/Pixxa-Journey_Board_Photo-1.webp"),
    images: [
      [
        { src: require("../assets/Pixxa-Journey_Board.webp"), ratio: 956 / 2048 },
        { src: require("../assets/Pixxa-Journey_Board_Photo-1.webp"), ratio: 2000 / 1500 },
      ],
      [
        { src: require("../assets/Pixxa-Journey_Board_Photo-2.webp"), ratio: 1536 / 1152 },
        { src: require("../assets/Pixxa-Journey_Board_Photo-3.webp"), ratio: 1536 / 1152 },
      ],
    ],
    graphicTools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    codingTools: [],
    description: [
      "A board for PIXXA, a pizza-by-the-slice restaurant in London, that tells every step of the journey of a pizza, from the dough in the kitchen to the slice on the plate.",
      "I drew the icons, printed them on vinyl with a plotter and applied them to a wooden board painted black: a rustic blackboard that suits a pizza place.",
    ],
  },
];
