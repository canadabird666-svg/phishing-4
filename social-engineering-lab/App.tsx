import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { PreviewCard } from './components/PreviewCard';
import { generatePhishingContent } from './services/geminiService';
import { GenerationRequest, PhishingTemplate } from './types';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [template, setTemplate] = useState<PhishingTemplate | null>(null);
  const [currentTarget, setCurrentTarget] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (request: GenerationRequest) => {
    setIsLoading(true);
    setError(null);
    setCurrentTarget(request.targetEmail);
    
    try {
      const result = await generatePhishingContent(
        request.scenarioType,
        request.targetEmail,
        request.customContext
      );
      setTemplate(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-800/50 rounded-lg flex items-center gap-3 text-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          <div className="lg:col-span-4">
            <InputPanel isLoading={isLoading} onRequestGenerate={handleGenerate} />
            
            <div className="mt-6 p-4 bg-slate-900 rounded-xl border border-slate-800">
              <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3">Safety Protocol</h4>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  Authorized training use only.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  All links redirected to localhost.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  No malicious payloads generated.
                </li>
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <PreviewCard template={template} targetEmail={currentTarget} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
