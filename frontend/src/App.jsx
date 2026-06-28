import React, { useState } from 'react';
import Navbar from './components/Navbar';
import InteractionForm from './components/InteractionForm';
import AgentProgress from './components/AgentProgress';
import ExecutionTimeline from './components/ExecutionTimeline';
import BusinessReasoningCard from './components/BusinessReasoningCard';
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

  const handleReviewAction = async (threadId, actionId, decision) => {
    try {
      await submitActionReview(threadId, actionId, decision);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 relative z-10">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold tracking-wider uppercase">
                Enterprise Observability Suite
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Decision Intelligence Dashboard
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mt-1">
              Autonomous LangGraph multi-agent decision reasoning, enterprise RAG playbook alignment, and human-in-the-loop audit controls.
            </p>
          </div>
        </header>

        <InteractionForm onAnalyze={handleAnalyze} isLoading={isLoading} />

        {error && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm mb-6 flex items-center gap-3">
            <span>⚠️</span> {error}
          </div>
        )}

        {(analysisResult || isLoading) && (
          <div className="space-y-6">
            <AgentProgress
              logs={analysisResult ? analysisResult.execution_logs : []}
              isAnalyzing={isLoading}
            />

            {analysisResult && (
              <>
                <ExecutionTimeline logs={analysisResult.execution_logs} />

                <BusinessReasoningCard reasoning={analysisResult.business_reasoning} />

                <RiskOppBadges
                  summary={analysisResult.customer_summary}
                  risks={analysisResult.risks}
                  opportunities={analysisResult.opportunities}
                  crmContext={analysisResult.customer_context}
                />

                <section className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                      ⚡ Executive Next Best Actions
                    </h3>
                    <span className="text-xs text-cyan-400 font-mono bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/40">
                      {analysisResult.next_best_actions ? analysisResult.next_best_actions.length : 0} Scored Strategy Recommendations
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5">
                    {analysisResult.next_best_actions && analysisResult.next_best_actions.map((action) => (
                      <ActionCard
                        key={action.id}
                        action={action}
                        threadId={analysisResult.thread_id}
                        onReview={handleReviewAction}
                      />
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 relative z-10 font-mono">
        NextBestAI • Enterprise Multi-Agent Decision Intelligence Engine
      </footer>
    </div>
  );
}
