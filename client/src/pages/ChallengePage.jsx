import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { challengeService } from '../services/challengeService';
import { STAGES, SEALS } from '../data/stages';
import ChallengePanel from '../components/challenge/ChallengePanel';
import IncantConsole from '../components/challenge/IncantConsole';
import EvaluationResult from '../components/challenge/EvaluationResult';
import CelebrationScreen from '../components/challenge/CelebrationScreen';
import HintDrawer from '../components/challenge/HintDrawer';
import StageTransitionScreen from '../components/challenge/StageTransitionScreen';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export default function ChallengePage() {
  const { stageId } = useParams();
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const stage = STAGES[parseInt(stageId, 10)];
  const [isLoading, setIsLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!stage) navigate('/map');
  }, [stage, navigate]);

  if (!stage || !user) return null;

  const seal = SEALS.find(s => s.id === user.avatarSeal) || SEALS[0];
  const isAlreadyCompleted = (user.completedStages || []).includes(stage.id);

  const handleSubmit = async (userPrompt) => {
    setIsLoading(true);
    setError('');
    setEvaluation(null);
    try {
      const result = await challengeService.evaluate({
        stageId: stage.id,
        challengeName: stage.challenge,
        objective: stage.objective,
        skill: stage.skill,
        baseXP: stage.baseXP,
        userPrompt,
      });

      setEvaluation(result.evaluation);

      // Update user stats locally
      if (result.userStats) {
        updateUser(result.userStats);
      }

      // Show celebration on first completion with good score
      if (!result.alreadyCompleted && result.evaluation.totalScore >= 50) {
        setShowCelebration(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Spell casting failed. Check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdvance = () => {
    // Show mountain climbing transition before navigating
    setShowCelebration(false);
    setShowTransition(true);
  };

  const handleTransitionComplete = () => {
    setShowTransition(false);
    navigate('/map');
  };

  const handleCastAgain = () => {
    setEvaluation(null);
    setShowCelebration(false);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden" style={{ background: '#F8F7FF' }}>
      {/* Top bar */}
      <header className="bg-white border-b border-incant-purple/10 px-4 md:px-6 py-3 flex items-center justify-between flex-shrink-0 sticky top-0 z-20">
        <button
          id="back-to-map-btn"
          onClick={() => navigate('/map')}
          className="flex items-center gap-1.5 text-gray-500 hover:text-incant-purple transition-colors text-sm font-semibold"
        >
          <ArrowLeft size={16} /> Map
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-xl">{stage.emoji}</span>
          <span className="font-black text-gray-800 hidden sm:block">{stage.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xl">{seal.emoji}</span>
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold text-gray-800">{user.mageName}</span>
            <span className="text-xs text-incant-purple">{user.xp || 0} XP</span>
          </div>
        </div>
      </header>

      {/* Stage breadcrumb */}
      <div className="bg-incant-purple-light border-b border-incant-purple/10 px-6 py-2 flex items-center gap-2 text-xs text-incant-purple font-semibold">
        <span>Stage {stage.id + 1} of {STAGES.length}</span>
        <ChevronRight size={12} />
        <span>{stage.region}</span>
        <ChevronRight size={12} />
        <span>{stage.challenge}</span>
        {isAlreadyCompleted && <span className="ml-auto text-incant-teal">✓ Completed</span>}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-0 overflow-x-hidden">
        {/* Left: Challenge info */}
        <div className="w-full lg:w-[45%] p-5 lg:p-6 lg:overflow-y-auto lg:border-r border-incant-purple/10 space-y-4">
          <ChallengePanel stage={stage} />
          <HintDrawer stageId={stage.id} challengeName={stage.challenge} />
        </div>

        {/* Right: Console + Results */}
        <div className="w-full lg:w-[55%] p-5 lg:p-6 flex flex-col gap-4 lg:overflow-y-auto">
          {!evaluation ? (
            <>
              <div className="flex-1" style={{ minHeight: 300 }}>
                <IncantConsole
                  onSubmit={handleSubmit}
                  isLoading={isLoading}
                  placeholder={`${stage.scenario}\n\n💡 Your incantation goes here...`}
                />
              </div>
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                  ⚠️ {error}
                </div>
              )}
            </>
          ) : (
            <EvaluationResult
              evaluation={evaluation}
              stageName={stage.name}
              skillLabel={stage.skillLabel}
              baseXP={stage.baseXP}
              onCastAgain={handleCastAgain}
              onAdvance={handleAdvance}
            />
          )}
        </div>
      </div>

      {/* Celebration screen */}
      {showCelebration && evaluation && (
        <CelebrationScreen
          xpEarned={evaluation.xpEarned}
          stageName={stage.name}
          skillLabel={stage.skillLabel}
          onContinue={() => { setShowCelebration(false); handleAdvance(); }}
          onRetry={() => { setShowCelebration(false); handleCastAgain(); }}
        />
      )}

      {/* Mountain climbing transition */}
      {showTransition && evaluation && (
        <StageTransitionScreen
          fromStage={stage.id}
          toStage={Math.min(stage.id + 1, STAGES.length - 1)}
          xpEarned={evaluation.xpEarned}
          seal={user.avatarSeal}
          onComplete={handleTransitionComplete}
        />
      )}
    </div>
  );
}
