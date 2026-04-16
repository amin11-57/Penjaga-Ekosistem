import { useState } from 'react';
import { motion } from 'motion/react';
import { playCorrect, playWrong } from '../../utils/audio';

interface Level1Props {
  onComplete: (score: number) => void;
  setFeedback: (status: 'correct' | 'wrong' | null, msg?: string) => void;
}

const ITEMS = [
  { name: 'Harimau', emoji: '🐯', type: 'biotik' },
  { name: 'Air Sungai', emoji: '💧', type: 'abiotik' },
  { name: 'Pohon Jati', emoji: '🌳', type: 'biotik' },
  { name: 'Batu Karang', emoji: '🪨', type: 'abiotik' },
  { name: 'Burung Elang', emoji: '🦅', type: 'biotik' },
  { name: 'Cahaya Matahari', emoji: '☀️', type: 'abiotik' },
];

export default function Level1({ onComplete, setFeedback }: Level1Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const currentItem = ITEMS[currentIndex];

  const handleAnswer = (answerType: string) => {
    if (answerType === currentItem.type) {
      playCorrect();
      setScore((s) => s + 20);
      setFeedback('correct');
    } else {
      playWrong();
      setFeedback('wrong', `${currentItem.name} adalah komponen ${currentItem.type === 'biotik' ? 'hidup (Biotik)' : 'tak hidup (Abiotik)'}`);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex + 1 < ITEMS.length) {
        setCurrentIndex((i) => i + 1);
      } else {
        onComplete(score + (answerType === currentItem.type ? 20 : 0));
      }
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 w-full max-w-5xl mx-auto">
      {/* Mascot Area */}
      <div className="flex flex-col items-center gap-5">
        <motion.div
          key={currentIndex}
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          className="w-[200px] h-[200px] bg-[#FFD60A] border-[8px] border-black rounded-[40px] shadow-[0_10px_0_#CCAB00] flex flex-col items-center justify-center"
        >
          <span className="text-[80px] leading-none">{currentItem.emoji}</span>
        </motion.div>
        <div className="bg-white border-[4px] border-black rounded-[24px] p-5 text-base font-semibold leading-snug relative text-center w-full">
          Halo Penjaga! Kelompokkan benda ini ke dalam komponen Biotik (Hidup) atau Abiotik (Tak Hidup)!
          <div className="font-bold text-xl mt-3 text-[#064E3B]">{currentItem.name}</div>
        </div>
      </div>

      {/* Gameplay Area */}
      <div className="flex flex-col gap-[30px]">
        <div className="bg-black/10 px-5 py-2.5 rounded-xl self-start font-extrabold text-[#064E3B]">
          LEVEL 1: KENALI EKOSISTEM
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
          <button
            onClick={() => handleAnswer('biotik')}
            className="bg-white/80 border-[5px] border-dashed border-[#22C55E] text-[#22C55E] rounded-[32px] p-5 flex flex-col items-center justify-center hover:bg-white transition-colors"
          >
            <span className="text-2xl font-black uppercase mb-5">BIOTIK (Hidup)</span>
            <span className="text-6xl opacity-30">📥</span>
          </button>
          
          <button
            onClick={() => handleAnswer('abiotik')}
            className="bg-white/80 border-[5px] border-dashed border-[#3B82F6] text-[#3B82F6] rounded-[32px] p-5 flex flex-col items-center justify-center hover:bg-white transition-colors"
          >
            <span className="text-2xl font-black uppercase mb-5">ABIOTIK (Tak Hidup)</span>
            <span className="text-6xl opacity-30">📥</span>
          </button>
        </div>
        
        <div className="bg-white p-5 rounded-[32px] border-[5px] border-black shadow-[0_8px_0_#000] flex justify-center gap-5">
           <div className="text-lg font-bold text-center w-full">
             Soal {currentIndex + 1} / {ITEMS.length}
           </div>
        </div>
      </div>
    </div>
  );
}
