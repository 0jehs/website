export type ProjectStatus =
  | "active"
  | "building"
  | "paused"
  | "exited"
  | "failed";

export type Project = {
  name: string;
  /** One or two sentences on what it is. */
  description: string;
  /** Person responsible. */
  lead: string;
  /** Full URL, including https://. Leave undefined if there is no site. */
  website?: string;
  status: ProjectStatus;
  /** Year the project started, e.g. "2025". */
  started?: string;
  /** Short label such as "Developer tools" or "Marketplace". */
  category?: string;
};

// TODO: replace every placeholder below with the real details.
export const PROJECTS: Project[] = [
  {
    name: "Varis",
    description: "Tools store for AI agents.",
    lead: "Guxtin Ojeh",
    website: "https://usevaris.com",
    status: "active",
    started: "2026",
    category: "Artificial Intelligence",
  },
  {
    name: "Papermache",
    description: "Open-source collaborative research infrastructure.",
    lead: "TBD",
    website: "https://papermache.co",
    status: "active",
    started: "2026",
    category: "Infrastructure, Publishing, Artificial Intelligence",
  },
  {
    name: "Cosine",
    description: "Business banking software for private schools in Nigeria.",
    lead: "Guxtin Ojeh",
    website: "https://trycosine.com",
    status: "paused",
    started: "2024",
    category: "SaaS, Fintech, Edtech",
  },
];
