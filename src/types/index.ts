import type { Vector3 } from "three";
import type { IconType } from "react-icons";
import type {
  HopReason,
  NetworkConfig,
  NetworkNode,
  Port,
  GuardedNode,
} from "../components/projects/noways/reachability";
import type {
  ConversationStep,
  PartyKey,
  PartyStatus,
  TrafficNode,
} from "../components/projects/noways/traffic";
import type {
  Clue,
  LinkStatus,
  PolicyId,
  ResourceId,
  SearchKind,
  SearchedApplicationId,
} from "../components/projects/noways/mapping";

export type Language = "en" | "fr";

/** A value translated into every supported language. */
export type Translated<T = string> = Record<Language, T>;

export interface Project {
  id: number;
  title: string;
  desc: Translated;
  stack: string[];
  thumbnail?: string;
  carousel?: string[];
  imagePath?: string;
  videoPath?: string;
  githubUrl?: string;
  readmeUrl?: string;
  liveUrl?: string;
  /** Which bucket the project filters into. */
  category: ProjectCategory;
  /** Pulls the project to the front of the grid and flags it. */
  featured?: boolean;
  /**
   * Written-up work with no repository or live site to link. The dialog shows
   * this in place of the usual carousel and links.
   */
  caseStudy?: CaseStudyId;
  /** Still being built: flagged so an unfinished demo is not a surprise. */
  inProgress?: boolean;
}

/** Also the address a case study opens at, after the `#`. */
export type CaseStudyId = "noways";

export type ProjectCategory = "personal" | "professional";

export interface ExperienceCard {
  logoPath: string;
  iconPath: string;
  imgScale?: number;
  title: Translated;
  date: Translated;
  location: Translated;
  institution?: Translated;
  details: Translated<string[]>;
  /** The write-up of this job, if it has one. */
  caseStudy?: CaseStudyId;
}

export interface ExperienceTab {
  title: Translated;
  sub: Translated;
  tabLabel: Translated;
}

export interface SectionHeader {
  title: Translated;
  sub: Translated;
  tip?: Translated;
}

export interface NavLink {
  href: string;
  Icon: IconType;
  title: Translated;
}

export interface NavBarImage {
  src: string;
  alt: Translated;
}

export interface HeroWord {
  text: string;
  imgPath: string;
}

export interface TechIconDef {
  name: string;
  modelPath: string;
  imgPath: string;
  scale: number;
  rotation: [number, number, number];
  position?: [number, number, number];
  textPosition?: [number, number, number];
  verified?: boolean;
  xOffset?: number;
}

export interface TechStackGroup {
  name: Translated;
  icons: TechIconDef[];
}

export interface Credit {
  name: string;
  url: string;
  msg: Translated;
}

export interface VideoClip {
  title: string;
  url: string;
  type: string;
}

export interface WindowLabel {
  header: Translated;
  icon: string;
}

/** The room item a visitor has focused in the 3D hero scene. */
export interface SelectedItem {
  name: string;
  position: Vector3;
  details?: Translated;
}

// Case study

export type FeatureId = "reachability" | "traffic" | "mapping";
export type BuiltId =
  | "simulator"
  | "attackPaths"
  | "changeGuardian"
  | "trafficPipeline"
  | "outsideParties"
  | "matching"
  | "review"
  | "inventory"
  | "findings";
export type PresetId = "shopper" | "ssh" | "publicDatabase" | "analytics";

export interface TitledText {
  title: string;
  text: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface CaseStudyText {
  intro: string;
  demoNote: string;
  closing: string;
  contact: string;
  features: Record<FeatureId, TitledText>;
  builtTitle: string;
  built: Record<BuiltId, TitledText>;
  overview: { title: string; twin: TitledText };
  reachability: {
    title: string;
    lead: string;
    stats: Stat[];
    shopNetwork: string;
    analyticsNetwork: string;
    from: string;
    to: string;
    port: string;
    nodes: Record<NetworkNode, string>;
    ports: Record<Port, string>;
    presets: Record<PresetId, string>;
    settings: Record<keyof NetworkConfig, string>;
    reasons: Record<HopReason, string>;
    allowed: string;
    same: string;
    blockedAt: string;
    attackTitle: string;
    attackNone: string;
    attackNoneDetail: string;
    gateTitle: string;
    gateFails: string;
    gatePasses: string;
    gateExposed: string;
    onPort: string;
    gateNoChange: string;
    gateSafeChange: string;
    firewall: {
      titles: Record<GuardedNode, string>;
      rules: string;
      ingress: string;
      toggle: string;
      openOnMap: string;
      openBelowMap: string;
      shopNetwork: string;
      anyone: string;
      anythingElse: string;
      allowed: string;
      blocked: string;
    };
    mapLabel: string;
  };
  traffic: {
    title: string;
    lead: string;
    stats: Stat[];
    stages: [TitledText, TitledText, TitledText, TitledText];
    noneUnknown: string;
    oneUnknown: string;
    oneWrong: string;
    cloud: string;
    outside: string;
    nodes: Partial<Record<TrafficNode, string>>;
    apps: Partial<Record<TrafficNode, string>>;
    steps: Record<ConversationStep, TitledText>;
    parties: Record<PartyKey, TitledText & { name: string }>;
    statuses: Record<PartyStatus, string>;
    declarePartner: string;
    ignoreCdn: string;
    mapLabel: string;
  };
  mapping: {
    title: string;
    lead: string;
    stats: Stat[];
    policyQuestion: string;
    policies: Record<PolicyId, string>;
    policyThreshold: Record<Exclude<PolicyId, "audit">, string>;
    policyAudit: string;
    nothingWaiting: string;
    resourceColumn: string;
    applicationColumn: string;
    applications: Record<SearchedApplicationId, string>;
    resources: Record<ResourceId, { seen: string; surroundings: string; why: string }>;
    stages: [TitledText, TitledText, TitledText, TitledText, TitledText];
    clues: Record<Clue, string>;
    searches: Record<SearchKind, string>;
    answer: { app: string; confidence: string; reason: string };
    modelName: string;
    replay: string;
    tray: string;
    review: string;
    statuses: Record<LinkStatus, string>;
    approve: string;
    reject: string;
    sampleNote: string;
    mapLabel: string;
  };
}
