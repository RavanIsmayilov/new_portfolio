'use client';

import { createContext, type ReactNode, use, useMemo, useState } from 'react';

type ChatState = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const ChatContext = createContext<ChatState | null>(null);

export function useChatState() {
  const state = use(ChatContext);

  if (!state) {
    throw new Error('useChatState must be used inside ChatProvider');
  }

  return state;
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const state = useMemo(() => ({ isOpen, setIsOpen }), [isOpen]);

  return (
    <ChatContext value={state}>
      <div data-chat={isOpen ? 'open' : 'closed'} className="group/shell">
        {children}
      </div>
    </ChatContext>
  );
}
