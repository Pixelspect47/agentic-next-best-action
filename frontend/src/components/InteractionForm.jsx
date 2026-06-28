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
    <div className="glass-card rounded-3xl p-6 mb-8 border border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Customer Interaction Analysis
        </h2>
        <button
          type="button"
          onClick={loadSampleScenario}
          className="text-xs text-cyan-400 hover:text-cyan-300 underline font-medium"
        >
          Load Hackathon Sample Scenario
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Customer Account Name</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors font-sans"
              placeholder="e.g. Acme Corp"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Current CRM Pipeline Stage</label>
            <select
              value={crmStage}
              onChange={(e) => setCrmStage(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors font-sans"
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
          <label className="block text-xs font-semibold text-slate-400 mb-1">Meeting Notes / Call Transcript / Email</label>
          <textarea
            rows={5}
            value={interactionText}
            onChange={(e) => setInteractionText(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors font-mono"
            placeholder="Paste customer meeting notes or transcript here..."
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full glow-btn-cyan text-white py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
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
