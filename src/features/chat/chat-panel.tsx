'use client';

import { useChat } from '@ai-sdk/react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { ChatForm } from './chat-form';
import { ChatHeader } from './chat-header';
import { ChatMessages } from './chat-messages';
import { useChatState } from './chat-provider';
import { ChatWelcome } from './chat-welcome';

export function ChatPanel() {
  const t = useTranslations('chat');
  const { isOpen, setIsOpen } = useChatState();
  const { messages, sendMessage, setMessages, status, stop, clearError } = useChat();
  const isBusy = status === 'submitted' || status === 'streaming';

  function send(text: string) {
    clearError();
    sendMessage({ text });
  }

  function reset() {
    stop();
    clearError();
    setMessages([]);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          aria-label={t('name')}
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 40, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}
          className="fixed inset-y-0 right-0 z-40 flex w-full flex-col bg-panel px-4 lg:w-96"
        >
          <ChatHeader onReset={reset} onClose={() => setIsOpen(false)} />
          {messages.length === 0 ? (
            <ChatWelcome onSelect={send} />
          ) : (
            <ChatMessages messages={messages} status={status} />
          )}
          <ChatForm isBusy={isBusy} onSend={send} />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
