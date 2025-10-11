import { useState } from "react";
import { Send, Mic, Smile, Loader2, Trash2 } from "lucide-react";

interface QnABoxProps {
  question: string;
  answer: string;
  setQuestion: (q: string) => void;
  handleAsk: () => void;        // ⛔ تابع بدون ورودی
  clearAnswer: () => void;
}

export const QnABox = ({
  question,
  answer,
  setQuestion,
  handleAsk,
  clearAnswer,
}: QnABoxProps) => {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await handleAsk();         // ✅ بدون ارسال آرگومان
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* پیام‌ها */}
      <div className="flex-1 overflow-y-auto px-2 space-y-4 py-4">
        {question && (
          <div className="self-end max-w-xs bg-blue-100 text-right p-3 rounded-3xl text-sm text-gray-800">
            {question}
          </div>
        )}
        {answer && (
          <div className="self-start max-w-xs bg-white p-3 border rounded-3xl text-sm text-gray-800">
            {answer}
          </div>
        )}
      </div>

      {/* چت‌باکس پایین */}
      <div className="border-t p-4">
        <div className="relative">
          <textarea
            placeholder="پیام خود را بنویسید..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full p-4 pr-14 border rounded-full resize-none overflow-hidden h-18 focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          <button
            onClick={handleClick}
            disabled={loading || !question.trim()}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800 disabled:opacity-50 p-2"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={24} />
            ) : (
              <Send size={24} />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <button className="p-2 text-gray-600 hover:text-gray-800">
            <Mic size={20} />
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-800">
            <Smile size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
