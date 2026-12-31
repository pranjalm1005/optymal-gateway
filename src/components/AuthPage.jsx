import { useEffect, useState } from "react";
import { FaGoogle, FaMicrosoft } from "react-icons/fa6";
import { supabase } from "../supabaseClient";
import useSession from "../useSession";
import "./AuthPage.css";

const titles = { signin: "Sign in", register: "Create account", forgot: "Reset password", newpassword: "Choose a new password" };
const read = () => window.location.hash.slice(1);

export default function AuthPage() {
  const [mode, setMode] = useState(read);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const session = useSession();

  useEffect(() => {
    const change = () => { setMode(read()); setMessage(""); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  useEffect(() => {
    if (session && (mode === "signin" || mode === "register")) window.location.hash = "home";
  }, [session, mode]);

  if (!titles[mode]) return null;

  async function social(provider) {
    if (!supabase) return setMessage("Add your Supabase keys to .env.local first.");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin, ...(provider === "azure" && { scopes: "email" }) },
    });
    if (error) setMessage(error.message);
  }

  async function submit(e) {
    e.preventDefault();
    if (!supabase) return setMessage("Add your Supabase keys to .env.local first.");
    const { username, email, password } = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setMessage("");
    try {
      let result;
      if (mode === "register") {
        const { data: taken } = await supabase.rpc("username_taken", { name: username });
        if (taken) return setMessage("That username is taken. Try another.");
        result = await supabase.auth.signUp({
          email, password,
          options: { data: { username }, emailRedirectTo: window.location.origin },
        });
        if (!result.error && !result.data.session) setMessage("Check your email to confirm your account.");
      } else if (mode === "signin") {
        result = await supabase.auth.signInWithPassword({ email, password });
      } else if (mode === "forgot") {
        result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/#newpassword` });
        if (!result.error) setMessage("If that email has an account, a reset link is on its way.");
      } else {
        result = await supabase.auth.updateUser({ password });
        if (!result.error) setMessage("Password changed. You can close this page.");
      }
      if (result.error) setMessage(result.error.message);
    } finally {
      setBusy(false);
    }
  }

  const social_ok = mode === "signin" || mode === "register";

  return (
    <div className="auth">
      <div className="auth-box">
        <a className="auth-close" href="#home" aria-label="Close">×</a>
        <img src="/logo.png" alt="Optymal Gateway" className="auth-logo" />
        <h2>{titles[mode]}</h2>

        {social_ok && (
          <>
            <button type="button" className="auth-social" onClick={() => social("google")}><FaGoogle /> Continue with Google</button>
            <button type="button" className="auth-social" onClick={() => social("azure")}><FaMicrosoft /> Continue with Microsoft</button>
            <p className="auth-or">or use your email</p>
          </>
        )}

        <form key={mode} onSubmit={submit}>
          {mode === "register" && (
            <label>Username
              <input name="username" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]+"
                title="Letters, numbers and underscores" autoComplete="username" />
            </label>
          )}
          {mode !== "newpassword" && (
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          )}
          {mode !== "forgot" && (
            <label>Password
              <input name="password" type="password" required minLength={mode === "signin" ? undefined : 8}
                autoComplete={mode === "signin" ? "current-password" : "new-password"} />
            </label>
          )}
          <button className="auth-submit" disabled={busy}>{busy ? "Please wait…" : titles[mode]}</button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}

        {mode === "signin" && <p><a href="#forgot">Forgot password?</a> · <a href="#register">Create account</a></p>}
        {mode !== "signin" && <p><a href="#signin">Back to sign in</a></p>}
      </div>
    </div>
  );
}
