import { useState } from 'react';
import { Send } from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';

const INITIAL_CHATS = [
  {
    id: 1,
    name: 'Mahalaxmi Timber Mart',
    city: 'Mumbai',
    lastMessage: 'We have A-grade Burma Teak ready at ₹2,550/cft.',
    time: '10:30 AM',
    messages: [
      {
        id: 1,
        from: 'them',
        text: 'Hello! Thanks for your enquiry on Burma Teak Sawn Timber.',
      },
      {
        id: 2,
        from: 'them',
        text: 'We have A-grade Burma Teak ready at ₹2,550/cft.',
      },
    ],
  },
  {
    id: 2,
    name: 'Sahyadri Sawmill Works',
    city: 'Nagpur',
    lastMessage: 'Our cutting team can visit your site on Friday.',
    time: 'Yesterday',
    messages: [
      {
        id: 1,
        from: 'them',
        text: 'Our cutting team can visit your site on Friday.',
      },
    ],
  },
];

export default function Messages() {
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState(null);
  const [draft, setDraft] = useState('');

  const activeChat = chats.find((c) => c.id === activeChatId);

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeChat) return;
    const text = draft.trim();
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              lastMessage: text,
              time: 'Just now',
              messages: [
                ...c.messages,
                { id: Date.now(), from: 'me', text },
              ],
            }
          : c
      )
    );
    setDraft('');
  };

  if (activeChat) {
    return (
      <div className="min-h-screen bg-[#FAF6EE] flex flex-col">
        <header className="bg-white border-b border-[#EFE7D8] px-4 py-3 flex items-center gap-3">
          <BackButton
            label="Back to messages"
            onClick={() => setActiveChatId(null)}
          />
          <div>
            <h1 className="text-[16px] font-bold text-[#1F1A17]">
              {activeChat.name}
            </h1>
            <p className="text-[11.5px] text-[#1E7B3A] font-semibold">
              {activeChat.city} • Online
            </p>
          </div>
        </header>

        <div className="flex-1 p-4 space-y-2.5 overflow-y-auto">
          {activeChat.messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13.5px] leading-relaxed ${
                m.from === 'me'
                  ? 'ml-auto bg-[#800020] text-white rounded-br-sm'
                  : 'bg-white border border-[#E8DFD1] text-[#1F1A17] rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSend}
          className="bg-white border-t border-[#E8DFD1] p-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 h-11 px-4 rounded-full bg-[#FAF6EE] border border-[#E6D7BA] text-[14px] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send"
            className="w-11 h-11 rounded-full bg-[#1E7B3A] text-white flex items-center justify-center shrink-0"
          >
            <Send size={17} />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-[#EFE7D8] px-4 py-3.5 flex items-center gap-2.5">
        <BackButton />
        <h1 className="text-[19px] font-bold text-[#1F1A17]">Messages</h1>
      </header>

      <div className="divide-y divide-[#EFE7D8]">
        {chats.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveChatId(c.id)}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#FAF6EE]/60 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0 pr-3">
              <div className="w-11 h-11 rounded-full bg-[#F7E6C4] text-[#800020] font-bold text-[15px] flex items-center justify-center shrink-0">
                {c.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-[14.5px] font-bold text-[#1F1A17] truncate">
                  {c.name}
                </p>
                <p className="text-[12.5px] text-[#6B625B] truncate mt-0.5">
                  {c.lastMessage}
                </p>
              </div>
            </div>
            <span className="text-[11px] text-[#8C857D] shrink-0">
              {c.time}
            </span>
          </button>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
