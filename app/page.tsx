'use client';

import React, { useState, useEffect } from 'react';
import { 
  Client, 
  Project, 
  SystemSettings, 
  ProjectStatus,
  AcceptanceStatus,
  ProjectType,
  Priority
} from '../types';
import { 
  loadClients, 
  saveClients, 
  loadProjects, 
  saveProjects, 
  loadSettings, 
  saveSettings 
} from '../lib/storage';
import { initialClients, initialProjects, defaultSystemSettings } from '../lib/initialData';

// Component Views
import DashboardView from '../components/DashboardView';
import ProjectsView from '../components/ProjectsView';
import KanbanView from '../components/KanbanView';
import ClientsView from '../components/ClientsView';
import AcceptanceView from '../components/AcceptanceView';
import SettingsView from '../components/SettingsView';

import { 
  LayoutDashboard, 
  FolderGit2, 
  KanbanSquare, 
  Users2, 
  FileCheck2, 
  Settings2, 
  Clock, 
  UserCheck, 
  Menu, 
  X,
  FileText,
  Workflow
} from 'lucide-react';
import { motion } from 'motion/react';

type ViewType = 'dashboard' | 'projects' | 'kanban' | 'clients' | 'settings' | 'acceptance';

export default function Page() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Quick state link to open details directly
  const [shortcutProjectId, setShortcutProjectId] = useState<string>('');

  // Simulated triggers to open forms
  const [openNewProjectFromDashboard, setOpenNewProjectFromDashboard] = useState(false);
  const [openNewClientFromDashboard, setOpenNewClientFromDashboard] = useState(false);

  // Load state from local storage on mount safely using setTimeout to avoid synchronous cascading renders
  useEffect(() => {
    const timer = setTimeout(() => {
      setClients(loadClients());
      setProjects(loadProjects());
      setSettings(loadSettings());
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Sync state helpers
  const handleAddClient = (newClientData: Omit<Client, 'id'>) => {
    const newClient: Client = {
      ...newClientData,
      id: `client-${Date.now()}`
    };
    const updated = [...clients, newClient];
    setClients(updated);
    saveClients(updated);
  };

  const handleUpdateClient = (updatedClient: Client) => {
    const updated = clients.map(c => c.id === updatedClient.id ? updatedClient : c);
    setClients(updated);
    saveClients(updated);
  };

  const handleDeleteClient = (clientId: string) => {
    const updated = clients.filter(c => c.id !== clientId);
    setClients(updated);
    saveClients(updated);
  };

  const handleAddProject = (newProjData: Omit<Project, 'id' | 'attachments' | 'comments' | 'history'>) => {
    const newProject: Project = {
      ...newProjData,
      id: `project-${Date.now()}`,
      attachments: [],
      comments: [],
      history: [
        {
          id: `hist-init-${Date.now()}`,
          date: new Date().toISOString(),
          action: 'Utworzenie zlecenia w systemie AVWS',
          user: 'Wykonawca'
        }
      ]
    };
    const updated = [...projects, newProject];
    setProjects(updated);
    saveProjects(updated);
  };

  const handleUpdateProject = (updatedProject: Project) => {
    const updated = projects.map(p => p.id === updatedProject.id ? updatedProject : p);
    setProjects(updated);
    saveProjects(updated);
  };

  const handleUpdateProjectStatus = (projectId: string, newStatus: ProjectStatus) => {
    const updated = projects.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          status: newStatus,
          history: [
            ...p.history,
            {
              id: `hist-status-kanban-${Date.now()}`,
              date: new Date().toISOString(),
              action: `Przesunięcie statusu (Kanban) na: ${newStatus}`,
              user: 'Wykonawca'
            }
          ]
        };
      }
      return p;
    });
    setProjects(updated);
    saveProjects(updated);
  };

  const handleDeleteProject = (projectId: string) => {
    const updated = projects.filter(p => p.id !== projectId);
    setProjects(updated);
    saveProjects(updated);
  };

  const handleSaveSettings = (newSettings: SystemSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const handleResetDatabase = () => {
    window.localStorage.removeItem('avws_clients');
    window.localStorage.removeItem('avws_projects');
    window.localStorage.removeItem('avws_settings');
    setClients(initialClients);
    setProjects(initialProjects);
    setSettings(defaultSystemSettings);
    setActiveView('dashboard');
  };

  // Navigating with parameters
  const handleSelectProjectFromDashboard = (projectId: string) => {
    setShortcutProjectId(projectId);
    setActiveView('projects');
  };

  if (!isMounted || !settings) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center space-y-4" id="avws-loading">
        <Workflow className="w-10 h-10 text-gray-900 animate-spin" />
        <span className="text-sm font-semibold tracking-wider text-gray-500 font-mono">Inicjalizacja AVWS...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/60 flex flex-col font-sans antialiased text-gray-900" id="avws-shell">
      
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-gray-200/80 sticky top-0 z-40 h-16 flex items-center justify-between px-6 no-print" id="avws-top-bar">
        <div className="flex items-center gap-3">
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg md:hidden transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gray-950 rounded-md text-white">
              <Workflow className="w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight text-gray-900 text-sm sm:text-base hidden sm:inline">
              {settings.systemName}
            </span>
            <span className="font-bold tracking-tight text-gray-900 text-sm inline sm:hidden">
              AVWS
            </span>
          </div>
        </div>

        {/* Top bar right info */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs text-gray-500 font-medium">
          <div className="hidden md:flex items-center gap-1.5" title="Zalogowany Operator">
            <UserCheck className="w-4 h-4 text-gray-400" />
            <span>Operator: <strong>kolejnexd@gmail.com</strong></span>
          </div>
          <div className="flex items-center gap-1.5 font-mono">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>2026-07-04</span>
          </div>
        </div>
      </header>

      {/* Main Body - Sidebar + content pane */}
      <div className="flex flex-1" id="avws-body-container">
        
        {/* Sidebar Navigation */}
        <nav 
          id="sidebar-nav"
          className={`
            fixed md:sticky top-16 bottom-0 left-0 z-30
            w-64 bg-white border-r border-gray-200/80 p-5 space-y-1 flex-shrink-0
            transform md:transform-none transition-transform duration-200 ease-in-out no-print
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          {/* Main sections header */}
          <div className="pb-3 mb-3 border-b border-gray-100">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nawigacja</span>
          </div>

          <button
            id="nav-dashboard"
            onClick={() => { setActiveView('dashboard'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeView === 'dashboard' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'}`}
          >
            <LayoutDashboard className="w-4.5 h-4.5" />
            Monitor główny
          </button>

          <button
            id="nav-projects"
            onClick={() => { setActiveView('projects'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeView === 'projects' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'}`}
          >
            <div className="flex items-center gap-3">
              <FolderGit2 className="w-4.5 h-4.5" />
              <span>Projekty</span>
            </div>
            <span className="text-xs bg-gray-100 text-gray-500 font-bold px-1.5 py-0.5 rounded-md font-mono group-hover:bg-gray-200">
              {projects.length}
            </span>
          </button>

          <button
            id="nav-kanban"
            onClick={() => { setActiveView('kanban'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeView === 'kanban' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'}`}
          >
            <KanbanSquare className="w-4.5 h-4.5" />
            Tablica Kanban
          </button>

          <button
            id="nav-clients"
            onClick={() => { setActiveView('clients'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeView === 'clients' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'}`}
          >
            <div className="flex items-center gap-3">
              <Users2 className="w-4.5 h-4.5" />
              <span>Baza Klientów</span>
            </div>
            <span className="text-xs bg-gray-100 text-gray-500 font-bold px-1.5 py-0.5 rounded-md font-mono">
              {clients.length}
            </span>
          </button>

          <button
            id="nav-acceptance"
            onClick={() => { setActiveView('acceptance'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeView === 'acceptance' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'}`}
          >
            <div className="flex items-center gap-3">
              <FileCheck2 className="w-4.5 h-4.5" />
              <span>Protokoły & Odbiory</span>
            </div>
            {projects.filter(p => p.status === ProjectStatus.TO_ACCEPT).length > 0 && (
              <span className="text-xs bg-orange-500 text-white font-bold px-1.5 py-0.5 rounded-full animate-pulse font-mono">
                {projects.filter(p => p.status === ProjectStatus.TO_ACCEPT).length}
              </span>
            )}
          </button>

          <button
            id="nav-settings"
            onClick={() => { setActiveView('settings'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeView === 'settings' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'}`}
          >
            <Settings2 className="w-4.5 h-4.5" />
            Ustawienia systemowe
          </button>

          {/* Legal IP info sidebar block */}
          <div className="pt-8 border-t border-gray-100 mt-8 space-y-2.5 text-[11px] text-gray-400">
            <div className="font-bold text-gray-500 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" />
              Zarządzanie Prawami
            </div>
            <p className="leading-normal">
              System automatycznie dołącza oświadczenie o przekazaniu autorskich praw majątkowych z chwilą finalnego odbioru.
            </p>
          </div>
        </nav>

        {/* Content Panel Area */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full transition-all duration-150 overflow-x-hidden">
          {activeView === 'dashboard' && (
            <DashboardView
              projects={projects}
              clients={clients}
              onNavigate={setActiveView}
              onSelectProject={handleSelectProjectFromDashboard}
              onOpenNewProjectModal={() => { setActiveView('projects'); setOpenNewProjectFromDashboard(true); }}
              onOpenNewClientModal={() => { setActiveView('clients'); setOpenNewClientFromDashboard(true); }}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView
              projects={projects}
              clients={clients}
              onAddProject={handleAddProject}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={handleDeleteProject}
              selectedProjectIdFromProps={shortcutProjectId}
              onClearSelectedProjectFromProps={() => setShortcutProjectId('')}
            />
          )}

          {activeView === 'kanban' && (
            <KanbanView
              projects={projects}
              clients={clients}
              onUpdateProjectStatus={handleUpdateProjectStatus}
              onSelectProject={handleSelectProjectFromDashboard}
            />
          )}

          {activeView === 'clients' && (
            <ClientsView
              clients={clients}
              projects={projects}
              onAddClient={handleAddClient}
              onUpdateClient={handleUpdateClient}
              onDeleteClient={handleDeleteClient}
              onSelectProject={handleSelectProjectFromDashboard}
            />
          )}

          {activeView === 'acceptance' && (
            <AcceptanceView
              projects={projects}
              clients={clients}
              onUpdateProject={handleUpdateProject}
              onNavigate={setActiveView}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              settings={settings}
              onSaveSettings={handleSaveSettings}
              onResetDatabase={handleResetDatabase}
            />
          )}
        </main>

      </div>
    </div>
  );
}
