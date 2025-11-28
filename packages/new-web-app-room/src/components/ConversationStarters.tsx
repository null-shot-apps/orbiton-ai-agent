interface ConversationStartersProps {
  onSelectStarter: (message: string) => void;
  isVisible: boolean;
}

const starters = [
  "What can you help me with?",
  "Explain quantum computing in simple terms",
  "Write a creative story about space exploration",
  "Help me plan a productive day",
  "What are the latest trends in web development?",
  "Give me tips for learning a new language"
];

export default function ConversationStarters({ onSelectStarter, isVisible }: ConversationStartersProps) {
  if (!isVisible) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
          How can I help you today?
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Choose a conversation starter or type your own message below
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {starters.map((starter, index) => (
          <button
            key={index}
            onClick={() => onSelectStarter(starter)}
            className="p-4 text-left border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
                {starter}
              </span>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
