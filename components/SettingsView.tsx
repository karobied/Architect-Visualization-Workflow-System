'use client';

import React, { useState } from 'react';
import { SystemSettings } from '../types';
import { 
  Settings, 
  Building, 
  Layers, 
  FolderPlus, 
  Save, 
  RotateCcw, 
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsViewProps {
  settings: SystemSettings;
  onSaveSettings: (settings: SystemSettings) => void;
  onResetDatabase: () => void;
}

export default function SettingsView({
  settings,
  onSaveSettings,
  onResetDatabase
}: SettingsViewProps) {
  const [systemName, setSystemName] = useState(settings.systemName);
  
  // Contractor states
  const [companyName, setCompanyName] = useState(settings.contractor.companyName);
  const [representative, setRepresentative] = useState(settings.contractor.representative);
  const [address, setAddress] = useState(settings.contractor.address);
  const [nip, setNip] = useState(settings.contractor.nip);
  const [email, setEmail] = useState(settings.contractor.email);
  const [phone, setPhone] = useState(settings.contractor.phone);

  // Workflow states
  const [workflowSteps, setWorkflowSteps] = useState<string[]>(settings.defaultWorkflowSteps);
  const [newStep, setNewStep] = useState('');

  // Project types
  const [projectTypes, setProjectTypes] = useState<string[]>(settings.defaultProjectTypes);
  const [newType, setNewType] = useState('');

  const [saveMessage, setSaveMessage] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      systemName,
      defaultWorkflowSteps: workflowSteps,
      defaultProjectTypes: projectTypes,
      contractor: {
        companyName,
        representative,
        address,
        nip,
        email,
        phone
      }
    });
    setSaveMessage('Ustawienia systemu zostały pomyślnie zapisane!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleResetData = () => {
    if (confirm('UWAGA: Spowoduje to zresetowanie wszystkich projektów, klientów, komentarzy i protokołów do danych startowych! Czy chcesz kontynuować?')) {
      onResetDatabase();
      alert('Baza danych została zresetowana do ustawień początkowych. Odśwież stronę jeśli dane nie uległy zmianie.');
    }
  };

  const handleAddStep = () => {
    if (!newStep.trim()) return;
    if (workflowSteps.includes(newStep.trim())) return;
    setWorkflowSteps([...workflowSteps, newStep.trim()]);
    setNewStep('');
  };

  const handleRemoveStep = (index: number) => {
    setWorkflowSteps(workflowSteps.filter((_, i) => i !== index));
  };

  const handleAddType = () => {
    if (!newType.trim()) return;
    if (projectTypes.includes(newType.trim())) return;
    setProjectTypes([...projectTypes, newType.trim()]);
    setNewType('');
  };

  const handleRemoveType = (index: number) => {
    setProjectTypes(projectTypes.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8" id="settings-view-container">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-sans" id="settings-title">
          Konfiguracja AVWS
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Skonfiguruj dane wykonawcy do protokołów odbioru prac oraz dostosuj parametry domyślne systemu.
        </p>
      </div>

      {saveMessage && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800 font-medium"
        >
          {saveMessage}
        </motion.div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Contractor Information (Company) */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Building className="w-5 h-5 text-gray-500" />
            <h2 className="text-lg font-bold text-gray-900 font-sans">Dane Wykonawcy (Wizualizator / Studio)</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Nazwa systemu w nagłówku
              </label>
              <input
                type="text"
                required
                value={systemName}
                onChange={(e) => setSystemName(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Pełna nazwa firmy wykonawcy
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="np. Pixel Perfect Studio S.C."
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Przedstawiciel / Imię i nazwisko
              </label>
              <input
                type="text"
                required
                value={representative}
                onChange={(e) => setRepresentative(e.target.value)}
                placeholder="Jan Kowalski"
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                NIP firmy
              </label>
              <input
                type="text"
                required
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                placeholder="np. 5251234567"
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Adres rejestrowy firmy
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="ul. Koszykowa 61, 00-667 Warszawa"
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                E-mail firmowy
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Telefon kontaktowy
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
            </div>
          </div>
        </div>

        {/* Workflow & Project Types customization */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Workflow Steps */}
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <Layers className="w-5 h-5 text-gray-500" />
              <h2 className="text-base font-bold text-gray-900 font-sans">Kolejność etapów w Kanban</h2>
            </div>
            <p className="text-xs text-gray-400">
              Ustaw domyślne etapy wizualizacyjne używane na tablicy. Zmiany nie wpłyną na obecne projekty.
            </p>
            
            <div className="space-y-2">
              {workflowSteps.map((step, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-100 rounded-lg text-xs">
                  <span className="font-medium text-gray-700">{idx + 1}. {step}</span>
                  <button 
                    type="button" 
                    onClick={() => handleRemoveStep(idx)}
                    className="text-gray-400 hover:text-red-500 transition px-1"
                  >
                    Usuń
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Nazwa nowego etapu..."
                value={newStep}
                onChange={(e) => setNewStep(e.target.value)}
                className="flex-1 text-xs px-2.5 py-1.5 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
              <button
                type="button"
                onClick={handleAddStep}
                className="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition"
              >
                Dodaj
              </button>
            </div>
          </div>

          {/* Project Types */}
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <FolderPlus className="w-5 h-5 text-gray-500" />
              <h2 className="text-base font-bold text-gray-900 font-sans">Słownik Typów Projektów</h2>
            </div>
            <p className="text-xs text-gray-400">
              Zarządzaj słownikiem typów wizualizacji (np. Wnętrze, Urbanistyka, Produkt).
            </p>

            <div className="space-y-2">
              {projectTypes.map((type, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-100 rounded-lg text-xs">
                  <span className="font-medium text-gray-700">{type}</span>
                  <button 
                    type="button" 
                    onClick={() => handleRemoveType(idx)}
                    className="text-gray-400 hover:text-red-500 transition px-1"
                  >
                    Usuń
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Nowy typ projektu..."
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="flex-1 text-xs px-2.5 py-1.5 border border-gray-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-gray-900"
              />
              <button
                type="button"
                onClick={handleAddType}
                className="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition"
              >
                Dodaj
              </button>
            </div>
          </div>

        </div>

        {/* Save button & Dev Tools */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl gap-4">
          <div>
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4 text-gray-500" />
              Konserwacja Danych Prototypu
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Chcesz powrócić do domyślnych 3 klientów i 5 projektów architektonicznych?
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              id="btn-reset-db"
              onClick={handleResetData}
              className="px-4 py-2 text-xs font-bold text-red-600 bg-white border border-red-200 rounded-md hover:bg-red-50 transition"
            >
              Resetuj bazę danych (Seed)
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition shadow-xs"
            >
              <Save className="w-4 h-4" />
              Zapisz konfigurację
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}
