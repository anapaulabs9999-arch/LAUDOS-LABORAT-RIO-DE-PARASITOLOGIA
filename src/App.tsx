/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Printer, 
  FileText, 
  User, 
  Stethoscope, 
  Calendar, 
  FlaskConical, 
  ClipboardCheck,
  MapPin,
  Building2,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ReportData, ExamResult, ClinicalSuspicion, SampleType, Technique, TECHNIQUES } from './types';

const LOGO_URL = "https://images.unsplash.com/photo-1579154235602-3c2c2aa59c1c?q=80&w=200&h=200&auto=format&fit=crop"; // Placeholder for the logo

const INITIAL_RESULT: ExamResult = {
  id: crypto.randomUUID(),
  examNumber: '',
  animalRG: '',
  animalIdentification: '',
  species: '',
  result: ''
};

const INITIAL_REPORT: ReportData = {
  owner: '',
  requester: '',
  clinicalSuspicion: 'verminose',
  collectionDate: new Date().toISOString().split('T')[0],
  sampleType: 'fezes',
  executor: '',
  techniques: [],
  otherTechnique: '',
  results: [{ ...INITIAL_RESULT }]
};

export default function App() {
  const [report, setReport] = useState<ReportData>(INITIAL_REPORT);
  const [isPrinting, setIsPrinting] = useState(false);

  const addRow = () => {
    setReport(prev => ({
      ...prev,
      results: [...prev.results, { ...INITIAL_RESULT, id: crypto.randomUUID() }]
    }));
  };

  const removeRow = (id: string) => {
    if (report.results.length <= 1) return;
    setReport(prev => ({
      ...prev,
      results: prev.results.filter(r => r.id !== id)
    }));
  };

  const toggleTechnique = (tech: Technique) => {
    setReport(prev => {
      const techniques = prev.techniques.includes(tech)
        ? prev.techniques.filter(t => t !== tech)
        : [...prev.techniques, tech];
      return { ...prev, techniques };
    });
  };

  const [printMode, setPrintMode] = useState(false);
  const [showPrintWarning, setShowPrintWarning] = useState(false);

  const handlePrint = () => {
    try {
      window.print();
    } catch (e) {
      console.error("Erro ao imprimir:", e);
      setShowPrintWarning(true);
    }
  };

  const openInNewTab = () => {
    window.open(window.location.href, '_blank');
  };

  if (printMode) {
    return (
      <div className="bg-white min-h-screen p-8">
        <div className="max-w-5xl mx-auto border-2 border-stone-200 p-8 rounded-lg relative">
          <button 
            onClick={() => setPrintMode(false)}
            className="fixed top-4 right-4 px-4 py-2 bg-red-600 text-white rounded-lg font-bold shadow-lg print:hidden hover:bg-red-700 transition-colors"
          >
            Sair do Modo de Impressão
          </button>
          <div className="text-center mb-8 print:hidden bg-amber-50 p-4 rounded-lg border border-amber-200 text-amber-800">
            <p className="font-bold">Modo de Impressão Ativado</p>
            <p className="text-sm">Pressione <strong>Ctrl + P</strong> (ou Command + P no Mac) no seu teclado para imprimir agora.</p>
          </div>
          
          {/* Re-render the report content here without the outer wrappers */}
          <header className="text-stone-900 border-b-2 border-stone-900 pb-6 mb-8">
            <div className="flex items-center gap-6 mb-6">
              <GraduationCap className="w-12 h-12 text-stone-600" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight uppercase">Universidade Federal do Espírito Santo</h1>
                <h2 className="text-lg font-medium text-stone-600">Centro de Ciências Agrárias e Engenharias</h2>
                <h3 className="text-md text-stone-600">Departamento de Medicina Veterinária • Hospital Veterinário</h3>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-stone-500 border-t border-stone-200 pt-4">
              <p>Br 482, Km 77, Área Experimental do CCAE-UFES, Caixa Postal 16, Alegre-ES, CEP 29500-000, BRASIL</p>
              <p className="text-right">Laboratório de Parasitologia</p>
            </div>
          </header>

          <main className="space-y-6">
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <p><strong>Proprietário:</strong> {report.owner}</p>
              <p><strong>Requisitante:</strong> {report.requester}</p>
              <p><strong>Suspeita Clínica:</strong> {report.clinicalSuspicion}</p>
              <p><strong>Data da Coleta:</strong> {report.collectionDate}</p>
              <p><strong>Tipo de Amostra:</strong> {report.sampleType}</p>
              <p><strong>Responsável pela Execução:</strong> {report.executor}</p>
              <p className="col-span-2"><strong>Técnicas Realizadas:</strong> {report.techniques.join(', ')} {report.otherTechnique ? `(${report.otherTechnique})` : ''}</p>
            </div>

            <table className="w-full border-collapse border border-stone-400 text-sm">
              <thead>
                <tr className="bg-stone-100">
                  <th className="border border-stone-400 px-2 py-1">Nº EXAME</th>
                  <th className="border border-stone-400 px-2 py-1">RG</th>
                  <th className="border border-stone-400 px-2 py-1">IDENTIFICAÇÃO</th>
                  <th className="border border-stone-400 px-2 py-1">ESPÉCIE</th>
                  <th className="border border-stone-400 px-2 py-1">RESULTADO</th>
                </tr>
              </thead>
              <tbody>
                {report.results.map(r => (
                  <tr key={r.id}>
                    <td className="border border-stone-400 px-2 py-1">{r.examNumber}</td>
                    <td className="border border-stone-400 px-2 py-1">{r.animalRG}</td>
                    <td className="border border-stone-400 px-2 py-1">{r.animalIdentification}</td>
                    <td className="border border-stone-400 px-2 py-1">{r.species}</td>
                    <td className="border border-stone-400 px-2 py-1">{r.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="pt-12 grid grid-cols-2 gap-12">
              <div className="text-center border-t border-stone-900 pt-2">
                <p className="text-sm font-bold uppercase">Responsável pela Execução</p>
                <p className="text-xs">{report.executor}</p>
              </div>
              <div className="text-center border-t border-stone-900 pt-2">
                <p className="text-sm font-bold uppercase">Responsável pelo Laboratório</p>
                <p className="text-xs font-bold">Isabella Vilhena Freire Martins</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans p-4 md:p-8 print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden print:shadow-none print:rounded-none">
        
        {/* Header Section */}
        <header className="bg-white text-stone-900 p-8 border-b-4 border-stone-900">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
            <div className="w-32 h-32 flex-shrink-0">
              <img 
                src={LOGO_URL} 
                alt="Laboratório de Parasitologia" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-center md:text-left flex-grow">
              <h1 className="text-2xl font-black tracking-tighter uppercase leading-none mb-1">Universidade Federal do Espírito Santo</h1>
              <h2 className="text-lg font-bold text-stone-700 uppercase">Centro de Ciências Agrárias e Engenharias</h2>
              <h3 className="text-md font-semibold text-stone-600 uppercase">Departamento de Medicina Veterinária • Hospital Veterinário</h3>
              <div className="mt-4 inline-block bg-stone-900 text-white px-4 py-1 rounded text-sm font-bold tracking-widest uppercase">
                Laboratório de Parasitologia
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-stone-500 border-t border-stone-100 pt-4">
            <div className="flex items-start gap-2">
              <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
              <p>Br 482, Km 77, Área Experimental do CCAE-UFES, Caixa Postal 16, Alegre-ES, CEP 29500-000, BRASIL</p>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <Building2 className="w-3 h-3" />
              <p>HOVET UFES</p>
            </div>
          </div>
        </header>

        {/* Form Section */}
        <main className="p-8 space-y-8 print:p-4">
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <User className="w-3 h-3" /> Proprietário
              </label>
              <input 
                type="text" 
                value={report.owner}
                onChange={e => setReport(prev => ({ ...prev, owner: e.target.value }))}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:bg-transparent print:border-none print:px-0"
                placeholder="Nome do proprietário"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <User className="w-3 h-3" /> Requisitante
              </label>
              <input 
                type="text" 
                value={report.requester}
                onChange={e => setReport(prev => ({ ...prev, requester: e.target.value }))}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:bg-transparent print:border-none print:px-0"
                placeholder="Nome do requisitante"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <Stethoscope className="w-3 h-3" /> Suspeita Clínica
              </label>
              <select 
                value={report.clinicalSuspicion}
                onChange={e => setReport(prev => ({ ...prev, clinicalSuspicion: e.target.value as ClinicalSuspicion }))}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:bg-transparent print:border-none print:px-0 print:appearance-none"
              >
                <option value="verminose">Verminose</option>
                <option value="giardiase">Giardiase</option>
                <option value="fasciolose">Fasciolose</option>
                <option value="sarnas">Sarnas</option>
                <option value="infestações por ectoparasitos">Infestações por ectoparasitos</option>
                <option value="hemoparasitoses">Hemoparasitoses</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <Calendar className="w-3 h-3" /> Data da Coleta
              </label>
              <input 
                type="date" 
                value={report.collectionDate}
                onChange={e => setReport(prev => ({ ...prev, collectionDate: e.target.value }))}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:bg-transparent print:border-none print:px-0"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <FlaskConical className="w-3 h-3" /> Tipo de Amostra
              </label>
              <select 
                value={report.sampleType}
                onChange={e => setReport(prev => ({ ...prev, sampleType: e.target.value as SampleType }))}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:bg-transparent print:border-none print:px-0 print:appearance-none"
              >
                <option value="fezes">Fezes</option>
                <option value="sangue">Sangue</option>
                <option value="raspado de pele">Raspado de pele</option>
                <option value="pelos">Pelos</option>
                <option value="parasito">Parasito</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <ClipboardCheck className="w-3 h-3" /> Responsável pela Execução
              </label>
              <input 
                type="text" 
                value={report.executor}
                onChange={e => setReport(prev => ({ ...prev, executor: e.target.value }))}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:bg-transparent print:border-none print:px-0"
                placeholder="Nome do executor do exame"
              />
            </div>

            <div className="space-y-4 lg:col-span-3">
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <FileText className="w-3 h-3" /> Técnicas Realizadas
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 print:hidden">
                {TECHNIQUES.map(tech => (
                  <button
                    key={tech}
                    onClick={() => toggleTechnique(tech)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                      report.techniques.includes(tech)
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
              
              {/* Visible techniques for print */}
              <div className="hidden print:block text-sm">
                <p><strong>Técnicas:</strong> {report.techniques.join(', ')} {report.otherTechnique ? `(${report.otherTechnique})` : ''}</p>
              </div>

              {report.techniques.includes('OUTRA') && (
                <input 
                  type="text" 
                  value={report.otherTechnique}
                  onChange={e => setReport(prev => ({ ...prev, otherTechnique: e.target.value }))}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all outline-none print:hidden"
                  placeholder="Especifique a outra técnica..."
                />
              )}
            </div>
          </section>

          {/* Results Table */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-stone-400" /> Resultados dos Exames
              </h3>
              <button 
                onClick={addRow}
                className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors text-sm font-medium print:hidden"
              >
                <Plus className="w-4 h-4" /> Adicionar Animal
              </button>
            </div>

            <div className="overflow-x-auto border border-stone-200 rounded-xl print:border-stone-400">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 print:bg-stone-100 print:border-stone-400">
                    <th className="px-4 py-3 text-left font-bold text-stone-600 uppercase tracking-wider w-24">Nº Exame</th>
                    <th className="px-4 py-3 text-left font-bold text-stone-600 uppercase tracking-wider w-32">RG</th>
                    <th className="px-4 py-3 text-left font-bold text-stone-600 uppercase tracking-wider">Identificação</th>
                    <th className="px-4 py-3 text-left font-bold text-stone-600 uppercase tracking-wider w-40">Espécie</th>
                    <th className="px-4 py-3 text-left font-bold text-stone-600 uppercase tracking-wider">Resultado</th>
                    <th className="px-4 py-3 text-center w-12 print:hidden"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 print:divide-stone-400">
                  <AnimatePresence mode="popLayout">
                    {report.results.map((result, index) => (
                      <motion.tr 
                        key={result.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="hover:bg-stone-50/50 transition-colors print:hover:bg-transparent"
                      >
                        <td className="px-4 py-3">
                          <input 
                            type="text" 
                            value={result.examNumber}
                            onChange={e => updateResult(result.id, 'examNumber', e.target.value)}
                            className="w-full bg-transparent outline-none focus:text-stone-900 print:text-stone-900"
                            placeholder="000"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input 
                            type="text" 
                            value={result.animalRG}
                            onChange={e => updateResult(result.id, 'animalRG', e.target.value)}
                            className="w-full bg-transparent outline-none focus:text-stone-900 print:text-stone-900"
                            placeholder="RG"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input 
                            type="text" 
                            value={result.animalIdentification}
                            onChange={e => updateResult(result.id, 'animalIdentification', e.target.value)}
                            className="w-full bg-transparent outline-none focus:text-stone-900 print:text-stone-900"
                            placeholder="Nome/ID"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input 
                            type="text" 
                            value={result.species}
                            onChange={e => updateResult(result.id, 'species', e.target.value)}
                            className="w-full bg-transparent outline-none focus:text-stone-900 print:text-stone-900"
                            placeholder="Canina, Felina..."
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input 
                            type="text" 
                            value={result.result}
                            onChange={e => updateResult(result.id, 'result', e.target.value)}
                            className="w-full bg-transparent outline-none focus:text-stone-900 print:text-stone-900"
                            placeholder="Positivo/Negativo..."
                          />
                        </td>
                        <td className="px-4 py-3 text-center print:hidden">
                          <button 
                            onClick={() => removeRow(result.id)}
                            className="text-stone-300 hover:text-red-500 transition-colors p-1"
                            disabled={report.results.length <= 1}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </section>

          {/* Footer/Signature Section */}
          <section className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-12 print:pt-8">
            <div className="text-center space-y-2">
              <div className="border-t border-stone-300 pt-2 mx-auto w-64 print:border-stone-900">
                <p className="text-sm font-bold uppercase">Responsável pela Execução</p>
                <p className="text-xs text-stone-500">{report.executor || '________________________'}</p>
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="border-t border-stone-300 pt-2 mx-auto w-64 print:border-stone-900">
                <p className="text-sm font-bold uppercase">Responsável pelo Laboratório</p>
                <p className="text-xs font-bold text-stone-800">Isabella Vilhena Freire Martins</p>
              </div>
            </div>
          </section>
        </main>

        {/* Action Bar */}
        <div className="bg-stone-50 p-6 flex flex-wrap justify-end gap-4 border-t border-stone-100 print:hidden">
          <button 
            onClick={() => setReport(INITIAL_REPORT)}
            className="px-6 py-2 text-stone-600 hover:text-stone-900 transition-colors font-medium"
          >
            Limpar Tudo
          </button>
          <button 
            onClick={openInNewTab}
            className="flex items-center gap-2 px-6 py-2 bg-stone-200 text-stone-700 rounded-xl hover:bg-stone-300 transition-all font-bold"
            title="Abre em nova aba para evitar bloqueios do navegador"
          >
            Abrir em Nova Aba
          </button>
          <button 
            onClick={() => setPrintMode(true)}
            className="flex items-center gap-2 px-6 py-2 bg-stone-700 text-white rounded-xl hover:bg-stone-600 transition-all font-bold"
            title="Prepara a tela para você usar Ctrl+P manualmente"
          >
            Modo de Impressão (Ctrl+P)
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-8 py-2 bg-stone-900 text-white rounded-xl hover:bg-stone-800 transition-all shadow-lg shadow-stone-200 font-bold"
          >
            <Printer className="w-5 h-5" /> Imprimir Laudo
          </button>
        </div>
      </div>

      {/* Print Warning Overlay */}
      <AnimatePresence>
        {showPrintWarning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 print:hidden"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-8 rounded-2xl max-w-md w-full shadow-2xl text-center space-y-4"
            >
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
                <Printer className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Impressão Bloqueada</h3>
              <p className="text-stone-600">
                O navegador bloqueou a impressão porque o aplicativo está em modo de visualização.
              </p>
              <div className="bg-stone-50 p-4 rounded-xl text-left space-y-2">
                <p className="text-sm font-bold text-stone-700">Como resolver:</p>
                <ol className="text-sm text-stone-600 list-decimal list-inside space-y-1">
                  <li>Clique no ícone de <strong>"Abrir em nova aba"</strong> (setinha no canto superior direito do AI Studio).</li>
                  <li>Na nova aba, clique em <strong>"Imprimir Laudo"</strong> novamente.</li>
                </ol>
              </div>
              <button 
                onClick={() => setShowPrintWarning(false)}
                className="w-full py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-colors"
              >
                Entendi
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Print Instructions */}
      <div className="max-w-5xl mx-auto mt-6 text-center text-stone-400 text-sm print:hidden">
        <p>Dica: Para um melhor resultado, habilite "Gráficos de segundo plano" nas configurações de impressão.</p>
      </div>
    </div>
  );
}
