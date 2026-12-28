// Shared type contract for this replica.
export interface SiteMeta {
  name: string;
  source: string;
  replicatedAt: string;
}

export const siteMeta: SiteMeta = {
  name: "index.js",
  source: "clipboard",
  replicatedAt: new Date().toISOString(),
};
