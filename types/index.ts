export enum ProjectType {
  INTERIOR = 'Wnętrze',
  BUILDING = 'Budynek',
  HOUSING = 'Osiedle',
  PRODUCT = 'Produkt',
  URBANISM = 'Urbanistyka',
  OTHER = 'Inny'
}

export enum ProjectStatus {
  NEW = 'Nowy',
  BRIEF = 'Brief',
  MATERIALS = 'Materiały',
  MODELING = 'Modelowanie',
  RENDER_TEST = 'Render testowy',
  REVISIONS = 'Poprawki',
  FINALIZATION = 'Finalizacja',
  TO_ACCEPT = 'Do odbioru',
  ACCEPTED = 'Odebrany'
}

export enum Priority {
  LOW = 'Niski',
  MEDIUM = 'Średni',
  HIGH = 'Wysoki',
  CRITICAL = 'Krytyczny'
}

export enum RevisionStatus {
  NEW = 'Nowa',
  IN_PROGRESS = 'W trakcie',
  DONE = 'Zrobiona',
  ACCEPTED = 'Zaakceptowana'
}

export enum AcceptanceStatus {
  PENDING = 'Oczekuje',
  ACCEPTED = 'Przyjęty',
  REJECTED = 'Wymaga poprawek'
}

export interface Client {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  notes: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: 'blueprint' | 'model' | 'photo' | 'moodboard' | 'texture' | 'final' | 'other';
  uploadedAt: string;
  url?: string;
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  isRevision: boolean;
  revisionStatus?: RevisionStatus;
}

export interface ProjectBrief {
  vision: string;
  visualStyle: string;
  rendersCount: number;
  finalFormat: string;
  resolution: string;
  colorPalette: string;
  references: string[];
  deadline: string;
  technicalNotes: string;
  specialRequirements: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface AcceptanceProtocol {
  id: string;
  projectName: string;
  clientName: string;
  datePrepared: string;
  dateAccepted?: string;
  checklist: ChecklistItem[];
  status: AcceptanceStatus;
  contractorDetails: {
    companyName: string;
    representative: string;
    address: string;
    nip: string;
  };
  clientDetails: {
    companyName: string;
    representative: string;
    email: string;
  };
  comments: string;
  rightsTransferred: boolean;
  signatureText?: string;
}

export interface ProjectHistoryItem {
  id: string;
  date: string;
  action: string;
  user: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  type: ProjectType;
  deadline: string;
  status: ProjectStatus;
  priority: Priority;
  description: string;
  brief: ProjectBrief;
  attachments: Attachment[];
  comments: Comment[];
  history: ProjectHistoryItem[];
  acceptanceProtocol?: AcceptanceProtocol;
}

export interface ContractorSettings {
  companyName: string;
  representative: string;
  address: string;
  nip: string;
  email: string;
  phone: string;
}

export interface SystemSettings {
  systemName: string;
  defaultWorkflowSteps: string[];
  defaultProjectTypes: string[];
  contractor: ContractorSettings;
}
