import type { CSSProperties, ReactNode, RefObject } from 'react';

export type Language = 'en' | 'pt' | 'fr' | 'it' | 'de';

export type ViewId = 'home' | 'experience' | 'stack' | 'architectures' | 'microprojects' | 'woodworking3d' | 'techdocs' | 'packettracer' | 'playground' | 'topo3d' | 'contact';

export interface ExperienceItem {
  title: string;
  period: string;
  company: string;
  accent: string;
  highlight: boolean;
  periodStyle: CSSProperties;
  bullets: ReactNode[];
  tags: string[];
}

export interface SkillGroup {
  label: string;
  chips: string[];
}

export interface DegreeItem {
  degree: string;
  period: string;
  status: string;
  ongoing: boolean;
  focusLabel: string;
  focusText: string;
  highlightLabel: string;
  highlightText: string;
}

export interface AdditionalEduItem {
  title: string;
  meta: string;
  status: string;
  ongoing: boolean;
}

export interface StackSectionData {
  skillsTitle: string;
  skillsBadge: string;
  skillGroups: SkillGroup[];
  eduTitle: string;
  eduBadge: string;
  degrees: DegreeItem[];
  addTitle: string;
  addBadge: string;
  additional: AdditionalEduItem[];
}

export interface TechDocItem {
  title: string;
  badge: string;
  summary: string;
  deliverables: string[];
  url: string;
  cta: string;
  variant: '' | 'green' | 'magenta';
}

export interface TechDocTrack {
  id: 'infra' | 'support' | 'deployment';
  roleTitle: string;
  roleBadge: string;
  roleSummary: string;
  docs: TechDocItem[];
}

export interface MicroProjectItem {
  title: string;
  badge: string;
  summary: string;
  stack: string[];
  url: string;
  cta: string;
  siteUrl?: string;
  siteCta?: string;
  variant: '' | 'green' | 'magenta';
}


export interface PacketTracerNode {
  id: string;
  label: string;
  sublabel?: string;
  ip?: string;
  kind: 'router' | 'switch-l3' | 'switch-l2' | 'pc' | 'packet' | 'ap' | 'wlc' | 'server' | 'wireless-router' | 'mobile' | 'mcu' | 'sensor' | 'thermostat' | 'ac' | 'furnace' | 'garage-door' | 'motion-detector';
  x: number;
  y: number;
  vlan?: string;
}

export interface PacketTracerLink {
  id: string;
  from: string;
  to: string;
  fromPort?: string;
  toPort?: string;
  cable: 'straight' | 'crossover' | 'trunk' | 'blocked' | 'wireless' | 'iot';
  subnet?: string;
}

export interface PacketTracerZone {
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent: 'sin' | 'cos' | 'tan' | 'gold';
}

export interface PacketTracerTopology {
  id: string;
  discipline: 'routing' | 'wireless' | 'iot';
  code: string;
  title: string;
  badge: string;
  summary: string;
  equipment: string[];
  subnets: string[];
  zones?: PacketTracerZone[];
  nodes: PacketTracerNode[];
  links: PacketTracerLink[];
  cliOutput?: string;
  verificationNotes?: string[];
}


export interface WoodworkSpecRow {
  label: string;
  value: string;
}

export interface Woodwork3dItem {
  title: string;
  badge: string;
  summary: string;
  materials: string[];
  specs?: WoodworkSpecRow[];
  modules?: string[];
  url: string;
  cta: string;
  siteUrl?: string;
  siteCta?: string;
  variant: '' | 'green' | 'magenta';
}

export interface PlaygroundItem {
  title: string;
  badge: string;
  desc: string;
  url: string;
  cta: string;
  variant: '' | 'green' | 'magenta';
}

export interface ContactCardsData {
  phoneTitle: string;
  phoneSub: ReactNode;
  whatsappCta: string;
  copyPhoneCta: string;
  linkedinTitle: string;
  linkedinSub: string;
  linkedinCta: string;
  githubTitle: string;
  githubSub: string;
  githubCta: string;
  photoTitle: string;
  photoSub: ReactNode;
  photoCta: string;
  ytTitle: string;
  ytSub: ReactNode;
  ytCta: string;
  vcfTitle: string;
  vcfSub: ReactNode;
  vcfCta: string;
}

