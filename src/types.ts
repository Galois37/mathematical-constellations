export type BranchId = 'number' | 'algebra' | 'analysis' | 'geometry' | 'topology' | 'probability' | 'logic' | 'applied';
export type ViewMode = 'concept' | 'genealogy' | 'timeline';
export type RelationType = 'advisor' | 'influence' | 'collaborator' | 'contribution' | 'theory-link';
export interface AtlasNode {
  id: string;
  kind: 'person' | 'theory';
  name: string;
  nameEn: string;
  branch: BranchId;
  summary: string;
  born?: number;
  died?: number | null;
  year?: number;
  country?: string;
  aliases?: string[];
  formula?: string;
  wikiTitle: string;
  sources: string[];
  qid?: string;
  x?: number;
  y?: number;
  z?: number;
  vx?: number;
  vy?: number;
  vz?: number;
  fx?: number;
  fy?: number;
  fz?: number;
  [key: string]: unknown;
}
export interface Relation {
  source: string;
  target: string;
  type: RelationType;
  role: string;
  sourceUrl: string;
  verification: string;
  property?: string;
  [key: string]: unknown;
}
export interface AtlasLink extends Omit<Relation, 'source' | 'target'> {
  source: string | AtlasNode;
  target: string | AtlasNode;
  type: RelationType;
  role: string;
}
export interface AtlasData {
  nodes: AtlasNode[];
  links: Relation[];
  metadata: Record<string, unknown>;
}
export interface Filters {
  branches: Set<BranchId>;
  from: number;
  to: number;
  influences: boolean;
  collaborators: boolean;
}
