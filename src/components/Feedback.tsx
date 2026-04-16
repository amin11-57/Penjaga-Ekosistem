import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface FeedbackProps {
  status: 'correct' | 'wrong' | null;
  message?: string;
}

export default function Feedback({ status, message }: FeedbackProps) {
  return (
    <AnimatePresence>
      {status && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          className={`fixed inset-0 z-50 flex items-center justify-center pointer-events-none bg-black/20 backdrop-blur-sm`}
        >
          <div className={`flex flex-col items-center p-8 rounded-3xl shadow-2xl border-4 ${status === 'correct' ? 'bg-green-400 border-green-200 text-white' : 'bg-red-400 border-red-200 text-white'}`}>
            {status === 'correct' ? (
              <CheckCircle2 size={80} className="mb-4 drop-shadow-md" />
            ) : (
              <XCircle size={80} className="mb-4 drop-shadow-md" />
            )}
            <h2 className="text-4xl font-black tracking-wider text-shadow">
              {status === 'correct' ? 'BENAR!' : 'YAH, SALAH!'}
            </h2>
            {message && <p className="mt-2 text-xl font-bold">{message}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