export interface LocaleContent {
  resumePill: string;
  navHome: string;
  navExperience: string;
  navStack: string;
  navArchitectures: string;
  navPlayground: string;
  navContact: string;
  heroLocation: string;
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  btnExploreText: string;
  btnStackText: string;
  btnCliText: string;
  expTag: string;
  experienceHeading: string;
  expSubtitle: string;
  stackTag: string;
  stackHeading: string;
  stackSubtitle: string;
  microTag: string;
  microHeading: string;
  microSubtitle: string;
  docsTag: string;
  docsHeading: string;
  docsSubtitle: string;
  docsAllTracksLabel: string;
  playgroundTag: string;
  playgroundHeading: string;
  playgroundSubtitle: string;
  contactTag: string;
  contactHeading: string;
  contactSubtitle: string;
  pauseLabel: string;
  playLabel: string;
  focusLabel: string;
  toastPhone: string;
  toastWhatsapp: string;
  toastVcf: string;
  toastFocus: string;
  toastAlien: string;
  toastJupiter: string;
  toastBigBang: string;
  experiences: ExperienceItem[];
  stackSection: StackSectionData;
  archTag: string;
  archHeading: string;
  archSubtitle: string;
  archProjects: MicroProjectItem[];
  microProjects: MicroProjectItem[];
  woodwork3dTag: string;
  woodwork3dHeading: string;
  woodwork3dSubtitle: string;
  woodwork3dItems: Woodwork3dItem[];
  techDocTracks: TechDocTrack[];
  packetTracerTag: string;
  packetTracerHeading: string;
  packetTracerSubtitle: string;
  packetTracerFilterAll: string;
  packetTracerFilterRouting: string;
  packetTracerFilterWireless: string;
  packetTracerFilterIot: string;
  packetTracerCableIot: string;
  packetTracerCableWireless: string;
  packetTracerInspectorTitle: string;
  packetTracerInspectorHint: string;
  packetTracerCableStraight: string;
  packetTracerCableCrossover: string;
  packetTracerCableTrunk: string;
  packetTracerTopologies: PacketTracerTopology[];
  cliPacketTracer: string;
  playgroundItems: PlaygroundItem[];
  contactCards: ContactCardsData;
  cliWelcome: string;
  cliHelp: string;
  cliWhoami: string;
  cliExperience: string;
  cliStack: string;
  cliEducation: string;
  cliArchitectures: string;
  cliMicroProjects: string;
  cliWoodworking3d: string;
  cliTechDocs: string;
  cliPlayground: string;
  cliTopography: string;
  cliContact: string;
  cliSudoHire: string;
  cliCoffee: string;
  cliMatrixOn: string;
  cliMatrixOff: string;
  cliPythonBanner: string;
  cliPythonExit: string;
  cliRmRfAlert: string;
  cliRmRfJoke: string;
  cliRmRfRestored: string;
  cliGotoUsage: string;
  cliGotoSuccess: (sec: string) => string;
  cliNotFound: (cmd: string) => string;
}

export interface CliEntry {
  id: string;
  commandText: string | null;
  responseHtml: string;
  promptText: string;
  dynamicKey?: string;
  dynamicArg?: string;
}

export interface TrigDockRefs {
  degRef: RefObject<HTMLSpanElement | null>;
  sinRef: RefObject<HTMLSpanElement | null>;
  cosRef: RefObject<HTMLSpanElement | null>;
  tanRef: RefObject<HTMLSpanElement | null>;
  cotRef: RefObject<HTMLSpanElement | null>;
  secRef: RefObject<HTMLSpanElement | null>;
  cscRef: RefObject<HTMLSpanElement | null>;
  versinRef: RefObject<HTMLSpanElement | null>;
  exsecRef: RefObject<HTMLSpanElement | null>;
}
