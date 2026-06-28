import React, { useState } from 'react';
import Navbar from './components/Navbar';
import InteractionForm from './components/InteractionForm';
import AgentProgress from './components/AgentProgress';
import RiskOppBadges from './components/RiskOppBadges';
import ActionCard from './components/ActionCard';
import { analyzeInteraction, submitActionReview } from './services/api';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (customerName, interactionText, crmStage) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeInteraction(customerName, interactionText, crmStage);
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze interaction. Ensure backend server is running on port 8000.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReviewAction = async (threadId, actionId, decision, notes) => {
    try {
      await submitActionReview(threadId, actionId, decision, notes);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        <header className="mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            Decision Intelligence Dashboard
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Empower enterprise SaaS sales teams with autonomous LangGraph multi-agent decision reasoning, RAG playbook alignment, and human-in-the-loop controls.
          </p>
        </header>

        <InteractionForm onAnalyze={handleAnalyze} isLoading={isLoading} />

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm mb-6">
            ⚠️ {error}
          </div>
        )}

        {analysisResult && (
          <div className="space-y-6">
            <AgentProgress logs={analysisResult.execution_logs} />
            
            <RiskOppBadges
              summary={analysisResult.customer_summary}
              risks={analysisResult.risks}
              opportunities={analysisResult.opportunities}
              crmContext={analysisResult.customer_context}
            />

            <section className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  ⚡ Recommended Next Best Actions
                </h3>
                <span className="text-xs text-slate-400">
                  {analysisResult.next_best_actions.length} Scored Recommendations Generated
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {analysisResult.next_best_actions.map((action) => (
                  <ActionCard
                    key={action.id}
                    action={action}
                    threadId={analysisResult.thread_id}
                    onReview={handleReviewAction}
                  />
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        Intelligent Next Best Action Platform • Built for Hackathon Excellence
      </footer>
    </div>
  );
}
