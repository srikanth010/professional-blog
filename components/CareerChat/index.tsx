'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, X, MessageCircle } from 'lucide-react';
import MessageBubble, { renderMarkdownLike } from './MessageBubble';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface CareerChatProps {
  /** Embed directly in a section (no floating button) */
  inline?: boolean;
}

const quickPrompts = ['Work', 'About me', 'Skills', 'Contact'];

export default function CareerChat({ inline }: CareerChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string>(
    typeof crypto !== 'undefined' ? crypto.randomUUID() : Math.random().toString(36)
  );
  const wsRef = useRef<WebSocket | null>(null);
  const apiUrl = process.env.NEXT_PUBLIC_CAREER_API_URL || 'http://localhost:8000';
  const wsUrl = apiUrl.replace(/^https/, 'wss').replace(/^http/, 'ws') + '/career/ws';

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    // Keep auto-scroll constrained to the chat panel; avoid scrolling the whole page.
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
  }, [messages, streamingContent]);

  useEffect(() => {
    return () => {
      wsRef.current?.close();
    };
  }, []);

  const handleSendMessage = (messageText: string = input) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage = messageText.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    setStreamingContent('');

    // Open or reuse WebSocket connection
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      wsRef.current = new WebSocket(wsUrl);
    }
    const ws = wsRef.current;

    let accumulated = '';
    let settled = false;
    const finish = (content: string) => {
      if (settled) return;
      settled = true;
      setMessages((prev) => [...prev, { role: 'assistant', content }]);
      setStreamingContent('');
      setIsLoading(false);
    };
    const offline =
      "The chat is offline right now. Please try again later, or use the contact form below.";

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.token) {
        accumulated += data.token;
        setStreamingContent(accumulated);
        setIsLoading(false); // Hide spinner once first token arrives
      } else if (data.done) {
        finish(accumulated);
      } else if (data.error) {
        finish(`Sorry, something went wrong on my end (${data.error}). Please try again.`);
      }
    };

    // A socket that drops mid-answer only fires onclose, so both paths end the pending reply.
    ws.onerror = () => finish(accumulated || offline);
    ws.onclose = () => {
      wsRef.current = null;
      finish(accumulated || offline);
    };

    const send = () =>
      ws.send(
        JSON.stringify({
          message: userMessage,
          session_id: sessionIdRef.current,
        })
      );

    if (ws.readyState === WebSocket.OPEN) {
      send();
    } else {
      ws.onopen = send;
    }
  };

  const chatBody = (
    <>
      <div
        ref={messagesContainerRef}
        className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5 space-y-4"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {messages.length === 0 ? (
          <div className="flex h-full min-h-[120px] flex-col justify-end gap-3">
            <p className="text-sm text-muted">Try one of these, or type your own question.</p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="rounded-md border border-card-border px-3 py-1.5 text-sm text-foreground transition-colors hover:border-accent/60 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative space-y-4">
            {messages.map((msg, i) => (
              <MessageBubble key={`${msg.role}-${i}`} message={msg} />
            ))}
            {(isLoading || streamingContent) && (
              <div className="flex justify-start">
                <div className="max-w-lg rounded-md border border-card-border bg-background px-4 py-2.5 lg:max-w-3xl">
                  {streamingContent ? (
                    <div className="text-sm leading-relaxed break-words">
                      {renderMarkdownLike(streamingContent)}
                      <span className="inline-block w-1 h-4 ml-0.5 bg-muted animate-pulse" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin text-muted" />
                      <span className="text-sm text-muted">Thinking…</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-card-border p-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isLoading) handleSendMessage();
            }}
            placeholder="Ask a question…"
            disabled={isLoading}
            aria-label="Your question"
            className="min-w-0 flex-1 rounded-md border border-card-border bg-background px-3.5 py-2 text-sm outline-none transition-colors focus-visible:border-accent disabled:opacity-50"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !input.trim()}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-accent text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
            aria-label="Send message"
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </>
  );

  if (inline) {
    return (
      <section className="flex h-[340px] w-full flex-col overflow-hidden rounded-lg border border-card-border bg-card">
        {chatBody}
      </section>
    );
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full border border-card-border bg-card text-foreground transition-colors hover:border-accent/60"
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-x-4 bottom-4 z-50 mx-auto flex h-[560px] max-w-xl flex-col overflow-hidden rounded-lg border border-card-border bg-card sm:inset-x-auto sm:right-6 sm:mx-0">
          <header className="shrink-0 flex items-center justify-between border-b border-card-border px-4 py-3">
            <h3 className="text-sm font-semibold">Ask about my work</h3>
            <button
              onClick={() => {
                setIsOpen(false);
                setMessages([]);
              }}
              className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:text-foreground"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            {chatBody}
          </div>
        </div>
      )}
    </>
  );
}
