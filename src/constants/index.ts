import {
  FaGlobe,
  FaList,
  FaCode,
  FaBrain,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaDownload,
  FaMailBulk,
} from "react-icons/fa";
import nowaysThumbnail from "../assets/noways-thumbnail.svg";
import terraformImage from "../assets/terraform.svg";
import terraformModel from "../assets/terraform.glb?url";
import type {
  CaseStudyText,
  Credit,
  ExperienceCard,
  ExperienceTab,
  HeroWord,
  Language,
  NavBarImage,
  NavLink,
  Project,
  SectionHeader,
  TechIconDef,
  TechStackGroup,
  Translated,
  VideoClip,
  WindowLabel,
} from "../types";
import { resolveBucketUrl } from "./bucket";

const BUCKET_URL = resolveBucketUrl(
  import.meta.env.VITE_MODE,
  import.meta.env.VITE_BUCKET_URL
);

const assetsPaths = {
  files: {
    resume: `${BUCKET_URL}/files/kalev-keil-resume.pdf`,
  },
  fonts: {
    mona_sans_extralight_regular: `${BUCKET_URL}/fonts/Mona_Sans_ExtraLight_Regular.json`,
    mona_sans_extralight_italic: `${BUCKET_URL}/fonts/Mona_Sans_ExtraLight_Italic.json`,
  },
  images: {
    logo: `${BUCKET_URL}/images/kk-logo.svg`,
    bg: `${BUCKET_URL}/images/bg.png`,
    star: `${BUCKET_URL}/images/star.png`,
    arrowDown: `${BUCKET_URL}/images/arrow-down.svg`,
    roomPreview: `${BUCKET_URL}/images/room-preview.webp`,
    heroWords: {
      ideas: `${BUCKET_URL}/images/ideas.svg`,
      concepts: `${BUCKET_URL}/images/concepts.svg`,
      designs: `${BUCKET_URL}/images/designs.svg`,
      code: `${BUCKET_URL}/images/code.svg`,
    },
    desktop: {
      folder: `${BUCKET_URL}/images/folder.svg`,
      videos: `${BUCKET_URL}/images/videos.svg`,
      credits: `${BUCKET_URL}/images/credits.svg`,
      resume: `${BUCKET_URL}/images/resume.png`,
      mail: `${BUCKET_URL}/images/mail.webp`,
      logo: `${BUCKET_URL}/images/kk-logo.svg`,
    },
    profile_pics: [
      `${BUCKET_URL}/images/kalev.png`,
      `${BUCKET_URL}/images/kalev-football.jpg`,
    ],
    logos: {
      noways_icon: `${BUCKET_URL}/images/logos/noways-icon.jpeg`,
      noways_logo: `${BUCKET_URL}/images/logos/noways.png`,
      cavitry_icon: `${BUCKET_URL}/images/logos/cavitry-icon.svg`,
      cavitry_logo: `${BUCKET_URL}/images/logos/cavitry.svg`,
      epita_icon: `${BUCKET_URL}/images/logos/epita-icon.png`,
      epita_logo: `${BUCKET_URL}/images/logos/epita.png`,
      guardian_life_logo: `${BUCKET_URL}/images/logos/guardian-life.webp`,
      harvard_icon: `${BUCKET_URL}/images/logos/harvard-icon.png`,
      harvard_logo: `${BUCKET_URL}/images/logos/harvard.svg`,
      nvidia_icon: `${BUCKET_URL}/images/logos/nvidia-icon.png`,
      nvidia_logo: `${BUCKET_URL}/images/logos/nvidia.png`,
      qrc_icon: `${BUCKET_URL}/images/logos/qrc-icon.webp`,
      qrc_logo: `${BUCKET_URL}/images/logos/qrc.png`,
      solutionsconsuling_logo: `${BUCKET_URL}/images/logos/solutionsconsulting.png`,
      tsz_logo: `${BUCKET_URL}/images/logos/tsz.svg`,
    },
    projects: {
      magneticmoments: [
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-1.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-2.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-3.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-4.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-5.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-6.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-7.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-8.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-9.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-10.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-11.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-12.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-13.webp`,
        `${BUCKET_URL}/images/projects/magneticmoments/magneticmoments-14.webp`,
      ],
      longxiao: [
        `${BUCKET_URL}/images/projects/longxiao/longxiao-1.webp`,
        `${BUCKET_URL}/images/projects/longxiao/longxiao-2.webp`,
        `${BUCKET_URL}/images/projects/longxiao/longxiao-3.webp`,
      ],
      amazon: [
        `${BUCKET_URL}/images/projects/amazon/amazon-1.png`,
        `${BUCKET_URL}/images/projects/amazon/amazon-2.png`,
        `${BUCKET_URL}/images/projects/amazon/amazon-3.png`,
        `${BUCKET_URL}/images/projects/amazon/amazon-4.png`,
        `${BUCKET_URL}/images/projects/amazon/amazon-5.png`,
        `${BUCKET_URL}/images/projects/amazon/amazon-6.png`,
        `${BUCKET_URL}/images/projects/amazon/amazon-7.png`,
      ],
      epidashboard: [
        `${BUCKET_URL}/images/projects/epidashboard/epidashboard-1.png`,
        `${BUCKET_URL}/images/projects/epidashboard/epidashboard-2.png`,
        `${BUCKET_URL}/images/projects/epidashboard/epidashboard-3.png`,
        `${BUCKET_URL}/images/projects/epidashboard/epidashboard-4.png`,
        `${BUCKET_URL}/images/projects/epidashboard/epidashboard-5.png`,
      ],
      netflix: [
        `${BUCKET_URL}/images/projects/netflix/netflix-1.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-2.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-3.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-4.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-5.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-6.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-7.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-8.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-9.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-10.png`,
        `${BUCKET_URL}/images/projects/netflix/netflix-11.png`,
      ],
      options: [
        `${BUCKET_URL}/images/projects/options/options-1.png`,
        `${BUCKET_URL}/images/projects/options/options-2.png`,
        `${BUCKET_URL}/images/projects/options/options-3.png`,
        `${BUCKET_URL}/images/projects/options/options-4.png`,
        `${BUCKET_URL}/images/projects/options/options-5.png`,
        `${BUCKET_URL}/images/projects/options/options-6.png`,
        `${BUCKET_URL}/images/projects/options/options-7.png`,
        `${BUCKET_URL}/images/projects/options/options-8.png`,
        `${BUCKET_URL}/images/projects/options/options-9.png`,
      ],
      pokebattle: [
        `${BUCKET_URL}/images/projects/pokebattle/pokebattle-1.png`,
        `${BUCKET_URL}/images/projects/pokebattle/pokebattle-2.png`,
        `${BUCKET_URL}/images/projects/pokebattle/pokebattle-3.png`,
        `${BUCKET_URL}/images/projects/pokebattle/pokebattle-4.png`,
        `${BUCKET_URL}/images/projects/pokebattle/pokebattle-5.png`,
      ],
      statroom: [
        `${BUCKET_URL}/images/projects/statroom/statroom-1.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-2.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-3.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-4.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-5.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-6.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-7.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-8.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-9.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-10.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-11.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-12.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-13.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-14.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-15.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-16.png`,
        `${BUCKET_URL}/images/projects/statroom/statroom-17.png`,
      ],
      tictactoe: [
        `${BUCKET_URL}/images/projects/tictactoe/tictactoe-1.png`,
        `${BUCKET_URL}/images/projects/tictactoe/tictactoe-2.png`,
        `${BUCKET_URL}/images/projects/tictactoe/tictactoe-3.png`,
        `${BUCKET_URL}/images/projects/tictactoe/tictactoe-4.png`,
      ],
      twitter: [
        `${BUCKET_URL}/images/projects/twitter/twitter-1.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-2.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-3.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-4.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-5.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-6.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-7.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-8.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-9.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-10.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-11.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-12.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-13.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-14.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-15.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-16.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-17.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-18.png`,
        `${BUCKET_URL}/images/projects/twitter/twitter-19.png`,
      ],
      uber: [
        `${BUCKET_URL}/images/projects/uber/uber-1.png`,
        `${BUCKET_URL}/images/projects/uber/uber-2.png`,
        `${BUCKET_URL}/images/projects/uber/uber-3.png`,
        `${BUCKET_URL}/images/projects/uber/uber-4.png`,
        `${BUCKET_URL}/images/projects/uber/uber-5.png`,
        `${BUCKET_URL}/images/projects/uber/uber-6.png`,
        `${BUCKET_URL}/images/projects/uber/uber-7.png`,
        `${BUCKET_URL}/images/projects/uber/uber-8.png`,
        `${BUCKET_URL}/images/projects/uber/uber-9.png`,
        `${BUCKET_URL}/images/projects/uber/uber-10.png`,
        `${BUCKET_URL}/images/projects/uber/uber-11.png`,
        `${BUCKET_URL}/images/projects/uber/uber-12.png`,
        `${BUCKET_URL}/images/projects/uber/uber-13.png`,
        `${BUCKET_URL}/images/projects/uber/uber-14.png`,
        `${BUCKET_URL}/images/projects/uber/uber-15.png`,
        `${BUCKET_URL}/images/projects/uber/uber-16.png`,
        `${BUCKET_URL}/images/projects/uber/uber-17.png`,
      ],
    },
  },
  videos: {
    projects: {
      pokebattle: `${BUCKET_URL}/videos/projects/pokebattle-demo.mp4`,
      statroom: `${BUCKET_URL}/videos/projects/statroom-demo.mp4`,
      uber: `${BUCKET_URL}/videos/projects/uber-demo.mp4`,
    },
    clips: [
      `${BUCKET_URL}/videos/clips/hv1.MOV`,
      `${BUCKET_URL}/videos/clips/hv2.MOV`,
      `${BUCKET_URL}/videos/clips/hv3.MOV`,
      `${BUCKET_URL}/videos/clips/hv4.MOV`,
      `${BUCKET_URL}/videos/clips/hv5.MOV`,
      `${BUCKET_URL}/videos/clips/hv6.MOV`,
      `${BUCKET_URL}/videos/clips/hv7.MOV`,
      `${BUCKET_URL}/videos/clips/hv8.MOV`,
      `${BUCKET_URL}/videos/clips/hv9.MOV`,
      `${BUCKET_URL}/videos/clips/hv10.MOV`,
      `${BUCKET_URL}/videos/clips/hv11.MOV`,
      `${BUCKET_URL}/videos/clips/hv12.MOV`,
      `${BUCKET_URL}/videos/clips/hv13.MOV`,
      `${BUCKET_URL}/videos/clips/hv14.MOV`,
      `${BUCKET_URL}/videos/clips/hv15.MOV`,
      `${BUCKET_URL}/videos/clips/hv16.MOV`,
      `${BUCKET_URL}/videos/clips/hv17.MOV`,
      `${BUCKET_URL}/videos/clips/hv18.MOV`,
      `${BUCKET_URL}/videos/clips/hv19.MOV`,
      `${BUCKET_URL}/videos/clips/hv20.MOV`,
      `${BUCKET_URL}/videos/clips/hv21.MOV`,
    ],
  },
  sounds: {
    click: `${BUCKET_URL}/sounds/click.mp3`,
  },

  models: {
    hero: {
      bedroom: `${BUCKET_URL}/models/hero/bedroom.glb`,
      cleats: `${BUCKET_URL}/models/hero/cleats.glb`,
      dumbbell: `${BUCKET_URL}/models/hero/dumbbell.glb`,
      football: `${BUCKET_URL}/models/hero/football.glb`,
      pikachu: `${BUCKET_URL}/models/hero/pikachu.glb`,
      rubik: `${BUCKET_URL}/models/hero/rubik.glb`,
      spiderman: `${BUCKET_URL}/models/hero/spiderman.glb`,
      ttflag: `${BUCKET_URL}/models/hero/ttflag.glb`,
      trophy: `${BUCKET_URL}/models/hero/trophy.glb`,
      armando: `${BUCKET_URL}/models/hero/armando.glb`,
    },
    skills: {
      aws: `${BUCKET_URL}/models/skills/aws.glb`,
      azure: `${BUCKET_URL}/models/skills/azure.glb`,
      csharp: `${BUCKET_URL}/models/skills/csharp.glb`,
      django: `${BUCKET_URL}/models/skills/django.glb`,
      docker: `${BUCKET_URL}/models/skills/docker.glb`,
      dotnet: `${BUCKET_URL}/models/skills/dotnet.glb`,
      express: `${BUCKET_URL}/models/skills/express.glb`,
      fastapi: `${BUCKET_URL}/models/skills/fastapi.glb`,
      firebase: `${BUCKET_URL}/models/skills/firebase.glb`,
      flask: `${BUCKET_URL}/models/skills/flask.glb`,
      gcp: `${BUCKET_URL}/models/skills/gcp.glb`,
      git: `${BUCKET_URL}/models/skills/git.glb`,
      htmx: `${BUCKET_URL}/models/skills/htmx.glb`,
      javascript: `${BUCKET_URL}/models/skills/javascript.glb`,
      mongodb: `${BUCKET_URL}/models/skills/mongodb.glb`,
      mysql: `${BUCKET_URL}/models/skills/mysql.glb`,
      neo4j: `${BUCKET_URL}/models/skills/neo4j.glb`,
      next: `${BUCKET_URL}/models/skills/next.glb`,
      php: `${BUCKET_URL}/models/skills/php.glb`,
      postgresql: `${BUCKET_URL}/models/skills/postgresql.glb`,
      python: `${BUCKET_URL}/models/skills/python.glb`,
      qc: `${BUCKET_URL}/models/skills/qc.glb`,
      react: `${BUCKET_URL}/models/skills/react.glb`,
      redis: `${BUCKET_URL}/models/skills/redis.glb`,
      rust: `${BUCKET_URL}/models/skills/rust.glb`,
      sql: `${BUCKET_URL}/models/skills/sql.glb`,
      sqlite: `${BUCKET_URL}/models/skills/sqlite.glb`,
      streamlit: `${BUCKET_URL}/models/skills/streamlit.glb`,
      tailwind: `${BUCKET_URL}/models/skills/tailwind.glb`,
      three: `${BUCKET_URL}/models/skills/three.glb`,
      typescript: `${BUCKET_URL}/models/skills/typescript.glb`,
    },
    skills_as_img: {
      aws: `${BUCKET_URL}/models/skills_img/aws.svg`,
      azure: `${BUCKET_URL}/models/skills_img/azure.svg`,
      csharp: `${BUCKET_URL}/models/skills_img/csharp.svg`,
      django: `${BUCKET_URL}/models/skills_img/django.svg`,
      docker: `${BUCKET_URL}/models/skills_img/docker.svg`,
      dotnet: `${BUCKET_URL}/models/skills_img/dotnet.png`,
      express: `${BUCKET_URL}/models/skills_img/express.png`,
      fastapi: `${BUCKET_URL}/models/skills_img/fastapi.svg`,
      firebase: `${BUCKET_URL}/models/skills_img/firebase.svg`,
      flask: `${BUCKET_URL}/models/skills_img/flask.png`,
      gcp: `${BUCKET_URL}/models/skills_img/gcp.png`,
      git: `${BUCKET_URL}/models/skills_img/git.svg`,
      htmx: `${BUCKET_URL}/models/skills_img/htmx.png`,
      javascript: `${BUCKET_URL}/models/skills_img/javascript.svg`,
      mongodb: `${BUCKET_URL}/models/skills_img/mongodb.svg`,
      mysql: `${BUCKET_URL}/models/skills_img/mysql.svg`,
      neo4j: `${BUCKET_URL}/models/skills_img/neo4j.png`,
      next: `${BUCKET_URL}/models/skills_img/next.png`,
      php: `${BUCKET_URL}/models/skills_img/php.png`,
      postgresql: `${BUCKET_URL}/models/skills_img/postgresql.svg`,
      python: `${BUCKET_URL}/models/skills_img/python.svg`,
      qc: `${BUCKET_URL}/models/skills_img/qc.png`,
      react: `${BUCKET_URL}/models/skills_img/react.svg`,
      redis: `${BUCKET_URL}/models/skills_img/redis.svg`,
      rust: `${BUCKET_URL}/models/skills_img/rust.png`,
      sql: `${BUCKET_URL}/models/skills_img/sql.png`,
      sqlite: `${BUCKET_URL}/models/skills_img/sqlite.png`,
      streamlit: `${BUCKET_URL}/models/skills_img/streamlit.svg`,
      tailwind: `${BUCKET_URL}/models/skills_img/tailwind.svg`,
      three: `${BUCKET_URL}/models/skills_img/three.png`,
      typescript: `${BUCKET_URL}/models/skills_img/typescript.svg`,
    },
  },
};

// contact info
const contactInfo = {
  email: "contact@kalevkeil.com",
  github: "https://github.com/kodev8",
  linkedin: "https://linkedin.com/in/kalev-keil",
  resume: assetsPaths.files.resume,
};

const videos: VideoClip[] = assetsPaths.videos.clips.map((video, index) => ({
  title: `Clip ${index + 1}`,
  url: video,
  type: "local",
}));

// ---------------------------------- NAV BAR ----------------------------------
const navLinksTranslations: Record<string, NavLink> = {
  about: {
    href: "#about",
    Icon: FaGlobe,
    title: {
      en: "About",
      fr: "À propos",
    },
  },
  experience: {
    href: "#experience",
    Icon: FaList,
    title: {
      en: "Experience",
      fr: "Expérience",
    },
  },
  projects: {
    href: "#projects",
    Icon: FaCode,
    title: {
      en: "Projects",
      fr: "Projets",
    },
  },
  skills: {
    href: "#skills",
    Icon: FaBrain,
    title: {
      en: "Skills",
      fr: "Compétences",
    },
  },
  contact: {
    href: "#contact",
    Icon: FaMailBulk,
    title: {
      en: "Contact",
      fr: "Contact",
    },
  },
  email: {
    href: `mailto:${contactInfo.email}`,
    Icon: FaEnvelope,
    title: {
      en: "Email",
      fr: "Email",
    },
  },
  linkedin: {
    href: contactInfo.linkedin,
    Icon: FaLinkedin,
    title: {
      en: "LinkedIn",
      fr: "LinkedIn",
    },
  },
  github: {
    href: contactInfo.github,
    Icon: FaGithub,
    title: {
      en: "GitHub",
      fr: "GitHub",
    },
  },
  resume: {
    href: contactInfo.resume,
    Icon: FaDownload,
    title: {
      en: "Download Resume",
      fr: "Télécharger le CV",
    },
  },
};

const navLinks = Object.keys(navLinksTranslations).map(
  (key) => navLinksTranslations[key]
);

const topNavLinks = [
  navLinksTranslations.about,
  navLinksTranslations.experience,
  navLinksTranslations.projects,
  navLinksTranslations.skills,
];

const navBarImages: NavBarImage[] = [
  {
    src: assetsPaths.images.profile_pics[0],
    alt: {
      en: "Professional Me",
      fr: "Moi - professionnel",
    },
  },
  {
    src: assetsPaths.images.profile_pics[1],
    alt: {
      en: "Football Me",
      fr: "Moi - football",
    },
  },
];

// ---------------------------------- HERO ----------------------------------
const heroWords: Record<string, Translated> = {
  engineering: {
    en: "Engineering",
    fr: "Ingénierie",
  },
  innovativeSolutions: {
    en: "into Innovative Solutions",
    fr: "vers des solutions innovantes",
  },
  greeting: {
    en: "Hi, I'm Kalev —",
    fr: "Salut, je suis Kalev —",
  },
  fullStackDeveloper: {
    en: "a full-stack developer based in Paris, France.",
    fr: "un développeur full-stack basé à Paris, France.",
  },
  currently: {
    en: "I'm currently working at",
    fr: "Je travaille actuellement chez",
  },
  lookingFor: {
    en: "looking for a full-time internship",
    fr: "à la recherche d'un stage de 6 mois",
  },
  opportunities: {
    en: "where I can apply my skills, learn, and contribute to real-world projects.",
    fr: "où je peux appliquer mes compétences, apprendre et contribuer à des projets du monde réel.",
  },
  softwareEngineer: {
    en: "a software engineer based in Paris, France.",
    fr: "un ingénieur logiciel basé à Paris, France.",
  },
  noways: {
    en: "Noways",
    fr: "Noways",
  },
  focus: {
    en: "focusing on",
    fr: "spécialisé dans",
  },
  cloudandnetwork: {
    en: "cloud engineering and network security.",
    fr: "l'ingénierie cloud et la sécurité réseau.",
  },
  openToWork: {
    en: "Open to software engineering roles in Paris",
    fr: "À l'écoute d'un poste d'ingénieur logiciel à Paris",
  },
  viewCaseStudy: {
    en: "See what I built at Noways",
    fr: "Voir ce que j'ai construit chez Noways",
  },
  viewProjects: {
    en: "View my projects",
    fr: "Voir mes projets",
  },
  aboutMeIndicator: {
    en: "The scene below is a 3D model of my room to help you learn more about me outside of work. Click on ringed items or the monitor!",
    fr: "La scène ci-dessous est un modèle 3D de ma chambre pour vous aider à en savoir plus sur moi en dehors du travail. Cliquez sur les objets entourés ou le moniteur!",
  },
  wantToKnowMore: {
    en: "Want to know more about me outside of work?",
    fr: "Voulez-vous en savoir plus sur moi en dehors du travail?",
  },
  clickToExplore: {
    en: "Click to explore my space outside work — my hobbies, interests, and personal life by interacting with the items in the room.",
    fr: "Cliquez pour explorer mon espace en dehors du travail — mes loisirs, mes intérêts et ma vie personnelle en interagissant avec les objets dans la pièce.",
  },
  enterMyRoom: {
    en: "Enter My Room",
    fr: "Entrer dans ma chambre",
  },
  newTab: {
    en: "new",
    fr: "nouveau",
  },
  roomLoading: {
    en: "Loading the room",
    fr: "Chargement de la pièce",
  },
  roomPreviewAlt: {
    en: "A 3D model of my room: desk with a lit monitor, bookshelf, guitar and football boots.",
    fr: "Un modèle 3D de ma chambre : bureau avec un écran allumé, étagère, guitare et crampons de football.",
  },
};

const wordsInitial: Translated<HeroWord[]> = {
  en: [
    { text: "Ideas", imgPath: assetsPaths.images.heroWords.ideas },
    { text: "Concepts", imgPath: assetsPaths.images.heroWords.concepts },
    { text: "Designs", imgPath: assetsPaths.images.heroWords.designs },
    { text: "Code", imgPath: assetsPaths.images.heroWords.code },
  ],
  fr: [
    { text: "Idées", imgPath: assetsPaths.images.heroWords.ideas },
    { text: "Concepts", imgPath: assetsPaths.images.heroWords.concepts },
    { text: "Designs", imgPath: assetsPaths.images.heroWords.designs },
    { text: "Code", imgPath: assetsPaths.images.heroWords.code },
  ],
};

const words: Translated<HeroWord[]> = {
  en: [...wordsInitial.en, ...wordsInitial.en],
  fr: [...wordsInitial.fr, ...wordsInitial.fr],
};

// ---------------------------------- HERO_EXPERIENCE ----------------------------------

const aboutMe: Record<string, Translated> = {
  pikachu: {
    en: "I've been a Pokémon fan since I was younger, starting with Pokémon Red on the Game Boy and continuing through to Leaf Green. I even created a game called <a href='https://kodev8.itch.io/pokebattle' target='_blank'>Pokebattle</a> using Python and Pygame, a small replica of the early Pokémon games (you can check it in the projects section).",
    fr: "Je suis un fan de Pokémon depuis que j'étais plus jeune, commençant par Pokémon Rouge sur Game Boy et continuant avec Pokémon Vert Feuille. J'ai même créé un jeu appelé <a href='https://kodev8.itch.io/pokebattle' target='_blank'>Pokebattle</a> en utilisant Python et Pygame, une petite réplique des premiers jeux Pokémon (vous pouvez la vérifier dans la section projets).",
  },

  football: {
    en: "Football has been a huge part of my life, and it's given me the opportunity to travel the world, from Portugal to France to the UK. I've even played semi-professionally! Football is not just a hobby, it's a passion that will always be a part of me. You can check the monitor for some clips of me playing (from a long time ago😅)",
    fr: "Le football a été une partie importante de ma vie, et il m'a permis de voyager dans le monde, de Portugal à la France et au Royaume-Uni. J'ai même joué semi-professionnellement ! Le football n'est pas juste un loisir, c'est une passion qui sera toujours une partie de moi. Vous pouvez vérifier le moniteur pour quelques clips de moi qui jouent (il y a longtemps maintenant😅)",
  },

  rubik: {
    en: "The Rubik's Cube sparked my interest in algorithms at a young age. I keep one at my desk to practice occasionally. I'm even building a virtual Rubik's Cube solver for my website.",
    fr: "Le cube de Rubik a suscité mon intérêt pour les algorithmes dès mon enfance. Je garde un cube à mon bureau pour m'entraîner occasionnellement. Je construis même un solveur de cube de Rubik virtuel pour mon site web.",
  },

  lego: {
    en: "I recently built a Lego Spiderman that I got at a Christmas market here in Paris. I enjoy the simple yet satisfying puzzles Lego provides, whether solo or with friends—it's a fun and relaxing activity.",
    fr: "Je construis récemment un Lego Spiderman que j'ai acheté à un marché de Noël ici à Paris. J'apprécie les puzzles simples mais satisfaisants que Lego offre, que ce soit en solo ou avec des amis—c'est une activité amusante et relaxante.",
  },

  trophy: {
    en: "The World Cup, football's biggest prize! My friends bought me this 2,842-piece Lego set for my birthday, and it took me 12 hours straight to build. PS: Trinidad and Tobago made it to the 2006 edition in Germany, and the ball on my floor is the match ball from that tournament.",
    fr: "La Coupe du monde, le plus grand trophée du football ! Mes amis m'ont offert ce Lego de 2 842 pièces pour mon anniversaire, et il m'a fallu 12 heures d'affilée pour le construire. PS : Trinité-et-Tobago s'est qualifiée pour l'édition 2006 en Allemagne, et le ballon posé par terre est le ballon officiel de ce tournoi.",
  },

  armando: {
    en: "Meet Armando, my pothos! He keeps me company at my desk while I code. I received him as a gift from my friend, and he's been a great addition to my workspace. I enjoy taking care of him and watching him grow.",
    fr: "Voici Armando, mon pothos ! Il me tient compagnie à mon bureau pendant que je code. C'est un cadeau d'une amie, et il a vraiment embelli mon espace de travail. J'aime prendre soin de lui et le regarder grandir.",
  },

  trinidad: {
    en: "Born and raised in <a href='https://en.wikipedia.org/wiki/Trinidad_and_Tobago' target='_blank'>Trinidad and Tobago</a>! I'm proud to be 'Trini to d bone!'",
    fr: "Né et élevé à <a href='https://en.wikipedia.org/wiki/Trinidad_and_Tobago' target='_blank'>Trinidad and Tobago</a>! Je suis fier de dire que je suis 'Trini to d bone!'",
  },

  gym: {
    en: "As an athlete also, I spend a lot of time in the gym to keep fit and stay healthy. I've been lifting for a while to compliment my football training and have always enjoyed it.",
    fr: "En tant qu'un athlète aussi, je passe beaucoup de temps au gymnase pour rester en forme et en bonne santé. Je fais du lifting depuis un moment pour complémenter mon entraînement de football et j'ai toujours aimé ça.",
  },
};

const canvasWarning: Translated = {
  en: "This experience is best viewed on a larger screen! But you can still try ;)",
  fr: "Cette expérience est mieux vue sur un écran plus grand! Mais vous pouvez toujours essayer ;)",
};

const credits: Credit[] = [
  {
    name: "Lama Dev",
    url: "https://www.youtube.com/watch?v=KGCMSaEWPVs",
    msg: {
      en: "Thanks for helping me get started!",
      fr: "Merci pour m'avoir aidé à commencer!",
    },
  },
  {
    name: "Javascript Mastery",
    url: "https://www.youtube.com/watch?v=E-fdPfRxkzQ&t=6103s&pp=ygUXanMgbWFzdGVyeSAzZCBwb3J0Zm9saW8%3D",
    msg: {
      en: "Thanks for the inspiration for layout and design!",
      fr: "Merci pour l'inspiration pour le layout et le design!",
    },
  },
  {
    name: "Joan Ramos Refusta",
    url: "https://joanramosrefusta.com",
    msg: {
      en: "Thanks for the cool interactive ideas!",
      fr: "Merci pour les idées interactives cool!",
    },
  },
  {
    name: "Sketch Fab",
    url: "https://sketchfab.com",
    msg: {
      en: "Thanks to all the 3d designer for their models (I have no clue how to make them)",
      fr: "Merci à tous les designers 3D pour leurs modèles (je n'ai aucune idée de la façon de les faire)",
    },
  },
];

const windowLabels: Record<string, WindowLabel> = {
  projects: {
    header: {
      en: "Projects",
      fr: "Projets",
    },
    icon: assetsPaths.images.desktop.folder,
  },
  videos: {
    header: {
      en: "Videos",
      fr: "Vidéos",
    },
    icon: assetsPaths.images.desktop.videos,
  },
  credits: {
    header: {
      en: "Credits",
      fr: "Crédits",
    },
    icon: assetsPaths.images.desktop.credits,
  },
  resume: {
    header: {
      en: "Resume",
      fr: "CV",
    },
    icon: assetsPaths.images.desktop.resume,
  },
  contact: {
    header: {
      en: "Contact",
      fr: "Contact",
    },
    icon: assetsPaths.images.desktop.mail,
  },
};

const desktopProjectsText: Record<string, Translated> = {
  backToProjects: {
    en: "Back to Projects",
    fr: "Retour aux Projets",
  },
  aboutThisProject: {
    en: "All about this project",
    fr: "Tout sur ce projet",
  },
};

// Strings for the monitor's pretend operating systems.
const desktopOsText: Record<string, Translated> = {
  chooseTitle: { en: "Pick a desktop", fr: "Choisissez un bureau" },
  chooseHint: {
    en: "Same apps, two looks. You can switch any time.",
    fr: "Mêmes applis, deux styles. Changez quand vous voulez.",
  },
  booting: { en: "Starting up…", fr: "Démarrage…" },
  switchToWindows: { en: "Switch to Windows", fr: "Passer à Windows" },
  switchToMac: { en: "Switch to macOS", fr: "Passer à macOS" },
  pinned: { en: "Pinned", fr: "Épinglé" },
  search: { en: "Search apps", fr: "Rechercher" },
  noResults: { en: "No apps found", fr: "Aucune appli" },
  close: { en: "Close", fr: "Fermer" },
  minimize: { en: "Minimize", fr: "Réduire" },
  maximize: { en: "Maximize", fr: "Agrandir" },
  restore: { en: "Restore", fr: "Restaurer" },
  start: { en: "Start", fr: "Démarrer" },
  file: { en: "File", fr: "Fichier" },
  window: { en: "Window", fr: "Fenêtre" },
  help: { en: "Help", fr: "Aide" },
  finder: { en: "Finder", fr: "Finder" },
};

const viewLiveText: Translated = {
  en: "View Live",
  fr: "Voir en action",
};

const viewGitHubText: Translated = {
  en: "View GitHub",
  fr: "Voir sur GitHub",
};

const previousText: Translated = {
  en: "Previous",
  fr: "Précédent",
};

const nextText: Translated = {
  en: "Next",
  fr: "Suivant",
};

const contactText: Translated = {
  en: "Contact Me",
  fr: "Contactez-moi",
};

const introText: Record<string, Translated> = {
  skip: { en: "Skip intro", fr: "Passer l'intro" },
};

const contactRoutesText: Record<string, Translated> = {
  email: { en: "Email", fr: "Email" },
  linkedin: { en: "LinkedIn", fr: "LinkedIn" },
  github: { en: "GitHub", fr: "GitHub" },
  resume: { en: "Résumé", fr: "CV" },
  resumeValue: { en: "Download PDF", fr: "Télécharger le PDF" },
};

const motionToggleText: Record<string, Translated> = {
  reduce: {
    en: "Reduce animation",
    fr: "Réduire les animations",
  },
  restore: {
    en: "Turn animation back on",
    fr: "Réactiver les animations",
  },
};

const downloadResumeText: Translated = {
  en: "Download Resume",
  fr: "Télécharger le CV",
};

// ---------------------------------- EXPERIENCE ----------------------------------

const experienceText: Record<string, Translated> = {
  details: {
    en: "Details",
    fr: "Détails",
  },
  caseStudy: {
    en: "See the case study",
    fr: "Voir l'étude de cas",
  },
};

const expWorkCards: ExperienceCard[] = [
  {
    caseStudy: "noways",
    logoPath: assetsPaths.images.logos.noways_logo,
    imgScale: 0.8,
    iconPath: assetsPaths.images.logos.noways_icon,
    title: {
      en: "Software Engineer",
      fr: "Ingénieur Logiciel",
    },
    date: {
      en: "July 2025 - Present",
      fr: "Juillet 2025 - Présent",
    },
    location: {
      en: "Noways, Paris, France",
      fr: "Noways, Paris, France",
    },
    details: {
      en: [
        "Built the network reachability simulator for major hyperscalers (AWS, GCP, Azure), and scaled its attack-path analysis to millions of pairs, cutting a full run from days to under 2 hours.",
        "Built an in-house data lake for a flow-log ingestion and analysis pipeline that turns raw network traffic into application dependencies and flags undeclared outside parties, cutting log storage 24x.",
        "Built a zero-shot LLM pipeline that maps cloud resources to business applications, matching a reference mapping with 98% accuracy.",
        "Built a shift-left CI/CD validation tool that detects when a planned Terraform change opens a new exposure.",
      ],
      fr: [
        "Développement du simulateur d'accessibilité réseau pour les principaux hyperscalers (AWS, GCP, Azure), et passage à l'échelle de son analyse des chemins d'attaque à des millions de paires, d'une durée de plusieurs jours à moins de 2 heures.",
        "Développement d'un data lake interne pour un pipeline de journaux réseau qui transforme le trafic brut en dépendances applicatives et signale les tiers non déclarés, avec 24 fois moins de stockage.",
        "Développement d'un pipeline LLM zero-shot qui associe les ressources cloud aux applications métier, concordant à 98 % avec une association de référence.",
        "Création d'un outil de validation CI/CD qui détecte lorsqu'un changement Terraform prévu crée une nouvelle exposition.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.cavitry_logo,
    imgScale: 0.8,
    iconPath: assetsPaths.images.logos.cavitry_icon,
    title: {
      en: "Data Analyst Assistant & Assistant Coach",
      fr: "Assistant Analyste de Données & Assistant Coach",
    },
    date: {
      en: "June 2023 - August 2023",
      fr: "Juin 2023 - Août 2023",
    },
    location: {
      en: "CA Vitry, France",
      fr: "CA Vitry, France",
    },
    details: {
      en: [
        "Provided reports and corrected player and club data, including licenses, finances, and schedules.",
        "Served as assistant coach for the U16 team during the 2022/2023 season.",
      ],
      fr: [
        "Fourni des rapports et corrigé les données des joueurs et des clubs, y compris les licences, les finances et les horaires.",
        "Servi comme assistant coach de l'équipe U16 pendant la saison 2022/2023.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.guardian_life_logo,
    iconPath: assetsPaths.images.logos.guardian_life_logo,
    title: {
      en: "Pension Assistant - Group Pensions Department",
      fr: "Assistant de Pension - Département des Pensions Groupées",
    },
    date: {
      en: "July 2020 - September 2020, January 2022 - June 2022",
      fr: "Juillet 2020 - Septembre 2020, Janvier 2022 - Juin 2022",
    },
    location: {
      en: "Guardian Life of The Caribbean Limited, Trinidad & Tobago",
      fr: "Guardian Life of The Caribbean Limited, Trinidad & Tobago",
    },
    details: {
      en: [
        "Entered employee data for multiple pension plans.",
        "Generated reports and performed data analysis for members and employers.",
      ],
      fr: [
        "Effectué l'entrée des données des employés pour plusieurs plans de pension.",
        "Généré des rapports et effectué une analyse des données des membres et des employeurs.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.solutionsconsuling_logo,
    iconPath: assetsPaths.images.logos.solutionsconsuling_logo,
    imgScale: 0.8,
    title: {
      en: "Data Entry Clerk",
      fr: "Assistant de Classement des Données",
    },
    date: {
      en: "June 2019 - July 2019",
      fr: "Juin 2019 - Juillet 2019",
    },
    location: {
      en: "Solutions Consulting, Trinidad & Tobago",
      fr: "Solutions Consulting, Trinidad & Tobago",
    },
    details: {
      en: [
        "Reconciled monthly and annual staff movement data.",
        "Identified and reported inconsistencies in source data.",
      ],
      fr: [
        "Réconcilié les données de mouvement des employés mensuelles et annuelles.",
        "Identifié et signalé les incohérences dans les données sources.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.tsz_logo,
    iconPath: assetsPaths.images.logos.tsz_logo,
    imgScale: 0.8,
    title: {
      en: "Administrative Assistant",
      fr: "Assistant Administratif",
    },
    date: {
      en: "July 2018 - August 2018",
      fr: "Juillet 2018 - Août 2018",
    },
    location: {
      en: "The School Zone, Trinidad & Tobago",
      fr: "The School Zone, Trinidad & Tobago",
    },
    details: {
      en: [
        "Coordinated packaging and distribution of school products.",
        "Handled filing and data entry responsibilities.",
        "Organized package delivery logistics.",
      ],
      fr: [
        "Coordiné le packaging et la distribution de produits scolaires.",
        "Géré les responsabilités de classement et d'entrée de données.",
        "Organisé les logistiques de livraison des colis.",
      ],
    },
  },
];

const expEducationCards: ExperienceCard[] = [
  {
    logoPath: assetsPaths.images.logos.epita_logo,
    iconPath: assetsPaths.images.logos.epita_icon,
    title: {
      en: "Bachelor of Computer Science",
      fr: "Licence en Informatique",
    },
    location: {
      en: "Paris, France",
      fr: "Paris, France",
    },
    institution: {
      en: "EPITA - School of Engineering and Computer Science",
      fr: "EPITA - École pour l'Informatique et les Technologies Avancées",
    },
    date: {
      en: "September 2022 - April 2026",
      fr: "Septembre 2022 - Avril 2026",
    },
    details: {
      en: [
        "Completed a comprehensive curriculum in computer science, including programming, data structures, algorithms, and software engineering.",
        "Gained hands-on experience through various projects and internships.",
        "Developed strong problem-solving skills and a solid foundation in computer science principles.",
      ],
      fr: [
        "Complété un cursus complet en informatique, y compris la programmation, les structures de données, les algorithmes et l'ingénierie logicielle.",
        "Acquis une expérience pratique grâce à divers projets et stages.",
        "Développé des compétences en résolution de problèmes et une solide base en principes de l'informatique.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.qrc_logo,
    iconPath: assetsPaths.images.logos.qrc_icon,
    imgScale: 2.5,
    title: {
      en: "6th Form Education (CAPE)",
      fr: "Éducation au 6ème Forme (CAPE)",
    },
    institution: {
      en: "Queen's Royal College",
      fr: "Queen's Royal College",
    },
    location: {
      en: "Port of Spain, Trinidad & Tobago",
      fr: "Port of Spain, Trinidad & Tobago",
    },
    date: {
      en: "September 2017 - June 2019",
      fr: "Septembre 2017 - Juin 2019",
    },
    details: {
      en: [
        "Subjects: Pure Mathematics, Chemistry, Physics, Communication Studies, Caribbean Studies.",
        "Graduated with all Grade 1s and A profiles.",
        "CAPE National Open Scholarship Recipient (2019).",
        "Trinidad and Tobago National Merit List in Chemistry and Caribbean Studies (2019).",
      ],
      fr: [
        "Matières: Mathématiques Pures, Chimie, Physique, Études des Communications, Études Caraïbes.",
        "Diplômé avec tous les grades 1 et des profils A.",
        "Bourse nationale d'ouverture du CAPE (2019).",
        "Liste nationale du Mérite de la République de Tobago en Chimie et Études Caraïbes (2019).",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.qrc_logo,
    iconPath: assetsPaths.images.logos.qrc_icon,
    imgScale: 2.5,
    title: {
      en: "High School Education (CSEC)",
      fr: "Éducation au Lycée (CSEC)",
    },
    institution: {
      en: "Queen's Royal College",
      fr: "Queen's Royal College",
    },
    location: {
      en: "Port of Spain, Trinidad & Tobago",
      fr: "Port of Spain, Trinidad & Tobago",
    },
    date: {
      en: "September 2012 - June 2017",
      fr: "Septembre 2012 - Juin 2017",
    },
    details: {
      en: [
        "Subjects: Mathematics, English A, Spanish, Chemistry, Physics, Biology, French, Additional Mathematics, Literature.",
        "Graduated with all Grade 1s and A profiles.",
        "First Place in Chemistry and Additional Mathematics at CSEC level (2017).",
      ],
      fr: [
        "Matières: Mathématiques, Anglais A, Espagnol, Chimie, Physique, Biologie, Français, Mathématiques Supplémentaires, Littérature.",
        "Diplômé avec tous les grades 1 et des profils A.",
        "Premier place en Chimie et Mathématiques Supplémentaires au niveau du CSEC (2017).",
      ],
    },
  },
];

const expCertifications: ExperienceCard[] = [
  {
    logoPath: assetsPaths.images.logos.nvidia_logo,
    iconPath: assetsPaths.images.logos.nvidia_icon,
    title: {
      en: "Data Parallelism: How to Train Deep Learning Models on Multiple GPUs",
      fr: "Parallélisme des Données: Comment Entraîner des Modèles de Deep Learning sur Plusieurs GPUs",
    },
    location: {
      en: "NVIDIA",
      fr: "NVIDIA",
    },
    date: {
      en: "April 2025",
      fr: "Avril 2025",
    },
    details: {
      en: [
        "Explored advanced techniques in distributing data across multiple GPUs to optimize performance in deep learning models.",
      ],
      fr: [
        "Exploré des techniques avancées pour distribuer les données sur plusieurs GPUs pour optimiser les performances des modèles de deep learning.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.nvidia_logo,
    iconPath: assetsPaths.images.logos.nvidia_icon,
    title: {
      en: "Fundamentals of Deep Learning",
      fr: "Fondamentaux du Deep Learning",
    },
    location: {
      en: "NVIDIA",
      fr: "NVIDIA",
    },
    date: {
      en: "February 2025",
      fr: "Février 2025",
    },
    details: {
      en: [
        "Covered core concepts in deep learning including neural networks, activation functions, and model evaluation.",
      ],
      fr: [
        "Couvert les concepts fondamentaux du deep learning incluant les réseaux de neurones, les fonctions d'activation et l'évaluation des modèles.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.nvidia_logo,
    iconPath: assetsPaths.images.logos.nvidia_icon,
    title: {
      en: "Fundamentals of Accelerated Data Science",
      fr: "Fondamentaux de la Science des Données avec Accélération GPU",
    },
    location: {
      en: "NVIDIA",
      fr: "NVIDIA",
    },
    date: {
      en: "October 2024",
      fr: "Octobre 2024",
    },
    details: {
      en: [
        "Learned how to leverage GPU acceleration for data preprocessing, visualization, and machine learning workflows.",
      ],
      fr: [
        "Appris à utiliser l'accélération GPU pour le prétraitement des données, la visualisation et les workflows de machine learning.",
      ],
    },
  },
  {
    logoPath: assetsPaths.images.logos.harvard_logo,
    iconPath: assetsPaths.images.logos.harvard_icon,
    title: {
      en: "CS50: Introduction to Computer Science",
      fr: "CS50: Introduction à la Science de l'Informatique",
    },
    location: {
      en: "Harvard University",
      fr: "Harvard University",
    },
    date: {
      en: "September 2020",
      fr: "Septembre 2020",
    },
    details: {
      en: [
        "Completed Harvard's renowned introductory course in computer science, covering C, Python, algorithms, data structures, and web development.",
      ],
      fr: [
        "Complété le cours de introduction à la science de l'informatique de Harvard, couvrant C, Python, algorithmes, structures de données et développement web.",
      ],
    },
  },
];

const experienceTabs: Record<string, ExperienceTab> = {
  work: {
    title: {
      en: "Work Experience",
      fr: "Expérience Professionnelle",
    },
    sub: {
      en: "My career overview",
      fr: "Mon parcours professionnel",
    },
    tabLabel: {
      en: "Work",
      fr: "Travail",
    },
  },
  education: {
    title: {
      en: "Education",
      fr: "Éducation",
    },
    sub: {
      en: "My academic journey",
      fr: "Mon parcours académique",
    },
    tabLabel: {
      en: "Education",
      fr: "Éducation",
    },
  },
  certifications: {
    title: {
      en: "Certifications",
      fr: "Certifications",
    },
    sub: {
      en: "My certifications & achievements",
      fr: "Mes certifications & réalisations",
    },
    tabLabel: {
      en: "Certifications",
      fr: "Certifications",
    },
  },
};

// ---------------------------------- PROJECTS ----------------------------------
const showCaseHeader: SectionHeader = {
  title: {
    en: "Projects",
    fr: "Projets",
  },
  sub: {
    en: "Things I've built",
    fr: "Ce que j'ai construit",
  },
};
const projects: Project[] = [
  // Proprietary: no repository, site or client screenshot to show, so the
  // dialog opens a written case study with playable demos instead.
  {
    id: 14,
    title: "Noways: Cloud Digital Twin",
    category: "professional",
    featured: true,
    caseStudy: "noways",
    desc: {
      en: "A digital model of a company's whole infrastructure (cloud, on-premises, enterprise architecture) that allows for risk analysis, stress testing and visualization of cloud dependencies without touching the production systems.",
      fr: "Un modèle digital de toute l'infrastructure d'une entreprise (cloud, on-premises, architecture d'entreprise) qui permet une analyse de risque, des tests de charge et une visualisation des dépendances cloud sans toucher les systèmes de production.",
    },
    stack: [
      "Python",
      "Terraform",
      "AWS",
      "GCP",
      "Azure",
      "Rust",
      "PostgreSQL",
      "TimescaleDB",
      "dbt",
      "FastAPI",
      "DuckDB",
      "vLLM",
      "Docker",
      "React",
      "TypeScript",
    ],
    thumbnail: nowaysThumbnail,
  },
  // Client work. Neither repository is public, so neither carries a githubUrl
  // or a readmeUrl — the live site is the only thing to link.
  {
    id: 12,
    title: "Hello Magnetic Co.",
    category: "professional",
    featured: true,
    desc: {
      en: "An e-commerce magnet ordering platform built for Hello Magnetic Co., a memory-making company in Trinidad & Tobago. Customers design a sheet of photo magnets from their phone, either through the online store or by scanning a QR code at a pop-up event booth, while vendors manage orders on a realtime dashboard with print-ready PDF generation, order emails and web push notifications. Built on Next.js and Supabase.",
      fr: "Une plateforme de commande de magnets construite pour Hello Magnetic Co., une entreprise de souvenirs à Trinidad & Tobago. Les clients composent une planche de magnets photo depuis leur téléphone, via la boutique en ligne ou en scannant un QR code sur le stand d'un événement pop-up, tandis que les vendeurs gèrent les commandes sur un tableau de bord en temps réel avec génération de PDF prêts à imprimer, emails de commande et notifications push. Construite avec Next.js et Supabase.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
      "Zustand",
    ],
    thumbnail: assetsPaths.images.projects.magneticmoments[0],
    carousel: assetsPaths.images.projects.magneticmoments,
    liveUrl: "https://hellomagnetic.co",
  },
  {
    id: 13,
    title: "Long Xiao Portfolio",
    category: "professional",
    desc: {
      en: "An academic portfolio for a Political Science PhD candidate at the University of Florida. Publications, working papers and a downloadable CV are organised into their own routes, with a layout that holds up from a phone to a lecture-hall projector.",
      fr: "Un portfolio universitaire pour un doctorant en science politique à l'Université de Floride. Publications, documents de travail et CV téléchargeable sont répartis en sections dédiées, avec une mise en page qui tient du téléphone au vidéoprojecteur.",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router"],
    thumbnail: assetsPaths.images.projects.longxiao[0],
    carousel: assetsPaths.images.projects.longxiao,
    liveUrl: "https://longxiao-lx.com",
  },
  {
    id: 1,
    title: "Statroom",
    category: "personal",
    featured: true,
    desc: {
      en: "A data analysis platform built with a modern tech stack. Statroom leverages LangGraph for AI-powered data analysis, with a React frontend and FastAPI backend. The application uses both Neo4j and MongoDB for different data storage needs.",
      fr: "Une plateforme d'analyse de données construite avec un stack moderne. Statroom utilise LangGraph pour l'analyse de données avec intelligence artificielle, avec un frontend React et un backend FastAPI. L'application utilise à la fois Neo4j et MongoDB pour différentes besoins de stockage de données.",
    },
    thumbnail: assetsPaths.images.projects.statroom[0],
    carousel: assetsPaths.images.projects.statroom,
    stack: [
      "Python",
      "Langgraph",
      "SQL",
      "FastAPI",
      "Express",
      "React",
      "Tailwind CSS",
      "Neo4j",
      "MongoDB",
      "TimescaleDB",
      "Shadcn/UI",
    ],
    videoPath: assetsPaths.videos.projects.statroom,
    githubUrl: "https://github.com/kodev8/statroom",
    readmeUrl: "https://raw.githubusercontent.com/kodev8/statroom/main/README.md",
  },
  {
    id: 2,
    title: "Options Tool",
    category: "personal",
    desc: {
      en: "A financial analysis tool for options trading built with Python and Streamlit. This tool leverages Yahoo Finance API to fetch real-time market data and uses Plotly for interactive data visualization, helping traders make informed decisions.",
      fr: "Une outil d'analyse financière pour le trading d'options construit avec Python et Streamlit. Cet outil utilise l'API Yahoo Finance pour récupérer des données de marché en temps réel et utilise Plotly pour la visualisation interactive des données, aidant les traders à prendre des décisions éclairées.",
    },
    stack: ["Python", "Streamlit", "Yahoo Finance API", "Plotly", "Pandas", "Numpy"],
    thumbnail: assetsPaths.images.projects.options[0],
    readmeUrl: "https://raw.githubusercontent.com/kodev8/options-tool/main/README.md",
    githubUrl: "https://github.com/kodev8/options-tool",
    liveUrl: "https://options-tool.streamlit.app/",
    carousel: assetsPaths.images.projects.options,
  },
  {
    id: 4,
    title: "Uber Klone",
    category: "personal",
    desc: {
      en: "A clone of the Uber ride-sharing platform built with Flask. This project implements key Uber features with a clean, responsive interface and SQL database integration.",
      fr: "Un clone de la plateforme de partage de trajets Uber construit avec Flask. Ce projet implémente les fonctionnalités clés d'Uber avec une interface propre et réactive et une intégration de base de données SQL.",
    },
    stack: ["Python", "Flask", "htmx", "SQL", "HTML", "CSS", "JavaScript"],
    thumbnail: assetsPaths.images.projects.uber[0],
    readmeUrl: "https://raw.githubusercontent.com/kodev8/uber-klone/main/README.md",
    videoPath: assetsPaths.videos.projects.uber,
    githubUrl: "https://github.com/kodev8/uber-klone",
    liveUrl: "https://uber-klone.onrender.com",
    carousel: assetsPaths.images.projects.uber,
  },
  {
    id: 6,
    title: "Pokebattle",
    category: "personal",
    desc: {
      en: "A Pokémon battle simulator built with Pygame. This game recreates the classic Pokémon battle experience with data from the PokeAPI, featuring turn-based combat and authentic Pokémon mechanics.",
      fr: "Un simulateur de combat Pokémon construit avec Pygame. Ce jeu redonne l'expérience de combat Pokémon classique avec des données de l'API PokeAPI, avec un combat basé sur les tours et des mécaniques Pokémon authentiques.",
    },
    stack: ["Python", "Pygame", "Pygbug", "PokeAPI"],
    thumbnail: assetsPaths.images.projects.pokebattle[0],
    videoPath: assetsPaths.videos.projects.pokebattle,
    githubUrl: "https://github.com/kodev8/pokebattle",
    readmeUrl: "https://raw.githubusercontent.com/kodev8/pokebattle/main/README.md",
    liveUrl: "https://kodev8.itch.io/pokebattle",
    carousel: assetsPaths.images.projects.pokebattle,
  },
  {
    id: 7,
    title: "EPIDashboard",
    category: "personal",
    desc: {
      en: "A comprehensive dashboard application built with PHP and MySQL. This project features dynamic data visualization, user authentication, and responsive design for educational institution management.",
      fr: "Une application de tableau de bord complète construite avec PHP et MySQL. Ce projet présente la visualisation dynamique des données, l'authentification des utilisateurs et le design réactif pour la gestion des institutions éducatives.",
    },
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    thumbnail: assetsPaths.images.projects.epidashboard[0],
    readmeUrl:
      "https://raw.githubusercontent.com/kodev8/epidashboard-php/main/README.md",
    githubUrl: "https://github.com/kodev8/epidashboard-php",
    liveUrl: "https://github.com/kodev8/epidashboard-php",
    carousel: assetsPaths.images.projects.epidashboard,
  },
  {
    id: 3,
    title: "Amazon Klone",
    category: "personal",
    desc: {
      en: "A functional clone of Amazon's e-commerce platform built with Flask and HTMX. This project replicates core Amazon features with a responsive design and MongoDB integration for data storage.",
      fr: "Un clone fonctionnel de la plateforme e-commerce d'Amazon construite avec Flask et HTMX. Ce projet reproduit les fonctionnalités clés d'Amazon avec un design réactif et une intégration de MongoDB pour le stockage des données.",
    },
    stack: ["Python", "Flask", "htmx", "SQL", "HTML", "CSS", "JavaScript", "MongoDB"],
    thumbnail: assetsPaths.images.projects.amazon[0],
    readmeUrl: "https://raw.githubusercontent.com/kodev8/amazon-klone/main/README.md",
    githubUrl: "https://github.com/kodev8/amazon-klone",
    liveUrl: "https://amazon-klone.onrender.com",
    carousel: assetsPaths.images.projects.amazon,
  },
  {
    id: 5,
    title: "TicTacToe with HTMX",
    category: "personal",
    desc: {
      en: "A modern implementation of the classic TicTacToe game using HTMX and Flask. This project demonstrates how to build interactive web applications with minimal JavaScript by leveraging HTMX for dynamic content updates.",
      fr: "Une implémentation moderne du célèbre jeu TicTacToe utilisant HTMX et Flask. Ce projet montre comment construire des applications web interactives avec peu de JavaScript en exploitant HTMX pour les mises à jour de contenu dynamiques.",
    },
    stack: ["Python", "Flask", "htmx", "SQL", "HTML", "CSS", "JavaScript"],
    thumbnail: assetsPaths.images.projects.tictactoe[0],
    githubUrl: "https://github.com/kodev8/tictactoe-htmx",
    readmeUrl: "https://raw.githubusercontent.com/kodev8/tictactoe-htmx/main/README.md",
    liveUrl: "https://tictactoe-htmx.onrender.com",
    carousel: assetsPaths.images.projects.tictactoe,
  },
  {
    id: 8,
    title: "Netflix iOS Clone",
    category: "personal",
    desc: {
      en: "A clone of the Netflix mobile app built with Swift and SwiftUI. This project replicates the Netflix user interface and integrates with TMDb API for movie and TV show data.",
      fr: "Un clone de l'application mobile Netflix construite avec Swift et SwiftUI. Ce projet reproduit l'interface utilisateur Netflix et intègre l'API TMDb pour les données de films et de séries TV.",
    },
    stack: ["Swift", "SwiftUI", "TMDb API"],
    // readmeUrl:
    // "https://raw.githubusercontent.com/kodev8/movies-swiftui/main/README.md",
    githubUrl: "https://github.com/kodev8/movies-swift",
    carousel: assetsPaths.images.projects.netflix,
  },
  // {
  //   id: 9,
  //   title: 'SQANTI3',
  //   desc: 'Contributed to the SQANTI3 pipeline for long-read transcriptomes. Implemented optimizations and new tools for the pipeline, including processing large datasets on multiple GPUs with Dask.',
  //   stack: ['Python', 'Streamlit', 'Pandas', 'HTML', 'CSS', 'JavaScript', 'Dask'],
  //   imagePath: 'https://picsum.photos/200/300',
  //   githubUrl: 'https://github.com/ConesaLab/SQANTI3'
  // },
  {
    id: 10,
    title: "X/Twitter Clone",
    category: "personal",
    desc: {
      en: "A class group project replicating Twitter's core functionality. Implemented as a full-stack application with Flask backend and responsive frontend design.",
      fr: "Un projet de groupe de classe qui reproduit les fonctionnalités clés de Twitter. Implémenté comme une application full-stack avec un backend Flask et un design frontend réactif.",
    },
    stack: ["Python", "Flask", "SQL", "HTML", "CSS", "JavaScript"],
    imagePath: "https://picsum.photos/200/300",
    readmeUrl:
      "https://raw.githubusercontent.com/Grigoli2001/Twitter/New_dbs/README.md",
    githubUrl: "https://github.com/Grigoli2001/Twitter/tree/New_dbs",
    thumbnail: assetsPaths.images.projects.twitter[0],
    carousel: assetsPaths.images.projects.twitter,
  },
  // {
  //   id: 11,
  //   title: 'My Portfolio Website',
  //   desc: 'And last but not least, my portfolio website (this one you are looking at right now).',
  //   stack: ['React', 'Three.js', 'Tailwind CSS', 'TypeScript', 'GSAP', 'Framer Motion'],
  //   imagePath: 'https://picsum.photos/200/300',
  //   githubUrl: 'https://github.com/kodev8/portfolio',
  //   liveUrl: 'https://kodev.com',
  // }
];

/** Featured first, then source order. Filtering never reshuffles beyond this. */
const orderedProjects: Project[] = [...projects].sort(
  (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
);

const projectFilterText = {
  all: { en: "All", fr: "Tout" },
  personal: { en: "Personal", fr: "Personnels" },
  professional: { en: "Professional", fr: "Professionnels" },
  searchLabel: { en: "Filter", fr: "Filtrer" },
  searchPlaceholder: {
    en: "Name or tech — react, swift, flask…",
    fr: "Nom ou techno — react, swift, flask…",
  },
  clear: { en: "Clear search", fr: "Effacer la recherche" },
  showMore: { en: "Show more", fr: "Afficher plus" },
  showing: { en: "Showing", fr: "Affichage de" },
  of: { en: "of", fr: "sur" },
  noMatch: {
    en: "Nothing matches that. Try a technology, or clear the filter.",
    fr: "Aucun résultat. Essayez une technologie, ou effacez le filtre.",
  },
  featured: { en: "Featured", fr: "En vedette" },
  inProgress: { en: "In progress", fr: "En cours" },
  openProject: { en: "Open", fr: "Ouvrir" },
};

const projectDialogText = {
  readme: { en: "Readme", fr: "Readme" },
  readmeLoading: { en: "Loading the readme…", fr: "Chargement du readme…" },
  readmeFailed: {
    en: "The readme could not be loaded.",
    fr: "Le readme n'a pas pu être chargé.",
  },
  readmeNone: { en: "No readme for this one.", fr: "Pas de readme pour ce projet." },
  close: { en: "Close project", fr: "Fermer le projet" },
  previous: { en: "Previous project", fr: "Projet précédent" },
  next: { en: "Next project", fr: "Projet suivant" },
  keyboardHint: {
    en: "Arrow keys move through projects · Esc closes",
    fr: "Les flèches changent de projet · Échap ferme",
  },
  position: { en: "of", fr: "sur" },
};

// ---------------------------------- CASE STUDY ----------------------------------

/** Typed per language, so a string missing from one fails the build. */
const caseStudyText: Record<Language, CaseStudyText> = {
  en: {
    intro:
      "Noways models a company's whole infrastructure so teams can query it, run simulations and stress tests, and identify risks. These are small versions of three parts I built. Pick one and try it.",
    demoNote:
      "The cloud shown is a made-up example, not client data. No proprietary code is used in these demos.",
    closing:
      "Proprietary product, so the code is not public. Happy to walk through the design in an interview.",
    contact: "Contact me",
    features: {
      reachability: {
        title: "What could connect?",
        text: "Network simulator and attack paths",
      },
      traffic: {
        title: "What really talks?",
        text: "Traffic pipeline and outside parties",
      },
      mapping: {
        title: "Which business app is it?",
        text: "AI matching with human review",
      },
    },
    builtTitle: "How I built it",
    built: {
      simulator: {
        title: "Reachability simulator",
        text: "Traces any connection hop by hop across major hyperscalers (AWS, GCP, Azure), with the reason each hop passed or stopped. Tested on real networks.",
      },
      attackPaths: {
        title: "Attack paths",
        text: "Finds internet exposure, data leak routes and how an attacker could move between machines, across millions of pairs.",
      },
      changeGuardian: {
        title: "Change Guardian",
        text: "Reads a Terraform plan and fails the pull request if it opens a new exposure. Runs on GitHub Actions, GitLab CI and Azure Pipelines.",
      },
      trafficPipeline: {
        title: "Traffic pipeline",
        text: "Merges duplicate flow logs, follows traffic through NAT and load balancers, and ties each address to a machine and its app.",
      },
      outsideParties: {
        title: "Outside parties",
        text: "Lets teams declare the companies they exchange data with, then flags any they did not. Built from data model to UI.",
      },
      matching: {
        title: "Search and ranking",
        text: "Keyword and vector search shortlist the likely apps, then a re-ranker puts the best first.",
      },
      review: {
        title: "Model and human review",
        text: "A self-hosted language model on GPUs picks the app and says why. Policy decides what a person must check.",
      },
      inventory: {
        title: "Cloud inventory",
        text: "50+ resource families, collected as one dependency graph.",
      },
      findings: {
        title: "Security findings",
        text: "Nightly checks that track every issue over time.",
      },
    },
    overview: {
      title: "How it fits together",
      twin: { title: "Digital twin", text: "One model of the whole cloud." },
    },
    reachability: {
      title: "Can traffic get from A to B?",
      lead: "Answered from configuration alone, without sending a packet. Break the network and see what opens up.",
      stats: [
        { value: "100+", label: "test scenarios on real cloud networks" },
        { value: "Days to under 2 h", label: "for a full attack-path run" },
      ],
      shopNetwork: "Shop network",
      analyticsNetwork: "Analytics",
      from: "From",
      to: "To",
      port: "Port",
      nodes: {
        internet: "Internet",
        gateway: "Gateway",
        loadBalancer: "Load balancer",
        webServer: "Web server",
        nat: "NAT",
        database: "Orders database",
        peering: "Peering",
        analyticsJob: "Analytics job",
      },
      ports: { 443: "443, web", 22: "22, SSH admin", 5432: "5432, database" },
      presets: {
        shopper: "A shopper opens the site",
        ssh: "Someone opens SSH",
        publicDatabase: "Database gets a public IP",
        analytics: "Analytics calls out",
      },
      settings: {
        sshOpen: "Allow SSH to web server from anywhere",
        databasePublic: "Give database a public IP",
        databaseFirewallOpen: "Open database firewall to everyone",
        peered: "Connect the two networks (peering)",
        nat: "NAT for outbound traffic",
      },
      reasons: {
        analyticsNotPublic:
          "The analytics job has no public IP, so the internet has no route to it.",
        databaseNotPublic:
          "The database has no public IP, so the internet has no route to it.",
        entersNetwork: "Public address found, traffic enters the network.",
        loadBalancerForwards: "Listens on 443 and forwards to the web server.",
        peeringNotTransitive:
          "Peering is not transitive: this network cannot borrow its neighbour's way out.",
        noInternetRoute: "This network has no route to the internet.",
        noNat: "No public IP and no NAT, so there is no way out.",
        natTranslates: "Private address translated to a public one.",
        defaultRoute: "Default route leads to the internet.",
        outboundAllowed: "Outbound traffic is allowed by default.",
        notConnected: "The two networks are not connected, so there is no route.",
        peeringRoute: "Peering route found between the two networks.",
        openToAll: "Firewall allows it from anywhere.",
        allowsLoadBalancer: "Firewall allows 443 from the load balancer.",
        allowsSameNetwork: "Firewall allows 443 inside this network.",
        allowsWebServer: "Firewall allows the web server on 5432.",
        allowsShopNetwork: "Firewall allows 443 from the shop network.",
        firewallDenies: "Firewall has no rule allowing this port from here.",
        databaseFirewallClosed:
          "The public IP makes it reachable, but its firewall only lets the web server in.",
        databaseFirewallBlocksPeer:
          "Peering connects the two networks, but the database firewall only lets the web server in.",
      },
      allowed: "Traffic gets through",
      same: "Pick two different places",
      blockedAt: "Blocked at",
      attackTitle: "Attack path to the database",
      attackNone: "None found.",
      attackNoneDetail: "The public site on 443 is expected.",
      gateTitle: "Pipeline check on your changes",
      gateFails: "Fails.",
      gatePasses: "Passes.",
      gateExposed: "Newly exposed to the internet:",
      onPort: "on port",
      gateNoChange: "No changes yet.",
      gateSafeChange: "Your changes open no new exposure.",
      firewall: {
        titles: {
          webServer: "Web server firewall",
          database: "Database firewall",
          analyticsJob: "Analytics job firewall",
        },
        rules: "ingress rules",
        ingress: "Rules for incoming traffic",
        toggle: "Show firewalls",
        openOnMap: "Click the brick wall on the map to open it.",
        openBelowMap: "Open it with the checkbox below the map.",
        shopNetwork: "Shop network",
        anyone: "Anyone",
        anythingElse: "Anything else",
        allowed: "Allowed",
        blocked: "Blocked",
      },
      mapLabel: "Network map",
    },
    traffic: {
      title: "Who is this traffic really with?",
      lead: "Cloud logs list raw addresses, often several times for one conversation. The pipeline merges them, names both ends and checks outside parties against the declared list.",
      stats: [{ value: "24x", label: "less log storage" }],
      stages: [
        {
          title: "Raw logs",
          text: "Ten records, addresses only. Some repeat, and the NAT looks like a sender.",
        },
        {
          title: "Merge",
          text: "Repeats removed and both halves joined: ten records become five conversations.",
        },
        {
          title: "Name",
          text: "Each inside address becomes a machine and the app it serves.",
        },
        {
          title: "Check outside",
          text: "Outside addresses are matched to declared parties.",
        },
      ],
      noneUnknown: "None unknown.",
      oneUnknown: "One is unknown.",
      oneWrong: "One is matched to the wrong party.",
      cloud: "Company cloud",
      outside: "Outside",
      nodes: {
        webServer: "Web server",
        database: "Orders database",
        analyticsJob: "Analytics job",
        nat: "NAT",
      },
      apps: {
        webServer: "Online checkout",
        database: "Order history",
        analyticsJob: "Sales reporting",
      },
      steps: {
        removedDuplicate: {
          title: "Removed a duplicate",
          text: "The same record was delivered twice.",
        },
        pairedViews: {
          title: "Paired both views",
          text: "Sender and receiver logged the same conversation.",
        },
        checkoutUsesOrders: {
          title: "Named both ends",
          text: "Online checkout depends on Order history.",
        },
        keptAsIs: { title: "Kept as is", text: "Only the sender logged it." },
        ordersFeedReporting: {
          title: "Named both ends",
          text: "Order history feeds Sales reporting.",
        },
        joinedAcrossNat: {
          title: "Joined across NAT",
          text: "The NAT hides the real sender, so its record was joined to the web server's.",
        },
        namedSender: {
          title: "Named the sender",
          text: "It belongs to Online checkout.",
        },
      },
      parties: {
        payWell: {
          name: "PayWell",
          title: "Matched by domain",
          text: "The address resolves from pay.example, declared as PayWell.",
        },
        unknown: {
          name: "Unknown",
          title: "No match",
          text: "No declared domain, range or reverse DNS fits. Someone should find out who this is.",
        },
        parcelway: {
          name: "Parcelway",
          title: "Matched by IP range",
          text: "The address falls inside Parcelway's range.",
        },
        sharedCdn: {
          name: "Shared CDN",
          title: "Recognised a shared address",
          text: "Many companies sit behind this CDN, so guessing one would mislead.",
        },
        wrongPublisher: {
          name: "Newsly",
          title: "Matched the wrong party",
          text: "Newsly uses the same CDN, so its domain resolves here too. The traffic is not theirs.",
        },
      },
      statuses: {
        declared: "Declared",
        undeclared: "Undeclared",
        notCredited: "Not credited",
        wrongMatch: "Wrong match",
      },
      declarePartner: "Declare Parcelway, a delivery partner (203.0.113.64/26)",
      ignoreCdn: "Ignore addresses shared by a CDN",
      mapLabel: "Traffic map",
    },
    mapping: {
      title: "Which business app does this belong to?",
      lead: "Cloud resources have cryptic names. Search finds likely apps, a language model picks one, and a policy decides whether a person must check. Watch one go through, then pick another.",
      stats: [
        {
          value: "98%",
          label: "match with an existing resource-to-app mapping, no model training",
        },
      ],
      policyQuestion: "What will use these links?",
      policies: { cost: "Cost report", security: "Security alerts", audit: "Audit" },
      policyThreshold: {
        cost: "For a cost report, links scoring 55% or more are automatic.",
        security: "For security alerts, links scoring 85% or more are automatic.",
      },
      policyAudit: "For an audit, a person checks every link.",
      nothingWaiting: "Nothing waiting for review.",
      resourceColumn: "Cloud resource",
      applicationColumn: "Business app",
      applications: {
        checkout: "Online checkout",
        orders: "Order history",
        reporting: "Sales reporting",
        payroll: "Staff payroll",
        support: "Customer support",
        marketing: "Email marketing",
        warehouse: "Warehouse stock",
        website: "Company website",
      },
      resources: {
        api: {
          seen: "Tag: team=payments",
          surroundings: "Behind the public load balancer",
          why: '"chk" matches checkout, and the payments team owns that app.',
        },
        cache: {
          seen: "No tags",
          surroundings: "Subnet shared by several apps",
          why: "The name suggests checkout, but nothing else confirms it.",
        },
        database: {
          seen: "Description: customer orders",
          surroundings: "Private subnet",
          why: "The description names customer orders directly.",
        },
        legacy: {
          seen: "No tags or description",
          surroundings: "Same subnet as the orders database",
          why: "Only a weak hint: it sits on the same subnet as the orders database.",
        },
        job: {
          seen: "Tag: job=sales-summary",
          surroundings: "Runs every night at 02:00",
          why: "A nightly sales summary job fits reporting.",
        },
        bucket: {
          seen: "Tag: dept=hr",
          surroundings: "Private storage",
          why: "HR owns it, and payroll is the only HR app.",
        },
      },
      statuses: {
        automatic: "Linked automatically",
        approved: "Approved by you",
        rejected: "Rejected by you",
        review: "Needs a person to check",
      },
      approve: "Approve",
      reject: "Reject",
      sampleNote: "Scripted replay on sample data. No model runs on this page.",
      stages: [
        { title: "Read", text: "Collect every clue the resource gives about itself." },
        {
          title: "Search",
          text: "Two searches, by keyword and by meaning, cut eight apps down to three.",
        },
        {
          title: "Re-rank",
          text: "A second, slower model scores the three against the clues.",
        },
        {
          title: "Decide",
          text: "The language model picks one and says why. The clues it used light up.",
        },
        {
          title: "Route",
          text: "Sure answers link on their own. The rest wait for a person.",
        },
      ],
      clues: {
        name: "Name",
        details: "Tags and description",
        surroundings: "Around it",
      },
      searches: { keyword: "keyword", meaning: "meaning" },
      answer: { app: "app", confidence: "confidence", reason: "reason" },
      modelName: "Language model answer",
      replay: "Replay",
      tray: "Needs a person",
      review: "Review",
      mapLabel: "Links between resources and apps",
    },
  },
  fr: {
    intro:
      "Noways modélise toute l'infrastructure d'une entreprise pour que les équipes puissent l'interroger, lancer des simulations et des tests de résistance, et identifier les risques. Voici de petites versions de trois éléments que j'ai développés. Choisissez-en un et essayez.",
    demoNote:
      "Le cloud présenté est un exemple fictif, sans données client. Aucun code propriétaire n'est utilisé dans ces démos.",
    closing:
      "Produit propriétaire : le code n'est pas public. Je vous présenterai volontiers la conception en entretien.",
    contact: "Me contacter",
    features: {
      reachability: {
        title: "Qui pourrait se connecter ?",
        text: "Simulateur réseau et chemins d'attaque",
      },
      traffic: {
        title: "Qui communique vraiment ?",
        text: "Pipeline de trafic et tiers externes",
      },
      mapping: {
        title: "Quelle application métier ?",
        text: "Association par IA, validée par un humain",
      },
    },
    builtTitle: "Comment je l'ai construit",
    built: {
      simulator: {
        title: "Simulateur d'accessibilité",
        text: "Suit une connexion étape par étape sur les principaux hyperscalers (AWS, GCP, Azure), en expliquant chaque passage ou blocage. Testé sur de vrais réseaux.",
      },
      attackPaths: {
        title: "Chemins d'attaque",
        text: "Détecte l'exposition à Internet, les fuites de données possibles et les déplacements d'un attaquant, sur des millions de paires.",
      },
      changeGuardian: {
        title: "Change Guardian",
        text: "Lit un plan Terraform et fait échouer la pull request si elle crée une exposition. Compatible GitHub Actions, GitLab CI et Azure Pipelines.",
      },
      trafficPipeline: {
        title: "Pipeline de trafic",
        text: "Fusionne les journaux en double, suit le trafic à travers NAT et répartiteurs de charge, et relie chaque adresse à une machine et à son application.",
      },
      outsideParties: {
        title: "Tiers externes",
        text: "Permet de déclarer les entreprises avec qui l'on échange des données, puis signale les autres. Du modèle de données à l'interface.",
      },
      matching: {
        title: "Recherche et classement",
        text: "Les recherches par mots-clés et vectorielle présélectionnent les applications, puis un second modèle place la meilleure en tête.",
      },
      review: {
        title: "Modèle et validation humaine",
        text: "Un modèle de langage auto-hébergé sur GPU choisit l'application et dit pourquoi. La politique décide ce qu'un humain doit vérifier.",
      },
      inventory: {
        title: "Inventaire cloud",
        text: "Plus de 50 familles de ressources, collectées en un graphe de dépendances.",
      },
      findings: {
        title: "Constats de sécurité",
        text: "Des contrôles nocturnes qui suivent chaque problème dans le temps.",
      },
    },
    overview: {
      title: "Vue d'ensemble",
      twin: { title: "Jumeau numérique", text: "Un seul modèle de tout le cloud." },
    },
    reachability: {
      title: "Le trafic peut-il aller de A à B ?",
      lead: "La réponse vient de la configuration seule, sans envoyer un paquet. Cassez le réseau et voyez ce qui s'ouvre.",
      stats: [
        { value: "100+", label: "scénarios de test sur de vrais réseaux cloud" },
        { value: "De jours à moins de 2 h", label: "pour une analyse complète" },
      ],
      shopNetwork: "Réseau boutique",
      analyticsNetwork: "Analyse",
      from: "De",
      to: "Vers",
      port: "Port",
      nodes: {
        internet: "Internet",
        gateway: "Passerelle",
        loadBalancer: "Répartiteur",
        webServer: "Serveur web",
        nat: "NAT",
        database: "Base commandes",
        peering: "Peering",
        analyticsJob: "Tâche d'analyse",
      },
      ports: { 443: "443, web", 22: "22, admin SSH", 5432: "5432, base de données" },
      presets: {
        shopper: "Un client ouvre le site",
        ssh: "Quelqu'un ouvre SSH",
        publicDatabase: "La base reçoit une IP publique",
        analytics: "L'analyse appelle l'extérieur",
      },
      settings: {
        sshOpen: "Autoriser SSH vers le serveur web depuis partout",
        databasePublic: "Donner une IP publique à la base",
        databaseFirewallOpen: "Ouvrir le pare-feu de la base à tous",
        peered: "Relier les deux réseaux (peering)",
        nat: "NAT pour le trafic sortant",
      },
      reasons: {
        analyticsNotPublic:
          "La tâche d'analyse n'a pas d'IP publique : Internet n'a aucune route vers elle.",
        databaseNotPublic:
          "La base n'a pas d'IP publique : Internet n'a aucune route vers elle.",
        entersNetwork: "Adresse publique trouvée, le trafic entre dans le réseau.",
        loadBalancerForwards: "Écoute sur 443 et transmet au serveur web.",
        peeringNotTransitive:
          "Le peering n'est pas transitif : ce réseau ne peut pas emprunter la sortie de son voisin.",
        noInternetRoute: "Ce réseau n'a aucune route vers Internet.",
        noNat: "Ni IP publique ni NAT : aucune sortie possible.",
        natTranslates: "Adresse privée traduite en adresse publique.",
        defaultRoute: "La route par défaut mène à Internet.",
        outboundAllowed: "Le trafic sortant est autorisé par défaut.",
        notConnected: "Les deux réseaux ne sont pas reliés : aucune route.",
        peeringRoute: "Route de peering trouvée entre les deux réseaux.",
        openToAll: "Le pare-feu l'autorise depuis partout.",
        allowsLoadBalancer: "Le pare-feu autorise 443 depuis le répartiteur.",
        allowsSameNetwork: "Le pare-feu autorise 443 dans ce réseau.",
        allowsWebServer: "Le pare-feu autorise le serveur web sur 5432.",
        allowsShopNetwork: "Le pare-feu autorise 443 depuis le réseau boutique.",
        firewallDenies: "Aucune règle du pare-feu n'autorise ce port depuis ici.",
        databaseFirewallClosed:
          "L'IP publique la rend accessible, mais son pare-feu n'accepte que le serveur web.",
        databaseFirewallBlocksPeer:
          "Le peering relie les deux réseaux, mais le pare-feu de la base n'accepte que le serveur web.",
      },
      allowed: "Le trafic passe",
      same: "Choisissez deux endroits différents",
      blockedAt: "Bloqué :",
      attackTitle: "Chemin d'attaque vers la base",
      attackNone: "Aucun.",
      attackNoneDetail: "Le site public sur 443 est normal.",
      gateTitle: "Contrôle de vos changements",
      gateFails: "Échec.",
      gatePasses: "Réussi.",
      gateExposed: "Nouvelle exposition à Internet :",
      onPort: "sur le port",
      gateNoChange: "Aucun changement pour l'instant.",
      gateSafeChange: "Vos changements n'exposent rien de nouveau.",
      firewall: {
        titles: {
          webServer: "Pare-feu du serveur web",
          database: "Pare-feu de la base",
          analyticsJob: "Pare-feu de la tâche d'analyse",
        },
        rules: "règles d'entrée",
        ingress: "Règles pour le trafic entrant",
        toggle: "Afficher les pare-feu",
        openOnMap: "Cliquez sur le mur de briques de la carte pour l'ouvrir.",
        openBelowMap: "Ouvrez-le avec la case sous la carte.",
        shopNetwork: "Réseau boutique",
        anyone: "Tout le monde",
        anythingElse: "Tout le reste",
        allowed: "Autorisé",
        blocked: "Bloqué",
      },
      mapLabel: "Carte du réseau",
    },
    traffic: {
      title: "Avec qui ce trafic a-t-il lieu ?",
      lead: "Les journaux cloud listent des adresses brutes, souvent plusieurs fois par conversation. Le pipeline les fusionne, identifie les deux extrémités et compare les tiers externes à la liste déclarée.",
      stats: [{ value: "24x", label: "moins de stockage de journaux" }],
      stages: [
        {
          title: "Journaux bruts",
          text: "Dix lignes, rien que des adresses. Certaines se répètent et le NAT passe pour un émetteur.",
        },
        {
          title: "Fusionner",
          text: "Doublons retirés et moitiés réunies : dix lignes deviennent cinq conversations.",
        },
        {
          title: "Identifier",
          text: "Chaque adresse interne devient une machine et l'application qu'elle sert.",
        },
        {
          title: "Vérifier l'externe",
          text: "Les adresses externes sont associées aux tiers déclarés.",
        },
      ],
      noneUnknown: "Aucune inconnue.",
      oneUnknown: "Une est inconnue.",
      oneWrong: "Une est attribuée au mauvais tiers.",
      cloud: "Cloud de l'entreprise",
      outside: "Externe",
      nodes: {
        webServer: "Serveur web",
        database: "Base commandes",
        analyticsJob: "Tâche d'analyse",
        nat: "NAT",
      },
      apps: {
        webServer: "Paiement en ligne",
        database: "Historique commandes",
        analyticsJob: "Rapports de ventes",
      },
      steps: {
        removedDuplicate: {
          title: "Doublon retiré",
          text: "La même ligne a été livrée deux fois.",
        },
        pairedViews: {
          title: "Deux vues réunies",
          text: "L'émetteur et le récepteur ont noté la même conversation.",
        },
        checkoutUsesOrders: {
          title: "Extrémités identifiées",
          text: "Paiement en ligne utilise Historique commandes.",
        },
        keptAsIs: {
          title: "Conservée telle quelle",
          text: "Seul l'émetteur l'a notée.",
        },
        ordersFeedReporting: {
          title: "Extrémités identifiées",
          text: "Historique commandes alimente Rapports de ventes.",
        },
        joinedAcrossNat: {
          title: "Réunies à travers le NAT",
          text: "Le NAT cache le véritable émetteur : sa ligne a été reliée à celle du serveur web.",
        },
        namedSender: {
          title: "Émetteur identifié",
          text: "Il appartient à Paiement en ligne.",
        },
      },
      parties: {
        payWell: {
          name: "PayWell",
          title: "Reconnu par domaine",
          text: "L'adresse vient de pay.example, déclaré comme PayWell.",
        },
        unknown: {
          name: "Inconnu",
          title: "Aucune correspondance",
          text: "Aucun domaine, plage ou DNS inverse déclaré ne convient. Il faut découvrir qui c'est.",
        },
        parcelway: {
          name: "Parcelway",
          title: "Reconnu par plage d'IP",
          text: "L'adresse appartient à la plage de Parcelway.",
        },
        sharedCdn: {
          name: "CDN partagé",
          title: "Adresse partagée reconnue",
          text: "De nombreuses entreprises utilisent ce CDN : en deviner une serait trompeur.",
        },
        wrongPublisher: {
          name: "Newsly",
          title: "Mauvais tiers",
          text: "Newsly utilise le même CDN, donc son domaine mène aussi ici. Ce trafic n'est pas le sien.",
        },
      },
      statuses: {
        declared: "Déclaré",
        undeclared: "Non déclaré",
        notCredited: "Non attribué",
        wrongMatch: "Erreur",
      },
      declarePartner:
        "Déclarer Parcelway, un partenaire de livraison (203.0.113.64/26)",
      ignoreCdn: "Ignorer les adresses partagées par un CDN",
      mapLabel: "Carte du trafic",
    },
    mapping: {
      title: "À quelle application métier appartient cette ressource ?",
      lead: "Les ressources cloud ont des noms obscurs. La recherche trouve les applications probables, un modèle de langage en choisit une, et une politique décide si un humain doit vérifier. Suivez-en une, puis choisissez-en une autre.",
      stats: [
        {
          value: "98 %",
          label:
            "de concordance avec une association existante, sans entraînement du modèle",
        },
      ],
      policyQuestion: "À quoi serviront ces liens ?",
      policies: {
        cost: "Rapport de coûts",
        security: "Alertes de sécurité",
        audit: "Audit",
      },
      policyThreshold: {
        cost: "Pour un rapport de coûts, les liens à 55 % ou plus sont automatiques.",
        security:
          "Pour des alertes de sécurité, les liens à 85 % ou plus sont automatiques.",
      },
      policyAudit: "Pour un audit, un humain vérifie chaque lien.",
      nothingWaiting: "Rien à vérifier.",
      resourceColumn: "Ressource cloud",
      applicationColumn: "Appli métier",
      applications: {
        checkout: "Paiement en ligne",
        orders: "Historique commandes",
        reporting: "Rapports de ventes",
        payroll: "Paie du personnel",
        support: "Support client",
        marketing: "E-mails marketing",
        warehouse: "Stock entrepôt",
        website: "Site vitrine",
      },
      resources: {
        api: {
          seen: "Étiquette : team=payments",
          surroundings: "Derrière le répartiteur public",
          why: "« chk » évoque checkout, et l'équipe paiement gère cette application.",
        },
        cache: {
          seen: "Aucune étiquette",
          surroundings: "Sous-réseau partagé par plusieurs applications",
          why: "Le nom évoque le paiement, mais rien d'autre ne le confirme.",
        },
        database: {
          seen: "Description : commandes clients",
          surroundings: "Sous-réseau privé",
          why: "La description cite directement les commandes clients.",
        },
        legacy: {
          seen: "Ni étiquette ni description",
          surroundings: "Même sous-réseau que la base commandes",
          why: "Un seul indice, faible : même sous-réseau que la base commandes.",
        },
        job: {
          seen: "Étiquette : job=sales-summary",
          surroundings: "Exécutée chaque nuit à 2 h",
          why: "Une synthèse nocturne des ventes correspond aux rapports.",
        },
        bucket: {
          seen: "Étiquette : dept=hr",
          surroundings: "Stockage privé",
          why: "Géré par les RH, et la paie est leur seule application.",
        },
      },
      statuses: {
        automatic: "Lié automatiquement",
        approved: "Approuvé par vous",
        rejected: "Rejeté par vous",
        review: "À vérifier par un humain",
      },
      approve: "Approuver",
      reject: "Rejeter",
      sampleNote:
        "Scénario préparé sur des données d'exemple. Aucun modèle ne tourne sur cette page.",
      stages: [
        {
          title: "Lire",
          text: "Rassembler chaque indice que la ressource donne sur elle-même.",
        },
        {
          title: "Chercher",
          text: "Deux recherches, par mot-clé et par sens, réduisent huit applications à trois.",
        },
        {
          title: "Reclasser",
          text: "Un second modèle, plus lent, note les trois selon les indices.",
        },
        {
          title: "Décider",
          text: "Le modèle de langage en choisit une et dit pourquoi. Les indices utilisés s'allument.",
        },
        {
          title: "Orienter",
          text: "Les réponses sûres sont liées d'office. Les autres attendent un humain.",
        },
      ],
      clues: {
        name: "Nom",
        details: "Étiquettes et description",
        surroundings: "Autour",
      },
      searches: { keyword: "mot-clé", meaning: "sens" },
      answer: { app: "application", confidence: "confiance", reason: "raison" },
      modelName: "Réponse du modèle de langage",
      replay: "Rejouer",
      tray: "À vérifier par un humain",
      review: "Vérifier",
      mapLabel: "Liens entre ressources et applications",
    },
  },
};

// ---------------------------------- SKILLS ----------------------------------
const techStackHeader: SectionHeader = {
  title: {
    en: "Tech Stack",
    fr: "Technologies",
  },
  sub: {
    en: "My everyday tools",
    fr: "Mes outils quotidiens",
  },
  tip: {
    en: "Click and drag the icons to interact with them",
    fr: "Cliquez et glissez les icônes pour les interagir",
  },
};

const techStackText: Record<string, Translated> = {
  reset: {
    en: "Reset Icons",
    fr: "Réinitialiser les icônes",
  },
  tapAndDrag: {
    en: "Tap and drag icons to interact with them",
    fr: "Tap and drag icons to interact with them",
  },
  tip3d: {
    en: "Loading 3d icons may slow down the page",
    fr: "Le chargement des icônes 3D peut ralentir la page",
  },
};

const programmingLanguages: TechIconDef[] = [
  {
    name: "Python",
    modelPath: assetsPaths.models.skills.python,
    imgPath: assetsPaths.models.skills_as_img.python,
    scale: 0.2,
    rotation: [0, 0, 0],
    verified: true,
  },
  {
    name: "JavaScript",
    modelPath: assetsPaths.models.skills.javascript,
    imgPath: assetsPaths.models.skills_as_img.javascript,
    scale: 0.3,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "TypeScript",
    modelPath: assetsPaths.models.skills.typescript,
    imgPath: assetsPaths.models.skills_as_img.typescript,
    scale: 0.3,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "SQL",
    modelPath: assetsPaths.models.skills.sql,
    imgPath: assetsPaths.models.skills_as_img.sql,
    scale: 0.3,
    rotation: [1.2, 0, 0],
    verified: true,
  },
  {
    name: "PHP",
    modelPath: assetsPaths.models.skills.php,
    imgPath: assetsPaths.models.skills_as_img.php,
    scale: 0.3,
    position: [0, -1, 0],
    rotation: [0, 0, 0],
    textPosition: [0, -0.1, 0],
    verified: true,
  },
  {
    name: "Rust",
    modelPath: assetsPaths.models.skills.rust,
    imgPath: assetsPaths.models.skills_as_img.rust,
    scale: 0.3,
    rotation: [0, -1.5, 0],
    textPosition: [0, -0.8, 0],
    verified: true,
  },
  {
    name: "C#",
    modelPath: assetsPaths.models.skills.csharp,
    imgPath: assetsPaths.models.skills_as_img.csharp,
    scale: 0.02,
    rotation: [0, 0, 0],
    verified: true,
  },
];

const tools: TechIconDef[] = [
  {
    name: "Git",
    modelPath: assetsPaths.models.skills.git,
    imgPath: assetsPaths.models.skills_as_img.git,
    scale: 0.0125,
    rotation: [0, -Math.PI / 4, 0],
    verified: true,
  },
  {
    name: "Docker",
    modelPath: assetsPaths.models.skills.docker,
    imgPath: assetsPaths.models.skills_as_img.docker,
    scale: 0.375,
    rotation: [0, 0, 0],
    verified: true,
  },
  {
    name: "Terraform",
    // Bundled rather than in the bucket, so it ships with the code.
    modelPath: terraformModel,
    imgPath: terraformImage,
    scale: 0.62,
    rotation: [0, 0, 0],
    verified: true,
  },
  {
    name: "AWS",
    modelPath: assetsPaths.models.skills.aws,
    imgPath: assetsPaths.models.skills_as_img.aws,
    scale: 0.1,
    rotation: [0, 0, 0],
    position: [0, -0.75, 0],
    verified: true,
  },
  {
    name: "Azure",
    modelPath: assetsPaths.models.skills.azure,
    imgPath: assetsPaths.models.skills_as_img.azure,
    scale: 0.4,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "GCP",
    modelPath: assetsPaths.models.skills.gcp,
    imgPath: assetsPaths.models.skills_as_img.gcp,
    scale: 0.4,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "Firebase",
    modelPath: assetsPaths.models.skills.firebase,
    imgPath: assetsPaths.models.skills_as_img.firebase,
    scale: 0.75,
    rotation: [0, 0.1, 0],
    verified: true,
  },

  {
    name: "QuantConnect",
    modelPath: assetsPaths.models.skills.qc,
    imgPath: assetsPaths.models.skills_as_img.qc,
    scale: 0.4,
    textPosition: [0, -0.8, 0],
    rotation: [1.5, 0, 0],
    verified: true,
  },
];

const frameworks: TechIconDef[] = [
  {
    name: "Django",
    modelPath: assetsPaths.models.skills.django,
    imgPath: assetsPaths.models.skills_as_img.django,
    scale: 0.5,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "Flask",
    modelPath: assetsPaths.models.skills.flask,
    imgPath: assetsPaths.models.skills_as_img.flask,
    scale: 0.7,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "FastAPI",
    modelPath: assetsPaths.models.skills.fastapi,
    imgPath: assetsPaths.models.skills_as_img.fastapi,
    scale: 0.4,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "Streamlit",
    modelPath: assetsPaths.models.skills.streamlit,
    imgPath: assetsPaths.models.skills_as_img.streamlit,
    scale: 0.5,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "Tailwind CSS",
    modelPath: assetsPaths.models.skills.tailwind,
    imgPath: assetsPaths.models.skills_as_img.tailwind,
    scale: 0.4,
    rotation: [0.25, 0, 0],
    verified: true,
  },
  {
    name: "htmx",
    modelPath: assetsPaths.models.skills.htmx,
    imgPath: assetsPaths.models.skills_as_img.htmx,
    scale: 0.4,
    rotation: [1.2, 0, 0],
    verified: true,
  },

  {
    name: "Express",
    modelPath: assetsPaths.models.skills.express,
    imgPath: assetsPaths.models.skills_as_img.express,
    scale: 0.4,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "Three.js",
    modelPath: assetsPaths.models.skills.three,
    imgPath: assetsPaths.models.skills_as_img.three,
    scale: 0.015,
    rotation: [0, 0, 0],
    verified: true,
  },
  {
    name: "Next.js",
    modelPath: assetsPaths.models.skills.next,
    imgPath: assetsPaths.models.skills_as_img.next,
    scale: 0.4,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: ".NET",
    modelPath: assetsPaths.models.skills.dotnet,
    imgPath: assetsPaths.models.skills_as_img.dotnet,
    scale: 0.4,
    rotation: [1.5, 0, 0],
    verified: true,
  },

  {
    name: "React/React Native",
    modelPath: assetsPaths.models.skills.react,
    imgPath: assetsPaths.models.skills_as_img.react,
    scale: 0.4,
    rotation: [0, 0, 0],
    verified: true,
    xOffset: 1.5,
  },
];

const databases: TechIconDef[] = [
  {
    name: "MongoDB",
    modelPath: assetsPaths.models.skills.mongodb,
    imgPath: assetsPaths.models.skills_as_img.mongodb,
    scale: 0.3,
    rotation: [1.5, 0, 0],
    verified: true,
  },
  {
    name: "PostgreSQL",
    modelPath: assetsPaths.models.skills.postgresql,
    imgPath: assetsPaths.models.skills_as_img.postgresql,
    scale: 0.4,
    rotation: [1, 0, 0],
    verified: true,
  },
  {
    name: "MySQL",
    modelPath: assetsPaths.models.skills.mysql,
    imgPath: assetsPaths.models.skills_as_img.mysql,
    scale: 0.5,
    rotation: [0, 0, 0],
    verified: true,
  },
  {
    name: "Redis",
    modelPath: assetsPaths.models.skills.redis,
    imgPath: assetsPaths.models.skills_as_img.redis,
    scale: 0.4,
    rotation: [1.2, 0, 0],
    verified: true,
  },

  {
    name: "SQLite",
    modelPath: assetsPaths.models.skills.sqlite,
    imgPath: assetsPaths.models.skills_as_img.sqlite,
    scale: 0.4,
    rotation: [1.2, 0, 0],
    verified: true,
  },
  {
    name: "Neo4j",
    modelPath: assetsPaths.models.skills.neo4j,
    imgPath: assetsPaths.models.skills_as_img.neo4j,
    scale: 0.3,
    rotation: [1.4, 0, 0],
    verified: true,
  },
];

const techStackGroups: TechStackGroup[] = [
  {
    name: {
      en: "Programming Languages",
      fr: "Langages de programmation",
    },
    icons: programmingLanguages,
  },

  {
    name: {
      en: "Tools",
      fr: "Outils",
    },
    icons: tools,
  },
  {
    name: {
      en: "Databases",
      fr: "Bases de données",
    },
    icons: databases,
  },
  {
    name: {
      en: "Frameworks & Libraries",
      fr: "Frameworks & Librairies",
    },
    icons: frameworks,
  },
];

// ---------------------------------- CONTACT ----------------------------------
const contactHeader: SectionHeader = {
  title: {
    en: "Get in Touch – Let’s Connect",
    fr: "Contactez-moi",
  },
  sub: {
    en: "Have questions or ideas? Let's talk",
    fr: "Des questions ou des idées ? Parlons-en",
  },
};

const contactForm = {
  name: {
    label: {
      en: "Name",
      fr: "Prénom",
    },
    placeholder: {
      en: "What should I call you?",
      fr: "Comment devrais-je vous appeler?",
    },
  },
  email: {
    label: {
      en: "Email",
      fr: "Email",
    },
    placeholder: {
      en: "What’s your email address?",
      fr: "Quel est votre adresse email?",
    },
  },
  message: {
    label: {
      en: "Message",
      fr: "Message",
    },
    placeholder: {
      en: "How can I help you?",
      fr: "Comment puis-je vous aider?",
    },
  },
  submit: {
    label: {
      en: "Send Message",
      fr: "Envoyer un message",
    },
  },
  success: {
    en: "Message sent successfully",
    fr: "Message envoyé avec succès",
  },
  error: {
    en: "Error sending message",
    fr: "Erreur lors de l'envoi du message",
  },
};

// ------------------------------------------

export {
  caseStudyText,
  words,
  heroWords,
  expWorkCards,
  expEducationCards,
  expCertifications,
  techStackGroups,
  topNavLinks,
  navLinks,
  navBarImages,
  orderedProjects,
  projectFilterText,
  projectDialogText,
  aboutMe,
  projects,
  contactInfo,
  credits,
  videos,
  desktopProjectsText,
  desktopOsText,
  viewLiveText,
  viewGitHubText,
  previousText,
  nextText,
  contactText,
  downloadResumeText,
  motionToggleText,
  contactRoutesText,
  introText,
  experienceTabs,
  showCaseHeader,
  techStackText,
  techStackHeader,
  contactHeader,
  contactForm,
  windowLabels,
  canvasWarning,
  experienceText,
  assetsPaths,
};
