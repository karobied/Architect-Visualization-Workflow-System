'use client';

import React, { useState } from 'react';
import { 
  Project, 
  Client, 
  ProjectType, 
  ProjectStatus, 
  Priority, 
  RevisionStatus, 
  Comment, 
  Attachment,
  AcceptanceStatus,
  ProjectHistoryItem
} from '../types';
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  PlusCircle, 
  X, 
  Calendar, 
  Paperclip, 
  MessageSquare, 
  FileText, 
  History, 
  ArrowRight,
  User,
  CheckCircle,
  AlertTriangle,
  Send,
  UploadCloud,
  FileCheck,
  CheckSquare,
  Edit2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Pure outer helper functions to comply with React 19 rules on purity
const makeId = (prefix: string): string => {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
};

const getISOString = (): string => {
  return new Date().toISOString();
};

const getTodayDateString = (): string => {
  return new Date().toISOString().split('T')[0];
};

const getTwoWeeksFromNowString = (): string => {
  return new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
};

interface ProjectsViewProps {
  projects: Project[];
  clients: Client[];
  onAddProject: (project: Omit<Project, 'id' | 'attachments' | 'comments' | 'history'>) => void;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
  selectedProjectIdFromProps?: string;
  onClearSelectedProjectFromProps?: () => void;
}

