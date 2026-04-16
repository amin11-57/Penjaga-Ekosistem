import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Trophy, RotateCcw, Star } from 'lucide-react';
import { initAudio } from './utils/audio';
import Feedback from './components/Feedback';
import Level1 from './components/levels/Level1';
import Level2 from './components/levels/Level2';
import Level3 from './components/levels/Level3';
import Level4 from './components/levels/Level4';

interface ScoreEntry {
  name: string;
  score: number;
  date: string;
}

export default function App() {
  const [level, setLevel] = useState(0); // 0 = Intro, 1-4 = Levels, 5 = Outro
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ status: 'correct' | 'wrong' | null, message?: string }>({ status: null });
  const [playerName, setPlayerName] = useState('');
  const [scoreHistory, setScoreHistory] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('ekosistem_scores');
    if (saved) {
      setScoreHistory(JSON.parse(saved));
    }
  }, []);

  const saveScore = (finalScore: number) => {
    const newEntry = {
      name: playerName.trim() || 'Penjaga Anonim',
      score: finalScore,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    };
    const updatedHistory = [...scoreHistory, newEntry].sort((a, b) => b.score - a.score);
    setScoreHistory(updatedHistory);
    localStorage.setItem('ekosistem_scores', JSON.stringify(updatedHistory));
  };

  const startGame = () => {
    initAudio();
    setLevel(1);
    setScore(0);
  };

  const handleLevelComplete = (levelScore: number) => {
    const newScore = score + levelScore;
    setScore(newScore);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    if (nextLevel === 5) {
      saveScore(newScore);
    }
  };

  const showFeedback = (status: 'correct' | 'wrong' | null, message?: string) => {
    setFeedback({ status, message });
  };

  return (
    <div className="min-h-screen bg-[#ECFDF5] font-sans text-[#1F2937] flex flex-col overflow-hidden relative">
      <Feedback status={feedback.status} message={feedback.message} />

      {/* Header */}
      {level > 0 && level < 5 && (
        <div className="h-[80px] bg-white border-b-[6px] border-[#E5E7EB] flex items-center justify-between px-4 md:px-10 z-10 shrink-0">
          <div className="text-xl md:text-[28px] font-black text-[#22C55E] uppercase tracking-[1px]">Ekosistem Ranger 🌍</div>
          <div className="flex gap-2 md:gap-5">
            <div className="bg-[#F3F4F6] px-3 md:px-5 py-2 md:py-2.5 rounded-[20px] font-bold flex items-center gap-2 md:gap-2.5 border-2 border-[#D1D5DB] text-sm md:text-base">
              <Star className="text-[#FBBF24] fill-[#FBBF24]" size={20} />
              <span>Score: {score}</span>
            </div>
            <div className="bg-[#F3F4F6] px-3 md:px-5 py-2 md:py-2.5 rounded-[20px] font-bold flex items-center gap-2 md:gap-2.5 border-2 border-[#D1D5DB] text-sm md:text-base">
              Level {level} / 4
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 relative z-10 flex flex-col">
        <div 
          className={`flex-1 flex flex-col ${level > 0 && level < 5 ? 'bg-[linear-gradient(to_bottom,#BAE6FD_0%,#BAE6FD_40%,#BBF7D0_40%,#BBF7D0_100%)] p-4 md:p-10' : level === 0 ? 'items-center justify-center p-4 bg-cover bg-center bg-no-repeat' : 'items-center justify-center p-4'}`}
          style={level === 0 ? { backgroundImage: 'url("https://www.image2url.com/r2/default/images/1776305813170-c1dd5636-025e-42d9-92cd-102b649980d5.png")' } : {}}
        >
          <AnimatePresence mode="wait">
            {level === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className="bg-white p-8 md:p-12 rounded-[32px] border-[5px] border-black shadow-[0_8px_0_#000] text-center max-w-2xl"
              >
                <div className="w-[200px] h-[200px] bg-[#FFD60A] border-[8px] border-black rounded-[40px] shadow-[0_10px_0_#CCAB00] flex flex-col items-center justify-center mx-auto mb-8">
                  <span className="text-[80px] leading-none">🐯</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-[#22C55E] mb-4 uppercase tracking-wide">
                  Ekosistem Ranger
                </h1>
                <p className="text-xl text-gray-600 mb-8 font-semibold">
                  Petualangan seru belajar IPAS Kelas 5 SD! Mari selamatkan alam Indonesia.
                </p>
                <input
                  type="text"
                  placeholder="Masukkan namamu..."
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full max-w-sm mx-auto mb-8 px-6 py-4 rounded-full border-[4px] border-black text-xl font-bold text-center focus:outline-none focus:border-[#22C55E] shadow-[0_4px_0_#000] block"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="bg-[#EF4444] text-white border-none px-[40px] py-[20px] rounded-[50px] font-black shadow-[0_6px_0_#991B1B] cursor-pointer flex items-center justify-center gap-3 mx-auto text-2xl hover:translate-y-1 hover:shadow-none transition-all"
                >
                  <Play fill="currentColor" size={32} /> MULAI MAIN
                </motion.button>
              </motion.div>
            )}

            {level === 1 && (
              <motion.div key="level1" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="w-full flex-1 flex">
                <Level1 onComplete={handleLevelComplete} setFeedback={showFeedback} />
              </motion.div>
            )}

            {level === 2 && (
              <motion.div key="level2" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="w-full flex-1 flex">
                <Level2 onComplete={handleLevelComplete} setFeedback={showFeedback} />
              </motion.div>
            )}

            {level === 3 && (
              <motion.div key="level3" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="w-full flex-1 flex">
                <Level3 onComplete={handleLevelComplete} setFeedback={showFeedback} />
              </motion.div>
            )}

            {level === 4 && (
              <motion.div key="level4" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="w-full flex-1 flex">
                <Level4 onComplete={handleLevelComplete} setFeedback={showFeedback} />
              </motion.div>
            )}

            {level === 5 && (
              <motion.div
                key="outro"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 md:p-12 rounded-[32px] border-[5px] border-black shadow-[0_8px_0_#000] text-center max-w-2xl"
              >
                <Trophy size={100} className="mx-auto text-[#FBBF24] mb-6 drop-shadow-lg" />
                <h2 className="text-4xl md:text-5xl font-black text-[#3B82F6] mb-4 uppercase">
                  Luar Biasa!
                </h2>
                <p className="text-2xl text-gray-700 mb-6 font-bold">
                  Kamu telah resmi menjadi <span className="text-[#22C55E]">Penjaga Ekosistem</span> yang hebat!
                </p>
                
                <div className="bg-[#F3F4F6] rounded-[24px] p-6 mb-8 border-[4px] border-black">
                  <p className="text-lg text-gray-600 font-bold mb-2">Total Skor Kamu:</p>
                  <p className="text-6xl font-black text-[#3B82F6]">{score}</p>
                </div>

                <div className="bg-white rounded-[24px] p-6 mb-8 border-[4px] border-black max-h-[250px] overflow-y-auto text-left">
                  <h3 className="text-xl font-black mb-4 text-[#064E3B] flex items-center gap-2">
                    <Trophy size={24} className="text-[#FBBF24]" /> Papan Peringkat
                  </h3>
                  {scoreHistory.length > 0 ? (
                    <ul className="flex flex-col gap-3">
                      {scoreHistory.map((entry, idx) => (
                        <li key={idx} className="flex justify-between items-center bg-[#F3F4F6] p-4 rounded-xl border-[3px] border-black">
                          <span className="font-bold text-lg">{idx + 1}. {entry.name}</span>
                          <div className="text-right">
                            <span className="font-black text-[#3B82F6] text-xl">{entry.score}</span>
                            <div className="text-xs text-gray-500 font-semibold">{entry.date}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 font-bold text-center">Belum ada riwayat skor.</p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="bg-[#22C55E] text-white border-none px-[40px] py-[20px] rounded-[50px] font-black shadow-[0_6px_0_#166534] cursor-pointer flex items-center justify-center gap-3 mx-auto text-xl hover:translate-y-1 hover:shadow-none transition-all"
                >
                  <RotateCcw strokeWidth={3} size={24} /> MAIN LAGI
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      {level > 0 && level < 5 && (
        <div className="h-[100px] bg-[#064E3B] px-4 md:px-10 flex items-center gap-4 md:gap-10 shrink-0">
           <div className="text-white font-bold min-w-[120px] hidden md:block">MISI SELESAI: {level * 25}%</div>
           <div className="flex-1 h-[20px] bg-white/20 rounded-[10px] overflow-hidden">
             <div className="h-full bg-[#4ADE80] rounded-[10px] transition-all duration-500" style={{ width: `${level * 25}%` }}></div>
           </div>
           <div className="flex gap-[10px] md:gap-[15px]">
             {[1,2,3,4].map(l => (
               <div key={l} className={`w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-full flex items-center justify-center font-bold border-2 ${l === level ? 'bg-[#4ADE80] border-white text-white' : l < level ? 'bg-white text-[#064E3B] border-transparent' : 'bg-white/20 text-white border-transparent'}`}>
                 {l}
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}
