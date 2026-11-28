import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, Send, X } from 'lucide-react';
import type { Translations } from '../data/translations';
import { queryKnowledgeAssistant } from '../services/knowledgeAssistant';
import type { ChatActionLink, ChatMessage, Language } from '../types';

interface ChatAssistantProps {
  lang: Language;
  t: Translations;
  open: boolean;
  setOpen: (open: boolean) => void;
  onActionLink: (action: ChatActionLink['action']) => void;
}

export function ChatAssistant({ lang, t, open, setOpen, onActionLink }: ChatAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: t.assistant.greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  // Keep initial greeting synchronized when language changes and no user turns yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ ...prev[0], text: t.assistant.greeting }];
      }
      return prev;
    });
  }, [t.assistant.greeting]);

  useEffect(() => {
    if (open) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  const sendMessage = (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: now,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textOverride) setInput('');
    setLoading(true);

    // Subtle human-paced response using local verified NGO knowledge engine (100% static GitHub Pages compatible)
    window.setTimeout(() => {
      const result = queryKnowledgeAssistant(trimmed, lang);
      const replyMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: result.reply,
        actionLinks: result.actionLinks,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, replyMessage]);
      setLoading(false);
    }, 180);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          aria-label={t.assistant.buttonLabel}
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>{t.assistant.buttonLabel}</span>
        </button>
      )}

      {open && (
        <div
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[560px] max-h-[82vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          role="dialog"
          aria-label={t.assistant.title}
        >
          {/* Header */}
          <div className="px-5 py-4 bg-teal-900 text-white flex items-start justify-between gap-3 shrink-0">
            <div>
              <h3 className="text-sm font-semibold leading-snug">{t.assistant.title}</h3>
              <p className="text-xs text-teal-100 mt-0.5 leading-snug">{t.assistant.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-teal-100 hover:bg-teal-800 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-teal-800 text-white rounded-br-sm'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                  }`}
                >
                  {msg.text}

                  {msg.actionLinks && msg.actionLinks.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1.5">
                      <div className="text-[11px] font-semibold text-slate-500">
                        {t.assistant.sourcesLabel}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {msg.actionLinks.map((act, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              onActionLink(act.action);
                              setOpen(false);
                            }}
                            className="inline-flex items-center justify-between gap-2 w-full px-3 py-2 text-xs font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg text-left transition-colors cursor-pointer"
                          >
                            <span>{act.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-[11px] text-slate-400 mt-1 px-1 tabular-nums">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {messages.length <= 1 && (
              <div className="pt-2 space-y-2">
                {t.assistant.suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="w-full text-left px-3.5 py-2.5 text-xs font-medium text-teal-900 bg-white border border-slate-200 hover:border-teal-600 rounded-xl transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 text-xs text-slate-500">
                  ...
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.placeholder}
              maxLength={1500}
              className="flex-1 px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-700"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
              aria-label={t.assistant.send}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