export default function ProjectsView({
  projects,
  clients,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  selectedProjectIdFromProps,
  onClearSelectedProjectFromProps
}: ProjectsViewProps) {
  // Navigation & view states
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClient, setFilterClient] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterType, setFilterType] = useState('');

  // Modals
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [activeProjectDetail, setActiveProjectDetail] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'brief' | 'materials' | 'comments'>('details');

  // Trigger from props safely using setTimeout to avoid synchronous cascading renders
  React.useEffect(() => {
    if (selectedProjectIdFromProps) {
      const p = projects.find(item => item.id === selectedProjectIdFromProps);
      if (p) {
        const timer = setTimeout(() => {
          setActiveProjectDetail(p);
          setActiveTab('details');
        }, 0);
        return () => clearTimeout(timer);
      }
      if (onClearSelectedProjectFromProps) {
        const timer = setTimeout(() => {
          onClearSelectedProjectFromProps();
        }, 0);
        return () => clearTimeout(timer);
      }
    }
  }, [selectedProjectIdFromProps, projects, onClearSelectedProjectFromProps]);

  // Form states - New Project
  const [newProjName, setNewProjName] = useState('');
  const [newProjClient, setNewProjClient] = useState('');
  const [newProjType, setNewProjType] = useState<ProjectType>(ProjectType.BUILDING);
  const [newProjPriority, setNewProjPriority] = useState<Priority>(Priority.MEDIUM);
  const [newProjDeadline, setNewProjDeadline] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');

  // Form states - Attachment upload simulation
  const [attName, setAttName] = useState('');
  const [attSize, setAttSize] = useState('');
  const [attType, setAttType] = useState<'blueprint' | 'model' | 'photo' | 'moodboard' | 'texture' | 'final' | 'other'>('blueprint');

  // Form states - Comment addition
  const [commentText, setCommentText] = useState('');
  const [commentIsRevision, setCommentIsRevision] = useState(false);
  const [commentRevisionStatus, setCommentRevisionStatus] = useState<RevisionStatus>(RevisionStatus.NEW);

  // Form states - Brief edits
  const [briefVision, setBriefVision] = useState('');
  const [briefStyle, setBriefStyle] = useState('');
  const [briefCount, setBriefCount] = useState(3);
  const [briefFormat, setBriefFormat] = useState('PNG');
  const [briefResolution, setBriefResolution] = useState('4K');
  const [briefPalette, setBriefPalette] = useState('');
  const [briefTech, setBriefTech] = useState('');
  const [briefSpecial, setBriefSpecial] = useState('');

  // Filtering projects
  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClient = filterClient ? p.clientId === filterClient : true;
    const matchesStatus = filterStatus ? p.status === filterStatus : true;
    const matchesPriority = filterPriority ? p.priority === filterPriority : true;
    const matchesType = filterType ? p.type === filterType : true;
    return matchesSearch && matchesClient && matchesStatus && matchesPriority && matchesType;
  });

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Brak klienta';
  };

  // Create Project handler
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim() || !newProjClient) {
      alert('Proszę uzupełnić nazwę projektu oraz wybrać klienta.');
      return;
    }
    
    onAddProject({
      name: newProjName,
      clientId: newProjClient,
      type: newProjType,
      deadline: newProjDeadline || getTwoWeeksFromNowString(),
      status: ProjectStatus.NEW,
      priority: newProjPriority,
      description: newProjDesc,
      brief: {
        vision: 'Wizja projektu określona w briefie...',
        visualStyle: 'Wskazówki stylu wizualnego...',
        rendersCount: 3,
        finalFormat: 'PNG',
        resolution: '4K',
        colorPalette: 'Zdefiniowana paleta kolorów...',
        references: [],
        deadline: newProjDeadline,
        technicalNotes: '',
        specialRequirements: ''
      }
    });

    // Reset states
    setNewProjName('');
    setNewProjClient('');
    setNewProjDesc('');
    setIsNewProjectModalOpen(false);
  };

  // Delete project
  const handleDelete = (id: string, name: string) => {
    if (confirm(`Czy na pewno chcesz usunąć projekt "${name}"? Usunięcie jest nieodwracalne i zlikwiduje historię oraz komentarze.`)) {
      onDeleteProject(id);
      setActiveProjectDetail(null);
    }
  };

  // Update status directly
  const handleUpdateStatus = (project: Project, newStatus: ProjectStatus) => {
    const updatedProject: Project = {
      ...project,
      status: newStatus,
      history: [
        ...project.history,
        {
          id: makeId('hist-status'),
          date: getISOString(),
          action: `Zmiana statusu projektu na: ${newStatus}`,
          user: 'Wykonawca'
        }
      ]
    };
    onUpdateProject(updatedProject);
    setActiveProjectDetail(updatedProject);
  };

  // Update priority directly
  const handleUpdatePriority = (project: Project, newPriority: Priority) => {
    const updatedProject: Project = {
      ...project,
      priority: newPriority,
      history: [
        ...project.history,
        {
          id: makeId('hist-pri'),
          date: getISOString(),
          action: `Zmiana priorytetu na: ${newPriority}`,
          user: 'Wykonawca'
        }
      ]
    };
    onUpdateProject(updatedProject);
    setActiveProjectDetail(updatedProject);
  };

  // Save Brief changes
  const handleSaveBrief = (project: Project) => {
    const updatedProject: Project = {
      ...project,
      brief: {
        vision: briefVision,
        visualStyle: briefStyle,
        rendersCount: briefCount,
        finalFormat: briefFormat,
        resolution: briefResolution,
        colorPalette: briefPalette,
        references: project.brief.references,
        deadline: project.brief.deadline,
        technicalNotes: briefTech,
        specialRequirements: briefSpecial
      },
      history: [
        ...project.history,
        {
          id: makeId('hist-brief'),
          date: getISOString(),
          action: 'Zaktualizowano brief projektu architektonicznego',
          user: 'Wykonawca'
        }
      ]
    };
    onUpdateProject(updatedProject);
    setActiveProjectDetail(updatedProject);
    alert('Brief został pomyślnie zaktualizowany i zapisany.');
  };

  // Setup brief edit form on tab select
  const handleTabChange = (tab: 'details' | 'brief' | 'materials' | 'comments', project: Project) => {
    setActiveTab(tab);
    if (tab === 'brief') {
      setBriefVision(project.brief.vision);
      setBriefStyle(project.brief.visualStyle);
      setBriefCount(project.brief.rendersCount);
      setBriefFormat(project.brief.finalFormat);
      setBriefResolution(project.brief.resolution);
      setBriefPalette(project.brief.colorPalette);
      setBriefTech(project.brief.technicalNotes || '');
      setBriefSpecial(project.brief.specialRequirements || '');
    }
  };

  // Handle simulated attachment creation
  const handleAddAttachment = (e: React.FormEvent, project: Project) => {
    e.preventDefault();
    if (!attName.trim()) return;

    const newAttachment: Attachment = {
      id: makeId('att'),
      name: attName,
      size: attSize || '1.5 MB',
      type: attType,
      uploadedAt: getTodayDateString()
    };

    const updatedProject: Project = {
      ...project,
      attachments: [...project.attachments, newAttachment],
      history: [
        ...project.history,
        {
          id: makeId('hist-file'),
          date: getISOString(),
          action: `Przesłano materiał/plik: ${attName} (${attType})`,
          user: 'Wykonawca'
        }
      ]
    };

    onUpdateProject(updatedProject);
    setActiveProjectDetail(updatedProject);
    setAttName('');
    setAttSize('');
    alert(`Zarejestrowano plik: ${attName}`);
  };

  // Handle Comment posting
  const handleAddComment = (e: React.FormEvent, project: Project) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: makeId('comm'),
      author: 'Wykonawca AVWS',
      content: commentText,
      createdAt: getISOString(),
      isRevision: commentIsRevision,
      revisionStatus: commentIsRevision ? commentRevisionStatus : undefined
    };

    const historyLog: ProjectHistoryItem = {
      id: makeId('hist-comm'),
      date: getISOString(),
      action: commentIsRevision 
        ? `Dodano komentarz i oznaczono jako POPRAWKĘ (Status: ${commentRevisionStatus})` 
        : 'Dodano komentarz informacyjny',
      user: 'Wykonawca'
    };

    const updatedProject: Project = {
      ...project,
      comments: [newComment, ...project.comments],
      history: [...project.history, historyLog]
    };

    onUpdateProject(updatedProject);
    setActiveProjectDetail(updatedProject);
    setCommentText('');
    setCommentIsRevision(false);
  };

  // Change existing revision status
  const handleUpdateRevisionStatus = (project: Project, commentId: string, newStatus: RevisionStatus) => {
    const updatedComments = project.comments.map(c => {
      if (c.id === commentId) {
        return { ...c, revisionStatus: newStatus };
      }
      return c;
    });

    const updatedProject: Project = {
      ...project,
      comments: updatedComments,
      history: [
        ...project.history,
        {
          id: makeId('hist-rev-upd'),
          date: getISOString(),
          action: `Zmieniono status poprawki na: ${newStatus}`,
          user: 'Wykonawca'
        }
      ]
    };

    onUpdateProject(updatedProject);
    setActiveProjectDetail(updatedProject);
  };


  // Badges styling helpers
  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case Priority.CRITICAL: return 'bg-red-100 text-red-800 border-red-200';
      case Priority.HIGH: return 'bg-orange-100 text-orange-800 border-orange-200';
      case Priority.MEDIUM: return 'bg-blue-100 text-blue-800 border-blue-200';
      case Priority.LOW: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.NEW: return 'bg-purple-100 text-purple-800 border-purple-200';
      case ProjectStatus.BRIEF: return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case ProjectStatus.MATERIALS: return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case ProjectStatus.MODELING: return 'bg-blue-100 text-blue-800 border-blue-200';
      case ProjectStatus.RENDER_TEST: return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case ProjectStatus.REVISIONS: return 'bg-amber-100 text-amber-800 border-amber-300';
      case ProjectStatus.FINALIZATION: return 'bg-pink-100 text-pink-800 border-pink-200';
      case ProjectStatus.TO_ACCEPT: return 'bg-orange-100 text-orange-800 border-orange-300 animate-pulse';
      case ProjectStatus.ACCEPTED: return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  return (
    <div className="space-y-6" id="projects-view-container">
      
      {/* Top Banner & Main actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-sans" id="projects-title">
            Wizualizacje Architektoniczne (Rejestr)
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Przeglądaj wszystkie ujęcia, edytuj wymagania briefu, zarządzaj poprawkami i weryfikuj checklisty.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Grid/List toggles */}
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-white shadow-xs text-gray-950' : 'text-gray-400 hover:text-gray-600'}`}
              title="Siatka"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-white shadow-xs text-gray-950' : 'text-gray-400 hover:text-gray-600'}`}
              title="Lista"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            id="btn-add-project"
            onClick={() => setIsNewProjectModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition"
          >
            <PlusCircle className="w-4 h-4" />
            Nowy projekt
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-xs grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Szukaj wizualizacji..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 w-full text-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-950"
          />
        </div>

        {/* Client filter */}
        <select
          value={filterClient}
          onChange={(e) => setFilterClient(e.target.value)}
          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-hidden"
        >
          <option value="">Wszyscy klienci</option>
          {clients.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-hidden"
        >
          <option value="">Wszystkie statusy</option>
          {Object.values(ProjectStatus).map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Priority filter */}
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-hidden"
        >
          <option value="">Wszystkie priorytety</option>
          {Object.values(Priority).map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {/* Type filter */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-hidden"
        >
          <option value="">Wszystkie typy</option>
          {Object.values(ProjectType).map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

      </div>

      {/* Grid or Table Layout */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-xl text-gray-400 text-sm">
          Nie znaleziono żadnych projektów spełniających wybrane kryteria filtracji.
        </div>
      ) : viewMode === 'grid' ? (
        
        /* Grid Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="projects-grid">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white border border-gray-100 hover:border-gray-200 rounded-xl p-5 shadow-xs space-y-4 hover:shadow-sm transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${getPriorityBadge(project.priority)}`}>
                    {project.priority}
                  </span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${getStatusBadge(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 
                    onClick={() => setActiveProjectDetail(project)}
                    className="text-base font-bold text-gray-900 cursor-pointer hover:text-gray-600 transition truncate"
                  >
                    {project.name}
                  </h3>
                  <span className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                    <User className="w-3.5 h-3.5" />
                    {getClientName(project.clientId)}
                  </span>
                </div>

                {/* Description snippet */}
                <p className="text-xs text-gray-500 line-clamp-2 h-8">
                  {project.description || 'Brak opisu.'}
                </p>

                {/* Technical Type */}
                <div className="text-xs text-gray-400 font-medium">
                  Kategoria: <strong className="text-gray-700">{project.type}</strong>
                </div>

              </div>

              {/* Card Footer with specs & button */}
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Paperclip className="w-3.5 h-3.5" />
                    {project.attachments.length}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {project.comments.length}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-gray-500 font-medium">{project.deadline}</span>
                  <button
                    onClick={() => {
                      setActiveProjectDetail(project);
                      setActiveTab('details');
                    }}
                    className="p-1 rounded bg-gray-50 border border-gray-100 text-gray-700 hover:bg-gray-150 transition"
                  >
                    Detale
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        
        /* List Mode Table */
        <div className="bg-white border border-gray-100 rounded-xl overflow-x-auto shadow-xs" id="projects-table">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50 text-gray-400 uppercase tracking-wider text-[10px] font-bold">
                <th className="py-3 px-5">Nazwa projektu</th>
                <th className="py-3 px-5">Inwestor</th>
                <th className="py-3 px-5">Typ</th>
                <th className="py-3 px-5">Priorytet</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5">Deadline</th>
                <th className="py-3 px-5 text-right">Akcje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50/30 transition">
                  <td className="py-3.5 px-5 font-bold text-gray-900 truncate max-w-[200px]">
                    <button onClick={() => setActiveProjectDetail(project)} className="hover:underline text-left">
                      {project.name}
                    </button>
                  </td>
                  <td className="py-3.5 px-5 text-gray-500">{getClientName(project.clientId)}</td>
                  <td className="py-3.5 px-5 font-medium">{project.type}</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getPriorityBadge(project.priority)}`}>
                      {project.priority}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getStatusBadge(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-mono text-gray-500 font-medium">{project.deadline}</td>
                  <td className="py-3.5 px-5 text-right space-x-2">
                    <button
                      onClick={() => {
                        setActiveProjectDetail(project);
                        setActiveTab('details');
                      }}
                      className="px-2.5 py-1 rounded bg-gray-50 border border-gray-100 hover:bg-gray-100 text-gray-700 transition"
                    >
                      Otwórz
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal - Create Project */}
      {isNewProjectModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto no-print">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-lg w-full overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-1.5">
                <PlusCircle className="w-5 h-5 text-gray-500" />
                Utwórz zlecenie wizualizacji
              </h2>
              <button 
                onClick={() => setIsNewProjectModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateProject} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Nazwa inwestycji / projektu *
                </label>
                <input
                  type="text"
                  required
                  placeholder="np. Apartament Kaskada Ustroń"
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    Klient / Inwestor *
                  </label>
                  <select
                    required
                    value={newProjClient}
                    onChange={(e) => setNewProjClient(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white"
                  >
                    <option value="">Wybierz klienta...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    Typ wizualizacji
                  </label>
                  <select
                    value={newProjType}
                    onChange={(e) => setNewProjType(e.target.value as ProjectType)}
                    className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white"
                  >
                    {Object.values(ProjectType).map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    Priorytet
                  </label>
                  <select
                    value={newProjPriority}
                    onChange={(e) => setNewProjPriority(e.target.value as Priority)}
                    className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white"
                  >
                    {Object.values(Priority).map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    Termin realizacji (Deadline)
                  </label>
                  <input
                    type="date"
                    value={newProjDeadline}
                    onChange={(e) => setNewProjDeadline(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Opis i wytyczne początkowe
                </label>
                <textarea
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  rows={3}
                  placeholder="Krótki zarys ujęć, wymagań..."
                  className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewProjectModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition"
                >
                  Anuluj
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-gray-900 hover:bg-gray-800 transition rounded-md"
                >
                  Utwórz projekt
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* DRAWER / DETAILS MODAL FOR SELECTED PROJECT */}
      <AnimatePresence>
        {activeProjectDetail && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex justify-end z-50 no-print">
            
            {/* Modal Backdrop click to close */}
            <div className="absolute inset-0" onClick={() => setActiveProjectDetail(null)} />

            {/* Main Drawer Body */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-2xl h-full flex flex-col relative shadow-2xl border-l border-gray-100 z-10"
            >
              
              {/* Top Drawer Header */}
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                <div>
                  <h2 className="text-base font-bold text-gray-900 truncate max-w-[420px]">{activeProjectDetail.name}</h2>
                  <span className="text-xs text-gray-400">Klient: {getClientName(activeProjectDetail.clientId)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(activeProjectDetail.id, activeProjectDetail.name)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition text-xs font-semibold mr-4"
                  >
                    Usuń projekt
                  </button>
                  <button 
                    onClick={() => setActiveProjectDetail(null)}
                    className="text-gray-400 hover:text-gray-600 p-1 bg-white rounded-md border border-gray-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Navigation Tabs */}
              <div className="flex border-b border-gray-100 bg-white text-xs font-semibold flex-shrink-0">
                <button
                  onClick={() => handleTabChange('details', activeProjectDetail)}
                  className={`flex-1 py-3 text-center border-b-2 transition ${activeTab === 'details' ? 'border-gray-900 text-gray-900 bg-gray-50/20' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Postęp & Dane
                </button>
                <button
                  onClick={() => handleTabChange('brief', activeProjectDetail)}
                  className={`flex-1 py-3 text-center border-b-2 transition ${activeTab === 'brief' ? 'border-gray-900 text-gray-900 bg-gray-50/20' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Formularz Briefu
                </button>
                <button
                  onClick={() => handleTabChange('materials', activeProjectDetail)}
                  className={`flex-1 py-3 text-center border-b-2 transition ${activeTab === 'materials' ? 'border-gray-900 text-gray-900 bg-gray-50/20' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Załączone Materiały
                </button>
                <button
                  onClick={() => handleTabChange('comments', activeProjectDetail)}
                  className={`flex-1 py-3 text-center border-b-2 transition ${activeTab === 'comments' ? 'border-gray-900 text-gray-900 bg-gray-50/20' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Poprawki & Komentarze
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* TAB 1: DETAILS */}
                {activeTab === 'details' && (
                  <div className="space-y-6">
                    
                    {/* Status and Priority Selectors */}
                    <div className="grid grid-cols-2 gap-4 bg-gray-50/60 p-4 border border-gray-100 rounded-lg">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Status produkcji</label>
                        <select
                          value={activeProjectDetail.status}
                          onChange={(e) => handleUpdateStatus(activeProjectDetail, e.target.value as ProjectStatus)}
                          className="w-full text-xs px-2 py-1.5 border border-gray-300 rounded-md bg-white font-medium text-gray-800"
                        >
                          {Object.values(ProjectStatus).map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Priorytet zlecenia</label>
                        <select
                          value={activeProjectDetail.priority}
                          onChange={(e) => handleUpdatePriority(activeProjectDetail, e.target.value as Priority)}
                          className="w-full text-xs px-2 py-1.5 border border-gray-300 rounded-md bg-white font-medium text-gray-800"
                        >
                          {Object.values(Priority).map(pr => (
                            <option key={pr} value={pr}>{pr}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Timeline / Description */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Opis projektu</h4>
                      <p className="text-xs text-gray-600 leading-relaxed bg-white border border-gray-100 p-3 rounded-lg">
                        {activeProjectDetail.description || 'Brak opisu szczegółowego.'}
                      </p>
                    </div>

                    {/* Quick acceptance redirect info */}
                    {activeProjectDetail.status === ProjectStatus.TO_ACCEPT && (
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg space-y-2 text-xs">
                        <div className="font-bold text-orange-800 flex items-center gap-1.5">
                          <CheckSquare className="w-4 h-4 text-orange-600" />
                          Zlecenie gotowe do odbioru końcowego!
                        </div>
                        <p className="text-orange-700">
                          Ten projekt ma status <strong>Do odbioru</strong>. Możesz natychmiast przejść do generatora protokołów i podpisać go cyfrowo.
                        </p>
                      </div>
                    )}

                    {/* History feed */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                        <History className="w-4 h-4" />
                        Historia zdarzeń (System log)
                      </h4>
                      <div className="border border-gray-100 rounded-lg divide-y divide-gray-100 text-[11px] overflow-hidden bg-white">
                        {activeProjectDetail.history.map((hist) => (
                          <div key={hist.id} className="p-3 hover:bg-gray-50 flex justify-between items-start gap-4">
                            <div className="space-y-0.5">
                              <p className="text-gray-800 font-medium">{hist.action}</p>
                              <span className="text-[10px] text-gray-400">Wykonawca: {hist.user}</span>
                            </div>
                            <span className="text-[10px] text-gray-400 font-mono flex-shrink-0">
                              {new Date(hist.date).toLocaleDateString('pl-PL')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 2: BRIEF EDITOR */}
                {activeTab === 'brief' && (
                  <form onSubmit={(e) => { e.preventDefault(); handleSaveBrief(activeProjectDetail); }} className="space-y-4">
                    <div className="border-b border-gray-100 pb-2">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Formularz briefu ujęć architektonicznych</h3>
                      <p className="text-[11px] text-gray-500 mt-0.5">Edytuj wymagania estetyczne, format i parametry renderu.</p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Opis wizji klienta</label>
                        <textarea
                          value={briefVision}
                          onChange={(e) => setBriefVision(e.target.value)}
                          rows={2}
                          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Styl wizualny / Klimat i światło</label>
                        <input
                          type="text"
                          value={briefStyle}
                          onChange={(e) => setBriefStyle(e.target.value)}
                          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Liczba renderów</label>
                          <input
                            type="number"
                            value={briefCount}
                            onChange={(e) => setBriefCount(Number(e.target.value))}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Format plików</label>
                          <input
                            type="text"
                            value={briefFormat}
                            onChange={(e) => setBriefFormat(e.target.value)}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Rozdzielczość</label>
                          <input
                            type="text"
                            value={briefResolution}
                            onChange={(e) => setBriefResolution(e.target.value)}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Kolorystyka & Materiały</label>
                        <input
                          type="text"
                          value={briefPalette}
                          onChange={(e) => setBriefPalette(e.target.value)}
                          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Uwagi techniczne</label>
                          <textarea
                            value={briefTech}
                            onChange={(e) => setBriefTech(e.target.value)}
                            rows={3}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Wymagania specjalne</label>
                          <textarea
                            value={briefSpecial}
                            onChange={(e) => setBriefSpecial(e.target.value)}
                            rows={3}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-bold text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition"
                      >
                        Zapisz dane briefu
                      </button>
                    </div>
                  </form>
                )}

                {/* TAB 3: MATERIALS / ATTACHMENTS */}
                {activeTab === 'materials' && (
                  <div className="space-y-6">
                    
                    {/* Simulator upload form */}
                    <form onSubmit={(e) => handleAddAttachment(e, activeProjectDetail)} className="bg-gray-50 p-4 border border-gray-100 rounded-lg space-y-3">
                      <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                        <UploadCloud className="w-4 h-4 text-gray-500" />
                        Prześlij rzut CAD, Model 3D lub teksturę
                      </h4>
                      <p className="text-[10px] text-gray-400">Na etapie prototypu pliki są zapisywane jako metadane na tym ujęciu.</p>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                          <input
                            type="text"
                            required
                            placeholder="Nazwa pliku (np. Rzut_Parnter_DWG.zip)"
                            value={attName}
                            onChange={(e) => setAttName(e.target.value)}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                        <div>
                          <select
                            value={attType}
                            onChange={(e) => setAttType(e.target.value as any)}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-700"
                          >
                            <option value="blueprint">Rzut / CAD (blueprint)</option>
                            <option value="model">Model 3D (FBX/OBJ)</option>
                            <option value="moodboard">Moodboard (PDF)</option>
                            <option value="texture">Tekstura (JPG/PNG)</option>
                            <option value="photo">Zdjęcie referencyjne</option>
                            <option value="final">Plik finalny (Render)</option>
                            <option value="other">Inny</option>
                          </select>
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="Rozmiar pliku (np. 14.5 MB)"
                            value={attSize}
                            onChange={(e) => setAttSize(e.target.value)}
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-1">
                        <button
                          type="submit"
                          className="px-4 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition"
                        >
                          Zarejestruj załącznik
                        </button>
                      </div>
                    </form>

                    {/* Files list */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Przesłane materiały i pliki projektu ({activeProjectDetail.attachments.length})</h4>
                      
                      {activeProjectDetail.attachments.length === 0 ? (
                        <p className="text-xs text-gray-400 italic py-4 text-center">Brak wgranych załączników.</p>
                      ) : (
                        <div className="space-y-2">
                          {activeProjectDetail.attachments.map((file) => (
                            <div key={file.id} className="p-3 bg-white border border-gray-150 rounded-lg flex items-center justify-between text-xs hover:border-gray-300 transition">
                              <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded bg-gray-50 text-gray-600 font-mono font-bold text-[10px]">
                                  {file.type.toUpperCase()}
                                </div>
                                <div className="space-y-0.5">
                                  <span className="font-semibold text-gray-900 block truncate max-w-[340px]">{file.name}</span>
                                  <span className="text-[10px] text-gray-400 block font-mono">Wgrano: {file.uploadedAt} • {file.size}</span>
                                </div>
                              </div>
                              <span className="text-[10px] font-bold text-gray-400">Dostępny</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                )}

                {/* TAB 4: COMMENTS & REVISIONS */}
                {activeTab === 'comments' && (
                  <div className="space-y-6">
                    
                    {/* Form to add comment / revision */}
                    <form onSubmit={(e) => handleAddComment(e, activeProjectDetail)} className="space-y-3 bg-gray-50 p-4 border border-gray-100 rounded-lg">
                      <h4 className="text-xs font-bold text-gray-900">Napisz komentarz do wizualizacji</h4>
                      
                      <textarea
                        required
                        placeholder="Napisz treść wiadomości..."
                        rows={2}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <label className="flex items-center gap-1.5 text-xs text-gray-600 font-medium cursor-pointer">
                          <input
                            type="checkbox"
                            checked={commentIsRevision}
                            onChange={(e) => setCommentIsRevision(e.target.checked)}
                            className="rounded text-gray-950 focus:ring-gray-900 border-gray-300 w-4 h-4"
                          />
                          Oznacz jako oficjalną poprawkę (Revision)
                        </label>

                        {commentIsRevision && (
                          <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                            <span>Status poprawki:</span>
                            <select
                              value={commentRevisionStatus}
                              onChange={(e) => setCommentRevisionStatus(e.target.value as RevisionStatus)}
                              className="px-2 py-1 text-xs border border-gray-300 rounded bg-white"
                            >
                              {Object.values(RevisionStatus).map(rev => (
                                <option key={rev} value={rev}>{rev}</option>
                              ))}
                            </select>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="px-4 py-1.5 text-xs font-bold text-white bg-gray-900 rounded-md hover:bg-gray-800 transition inline-flex items-center gap-1"
                        >
                          <Send className="w-3 h-3" />
                          Wyślij
                        </button>
                      </div>
                    </form>

                    {/* Comments feed */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Przeszłość rozmów & uściślenia</h4>
                      
                      {activeProjectDetail.comments.length === 0 ? (
                        <p className="text-xs text-gray-400 italic text-center py-6">Brak komentarzy i poprawek w tym projekcie.</p>
                      ) : (
                        <div className="space-y-4">
                          {activeProjectDetail.comments.map((comment) => (
                            <div key={comment.id} className="p-3.5 bg-white border border-gray-150 rounded-lg space-y-2 shadow-xs hover:border-gray-200 transition">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-gray-900">{comment.author}</span>
                                <span className="text-[10px] text-gray-400 font-mono">
                                  {new Date(comment.createdAt).toLocaleString('pl-PL')}
                                </span>
                              </div>
                              <p className="text-xs text-gray-600 leading-relaxed italic">
                                &quot;{comment.content}&quot;
                              </p>

                              {/* Interactive modification control if marked as Revision */}
                              {comment.isRevision && (
                                <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-[11px]">
                                  <span className="text-red-700 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-150">
                                    WYMAGA POPRAWKI
                                  </span>
                                  <div className="flex items-center gap-1.5 text-gray-500">
                                    <span>Zmień status poprawki:</span>
                                    <select
                                      value={comment.revisionStatus}
                                      onChange={(e) => handleUpdateRevisionStatus(activeProjectDetail, comment.id, e.target.value as RevisionStatus)}
                                      className="px-2 py-0.5 border border-gray-300 rounded bg-white text-[11px]"
                                    >
                                      {Object.values(RevisionStatus).map(rev => (
                                        <option key={rev} value={rev}>{rev}</option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                )}

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
