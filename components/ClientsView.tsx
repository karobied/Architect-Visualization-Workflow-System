'use client';

import React, { useState } from 'react';
import { Client, Project } from '../types';
import { 
  Users, 
  PlusCircle, 
  Mail, 
  Phone, 
  User, 
  Folder, 
  FileText, 
  X, 
  Edit3, 
  Trash2,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';

interface ClientsViewProps {
  clients: Client[];
  projects: Project[];
  onAddClient: (client: Omit<Client, 'id'>) => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient: (clientId: string) => void;
  onSelectProject: (projectId: string) => void;
}

export default function ClientsView({
  clients,
  projects,
  onAddClient,
  onUpdateClient,
  onDeleteClient,
  onSelectProject
}: ClientsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Filtering
  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getClientProjectStats = (clientId: string) => {
    const clientProjects = projects.filter(p => p.clientId === clientId);
    return {
      total: clientProjects.length,
      active: clientProjects.filter(p => p.status !== 'Odebrany').length,
      completed: clientProjects.filter(p => p.status === 'Odebrany').length
    };
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddClient({ name, contactPerson, email, phone, notes });
    resetForm();
    setIsAddingNew(false);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient || !name.trim()) return;
    onUpdateClient({
      id: editingClient.id,
      name,
      contactPerson,
      email,
      phone,
      notes
    });
    resetForm();
    setEditingClient(null);
  };

  const resetForm = () => {
    setName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  const startEdit = (client: Client) => {
    setEditingClient(client);
    setName(client.name);
    setContactPerson(client.contactPerson);
    setEmail(client.email);
    setPhone(client.phone);
    setNotes(client.notes);
    setIsAddingNew(false);
  };

  const confirmDelete = (clientId: string, clientName: string) => {
    const clientProjects = projects.filter(p => p.clientId === clientId);
    if (clientProjects.length > 0) {
      alert(`Nie można usunąć klienta "${clientName}", ponieważ są do niego przypisane projekty (${clientProjects.length}). Przypisz projekty do innego klienta lub usuń je najpierw.`);
      return;
    }
    if (confirm(`Czy na pewno chcesz usunąć klienta "${clientName}" z bazy danych?`)) {
      onDeleteClient(clientId);
    }
  };

  return (
    <div className="space-y-8" id="clients-view-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-sans" id="clients-title">
            Baza Klientów i Inwestorów
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Zarządzaj kontaktami, sprawdzaj przydzielone wizualizacje i notatki projektowe.
          </p>
        </div>
        {!isAddingNew && !editingClient && (
          <button
            id="btn-add-client-tab"
            onClick={() => { resetForm(); setIsAddingNew(true); }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition"
          >
            <PlusCircle className="w-4 h-4" />
            Nowy klient
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {(isAddingNew || editingClient) && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-gray-50 border border-gray-200 rounded-xl max-w-2xl"
          id="client-form"
        >
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
            <h2 className="text-base font-bold text-gray-900">
              {isAddingNew ? 'Rejestracja nowego klienta' : `Edycja danych: ${editingClient?.name}`}
            </h2>
            <button 
              onClick={() => { resetForm(); setIsAddingNew(false); setEditingClient(null); }}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={isAddingNew ? handleCreate : handleUpdate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Nazwa firmy / klienta *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="np. ArchStudio S.A."
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Osoba kontaktowa
                </label>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="np. Robert Lewandowski"
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Adres e-mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="np. r.lewandowski@firma.pl"
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Telefon kontaktowy
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="np. +48 500 600 700"
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Notatki wewnętrzne (preferencje klienta, uwagi)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Dodatkowe informacje o kliencie..."
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => { resetForm(); setIsAddingNew(false); setEditingClient(null); }}
                className="px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition"
              >
                Anuluj
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm text-white bg-gray-900 rounded-md hover:bg-gray-800 transition"
              >
                {isAddingNew ? 'Zarejestruj' : 'Zapisz zmiany'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Main Content: Search & Grid */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Szukaj klienta po nazwie lub kontakcie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
          />
        </div>

        {filteredClients.length === 0 ? (
          <div className="text-center py-12 bg-white border border-gray-100 rounded-xl text-gray-400">
            Nie znaleziono żadnego klienta spełniającego kryteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="clients-grid">
            {filteredClients.map((client) => {
              const stats = getClientProjectStats(client.id);
              const clientProjectsList = projects.filter(p => p.clientId === client.id);

              return (
                <div 
                  key={client.id} 
                  className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4 hover:border-gray-200 transition"
                >
                  {/* Top Bar Client Card */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-gray-50 rounded-lg text-gray-900 border border-gray-100">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">{client.name}</h3>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
                          <User className="w-3.5 h-3.5" />
                          <span>{client.contactPerson || 'Brak osoby kontaktowej'}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => startEdit(client)}
                        className="p-1.5 text-gray-400 hover:text-gray-900 transition rounded-md hover:bg-gray-50"
                        title="Edytuj"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => confirmDelete(client.id, client.name)}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition rounded-md hover:bg-gray-50"
                        title="Usuń"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Info Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-gray-50/50 p-3 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span className="truncate">{client.email || 'Brak maila'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <span>{client.phone || 'Brak telefonu'}</span>
                    </div>
                  </div>

                  {/* Project Statistics */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 bg-gray-50/20 border border-gray-100 rounded-lg">
                      <span className="text-[10px] text-gray-400 block uppercase tracking-wider font-semibold">Projekty</span>
                      <span className="text-sm font-bold text-gray-900 mt-0.5 block">{stats.total}</span>
                    </div>
                    <div className="p-2 bg-blue-50/10 border border-blue-100/30 rounded-lg">
                      <span className="text-[10px] text-blue-400 block uppercase tracking-wider font-semibold">W toku</span>
                      <span className="text-sm font-bold text-blue-900 mt-0.5 block">{stats.active}</span>
                    </div>
                    <div className="p-2 bg-green-50/10 border border-green-100/30 rounded-lg">
                      <span className="text-[10px] text-green-400 block uppercase tracking-wider font-semibold">Odebrane</span>
                      <span className="text-sm font-bold text-green-900 mt-0.5 block">{stats.completed}</span>
                    </div>
                  </div>

                  {/* Client Notes */}
                  {client.notes && (
                    <div className="text-xs bg-amber-50/30 border border-amber-100/50 p-3 rounded-lg">
                      <div className="font-bold text-amber-800 flex items-center gap-1 mb-1">
                        <FileText className="w-3 h-3" />
                        Uwagi & Preferencje
                      </div>
                      <p className="text-gray-600 leading-relaxed italic">&quot;{client.notes}&quot;</p>
                    </div>
                  )}

                  {/* List of associated projects */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Realizowane projekty:</span>
                    {clientProjectsList.length === 0 ? (
                      <span className="text-xs text-gray-400 italic block">Brak przypisanych projektów</span>
                    ) : (
                      <div className="space-y-1 max-h-[140px] overflow-y-auto pr-1">
                        {clientProjectsList.map((project) => (
                          <div 
                            key={project.id}
                            onClick={() => onSelectProject(project.id)}
                            className="flex items-center justify-between p-2 text-xs bg-white hover:bg-gray-50 border border-gray-100 rounded-md cursor-pointer transition"
                          >
                            <span className="font-medium text-gray-700 hover:text-gray-900 truncate pr-2">
                              {project.name}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full border bg-gray-50 text-gray-600">
                              {project.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
