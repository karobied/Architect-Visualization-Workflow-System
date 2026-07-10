import { Client, Project, SystemSettings } from '../types';
import { initialClients, initialProjects, defaultSystemSettings } from './initialData';

const CLIENTS_KEY = 'avws_clients';
const PROJECTS_KEY = 'avws_projects';
const SETTINGS_KEY = 'avws_settings';

export function isStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const test = '__storage_test__';
    window.localStorage.setItem(test, test);
    window.localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

export function loadClients(): Client[] {
  if (!isStorageAvailable()) return initialClients;
  const stored = window.localStorage.getItem(CLIENTS_KEY);
  if (!stored) {
    window.localStorage.setItem(CLIENTS_KEY, JSON.stringify(initialClients));
    return initialClients;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return initialClients;
  }
}

export function saveClients(clients: Client[]): void {
  if (!isStorageAvailable()) return;
  window.localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
}

export function loadProjects(): Project[] {
  if (!isStorageAvailable()) return initialProjects;
  const stored = window.localStorage.getItem(PROJECTS_KEY);
  if (!stored) {
    window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(initialProjects));
    return initialProjects;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return initialProjects;
  }
}

export function saveProjects(projects: Project[]): void {
  if (!isStorageAvailable()) return;
  window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function loadSettings(): SystemSettings {
  if (!isStorageAvailable()) return defaultSystemSettings;
  const stored = window.localStorage.getItem(SETTINGS_KEY);
  if (!stored) {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultSystemSettings));
    return defaultSystemSettings;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaultSystemSettings;
  }
}

export function saveSettings(settings: SystemSettings): void {
  if (!isStorageAvailable()) return;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
