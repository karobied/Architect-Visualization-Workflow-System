'use client';

import React from 'react';
import { Project, Client, ProjectStatus, Priority } from '../types';
import { 
  Paperclip, 
  MessageSquare, 
  Calendar, 
  ArrowLeft, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { motion } from 'motion/react';

interface KanbanViewProps {
  projects: Project[];
  clients: Client[];
  onUpdateProjectStatus: (projectId: string, newStatus: ProjectStatus) => void;
  onSelectProject: (projectId: string) => void;
}

export default function KanbanView({
  projects,
  clients,
  onUpdateProjectStatus,
  onSelectProject
}: KanbanViewProps) {
  
  // Stages of visualization workflow
  const stages = Object.values(ProjectStatus);

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Brak klienta';
  };

  // Determine priority color dot
  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.CRITICAL: return 'bg-red-500';
      case Priority.HIGH: return 'bg-orange-500';
      case Priority.MEDIUM: return 'bg-blue-500';
      case Priority.LOW: return 'bg-gray-400';
    }
  };

  // Status transitions
  const moveProject = (projectId: string, currentStatus: ProjectStatus, direction: 'prev' | 'next') => {
    const currentIndex = stages.indexOf(currentStatus);
    if (direction === 'next' && currentIndex < stages.length - 1) {
      onUpdateProjectStatus(projectId, stages[currentIndex + 1]);
    } else if (direction === 'prev' && currentIndex > 0) {
      onUpdateProjectStatus(projectId, stages[currentIndex - 1]);
    }
  };

  return (
    <div className="space-y-8 h-full flex flex-col" id="kanban-view-container">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-sans" id="kanban-title">
          Tablica Kanban Procesów
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Monitoruj postępy wszystkich zleceń. Przesuwaj karty projektów za pomocą szybkich przycisków akcji, aby aktualizować ich stan.
        </p>
      </div>

      {/* Columns wrapper */}
      <div className="flex flex-1 gap-4 overflow-x-auto pb-6 select-none" id="kanban-board">
        {stages.map((stage) => {
          const stageProjects = projects.filter(p => p.status === stage);

          return (
            <div 
              key={stage} 
              className="flex-shrink-0 w-80 bg-gray-50/50 border border-gray-200 rounded-xl flex flex-col max-h-[640px]"
            >
              {/* Column Header */}
              <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white rounded-t-xl">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    stage === ProjectStatus.ACCEPTED ? 'bg-green-500' :
                    stage === ProjectStatus.TO_ACCEPT ? 'bg-orange-500' :
                    stage === ProjectStatus.REVISIONS ? 'bg-amber-500' :
                    'bg-gray-400'
                  }`} />
                  <span className="text-sm font-bold text-gray-900 font-sans">{stage}</span>
                </div>
                <span className="text-xs bg-gray-100 text-gray-600 font-bold px-2 py-0.5 rounded-full font-mono">
                  {stageProjects.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="p-3 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
                {stageProjects.length === 0 ? (
                  <div className="text-center py-12 text-xs text-gray-400 italic">
                    Brak projektów w tym etapie
                  </div>
                ) : (
                  stageProjects.map((project) => {
                    const clientName = getClientName(project.clientId);
                    const isFirst = stages.indexOf(project.status) === 0;
                    const isLast = stages.indexOf(project.status) === stages.length - 1;

                    return (
                      <motion.div
                        key={project.id}
                        layoutId={`kanban-card-${project.id}`}
                        className="bg-white border border-gray-200 hover:border-gray-300 rounded-lg p-4 shadow-xs hover:shadow-sm transition space-y-3"
                      >
                        {/* Priority & Quick view */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${getPriorityColor(project.priority)}`} />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                              {project.priority}
                            </span>
                          </div>
                          <button
                            onClick={() => onSelectProject(project.id)}
                            className="p-1 text-gray-400 hover:text-gray-900 transition rounded hover:bg-gray-50"
                            title="Szczegóły"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Title and Client */}
                        <div className="space-y-1">
                          <h4 
                            onClick={() => onSelectProject(project.id)}
                            className="text-sm font-bold text-gray-900 cursor-pointer hover:text-gray-600 transition leading-tight"
                          >
                            {project.name}
                          </h4>
                          <span className="text-xs text-gray-500">{clientName}</span>
                        </div>

                        {/* Project Type Badge */}
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100">
                          <span className="text-gray-400">Typ: <strong>{project.type}</strong></span>
                        </div>

                        {/* Stats & Deadline */}
                        <div className="flex items-center justify-between text-xs text-gray-400 bg-gray-50/50 p-2 rounded-md">
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="flex items-center gap-0.5" title="Załączniki">
                              <Paperclip className="w-3.5 h-3.5" />
                              {project.attachments.length}
                            </span>
                            <span className="flex items-center gap-0.5" title="Komentarze">
                              <MessageSquare className="w-3.5 h-3.5" />
                              {project.comments.length}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 font-mono text-[10px]" title="Deadline">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            <span>{project.deadline}</span>
                          </div>
                        </div>

                        {/* Transition Buttons */}
                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                          <button
                            disabled={isFirst}
                            onClick={() => moveProject(project.id, project.status, 'prev')}
                            className="p-1.5 rounded bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none transition"
                            title="Poprzedni etap"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Etap</span>

                          <button
                            disabled={isLast}
                            onClick={() => moveProject(project.id, project.status, 'next')}
                            className="p-1.5 rounded bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none transition"
                            title="Następny etap"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
