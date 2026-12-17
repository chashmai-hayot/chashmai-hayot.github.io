import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import type { Translations } from '../data/translations';
import {
  queryKnowledgeAssistant,
  type AssistantContextData,
} from '../services/knowledgeAssistant';
import type { ChatActionLink, ChatMessage, Language } from '../types';

interface ChatAssistantProps {
  lang: Language;
  t: Translations;
  open: boolean;
  setOpen: (open: boolean) => void;
  onActionLink: (action: ChatActionLink['action']) => void;
  assistantContext: AssistantContextData;
}

interface ChatThreadMessage extends ChatMessage {
  isUrgentPsea?: boolean;
}

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function ChatAssistant({
  lang,
  t,
  open,
  setOpen,
  onActionLink,
  assistantContext,
}: ChatAssistantProps) {
  const customGreeting = assistantContext.siteConfig.botGreeting?.[lang]?.trim();
  const activeGreeting =
    customGreeting && customGreeting.length >= 5 ? customGreeting : t.assistant.greeting;

  const [messages, setMessages] = useState<ChatThreadMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: activeGreeting,
      timestamp: getCurrentTimeLabel(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  // Sync welcome message when siteConfig greeting or interface language changes before conversation starts
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ ...prev[0], text: activeGreeting }];
      }
      return prev;
    });
  }, [activeGreeting]);

  useEffect(() => {
    if (open) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClearChat = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLoading(false);
    setInput('');
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: activeGreeting,
        timestamp: getCurrentTimeLabel(),
      },
    ]);
  };

  const sendMessage = (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    const userMessage: ChatThreadMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textOverride) setInput('');
    setLoading(true);

    const isDataSaver =
      typeof document !== 'undefined' && document.documentElement.classList.contains('data-saver');
    const delayMs = isDataSaver ? 40 : 460;

    timerRef.current = window.setTimeout(() => {
      const result = queryKnowledgeAssistant(trimmed, lang, assistantContext);
      const replyMessage: ChatThreadMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: result.reply,
        actionLinks: result.actionLinks,
        isUrgentPsea: result.isUrgentPsea,
        timestamp: getCurrentTimeLabel(),
      };
      setMessages((prev) => [...prev, replyMessage]);
      setLoading(false);
      timerRef.current = null;
    }, delayMs);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-tajik-sheen fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#0D5C54] to-[#08443E] border border-[#C48422]/60 hover:border-[#F5C15C] text-white text-xs font-semibold shadow-[0_14px_34px_-10px_rgba(13,92,84,0.65)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          aria-label={t.assistant.buttonLabel}
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <MessageSquare className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{t.assistant.buttonLabel}</span>
        </button>
      )}

      {open && (
        <div
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[430px] h-[590px] max-h-[84vh] bg-[#FAF7F2]/95 backdrop-blur-xl border border-[#C48422]/45 rounded-2xl shadow-[0_26px_75px_-16px_rgba(13,92,84,0.45)] flex flex-col overflow-hidden"
          role="dialog"
          aria-label={t.assistant.title}
        >
          {/* Emerald-Gold Glass Header */}
          <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#073530] via-[#0D5C54] to-[#0B4A43] border-b border-[#C48422]/45 text-white flex items-start justify-between gap-2 shrink-0">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="mt-0.5 w-8 h-8 rounded-xl bg-white/10 border border-[#C48422]/45 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold leading-snug truncate">{t.assistant.title}</h3>
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-snug">
                  {t.assistant.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  title={t.assistant.clearLabel}
                  aria-label={t.assistant.clearLabel}
                  className="p-1.5 rounded-lg text-emerald-100/90 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-emerald-100/90 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label={t.admin.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#FAF7F2]/75 to-white/85">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-[13px] sm:text-sm leading-relaxed whitespace-pre-wrap shadow-xs ${
                      isUser
                        ? 'bg-gradient-to-br from-[#0D5C54] to-[#08443E] text-white border border-[#0D5C54]/20 rounded-br-sm'
                        : msg.isUrgentPsea
                          ? 'bg-rose-50/90 border border-[#9E2A2B]/35 text-stone-800 rounded-bl-sm'
                          : 'bg-white/95 border border-[#C48422]/25 text-stone-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}

                    {msg.actionLinks && msg.actionLinks.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-stone-200/80 space-y-1.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                          {t.assistant.sourcesLabel}
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {msg.actionLinks.map((act, i) => {
                            const isPseaAction = act.action === 'open-whistleblowing';
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() => {
                                  onActionLink(act.action);
                                  setOpen(false);
                                }}
                                className={`inline-flex items-center justify-between gap-2 w-full px-3 py-2 text-xs font-semibold rounded-xl text-left transition-all cursor-pointer ${
                                  isPseaAction
                                    ? 'bg-[#9E2A2B] hover:bg-[#822122] text-white border border-[#9E2A2B] shadow-xs'
                                    : 'text-[#0D5C54] bg-emerald-50/85 hover:bg-emerald-100/90 border border-[#0D5C54]/25'
                                }`}
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  {isPseaAction && <ShieldAlert className="w-3.5 h-3.5 shrink-0" />}
                                  <span>{act.label}</span>
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] text-stone-400 mt-1 px-1 tabular-nums">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Quick Suggestions at Conversation Start */}
            {messages.length <= 1 && !loading && (
              <div className="pt-1 flex flex-wrap gap-2">
                {t.assistant.suggestions.map((suggestion, idx) => {
                  const isPseaChip =
                    suggestion.toLowerCase().includes('psea') ||
                    suggestion.toLowerCase().includes('жалоб') ||
                    suggestion.toLowerCase().includes('шикоят');
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendMessage(suggestion)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                        isPseaChip
                          ? 'text-[#9E2A2B] bg-rose-50/90 border-[#9E2A2B]/30 hover:bg-[#9E2A2B] hover:text-white'
                          : 'text-[#0D5C54] bg-white/95 border-[#C48422]/35 hover:border-[#0D5C54] hover:bg-emerald-50/80 shadow-2xs'
                      }`}
                    >
                      {isPseaChip && <ShieldAlert className="w-3 h-3 shrink-0" />}
                      <span>{suggestion}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Smooth Animated Typing Indicator */}
            {loading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 bg-white/95 border border-[#C48422]/30 rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs text-stone-600 shadow-xs">
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#0D5C54] animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#C48422] animate-bounce"
                      style={{ animationDelay: '140ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#0D5C54] animate-bounce"
                      style={{ animationDelay: '280ms' }}
                    />
                  </span>
                  <span className="font-medium text-stone-500">{t.assistant.typingLabel}</span>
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
            className="p-3 bg-white/95 border-t border-[#C48422]/25 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.placeholder}
              maxLength={1500}
              className="flex-1 px-3.5 py-2.5 text-sm bg-[#FAF7F2]/80 border border-stone-200 rounded-xl focus:outline-none focus:border-[#0D5C54] text-stone-800 placeholder:text-stone-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn-tajik-sheen inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D5C54] to-[#08443E] hover:from-[#0a4c45] hover:to-[#063631] disabled:opacity-40 text-white border border-[#C48422]/45 transition-all cursor-pointer shrink-0"
              aria-label={t.assistant.send}
            >
              <Send className="w-4 h-4 text-amber-200" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
