import { useEffect, useRef, useState } from "react";
import { supabase } from "../supabaseClient";

export default function Chat() {
  const [view, setView] = useState("popup");
  const [messages, setMessages] = useState([{ text: "Hello! How can I help you?" }]);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages, busy, view]);

  async function send(e) {
    e.preventDefault();
    const text = query.trim();
    if (!text || busy) return;
    const next = [...messages, { text, me: true }];
    setMessages(next);
    setQuery("");
    setBusy(true);
    let reply = "Sorry, I can't answer right now. Please try again in a minute.";
    if (supabase) {
      // skip the greeting, send only the recent turns
      const { data, error } = await supabase.functions.invoke("chat", { body: { messages: next.slice(1).slice(-9) } });
      if (!error && data?.reply) reply = data.reply;
      else console.error(error || data);
    }
    setMessages([...next, { text: reply }]);
    setBusy(false);
  }

  return (
    <>
      {view === "popup" && (
        <div className="popup">
          <h3>Can we help you?</h3>
          <p>Our assistant is here for your questions.</p>
          <button className="light" onClick={() => setView("chat")}>Chat now</button>
          <button className="outline" onClick={() => setView("closed")}>No thanks</button>
        </div>
      )}
      {view === "chat" && (
        <div className="chat">
          <div className="top"><b>Ask Optymal</b><button onClick={() => setView("closed")}>✕</button></div>
          <div className="log">
            {messages.map((m, i) => (
              <div key={i} className={m.me ? "msg me" : "msg"} style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
            ))}
            {busy && <div className="msg">Typing…</div>}
            <div ref={end} />
          </div>
          <form onSubmit={send}>
            <input value={query} maxLength={500} onChange={(e) => setQuery(e.target.value)} placeholder="Type your query" />
            <button disabled={busy}>Send</button>
          </form>
        </div>
      )}
      <button className="fab" onClick={() => setView(view === "chat" ? "closed" : "chat")}>
        <img src="/robot.png" alt="" />
        <span>Need help?<br />Let's chat</span>
      </button>
    </>
  );
}