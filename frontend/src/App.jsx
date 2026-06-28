import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import MetricCards from './components/MetricCards';
import InteractionForm from './components/InteractionForm';
import AgentProgress from './components/AgentProgress';
import ExecutionTimeline from './components/ExecutionTimeline';
import BusinessReasoningCard from './components/BusinessReasoningCard';
import RiskOppBadges from './components/RiskOppBadges';
import ActionCard from './components/ActionCard';
import CompletionSummary from './components/CompletionSummary';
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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />

        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Decision Intelligence Overview
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-0.5">
                Multi-agent AI orchestration, enterprise sales playbooks, and decision guidance
              </p>
            </div>
          </header>

          {/* Live Execution Metric Cards */}
          <MetricCards analysisResult={analysisResult} isAnalyzing={isLoading} />

          {/* Customer Interaction Input Form */}
          <InteractionForm onAnalyze={handleAnalyze} isLoading={isLoading} />

          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold mb-6 flex items-center gap-3">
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
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        Recommended Next Best Actions
                      </h3>
                      <span className="text-xs text-blue-600 dark:text-blue-400 font-mono bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900 font-semibold">
                        {analysisResult.next_best_actions ? analysisResult.next_best_actions.length : 0} Strategy Recommendations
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

                  {/* Workflow Completion Summary Banner */}
                  <CompletionSummary analysisResult={analysisResult} />
                </>
              )}
            </div>
          )}
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-4 text-center text-xs text-slate-400 dark:text-slate-500 font-mono transition-colors duration-300">
          NextBestAI • Enterprise Multi-Agent SaaS Platform
        </footer>
      </div>
    </div>
  );
}
