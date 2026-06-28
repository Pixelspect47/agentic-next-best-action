import React, { useState } from 'react';

export default function InteractionForm({ onAnalyze, isLoading }) {
  const [customerName, setCustomerName] = useState('Acme Corp');
  const [crmStage, setCrmStage] = useState('Product Demo');
  const [interactionText, setInteractionText] = useState(
    "Customer: Acme Corp\nSummary: The customer liked the demo. They are interested in the Enterprise Plan. They are concerned about pricing. They requested SOC2 security documentation. They plan to make a decision next week."
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!interactionText.trim()) return;
    onAnalyze(customerName, interactionText, crmStage);
  };

  const loadSampleScenario = () => {
    setCustomerName('Acme Corp');
    setCrmStage('Product Demo');
    setInteractionText(
      "Customer: Acme Corp\nSummary: The customer liked the demo. They are interested in the Enterprise Plan. They are concerned about pricing. They requested SOC2 security documentation. They plan to make a decision next week."
    );
  };

  return (
    <div className="saas-card rounded-2xl p-6 mb-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors duration-300">
      <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Customer Interaction Analysis
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Input meeting transcripts, notes, or customer emails for AI analysis</p>
        </div>
        <button
          type="button"
          onClick={loadSampleScenario}
          className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline font-semibold transition-colors"
        >
          Load Hackathon Sample Scenario
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Customer Account Name</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-all font-sans"
              placeholder="e.g. Acme Corp"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Current CRM Pipeline Stage</label>
            <select
              value={crmStage}
              onChange={(e) => setCrmStage(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-all font-sans"
            >
              <option value="Discovery Call">Discovery Call</option>
              <option value="Product Demo">Product Demo</option>
              <option value="Technical Discussion">Technical Discussion</option>
              <option value="Pricing Discussion">Pricing Discussion</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Meeting Notes / Call Transcript / Email</label>
          <textarea
            rows={5}
            value={interactionText}
            onChange={(e) => setInteractionText(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-all font-mono"
            placeholder="Paste customer meeting notes or transcript here..."
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full btn-primary py-3 px-6 text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Orchestrating AI Agents...
            </>
          ) : (
            <>
              Run Multi-Agent Decision Engine
            </>
          )}
        </button>
      </form>
    </div>
  );
}
