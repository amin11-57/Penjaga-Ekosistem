import { useState } from 'react';
import { motion } from 'motion/react';
import { playCorrect, playWrong } from '../../utils/audio';

interface Level4Props {
  onComplete: (score: number) => void;
  setFeedback: (status: 'correct' | 'wrong' | null, msg?: string) => void;
}

const SCENARIOS = [
  {
    emoji: "🏭🌊",
    question: "Ada pabrik yang membuang limbah beracun sembarangan ke sungai. Sebagai Penjaga Ekosistem, apa dampak buruk yang akan terjadi?",
    options: [
      "Ikan-ikan di sungai akan tumbuh menjadi sangat besar.",
      "Ekosistem sungai rusak, ikan mati, dan air tidak bisa digunakan.",
      "Air sungai menjadi lebih jernih dan bersih."
    ],
    answer: 1,
    explanation: "Limbah beracun mencemari air, membunuh makhluk hidup di dalamnya, dan merusak keseimbangan ekosistem sungai."
  },
  {
    emoji: "🪓🌳",
    question: "Banyak orang menebang pohon di hutan secara liar untuk dijual kayunya. Mengapa hal ini sangat berbahaya bagi lingkungan?",
    options: [
      "Karena bisa menyebabkan banjir, tanah longsor, dan hewan kehilangan rumahnya.",
      "Agar hutan menjadi lebih terang dan mudah dilewati manusia.",
      "Supaya hewan-hewan di hutan bisa pindah ke kota."
    ],
    answer: 0,
    explanation: "Akar pohon menahan air dan tanah. Tanpa pohon, air hujan langsung mengalir deras menyebabkan banjir dan longsor."
  },
  {
    emoji: "🦅🔫",
    question: "Para pemburu menangkap semua burung elang di sawah. Apa yang akan terjadi pada ekosistem sawah tersebut?",
    options: [
      "Panen padi akan semakin melimpah ruah.",
      "Populasi tikus dan ular menurun drastis.",
      "Populasi tikus dan ular akan meningkat tajam karena tidak ada pemangsanya."
    ],
    answer: 2,
    explanation: "Elang adalah predator puncak. Jika elang hilang, hewan yang biasa dimangsanya (tikus, ular) akan berkembang biak tanpa kendali."
  }
];

export default function Level4({ onComplete, setFeedback }: Level4Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selectedIndex: number) => {
    const isCorrect = selectedIndex === SCENARIOS[currentQ].answer;
    
    if (isCorrect) {
      playCorrect();
      setScore((s) => s + 40);
      setFeedback('correct', SCENARIOS[currentQ].explanation);
    } else {
      playWrong();
      setFeedback('wrong', `Kurang tepat. ${SCENARIOS[currentQ].explanation}`);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQ + 1 < SCENARIOS.length) {
        setCurrentQ((q) => q + 1);
      } else {
        onComplete(score + (isCorrect ? 40 : 0));
      }
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 w-full max-w-5xl mx-auto">
      {/* Mascot Area */}
      <div className="flex flex-col items-center gap-5">
        <div className="w-[200px] h-[200px] bg-[#FFD60A] border-[8px] border-black rounded-[40px] shadow-[0_10px_0_#CCAB00] flex flex-col items-center justify-center">
          <span className="text-[80px] leading-none">🐯</span>
        </div>
        <div className="bg-white border-[4px] border-black rounded-[24px] p-5 text-base font-semibold leading-snug relative text-center w-full">
          Pilih tindakan atau analisa yang tepat untuk menyelamatkan lingkungan!
        </div>
        <div className="bg-white p-4 rounded-[24px] border-[4px] border-black shadow-[0_4px_0_#000] font-bold text-center mt-2 w-full">
          Misi {currentQ + 1} / {SCENARIOS.length}
        </div>
      </div>

      {/* Gameplay Area */}
      <div className="flex flex-col gap-[30px]">
        <div className="bg-black/10 px-5 py-2.5 rounded-xl self-start font-extrabold text-[#064E3B]">
          LEVEL 4: SELAMATKAN EKOSISTEM
        </div>

        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 border-[5px] border-dashed border-black p-8 rounded-[32px] w-full flex flex-col items-center flex-1"
        >
          <span className="text-7xl drop-shadow-lg mb-6">{SCENARIOS[currentQ].emoji}</span>
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 text-center mb-8">
            {SCENARIOS[currentQ].question}
          </h3>

          <div className="flex flex-col gap-4 w-full">
            {SCENARIOS[currentQ].options.map((opt, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(idx)}
                className="bg-[#F3F4F6] hover:bg-[#EF4444] hover:text-white text-black font-bold p-5 rounded-[16px] border-[3px] border-black transition-colors text-left shadow-sm"
              >
                {opt}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
