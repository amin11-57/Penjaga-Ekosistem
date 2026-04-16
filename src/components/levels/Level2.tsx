import { useState } from 'react';
import { motion } from 'motion/react';
import { playCorrect, playWrong } from '../../utils/audio';
import { ArrowRight, RotateCcw } from 'lucide-react';

interface Level2Props {
  onComplete: (score: number) => void;
  setFeedback: (status: 'correct' | 'wrong' | null, msg?: string) => void;
}

type FoodItem = { id: string; emoji: string; name: string };

const CORRECT_ORDER = ['padi', 'belalang', 'katak', 'ular', 'elang'];

const AVAILABLE_ITEMS: FoodItem[] = [
  { id: 'ular', emoji: '🐍', name: 'Ular' },
  { id: 'padi', emoji: '🌾', name: 'Padi' },
  { id: 'elang', emoji: '🦅', name: 'Elang' },
  { id: 'katak', emoji: '🐸', name: 'Katak' },
  { id: 'belalang', emoji: '🦗', name: 'Belalang' },
];

export default function Level2({ onComplete, setFeedback }: Level2Props) {
  const [slots, setSlots] = useState<(FoodItem | null)[]>([null, null, null, null, null]);
  const [available, setAvailable] = useState<FoodItem[]>(AVAILABLE_ITEMS);

  const handleSelect = (item: FoodItem) => {
    const emptyIndex = slots.findIndex((s) => s === null);
    if (emptyIndex === -1) return;

    const newSlots = [...slots];
    newSlots[emptyIndex] = item;
    setSlots(newSlots);
    setAvailable(available.filter((a) => a.id !== item.id));

    // Check if finished
    if (emptyIndex === 4) {
      checkAnswer(newSlots as FoodItem[]);
    }
  };

  const handleRemove = (index: number) => {
    const item = slots[index];
    if (!item) return;

    const newSlots = [...slots];
    newSlots[index] = null;
    setSlots(newSlots);
    setAvailable([...available, item]);
  };

  const checkAnswer = (currentSlots: FoodItem[]) => {
    const isCorrect = currentSlots.every((item, index) => item.id === CORRECT_ORDER[index]);
    
    if (isCorrect) {
      playCorrect();
      setFeedback('correct', 'Kamu berhasil menyusun rantai makanan!');
      setTimeout(() => {
        setFeedback(null);
        onComplete(100);
      }, 2000);
    } else {
      playWrong();
      setFeedback('wrong', 'Urutannya belum tepat. Ingat: Produsen -> Konsumen 1 -> Konsumen 2...');
      setTimeout(() => {
        setFeedback(null);
        setSlots([null, null, null, null, null]);
        setAvailable(AVAILABLE_ITEMS);
      }, 2000);
    }
  };

  const reset = () => {
    setSlots([null, null, null, null, null]);
    setAvailable(AVAILABLE_ITEMS);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 w-full max-w-5xl mx-auto">
      {/* Mascot Area */}
      <div className="flex flex-col items-center gap-5">
        <div className="w-[200px] h-[200px] bg-[#FFD60A] border-[8px] border-black rounded-[40px] shadow-[0_10px_0_#CCAB00] flex flex-col items-center justify-center">
          <span className="text-[80px] leading-none">🐯</span>
        </div>
        <div className="bg-white border-[4px] border-black rounded-[24px] p-5 text-base font-semibold leading-snug relative text-center w-full">
          Susunlah makhluk hidup di bawah ini menjadi rantai makanan yang benar!
        </div>
        <button
          onClick={reset}
          className="bg-[#EF4444] text-white border-none px-[30px] py-[15px] rounded-[50px] font-black shadow-[0_4px_0_#991B1B] cursor-pointer mt-2 flex items-center gap-2 hover:translate-y-1 hover:shadow-none transition-all w-full justify-center"
        >
          <RotateCcw size={20} /> ULANGI
        </button>
      </div>

      {/* Gameplay Area */}
      <div className="flex flex-col gap-[30px]">
        <div className="bg-black/10 px-5 py-2.5 rounded-xl self-start font-extrabold text-[#064E3B]">
          LEVEL 2: RANTAI MAKANAN
        </div>

        <div className="bg-white/80 border-[5px] border-dashed border-black rounded-[32px] p-5 flex flex-wrap justify-center items-center gap-2 md:gap-4 flex-1">
          {slots.map((item, index) => (
            <div key={`slot-${index}`} className="flex items-center">
              <motion.div
                whileHover={item ? { scale: 1.05 } : {}}
                onClick={() => handleRemove(index)}
                className={`w-16 h-20 md:w-24 md:h-28 rounded-[16px] border-[3px] border-black flex flex-col items-center justify-center cursor-pointer transition-colors ${
                  item ? 'bg-[#F3F4F6]' : 'bg-white/50 border-dashed opacity-50'
                }`}
              >
                {item ? (
                  <>
                    <span className="text-3xl md:text-4xl drop-shadow-md">{item.emoji}</span>
                    <span className="text-[10px] md:text-xs font-bold mt-1 text-black">{item.name}</span>
                  </>
                ) : (
                  <span className="text-black/30 font-bold text-xl">{index + 1}</span>
                )}
              </motion.div>
              {index < 4 && <ArrowRight className="text-black mx-1 md:mx-2" size={20} strokeWidth={3} />}
            </div>
          ))}
        </div>

        <div className="bg-white p-5 rounded-[32px] border-[5px] border-black shadow-[0_8px_0_#000] flex justify-center gap-5 flex-wrap">
          {available.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSelect(item)}
              className="w-16 h-20 md:w-20 md:h-24 bg-[#F3F4F6] border-[3px] border-black rounded-[16px] flex flex-col items-center justify-center cursor-pointer"
            >
              <span className="text-2xl md:text-3xl">{item.emoji}</span>
              <span className="text-[10px] md:text-xs font-bold mt-1">{item.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
