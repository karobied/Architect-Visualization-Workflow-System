'use client';

import React, { useState } from 'react';
import { Project, Client, AcceptanceProtocol, AcceptanceStatus, ProjectStatus } from '../types';
import { 
  FileCheck, 
  FileText, 
  User, 
  ShieldAlert, 
  Check, 
  AlertTriangle, 
  Signature, 
  Printer, 
  Award,
  RefreshCw,
  Clock,
  CheckCircle,
  HelpCircle,
  X
} from 'lucide-react';
import { motion } from 'motion/react';

// Pure helper functions defined outside the component to comply with React 19 rules
const makeProtocolId = (projectId: string): string => {
  return `protocol-${projectId}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
};

const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

interface AcceptanceViewProps {
  projects: Project[];
  clients: Client[];
  onUpdateProject: (project: Project) => void;
  onNavigate: (view: 'dashboard' | 'projects' | 'kanban' | 'clients' | 'settings' | 'acceptance') => void;
}

export default function AcceptanceView({
  projects,
  clients,
  onUpdateProject,
  onNavigate
}: AcceptanceViewProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  
  // Find current active project and client
  const activeProject = projects.find(p => p.id === selectedProjectId);
  const activeClient = activeProject ? clients.find(c => c.id === activeProject.clientId) : null;

  // Signatures simulation
  const [contractorSig, setContractorSig] = useState('');
  const [clientSig, setClientSig] = useState('');
  const [protocolComments, setProtocolComments] = useState('');
  const [isTransferringRights, setIsTransferringRights] = useState(true);

  // Trigger setup of a new default protocol if it doesn't exist
  const handleInitiateProtocol = (project: Project) => {
    const client = clients.find(c => c.id === project.clientId);
    if (!client) return;

    const newProtocol: AcceptanceProtocol = {
      id: makeProtocolId(project.id),
      projectName: project.name,
      clientName: client.name,
      datePrepared: getTodayString(),
      checklist: [
        { id: 'ch-1', text: `Wykonanie wszystkich zamówionych ujęć/renderów (Zaplanowano: ${project.brief.rendersCount})`, checked: true },
        { id: 'ch-2', text: `Zgodność z formatem pliku (${project.brief.finalFormat}) i rozdzielczością (${project.brief.resolution})`, checked: true },
        { id: 'ch-3', text: 'Zgodność z zatwierdzoną kolorystyką oraz rzutami branżowymi', checked: true },
        { id: 'ch-4', text: 'Usunięcie roboczych znaków wodnych z finalnych plików', checked: false },
        { id: 'ch-5', text: 'Przekazanie majątkowych praw autorskich do visuali', checked: true }
      ],
      status: AcceptanceStatus.PENDING,
      contractorDetails: {
        companyName: 'AVWS Pixel Perfect Labs S.C.',
        representative: 'Jan Kowalski',
        address: 'ul. Koszykowa 61, 00-667 Warszawa',
        nip: '5251234567'
      },
      clientDetails: {
        companyName: client.name,
        representative: client.contactPerson || 'Imię Nazwisko',
        email: client.email || 'biuro@klient.pl'
      },
      comments: 'Dzieło zostało wykonane terminowo, zgodnie z oczekiwaniami.',
      rightsTransferred: true
    };

    const updatedProject: Project = {
      ...project,
      acceptanceProtocol: newProtocol
    };
    onUpdateProject(updatedProject);
    
    // Load state
    setContractorSig(newProtocol.contractorDetails.representative);
    setClientSig('');
    setProtocolComments(newProtocol.comments);
    setIsTransferringRights(newProtocol.rightsTransferred);
  };

  const handleToggleChecklistItem = (project: Project, itemId: string) => {
    if (!project.acceptanceProtocol) return;

    const updatedChecklist = project.acceptanceProtocol.checklist.map(item => 
      item.id === itemId ? { ...item, checked: !item.checked } : item
    );

    const updatedProject: Project = {
      ...project,
      acceptanceProtocol: {
        ...project.acceptanceProtocol,
        checklist: updatedChecklist
      }
    };
    onUpdateProject(updatedProject);
  };

  const handleUpdateProtocolMetadata = (project: Project) => {
    if (!project.acceptanceProtocol) return;

    const updatedProject: Project = {
      ...project,
      acceptanceProtocol: {
        ...project.acceptanceProtocol,
        comments: protocolComments,
        rightsTransferred: isTransferringRights
      }
    };
    onUpdateProject(updatedProject);
    alert('Dane protokołu zostały zaktualizowane.');
  };

  const handleSignContractor = (project: Project) => {
    if (!project.acceptanceProtocol || !contractorSig.trim()) return;

    const updatedProject: Project = {
      ...project,
      acceptanceProtocol: {
        ...project.acceptanceProtocol,
        contractorDetails: {
          ...project.acceptanceProtocol.contractorDetails,
          representative: contractorSig
        }
      }
    };
    onUpdateProject(updatedProject);
    alert('Podpis wykonawcy został złożony pomyślnie!');
  };

  const handleSignClient = (project: Project) => {
    if (!project.acceptanceProtocol || !clientSig.trim()) return;

    // Check if checklist is fully checked
    const unchecked = project.acceptanceProtocol.checklist.filter(i => !i.checked);
    if (unchecked.length > 0) {
      if (!confirm('Uwaga: Niektóre punkty checklisty odbioru są nadal niezaznaczone. Czy na pewno chcesz podpisać odbiór?')) {
        return;
      }
    }

    const updatedProject: Project = {
      ...project,
      status: ProjectStatus.ACCEPTED, // Project is fully accepted!
      acceptanceProtocol: {
        ...project.acceptanceProtocol,
        status: AcceptanceStatus.ACCEPTED,
        dateAccepted: new Date().toISOString().split('T')[0],
        signatureText: clientSig,
        clientDetails: {
          ...project.acceptanceProtocol.clientDetails,
          representative: clientSig
        }
      },
      // add to project history
      history: [
        ...project.history,
        {
          id: `hist-sign-${Date.now()}`,
          date: new Date().toISOString(),
          action: `Podpisano protokół odbioru i sfinalizowano projekt. Status: ${ProjectStatus.ACCEPTED}`,
          user: clientSig
        }
      ]
    };
    onUpdateProject(updatedProject);
    alert('Dziękujemy! Protokół został pomyślnie podpisany elektronicznie przez klienta. Projekt oznaczono jako odebrany.');
  };

  const handleRejectProtocol = (project: Project) => {
    if (!project.acceptanceProtocol) return;

    const updatedProject: Project = {
      ...project,
      status: ProjectStatus.REVISIONS, // Back to revisions
      acceptanceProtocol: {
        ...project.acceptanceProtocol,
        status: AcceptanceStatus.REJECTED
      },
      history: [
        ...project.history,
        {
          id: `hist-rej-${Date.now()}`,
          date: new Date().toISOString(),
          action: 'Protokół odrzucony przez klienta - zgłoszono uwagi/poprawki',
          user: project.acceptanceProtocol.clientDetails.representative
        }
      ]
    };
    onUpdateProject(updatedProject);
    alert('Zgłoszono uwagi. Status projektu powrócił do: Poprawki.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8" id="acceptance-view-container">
      {/* Header */}
      <div className="no-print">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-sans" id="acceptance-title">
          Odbiory Prac i Protokoły
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Weryfikuj checklisty, zatwierdzaj gotowość i generuj oficjalne protokoły zdawczo-odbiorcze z prawami autorskimi.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column (3/12): Project List for Selection */}
        <div className="lg:col-span-4 bg-white border border-gray-100 rounded-xl p-4 space-y-4 shadow-xs no-print">
          <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 border-b border-gray-100 pb-2">
            <FileText className="w-4 h-4 text-gray-500" />
            Wybierz projekt do odbioru
          </h2>
          
          <div className="space-y-2 max-h-[480px] overflow-y-auto">
            {projects.map((project) => {
              const hasProtocol = !!project.acceptanceProtocol;
              const isSelected = project.id === selectedProjectId;
              
              return (
                <div 
                  key={project.id}
                  onClick={() => {
                    setSelectedProjectId(project.id);
                    if (project.acceptanceProtocol) {
                      setContractorSig(project.acceptanceProtocol.contractorDetails.representative);
                      setClientSig(project.acceptanceProtocol.signatureText || '');
                      setProtocolComments(project.acceptanceProtocol.comments);
                      setIsTransferringRights(project.acceptanceProtocol.rightsTransferred);
                    } else {
                      setContractorSig('Jan Kowalski');
                      setClientSig('');
                      setProtocolComments('');
                      setIsTransferringRights(true);
                    }
                  }}
                  className={`p-3 rounded-lg border text-xs cursor-pointer transition flex flex-col gap-1.5 ${
                    isSelected 
                      ? 'bg-gray-950 text-white border-gray-950' 
                      : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="truncate pr-1">{project.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full border ${
                      project.status === ProjectStatus.ACCEPTED ? 'bg-green-100 text-green-800 border-green-200' :
                      project.status === ProjectStatus.TO_ACCEPT ? 'bg-orange-100 text-orange-800 border-orange-200 animate-pulse' :
                      'bg-gray-100 text-gray-700 border-gray-200'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] text-gray-400">
                    <span>Klient: {clients.find(c => c.id === project.clientId)?.name}</span>
                    <span>Protokół: <strong className={hasProtocol ? 'text-blue-500' : 'text-amber-500'}>
                      {hasProtocol ? (project.acceptanceProtocol?.status === AcceptanceStatus.ACCEPTED ? 'Podpisany' : 'Oczekuje') : 'Brak szkicu'}
                    </strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column (8/12): Interactive Protocol Workspace */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* No active project selected */}
          {!activeProject ? (
            <div className="bg-white border border-gray-100 rounded-xl p-12 text-center text-gray-400 space-y-3 shadow-xs no-print">
              <FileCheck className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="text-sm font-medium">Wybierz projekt z listy po lewej stronie, aby rozpocząć proces odbioru prac i wygenerować dokumentację.</p>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Scenario A: Project has no protocol generated yet */}
              {!activeProject.acceptanceProtocol ? (
                <div className="bg-white border border-gray-100 rounded-xl p-8 text-center space-y-4 shadow-xs no-print">
                  <FileText className="w-10 h-10 text-amber-500 mx-auto" />
                  <h3 className="text-base font-bold text-gray-900">Projekt &quot;{activeProject.name}&quot; nie posiada jeszcze wygenerowanego protokołu</h3>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    Status projektu to obecnie <strong>{activeProject.status}</strong>. Możesz zainicjować wersję roboczą oficjalnego protokołu odbioru, aby wypełnić checklistę techniczną i przygotować go do podpisu klienta.
                  </p>
                  <button
                    onClick={() => handleInitiateProtocol(activeProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition"
                  >
                    Inicjuj protokół odbioru
                  </button>
                </div>
              ) : (
                
                // Scenario B: Protocol Workstation
                <div className="space-y-8">
                  
                  {/* Interactive checklist & configuration options */}
                  <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-6 no-print">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <div>
                        <h3 className="text-base font-bold text-gray-900">Panel Kontrolny Odbioru</h3>
                        <p className="text-xs text-gray-400">Projekt: {activeProject.name}</p>
                      </div>
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${
                        activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED 
                          ? 'bg-green-100 text-green-800 border-green-200' 
                          : 'bg-orange-100 text-orange-800 border-orange-200'
                      }`}>
                        {activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED 
                          ? 'Status: PROTOKÓŁ ZAAKCEPTOWANY' 
                          : 'Status: OCZEKUJE NA PODPIS'}
                      </span>
                    </div>

                    {/* Step 1: Checklist items */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">1. Techniczna Checklista Odbioru</h4>
                      <p className="text-xs text-gray-500">Zaznacz elementy spełniające wymogi jakościowe umowy:</p>
                      <div className="space-y-2 bg-gray-50 p-4 rounded-lg border border-gray-100">
                        {activeProject.acceptanceProtocol.checklist.map((item) => (
                          <label 
                            key={item.id} 
                            className="flex items-start gap-3 p-1 text-xs font-medium text-gray-700 cursor-pointer hover:text-gray-900"
                          >
                            <input
                              type="checkbox"
                              checked={item.checked}
                              disabled={activeProject.acceptanceProtocol?.status === AcceptanceStatus.ACCEPTED}
                              onChange={() => handleToggleChecklistItem(activeProject, item.id)}
                              className="mt-0.5 rounded text-gray-900 focus:ring-gray-900 border-gray-300 w-4 h-4"
                            />
                            <span className={item.checked ? 'line-through text-gray-400' : ''}>
                              {item.text}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Step 2: Rights, transfer details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                          Przeniesienie praw autorskich
                        </label>
                        <select
                          disabled={activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED}
                          value={isTransferringRights ? 'yes' : 'no'}
                          onChange={(e) => setIsTransferringRights(e.target.value === 'yes')}
                          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md bg-white"
                        >
                          <option value="yes">Tak, pełne prawa autorskie z chwilą płatności</option>
                          <option value="no">Nie, ograniczone licencjonowanie</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                          Notatka do protokołu
                        </label>
                        <input
                          type="text"
                          disabled={activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED}
                          value={protocolComments}
                          onChange={(e) => setProtocolComments(e.target.value)}
                          placeholder="Uwagi, np. Dzieło wykonano bez opóźnień..."
                          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      {activeProject.acceptanceProtocol.status !== AcceptanceStatus.ACCEPTED && (
                        <div className="md:col-span-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleUpdateProtocolMetadata(activeProject)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-gray-700 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition font-medium"
                          >
                            Zapisz parametry i checklistę
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Step 3: Signatures panel */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                      
                      {/* Contractor signature simulation */}
                      <div className="space-y-3">
                        <span className="text-xs font-bold uppercase text-gray-400 tracking-wider block">2. Podpis Wykonawcy</span>
                        <div className="space-y-2">
                          <input
                            type="text"
                            disabled={activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED}
                            value={contractorSig}
                            onChange={(e) => setContractorSig(e.target.value)}
                            placeholder="Wpisz imię i nazwisko"
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                          {activeProject.acceptanceProtocol.status !== AcceptanceStatus.ACCEPTED && (
                            <button
                              type="button"
                              onClick={() => handleSignContractor(activeProject)}
                              className="w-full inline-flex justify-center items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition rounded-md"
                            >
                              <Signature className="w-3.5 h-3.5" />
                              Złóż podpis wykonawcy
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Client signature simulation */}
                      <div className="space-y-3">
                        <span className="text-xs font-bold uppercase text-gray-400 tracking-wider block">3. Akceptacja Klienta (Inwestor)</span>
                        <div className="space-y-2">
                          <input
                            type="text"
                            disabled={activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED}
                            value={clientSig}
                            onChange={(e) => setClientSig(e.target.value)}
                            placeholder="Wpisz imię i nazwisko klienta"
                            className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md"
                          />
                          {activeProject.acceptanceProtocol.status !== AcceptanceStatus.ACCEPTED ? (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => handleSignClient(activeProject)}
                                className="inline-flex justify-center items-center gap-1 px-3 py-2 text-xs font-bold text-white bg-green-600 hover:bg-green-700 transition rounded-md"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Podpisz & Odbierz
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRejectProtocol(activeProject)}
                                className="inline-flex justify-center items-center gap-1 px-3 py-2 text-xs font-medium text-red-600 bg-white border border-red-200 hover:bg-red-50 transition rounded-md"
                              >
                                Odrzuć poprawki
                              </button>
                            </div>
                          ) : (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-md text-xs text-green-800 font-bold flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              Protokół odebrany dnia {activeProject.acceptanceProtocol.dateAccepted}!
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* PDF / HTML Visual Document Preview */}
                  <div className="bg-white border border-gray-300 shadow-md rounded-lg p-8 sm:p-12 space-y-8 relative overflow-hidden font-serif text-gray-900" id="print-protocol">
                    
                    {/* Header Watermark for Signed document */}
                    {activeProject.acceptanceProtocol.status === AcceptanceStatus.ACCEPTED && (
                      <div className="absolute top-12 right-12 border-4 border-green-500 text-green-500 font-sans font-black text-xs px-4 py-2 rotate-12 tracking-widest uppercase rounded-md pointer-events-none opacity-80">
                        ZAAKCEPTOWANO CYFROWO
                      </div>
                    )}

                    {/* Print control bar */}
                    <div className="flex justify-between items-center border-b border-gray-200 pb-4 no-print">
                      <span className="text-xs font-bold text-gray-400 font-sans tracking-widest uppercase">Podgląd oficjalnego dokumentu</span>
                      <button
                        onClick={handlePrint}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition rounded-lg"
                      >
                        <Printer className="w-4 h-4" />
                        Drukuj / Zapisz PDF
                      </button>
                    </div>

                    {/* Document Title */}
                    <div className="text-center space-y-2">
                      <h2 className="text-xl font-bold tracking-tight uppercase">PROTOKÓŁ ZDAWCZO-ODBIORCZY PRAC</h2>
                      <p className="text-xs text-gray-500 font-sans font-mono">DOKUMENT: AVWS-{activeProject.id.toUpperCase()}</p>
                      <p className="text-xs text-gray-600 font-sans">Sporządzony w dniu: {activeProject.acceptanceProtocol.datePrepared}</p>
                    </div>

                    {/* Parties Grid */}
                    <div className="grid grid-cols-2 gap-8 text-xs font-sans border-t border-b border-gray-200 py-6">
                      <div className="space-y-1.5">
                        <strong className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">WYKONAWCA (Dziełobiorca)</strong>
                        <p className="font-bold text-sm text-gray-800">{activeProject.acceptanceProtocol.contractorDetails.companyName}</p>
                        <p className="text-gray-600">{activeProject.acceptanceProtocol.contractorDetails.address}</p>
                        <p className="text-gray-600">NIP: {activeProject.acceptanceProtocol.contractorDetails.nip}</p>
                        <p className="text-gray-600">Reprezentant: {activeProject.acceptanceProtocol.contractorDetails.representative}</p>
                      </div>
                      <div className="space-y-1.5 border-l border-gray-100 pl-8">
                        <strong className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">ZAMAWIAJĄCY (Dziełodawca)</strong>
                        <p className="font-bold text-sm text-gray-800">{activeProject.acceptanceProtocol.clientDetails.companyName}</p>
                        <p className="text-gray-600">Reprezentant: {activeProject.acceptanceProtocol.clientDetails.representative}</p>
                        <p className="text-gray-600">E-mail: {activeProject.acceptanceProtocol.clientDetails.email}</p>
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-3 text-xs">
                      <strong className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold font-sans">1. Przedmiot odbioru</strong>
                      <p className="text-gray-800 leading-relaxed">
                        Przedmiotem odbioru są utwory graficzne w postaci komputerowych wizualizacji architektonicznych realizowanych w ramach projektu pod nazwą <strong>&quot;{activeProject.name}&quot;</strong>, dla typu projektu: <strong>{activeProject.type}</strong>.
                      </p>
                    </div>

                    {/* Tech verification */}
                    <div className="space-y-3 text-xs">
                      <strong className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold font-sans">2. Ocena zgodności i wykaz wykonanych prac</strong>
                      
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-sans">
                            <th className="py-2 font-bold text-[10px] uppercase">Wymóg Umowny / Kryterium Jakościowe</th>
                            <th className="py-2 text-right font-bold text-[10px] uppercase w-24">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 font-sans">
                          {activeProject.acceptanceProtocol.checklist.map((item) => (
                            <tr key={item.id}>
                              <td className="py-2.5 text-gray-700">{item.text}</td>
                              <td className="py-2.5 text-right">
                                <span className={`font-bold ${item.checked ? 'text-green-600' : 'text-amber-500'}`}>
                                  {item.checked ? '✓ Zgodny' : '✗ Do uzupełnienia'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Intellectual property rights / Prawa autorskie */}
                    <div className="space-y-3 text-xs">
                      <strong className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold font-sans">3. Prawa autorskie i własność intelektualna</strong>
                      <p className="text-gray-700 leading-relaxed">
                        {isTransferringRights ? (
                          <span>
                            Z chwilą podpisania niniejszego protokołu oraz uregulowania należności finansowych przez Zamawiającego na rzecz Wykonawcy, Wykonawca <strong>przenosi bezwarunkowo autorskie prawa majątkowe</strong> do finalnych renderów na wszystkich polach eksploatacji wskazanych w umowie głównej, bez ograniczeń terytorialnych i czasowych.
                          </span>
                        ) : (
                          <span>
                            Przeniesienie autorskich praw majątkowych nie następuje. Wykonawca udziela Zamawiającemu wyłącznej licencji na korzystanie z utworów na czas określony, zgodnie z zapisami umowy szczegółowej.
                          </span>
                        )}
                      </p>
                    </div>

                    {/* Remarks */}
                    <div className="space-y-3 text-xs">
                      <strong className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold font-sans">4. Uwagi stron i oświadczenie końcowe</strong>
                      <p className="text-gray-700 leading-relaxed italic">
                        &quot;{protocolComments || 'Strony nie zgłaszają żadnych dodatkowych uwag ani zastrzeżeń do wykonanego dzieła.'}&quot;
                      </p>
                    </div>

                    {/* Signatures placeholders */}
                    <div className="grid grid-cols-2 gap-12 pt-12 border-t border-gray-100 text-xs font-sans">
                      <div className="space-y-4 text-center">
                        <div className="h-16 border-b border-gray-200 flex items-center justify-center italic text-gray-400">
                          {activeProject.acceptanceProtocol.contractorDetails.representative ? (
                            <span className="font-semibold text-gray-900 border border-gray-100 bg-gray-50 px-3 py-1 rounded-sm shadow-xs font-sans">
                              / podpisano cyfrowo: {activeProject.acceptanceProtocol.contractorDetails.representative} /
                            </span>
                          ) : (
                            'podpis wykonawcy'
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Za Wykonawcę</span>
                      </div>
                      
                      <div className="space-y-4 text-center">
                        <div className="h-16 border-b border-gray-200 flex items-center justify-center italic text-gray-400">
                          {activeProject.acceptanceProtocol.signatureText ? (
                            <span className="font-semibold text-green-700 border border-green-200 bg-green-50/50 px-3 py-1 rounded-sm shadow-xs font-sans">
                              / podpisano cyfrowo: {activeProject.acceptanceProtocol.signatureText} /
                            </span>
                          ) : (
                            'podpis klienta (odbierającego)'
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Za Zamawiającego</span>
                      </div>
                    </div>

                    {/* Footer Legal note */}
                    <div className="text-[10px] text-center text-gray-400 font-sans pt-12 border-t border-gray-100">
                      Dokument wygenerowany i zabezpieczony elektronicznie przez system AVWS (Architect Visualization Workflow System).
                    </div>

                  </div>

                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
