import type { CSSProperties, ReactNode, RefObject } from 'react';

export type Language = 'en' | 'pt' | 'fr' | 'it' | 'de';

export type ViewId = 'home' | 'experience' | 'stack' | 'microprojects' | 'playground' | 'topo3d' | 'contact';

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
  microProjects: MicroProjectItem[];
  playgroundItems: PlaygroundItem[];
  contactCards: ContactCardsData;
  cliWelcome: string;
  cliHelp: string;
  cliWhoami: string;
  cliExperience: string;
  cliStack: string;
  cliEducation: string;
  cliMicroProjects: string;
  cliPlayground: string;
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
