import { useState } from 'react';
import { motion } from 'motion/react';
import { playCorrect, playWrong } from '../../utils/audio';

interface Level3Props {
  onComplete: (score: number) => void;
  setFeedback: (status: 'correct' | 'wrong' | null, msg?: string) => void;
}

const QUESTIONS = [
  {
    question: "Perhatikan jaring makanan di atas. Jika populasi Katak menurun drastis karena diburu, hewan apa yang akan paling cepat kelaparan?",
    options: ["Ular", "Belalang", "Padi", "Elang"],
    answer: "Ular",
    explanation: "Ular memakan katak. Jika katak habis, ular akan kesulitan mencari makan."
  },
  {
    question: "Hewan apa yang bertindak sebagai produsen (penghasil makanan) dalam ekosistem ini?",
    options: ["Tikus", "Belalang", "Padi", "Elang"],
    answer: "Padi",
    explanation: "Padi adalah tumbuhan yang dapat membuat makanannya sendiri dengan bantuan sinar matahari."
  },
  {
    question: "Tikus dan Belalang memiliki peran yang sama dalam jaring makanan ini, yaitu sebagai...",
    options: ["Konsumen Tingkat 1", "Konsumen Tingkat 2", "Produsen", "Pengurai"],
    answer: "Konsumen Tingkat 1",
    explanation: "Mereka berdua memakan produsen (padi) secara langsung."
  }
];

export default function Level3({ onComplete, setFeedback }: Level3Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selected: string) => {
    const isCorrect = selected === QUESTIONS[currentQ].answer;
    
    if (isCorrect) {
      playCorrect();
      setScore((s) => s + 30);
      setFeedback('correct', QUESTIONS[currentQ].explanation);
    } else {
      playWrong();
      setFeedback('wrong', `Jawaban yang benar adalah ${QUESTIONS[currentQ].answer}. ${QUESTIONS[currentQ].explanation}`);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQ + 1 < QUESTIONS.length) {
        setCurrentQ((q) => q + 1);
      } else {
        onComplete(score + (isCorrect ? 30 : 0));
      }
    }, 3500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 w-full max-w-6xl mx-auto">
      {/* Mascot Area */}
      <div className="flex flex-col items-center gap-5">
        <div className="w-[200px] h-[200px] bg-[#FFD60A] border-[8px] border-black rounded-[40px] shadow-[0_10px_0_#CCAB00] flex flex-col items-center justify-center">
          <span className="text-[80px] leading-none">🐯</span>
        </div>
        <div className="bg-white border-[4px] border-black rounded-[24px] p-5 text-base font-semibold leading-snug relative text-center w-full">
          Amati jaring makanan ini dan jawab pertanyaannya!
        </div>
        <div className="bg-white p-4 rounded-[24px] border-[4px] border-black shadow-[0_4px_0_#000] font-bold text-center mt-2 w-full">
          Soal {currentQ + 1} / {QUESTIONS.length}
        </div>
      </div>

      {/* Gameplay Area */}
      <div className="flex flex-col gap-[30px]">
        <div className="bg-black/10 px-5 py-2.5 rounded-xl self-start font-extrabold text-[#064E3B]">
          LEVEL 3: JARING-JARING MAKANAN
        </div>

        {/* Visual representation of food web */}
        <div className="bg-white/80 border-[5px] border-dashed border-black p-6 rounded-[32px] w-full relative flex flex-col items-center flex-1 min-h-[300px]">
          <div className="flex justify-center w-full mb-8">
            <div className="text-center z-10">
              <span className="text-5xl drop-shadow-md">🦅</span>
              <p className="font-bold text-sm mt-1 bg-white/80 px-2 rounded">Elang</p>
            </div>
          </div>
          
          <div className="flex justify-around w-full mb-8 px-12">
            <div className="text-center z-10">
              <span className="text-5xl drop-shadow-md">🐍</span>
              <p className="font-bold text-sm mt-1 bg-white/80 px-2 rounded">Ular</p>
            </div>
          </div>

          <div className="flex justify-between w-full mb-8 px-8">
            <div className="text-center z-10">
              <span className="text-5xl drop-shadow-md">🐁</span>
              <p className="font-bold text-sm mt-1 bg-white/80 px-2 rounded">Tikus</p>
            </div>
            <div className="text-center z-10">
              <span className="text-5xl drop-shadow-md">🐸</span>
              <p className="font-bold text-sm mt-1 bg-white/80 px-2 rounded">Katak</p>
            </div>
          </div>

          <div className="flex justify-around w-full mb-4 px-12">
            <div className="text-center z-10">
              <span className="text-5xl drop-shadow-md">🌾</span>
              <p className="font-bold text-sm mt-1 bg-white/80 px-2 rounded">Padi</p>
            </div>
            <div className="text-center z-10">
              <span className="text-5xl drop-shadow-md">🦗</span>
              <p className="font-bold text-sm mt-1 bg-white/80 px-2 rounded">Belalang</p>
            </div>
          </div>

          {/* SVG Arrows for connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#000" />
              </marker>
            </defs>
            <line x1="30%" y1="80%" x2="20%" y2="60%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
            <line x1="35%" y1="85%" x2="70%" y2="85%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
            <line x1="75%" y1="80%" x2="80%" y2="60%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
            <line x1="25%" y1="50%" x2="45%" y2="35%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
            <line x1="75%" y1="50%" x2="55%" y2="35%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
            <line x1="50%" y1="25%" x2="50%" y2="15%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
            <line x1="20%" y1="45%" x2="45%" y2="15%" stroke="#000" strokeWidth="3" markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
          </svg>
        </div>

        <div className="bg-white p-6 rounded-[32px] border-[5px] border-black shadow-[0_8px_0_#000] w-full">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            {QUESTIONS[currentQ].question}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {QUESTIONS[currentQ].options.map((opt, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(opt)}
                className="bg-[#F3F4F6] hover:bg-[#3B82F6] hover:text-white text-black font-bold p-4 rounded-[16px] border-[3px] border-black transition-colors text-left"
              >
                {String.fromCharCode(65 + idx)}. {opt}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
