export interface Patent {
  id: string;
  title: string;
  applicationNumber: string;
  countryCode: string;
  status: 'Pending' | 'Granted' | 'Abandoned';
  filingDate: string;
  publicationDate: string;
  abstract: string;
  inventors: string[];
  applicant: string;
  documents?: Array<{ name: string; url: string; }>;
}

export interface PatentFamily {
  id: string;
  name: string;
  patents: Patent[];
}

// FIX: Added 'settings' to the Page type to resolve an error in components/Header.tsx.
export type Page = 'dashboard' | 'tasks' | 'search' | 'reports' | 'settings';

// FIX: Added missing 'Theme' type to resolve errors in contexts/ThemeContext.tsx and components/SettingsView.tsx.
export type Theme = 'theme-default' | 'theme-minimalist';

export type TaskImportance = 'Haute' | 'Moyenne' | 'Basse';
export type TaskStatus = 'À faire' | 'Terminé';

export interface Task {
  id: string;
  patentId: string;
  familyId: string;
  patentTitle: string; 
  familyName: string; 
  description: string;
  dueDate: string;
  importance: TaskImportance;
  status: TaskStatus;
}