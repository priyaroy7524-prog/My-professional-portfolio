"use client";
import { useEffect, useRef, useState } from "react";
import { answerFromResume, SUGGESTIONS } from "@/lib/assistant";
import Icon from "./Icons";
type Message = { role: "assistant" | "user"; text: string };
const greeting: Message = {
  role: "assistant",
  text: "Hi! I’m Priya’s portfolio assistant. Ask me about her skills, experience, projects, education or résumé.",
};
export default function ChatAgent({
  open,
  setOpen,
  showTeaser,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  showTeaser: boolean;
}) {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"local" | "ai">("local");
  const [teaserClosed, setTeaserClosed] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);
  useEffect(() => {
    if (open && scroll.current)
      scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [messages, loading, open]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, setOpen]);
  async function send(text: string) {
    const q = text.trim().slice(0, 600);
    if (!q || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setMessage("");
    setLoading(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      if (!r.ok) throw Error("offline");
      const data = (await r.json()) as {
        answer?: string;
        mode?: "local" | "ai";
      };
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer || answerFromResume(q) },
      ]);
      setMode(data.mode === "ai" ? "ai" : "local");
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: answerFromResume(q) },
      ]);
      setMode("local");
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      {!open && showTeaser && !teaserClosed && (
        <aside className="agent-teaser" aria-label="Portfolio assistant">
          <button
            className="teaser-close"
            aria-label="Dismiss chat invitation"
            onClick={() => setTeaserClosed(true)}
          >
            <Icon name="close" size={13} />
          </button>
          <div className="flex items-center gap-2.5">
          <div className="agent-symbol">
  <img
    src="/images/technical-support.png"
    alt="Priya AI Agent"
    className="agent-logo"
  />
</div>
            <div>
              <h3>Priya AI Agent</h3>
              <span className="agent-status">
                <i /> Portfolio assistant
              </span>
            </div>
          </div>
          <p>Ask me anything about Priya's portfolio.</p>
          <button
            className="gradient-button teaser-button"
            onClick={() => setOpen(true)}
          >
            Start Chat <Icon name="arrow" size={16} />
          </button>
        </aside>
      )}
      {open && (
        <section
          className="chat-panel"
          id="priya-agent"
          role="dialog"
          aria-modal="false"
          aria-label="Priya AI Agent"
        >
          <div className="chat-header flex items-center gap-3">
            <div className="chat-avatar">
              <img
                src="/images/profile-avatar.webp"
                alt="Illustrated assistant avatar"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3>Priya AI Agent</h3>
              <span className="agent-status">
                <i /> {mode === "ai" ? "AI-powered answers" : "Résumé mode"}
              </span>
            </div>
            <button
              className="icon-button"
              aria-label="Reset conversation"
              onClick={() => {
                if (!loading) setMessages([greeting]);
              }}
              disabled={loading}
            >
              <Icon name="refresh" size={18} />
            </button>
            <button
              className="icon-button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div
            className="chat-messages"
            ref={scroll}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            <div className="chat-date">Ask me about Priya</div>
            {messages.map((m, i) => (
              <div className={`message-row ${m.role}`} key={i}>
                {m.role === "assistant" && (
                  <span className="message-icon">
                    <Icon name="sparkle" size={15} />
                  </span>
                )}
                <div className="message-bubble">
                  {m.text}
                  {m.role === "assistant" &&
                    m.text.includes("Download Résumé") && (
                      <a
                        className="chat-download"
                        href="/Priya-Resume.pdf"
                        download="Priya-Resume.pdf"
                      >
                        <Icon name="download" size={15} /> Download Résumé
                      </a>
                    )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="message-row assistant">
                <span className="message-icon">
                  <Icon name="sparkle" size={15} />
                </span>
                <div
                  className="message-bubble typing"
                  aria-label="Preparing a reply"
                >
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            )}
            {messages.length === 1 && (
              <div className="suggestions">
                <p>Try asking</p>
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)}>
                    {s}
                    <Icon name="arrow" size={13} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(message);
            }}
          >
            <label className="sr-only" htmlFor="chat-question">
              Type your question
            </label>
            <input
              ref={field}
              id="chat-question"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={600}
              placeholder="Ask about Priya…"
              autoComplete="off"
            />
            <button
              aria-label="Send message"
              disabled={!message.trim() || loading}
              className="send-button"
              type="submit"
            >
              <Icon name="send" size={18} />
            </button>
          </form>
          <p className="chat-footer">
            Answers use the résumé; unknown details are not invented.
          </p>
        </section>
      )}
    </>
  );
}
