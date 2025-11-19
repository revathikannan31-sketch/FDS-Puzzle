import React, { useState, useEffect } from 'react';
import { LEVELS, TOTAL_POINTS_POSSIBLE, POINTS_PER_LEVEL } from './constants';
import { GamePhase, GameState, Level, Question } from './types';
import { 
  Brain, 
  Database, 
  Code as CodeIcon, 
  Trophy, 
  ChevronRight, 
  Lock, 
  Unlock, 
  Play, 
  CheckCircle2, 
  XCircle,
  RotateCcw,
  Terminal
} from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    phase: GamePhase.WELCOME,
    currentLevelId: 1,
    currentQuestionIndex: 0,
    scores: { 1: 0, 2: 0, 3: 0 },
    unlockedLevels: [1],
    answers: {},
  });

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  
  // Helper to get current level object
  const currentLevel = LEVELS.find(l => l.id === gameState.currentLevelId);
  
  // Helper to get current question
  const currentQuestion = currentLevel 
    ? currentLevel.questions[gameState.currentQuestionIndex] 
    : null;

  // Calculate Total Score
  const totalScore = Object.values(gameState.scores).reduce((a: number, b: number) => a + b, 0);

  // --- Actions ---

  const startGame = () => {
    setGameState(prev => ({ ...prev, phase: GamePhase.LEVEL_SELECT }));
  };

  const selectLevel = (levelId: number) => {
    if (!gameState.unlockedLevels.includes(levelId)) return;
    
    setGameState(prev => ({
      ...prev,
      currentLevelId: levelId,
      currentQuestionIndex: 0,
      phase: GamePhase.PLAYING,
      answers: {}, // Reset answers for the new run (or keep if you want persistence)
    }));
    // Reset level score for a retry
    setGameState(prev => ({
        ...prev,
        scores: { ...prev.scores, [levelId]: 0 }
    }));
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
  };

  const handleOptionSelect = (optionId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionId(optionId);
  };

  const submitAnswer = () => {
    if (!selectedOptionId || !currentQuestion) return;
    
    setIsAnswerSubmitted(true);
    
    const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
    
    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        scores: {
          ...prev.scores,
          [prev.currentLevelId]: prev.scores[prev.currentLevelId] + currentQuestion.points
        }
      }));
    }
  };

  const nextQuestion = () => {
    if (!currentLevel) return;

    const isLastQuestion = gameState.currentQuestionIndex === currentLevel.questions.length - 1;

    if (isLastQuestion) {
      // Check if next level should be unlocked
      // Requirement: Just completing the level unlocks the next one in this flow, 
      // or we could enforce a score. Let's enforce > 0 score to unlock.
      const levelScore = gameState.scores[currentLevel.id];
      const nextLevelId = currentLevel.id + 1;
      
      let newUnlocked = [...gameState.unlockedLevels];
      if (levelScore >= 20 && nextLevelId <= 3 && !newUnlocked.includes(nextLevelId)) {
        newUnlocked.push(nextLevelId);
      }

      setGameState(prev => ({
        ...prev,
        phase: GamePhase.LEVEL_COMPLETE,
        unlockedLevels: newUnlocked
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
    }
  };

  const returnToMap = () => {
    setGameState(prev => ({ ...prev, phase: GamePhase.LEVEL_SELECT }));
  };

  const finishGame = () => {
    setGameState(prev => ({ ...prev, phase: GamePhase.GAME_COMPLETE }));
  };

  // --- Renderers ---

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950">
      <div className="animate-fade-in max-w-2xl w-full bg-slate-800/50 border border-slate-700 p-8 rounded-2xl shadow-2xl backdrop-blur-sm">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            <Database className="w-16 h-16 text-cyan-400" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          DataQuest
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-400 font-mono mb-8">
          The Algorithm Chronicles
        </h2>
        <p className="text-slate-300 mb-8 leading-relaxed">
          Welcome, Initiate. The Archives have been corrupted. 
          Your knowledge of Data Science is the key to decryption.
          Navigate through 3 layers of security, solving puzzles on 
          statistics, Python, and Machine Learning to restore the Core.
        </p>
        <button 
          onClick={startGame}
          className="group relative px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-all duration-200 shadow-[0_0_20px_rgba(8,145,178,0.5)] hover:shadow-[0_0_30px_rgba(8,145,178,0.7)] flex items-center justify-center mx-auto gap-2"
        >
          <Play className="w-5 h-5 fill-current" />
          INITIALIZE SYSTEM
        </button>
      </div>
    </div>
  );

  const renderLevelSelect = () => (
    <div className="min-h-screen p-6 bg-slate-950 text-slate-100 flex flex-col items-center">
      <header className="w-full max-w-4xl flex justify-between items-center mb-12 pt-8">
        <div className="flex items-center gap-3">
          <Terminal className="w-6 h-6 text-cyan-400" />
          <span className="font-mono text-cyan-400">SYSTEM_ROOT</span>
        </div>
        <div className="flex items-center gap-4 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
          <span className="text-slate-400 text-sm uppercase tracking-wider">Total Score</span>
          <span className="text-2xl font-bold text-yellow-400 font-mono">{totalScore}/{TOTAL_POINTS_POSSIBLE}</span>
        </div>
      </header>

      <div className="grid gap-6 max-w-4xl w-full">
        {LEVELS.map((level) => {
          const isUnlocked = gameState.unlockedLevels.includes(level.id);
          const score = gameState.scores[level.id];
          const isCompleted = score > 0; // Simple check for now

          let themeColor = "border-slate-700 bg-slate-900";
          let iconColor = "text-slate-600";
          
          if (isUnlocked) {
            if (level.theme === "blue") {
              themeColor = "border-cyan-700 bg-cyan-950/30 hover:bg-cyan-900/40 hover:border-cyan-500";
              iconColor = "text-cyan-400";
            } else if (level.theme === "amber") {
              themeColor = "border-amber-700 bg-amber-950/30 hover:bg-amber-900/40 hover:border-amber-500";
              iconColor = "text-amber-400";
            } else if (level.theme === "purple") {
              themeColor = "border-purple-700 bg-purple-950/30 hover:bg-purple-900/40 hover:border-purple-500";
              iconColor = "text-purple-400";
            }
          }

          return (
            <button
              key={level.id}
              onClick={() => selectLevel(level.id)}
              disabled={!isUnlocked}
              className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 flex items-center gap-6 group relative overflow-hidden ${themeColor} ${!isUnlocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className={`p-4 rounded-lg bg-slate-950 border border-slate-800 shadow-inner`}>
                {isUnlocked ? (
                  level.id === 1 ? <Database className={`w-8 h-8 ${iconColor}`} /> :
                  level.id === 2 ? <CodeIcon className={`w-8 h-8 ${iconColor}`} /> :
                  <Brain className={`w-8 h-8 ${iconColor}`} />
                ) : (
                  <Lock className="w-8 h-8 text-slate-600" />
                )}
              </div>
              
              <div className="flex-1 z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold uppercase tracking-widest ${isUnlocked ? 'text-slate-300' : 'text-slate-600'}`}>
                    Level 0{level.id}
                  </span>
                  {isCompleted && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                </div>
                <h3 className={`text-xl font-bold mb-1 ${isUnlocked ? 'text-white' : 'text-slate-500'}`}>
                  {level.title.split(':')[1]}
                </h3>
                <p className="text-slate-400 text-sm">{level.subtitle}</p>
              </div>

              <div className="text-right z-10">
                <div className="text-xs text-slate-500 uppercase mb-1">Score</div>
                <div className={`text-2xl font-mono font-bold ${score === 50 ? 'text-green-400' : 'text-slate-300'}`}>
                  {score}/{POINTS_PER_LEVEL}
                </div>
              </div>
              
              {isUnlocked && <ChevronRight className="w-6 h-6 text-slate-500 group-hover:translate-x-1 transition-transform" />}
            </button>
          );
        })}
      </div>
      
      {totalScore >= TOTAL_POINTS_POSSIBLE && (
        <div className="mt-12 animate-fade-in">
           <button 
             onClick={finishGame}
             className="px-8 py-3 bg-gradient-to-r from-yellow-600 to-amber-600 rounded-full text-white font-bold shadow-lg hover:shadow-amber-500/50 transition-all flex items-center gap-2"
           >
             <Trophy className="w-5 h-5" />
             Claim Certificate
           </button>
        </div>
      )}
    </div>
  );

  const renderGameScreen = () => {
    if (!currentLevel || !currentQuestion) return null;

    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
        {/* Header */}
        <div className="h-1.5 bg-slate-800 w-full">
          <div 
            className="h-full bg-cyan-500 transition-all duration-500 ease-out"
            style={{ width: `${((gameState.currentQuestionIndex + 1) / currentLevel.questions.length) * 100}%` }}
          />
        </div>

        <div className="flex-1 max-w-4xl w-full mx-auto p-6 flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
               <h2 className="text-cyan-400 text-sm font-mono font-bold uppercase tracking-wider mb-2">
                 {currentLevel.title}
               </h2>
               <h3 className="text-2xl font-bold text-white">
                 Mission {gameState.currentQuestionIndex + 1}: {currentQuestion.title}
               </h3>
            </div>
            <div className="bg-slate-900 px-3 py-1 rounded border border-slate-800 text-sm font-mono text-slate-400">
              {currentQuestion.points} PTS
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-8 shadow-xl backdrop-blur-sm">
            <p className="text-lg leading-relaxed text-slate-300 mb-6">
              {currentQuestion.description}
            </p>
            
            {currentQuestion.codeSnippet && (
              <div className="mb-6 bg-slate-950 rounded-lg p-4 border border-slate-800 font-mono text-sm text-green-400 overflow-x-auto shadow-inner">
                <pre>{currentQuestion.codeSnippet}</pre>
              </div>
            )}
          </div>

          <div className="grid gap-4 mb-8">
            {currentQuestion.options.map((option) => {
              let buttonStyle = "bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-600";
              
              if (isAnswerSubmitted) {
                if (option.id === currentQuestion.correctOptionId) {
                  buttonStyle = "bg-green-900/30 border-green-500/50 text-green-100";
                } else if (option.id === selectedOptionId) {
                  buttonStyle = "bg-red-900/30 border-red-500/50 text-red-100";
                } else {
                  buttonStyle = "bg-slate-800/50 border-slate-800 text-slate-500";
                }
              } else if (selectedOptionId === option.id) {
                buttonStyle = "bg-cyan-900/30 border-cyan-500 text-cyan-100 ring-1 ring-cyan-500/50";
              }

              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id)}
                  disabled={isAnswerSubmitted}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono font-bold opacity-50 w-6">{option.id}</span>
                    <span>{option.text}</span>
                  </span>
                  {isAnswerSubmitted && option.id === currentQuestion.correctOptionId && (
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  )}
                  {isAnswerSubmitted && option.id === selectedOptionId && option.id !== currentQuestion.correctOptionId && (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswerSubmitted && (
            <div className="animate-fade-in mt-auto">
               <div className={`p-4 rounded-lg mb-6 border ${selectedOptionId === currentQuestion.correctOptionId ? 'bg-green-950/30 border-green-900' : 'bg-red-950/30 border-red-900'}`}>
                 <div className="flex items-center gap-2 mb-2">
                   <span className={`font-bold ${selectedOptionId === currentQuestion.correctOptionId ? 'text-green-400' : 'text-red-400'}`}>
                     {selectedOptionId === currentQuestion.correctOptionId ? 'Decryption Successful' : 'Decryption Failed'}
                   </span>
                 </div>
                 <p className="text-slate-300 text-sm">
                   <span className="font-bold text-slate-400">Database Log: </span>
                   {currentQuestion.explanation}
                 </p>
               </div>
               <button 
                 onClick={nextQuestion}
                 className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2 shadow-lg shadow-cyan-900/20"
               >
                 {gameState.currentQuestionIndex === currentLevel.questions.length - 1 ? 'COMPLETE LEVEL' : 'NEXT DATA NODE'}
                 <ChevronRight className="w-5 h-5" />
               </button>
            </div>
          )}
          
          {!isAnswerSubmitted && (
             <button 
             onClick={submitAnswer}
             disabled={!selectedOptionId}
             className={`w-full mt-auto py-4 font-bold rounded-lg transition-all duration-200 shadow-lg flex justify-center items-center gap-2 ${selectedOptionId ? 'bg-slate-100 text-slate-900 hover:bg-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
           >
             EXECUTE
           </button>
          )}
        </div>
      </div>
    );
  };

  const renderLevelComplete = () => {
    if (!currentLevel) return null;
    const score = gameState.scores[currentLevel.id];
    const passed = score >= 20; // Threshold to pass

    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center shadow-2xl animate-fade-in">
          <div className="flex justify-center mb-6">
            {passed ? (
              <div className="p-4 bg-green-500/10 rounded-full border border-green-500/20">
                <Unlock className="w-12 h-12 text-green-400" />
              </div>
            ) : (
              <div className="p-4 bg-red-500/10 rounded-full border border-red-500/20">
                <RotateCcw className="w-12 h-12 text-red-400" />
              </div>
            )}
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2">
            {passed ? 'Sector Secured' : 'Connection Failed'}
          </h2>
          <p className="text-slate-400 mb-6">
            {passed ? 'Excellent work, Operator. You have successfully processed the data in this sector.' : 'Data integrity too low to proceed. You must re-attempt the mission.'}
          </p>

          <div className="bg-slate-950 rounded-lg p-6 mb-8 border border-slate-800">
            <div className="text-sm text-slate-500 uppercase tracking-widest mb-2">Level Score</div>
            <div className={`text-5xl font-mono font-bold ${passed ? 'text-green-400' : 'text-red-400'}`}>
              {score}/{POINTS_PER_LEVEL}
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={returnToMap}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors"
            >
              Return to System Root
            </button>
            {!passed && (
              <button 
                onClick={() => selectLevel(currentLevel.id)}
                className="w-full py-3 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 rounded-lg transition-colors"
              >
                Retry Sector
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderGameComplete = () => (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-slate-900/80 border border-yellow-600/30 rounded-3xl p-10 text-center shadow-[0_0_50px_rgba(234,179,8,0.1)] backdrop-blur-md animate-fade-in relative overflow-hidden">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50"></div>

        <div className="flex justify-center mb-8">
          <Trophy className="w-24 h-24 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Master Data Scientist
        </h1>
        <p className="text-xl text-slate-300 mb-8">
          You have successfully navigated all levels of the Foundation. The Archives are restored.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {Object.entries(gameState.scores).map(([levelId, score]) => (
             <div key={levelId} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
               <div className="text-xs text-slate-500 uppercase mb-1">Level {levelId}</div>
               <div className="text-2xl font-mono font-bold text-cyan-400">{score}</div>
             </div>
          ))}
        </div>

        <div className="bg-yellow-950/20 p-6 rounded-xl border border-yellow-900/50 mb-8">
           <div className="text-sm text-yellow-600 uppercase tracking-widest mb-2">Final Efficiency Rating</div>
           <div className="text-6xl font-mono font-bold text-yellow-400">
             {totalScore} / {TOTAL_POINTS_POSSIBLE}
           </div>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg transition-colors"
        >
          Reboot System
        </button>
      </div>
    </div>
  );

  return (
    <div className="font-sans antialiased">
      {gameState.phase === GamePhase.WELCOME && renderWelcome()}
      {gameState.phase === GamePhase.LEVEL_SELECT && renderLevelSelect()}
      {gameState.phase === GamePhase.PLAYING && renderGameScreen()}
      {gameState.phase === GamePhase.LEVEL_COMPLETE && renderLevelComplete()}
      {gameState.phase === GamePhase.GAME_COMPLETE && renderGameComplete()}
    </div>
  );
}

export default App;