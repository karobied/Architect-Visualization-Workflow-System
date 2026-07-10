'use client';

import React from 'react';
import { 
  Project, 
  Client, 
  ProjectStatus, 
  Priority, 
  AcceptanceStatus 
} from '../types';
import { 
  Briefcase, 
  CheckSquare, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  MessageSquare, 
  UserPlus, 
  FileText, 
  PlusCircle,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardViewProps {
  projects: Project[];
  clients: Client[];
  onNavigate: (view: 'dashboard' | 'projects' | 'kanban' | 'clients' | 'settings' | 'acceptance') => void;
  onSelectProject: (projectId: string) => void;
  onOpenNewProjectModal: () => void;
  onOpenNewClientModal: () => void;
}

export default function DashboardView({
  projects,
  clients,
  onNavigate,
  onSelectProject,
  onOpenNewProjectModal,
  onOpenNewClientModal
}: DashboardViewProps) {
  
  // Calculations
  const activeProjects = projects.filter(p => p.status !== ProjectStatus.ACCEPTED);
  const pendingAcceptance = projects.filter(p => p.status === ProjectStatus.TO_ACCEPT);
  const inRevisions = projects.filter(p => p.status === ProjectStatus.REVISIONS);
  const completedProjects = projects.filter(p => p.status === ProjectStatus.ACCEPTED);

  // Sorting projects by deadline
  const upcomingDeadlines = [...projects]
    .filter(p => p.status !== ProjectStatus.ACCEPTED)
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 4);

  // Getting client name by ID
  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Nieznany klient';
  };

  // Extract recent comments / client feedback
  const recentActivities = projects
    .flatMap(p => p.comments.map(c => ({
      projectId: p.id,
      projectName: p.name,
      ...c
    })))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Workflow distribution
  const statusStats = Object.values(ProjectStatus).map(status => {
    const count = projects.filter(p => p.status === status).length;
    return { status, count };
  });

  const maxCount = Math.max(...statusStats.map(s => s.count), 1);

  // Quick helper to determine priority color
  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case Priority.CRITICAL:
        return 'bg-red-50 text-red-700 border-red-200';
      case Priority.HIGH:
        return 'bg-orange-50 text-orange-700 border-orange-100';
      case Priority.MEDIUM:
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case Priority.LOW:
        return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.NEW:
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case ProjectStatus.BRIEF:
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case ProjectStatus.MATERIALS:
        return 'bg-cyan-50 text-cyan-700 border-cyan-100';
      case ProjectStatus.MODELING:
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case ProjectStatus.RENDER_TEST:
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case ProjectStatus.REVISIONS:
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case ProjectStatus.FINALIZATION:
        return 'bg-pink-50 text-pink-700 border-pink-100';
      case ProjectStatus.TO_ACCEPT:
        return 'bg-orange-50 text-orange-700 border-orange-200 animate-pulse';
      case ProjectStatus.ACCEPTED:
        return 'bg-green-50 text-green-700 border-green-200';
    }
  };

  return (
    <div className="space-y-8" id="dashboard-view-container">
      {/* Welcome / Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-sans" id="dashboard-title">
            Workflow Monitor
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Dedykowany system wizualizacji architektonicznych. Zarządzaj procesami produkcyjnymi i odbiorami w jednym miejscu.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            id="btn-quick-new-project"
            onClick={onOpenNewProjectModal}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            Nowy projekt
          </button>
          <button
            id="btn-quick-new-client"
            onClick={onOpenNewClientModal}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <UserPlus className="w-4 h-4" />
            Dodaj klienta
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="dashboard-kpis">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-5 bg-white border border-gray-100 rounded-xl shadow-xs flex items-center gap-4"
        >
          <div className="p-3 rounded-lg bg-gray-50 text-gray-900 border border-gray-100">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Aktywne projekty</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{activeProjects.length}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.05 }}
          className="p-5 bg-white border border-gray-100 rounded-xl shadow-xs flex items-center gap-4"
        >
          <div className="p-3 rounded-lg bg-orange-50 text-orange-600 border border-orange-100">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Do odbioru</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{pendingAcceptance.length}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.1 }}
          className="p-5 bg-white border border-gray-100 rounded-xl shadow-xs flex items-center gap-4"
        >
          <div className="p-3 rounded-lg bg-amber-50 text-amber-600 border border-amber-100">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">W poprawkach</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{inRevisions.length}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.15 }}
          className="p-5 bg-white border border-gray-100 rounded-xl shadow-xs flex items-center gap-4"
        >
          <div className="p-3 rounded-lg bg-green-50 text-green-600 border border-green-100">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Odebrane (Sfinalizowane)</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{completedProjects.length}</p>
          </div>
        </motion.div>
      </div>

      {/* Main Sections - Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Deadlines & Workflow Progress */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Upcoming Deadlines */}
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-500" />
                <h2 className="text-lg font-bold text-gray-900 font-sans">
                  Najbliższe terminy realizacji
                </h2>
              </div>
              <button 
                onClick={() => onNavigate('projects')}
                className="text-xs font-medium text-gray-500 hover:text-gray-900 flex items-center gap-1 transition"
              >
                Wszystkie projekty
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {upcomingDeadlines.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">
                Brak nadchodzących terminów lub wszystkie projekty zostały odebrane.
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {upcomingDeadlines.map((project) => (
                  <div 
                    key={project.id} 
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    <div className="space-y-1">
                      <button
                        onClick={() => onSelectProject(project.id)}
                        className="text-sm font-semibold text-gray-900 hover:text-gray-600 transition text-left block"
                      >
                        {project.name}
                      </button>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
                        <span>{getClientName(project.clientId)}</span>
                        <span>•</span>
                        <span>Typ: {project.type}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getPriorityBadge(project.priority)}`}>
                        {project.priority}
                      </span>
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getStatusBadge(project.status)}`}>
                        {project.status}
                      </span>
                      <div className="text-right sm:min-w-[100px]">
                        <span className="text-xs text-gray-400 block">Termin</span>
                        <span className="text-sm font-medium text-gray-700 font-mono">{project.deadline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Workflow Status Visualizer */}
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs">
            <h2 className="text-lg font-bold text-gray-900 font-sans mb-5">
              Postęp procesów produkcyjnych (Workflow)
            </h2>
            <div className="space-y-4">
              {statusStats.map(({ status, count }) => {
                const percentage = (count / maxCount) * 100;
                return (
                  <div key={status} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-gray-700">{status}</span>
                      <span className="text-gray-400 font-mono">{count} {count === 1 ? 'projekt' : count > 1 && count < 5 ? 'projekty' : 'projektów'}</span>
                    </div>
                    <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          status === ProjectStatus.ACCEPTED ? 'bg-green-500' :
                          status === ProjectStatus.TO_ACCEPT ? 'bg-orange-500' :
                          status === ProjectStatus.REVISIONS ? 'bg-amber-500' :
                          'bg-gray-400'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right 1 Column: Client Comments & Activity Feed */}
        <div className="space-y-8">
          
          {/* Recent Comments / Feed */}
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs flex flex-col h-full">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-gray-500" />
                <h2 className="text-lg font-bold text-gray-900 font-sans">
                  Ostatnie komentarze i poprawki
                </h2>
              </div>
            </div>

            {recentActivities.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm flex-1 flex items-center justify-center">
                Brak komentarzy w systemie.
              </div>
            ) : (
              <div className="space-y-5 flex-1 overflow-y-auto max-h-[420px] pr-1">
                {recentActivities.map((activity) => (
                  <div 
                    key={activity.id} 
                    className="p-3.5 bg-gray-50 rounded-lg border border-gray-100/80 space-y-2 hover:bg-gray-100/50 transition cursor-pointer"
                    onClick={() => onSelectProject(activity.projectId)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-800">{activity.author}</span>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {new Date(activity.createdAt).toLocaleDateString('pl-PL')}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-3">
                      &quot;{activity.content}&quot;
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-gray-100 text-[10px]">
                      <span className="text-gray-400">Projekt: <strong className="text-gray-600">{activity.projectName}</strong></span>
                      {activity.isRevision && (
                        <span className="px-1.5 py-0.5 rounded-sm bg-amber-100 text-amber-800 font-medium">
                          Poprawka: {activity.revisionStatus}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Guidance / Umowa info */}
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm">
              <FileText className="w-4 h-4" />
              Zgodność z zakresem umowy
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              AVWS dostarcza kompletne wsparcie dla Twojej umowy: zarządzaj briefami, kontroluj etapy produkcji (Kanban), weryfikuj poprawki i natychmiast generuj cyfrowe <strong>Protokoły Odbioru Prac</strong> wraz z przekazaniem praw autorskich.
            </p>
            <button
              onClick={() => onNavigate('acceptance')}
              className="text-xs font-bold text-gray-900 hover:underline flex items-center gap-1"
            >
              Przejdź do Generatora Protokołów
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
