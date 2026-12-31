import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { supabase } from "../supabaseClient";
import useSession from "../useSession";

const links = ["Solutions", "Services", "Industries", "About", "Contact us"];
const services = ["Web development", "Mobile apps", "Cloud", "AI chatbot", "Automation", "Fintech"];
const idFor = (name) => "#" + name.split(" ")[0].toLowerCase();

export default function Header() {
  const [open, setOpen] = useState(null);
  const [query, setQuery] = useState("");
  const user = useSession()?.user;
  const name = user?.user_metadata?.username || user?.user_metadata?.full_name || user?.email;
  const toggle = (menu) => setOpen(open === menu ? null : menu);
  const results = services.filter((s) => s.toLowerCase().includes(query.toLowerCase()));

  return (
    <header className="header">
      <a href="#home" className="brand"><img src="/logo.png" alt="Optymal Gateway" /></a>
      <nav>
        {links.map((l) => <a key={l} href={idFor(l)}>{l}</a>)}
      </nav>
      <div className="tools">
        <button onClick={() => toggle("all")}>All services ▾</button>
        <button onClick={() => toggle("search")} aria-label="Search">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="14" cy="10" r="7" /><path d="M9 15l-6 6" />
          </svg>
        </button>
        <button aria-label="Quote list">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 4h3l3 11h11l3-8H6" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
          </svg>
        </button>
        <ThemeToggle />
        <button className="avatar" onClick={() => toggle("me")} aria-label="Profile">
          {name ? name.slice(0, 2).toUpperCase() : "ME"}
        </button>

        {open && (
          <div className="menu">
            {open === "search" && (
              <input autoFocus placeholder="Search services" value={query}
                onChange={(e) => setQuery(e.target.value)} />
            )}
            {open === "me" ? (
              user ? (
                <>
                  <a href="#home">{name}</a>
                  <a href="#home" onClick={() => { supabase.auth.signOut(); setOpen(null); }}>Sign out</a>
                </>
              ) : (
                <>
                  <a href="#signin" onClick={() => setOpen(null)}>Sign in</a>
                  <a href="#register" onClick={() => setOpen(null)}>Create account</a>
                </>
              )
            ) : (
              (open === "search" ? results : services).map((s) => (
                <a key={s} href="#services" onClick={() => setOpen(null)}>{s}</a>
              ))
            )}
          </div>
        )}
      </div>
    </header>
  );
}