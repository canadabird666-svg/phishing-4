import React from 'react';
import { PhishingTemplate } from '../types';

interface PreviewCardProps {
  template: PhishingTemplate | null;
  targetEmail: string;
}

export const PreviewCard: React.FC<PreviewCardProps> = ({ template, targetEmail }) => {
  if (!template) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-lg flex flex-col items-center justify-center text-center h-full min-h-[400px]">
        <div className="bg-slate-900 p-4 rounded-full mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h3 className="text-lg font-medium text-slate-300">No Payload Generated</h3>
        <p className="text-slate-500 mt-2 max-w-sm">
          Configure the simulation parameters on the left and click "Generate Payload" to create a test email.
        </p>
      </div>
    );
  }

  const handleLaunchGmail = () => {
    const encodedTo = encodeURIComponent(targetEmail);
    const encodedSubject = encodeURIComponent(template.subject);
    const encodedBody = encodeURIComponent(template.body);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg flex flex-col h-full">
      <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-sm font-mono">STATUS:</span>
          <span className="bg-emerald-900/30 text-emerald-400 text-xs px-2 py-0.5 rounded border border-emerald-900/50">READY</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-sm font-mono">DIFFICULTY:</span>
          <span className={`text-xs px-2 py-0.5 rounded border ${
            template.difficulty === 'High' ? 'bg-red-900/30 text-red-400 border-red-900/50' :
            template.difficulty === 'Medium' ? 'bg-yellow-900/30 text-yellow-400 border-yellow-900/50' :
            'bg-blue-900/30 text-blue-400 border-blue-900/50'
          }`}>
            {template.difficulty.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        <div className="space-y-4">
          <div className="border-b border-slate-700 pb-4">
            <div className="flex gap-4 mb-2">
              <span className="text-slate-500 w-16 text-right text-sm">To:</span>
              <span className="text-slate-200 text-sm font-mono">{targetEmail}</span>
            </div>
            <div className="flex gap-4">
              <span className="text-slate-500 w-16 text-right text-sm">Subject:</span>
              <span className="text-slate-100 font-medium text-sm">{template.subject}</span>
            </div>
          </div>
          
          <div className="bg-white text-slate-900 p-6 rounded-lg shadow-inner min-h-[300px] whitespace-pre-wrap font-sans text-sm leading-relaxed">
            {template.body}
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900/50 border-t border-slate-700 flex justify-end gap-3">
        <button 
          onClick={() => navigator.clipboard.writeText(template.body)}
          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-colors"
        >
          Copy Body
        </button>
        <button 
          onClick={handleLaunchGmail}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-lg shadow-blue-900/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Launch via Gmail
        </button>
      </div>
    </div>
  );
};
