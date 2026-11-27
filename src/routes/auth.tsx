import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Btn, Motif, Screen, TopBar } from "@/components/shilp/ui";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — ShilpSetu" },
      { name: "description", content: "Sign in or create your ShilpSetu account." },
      { property: "og:title", content: "Sign in to ShilpSetu" },
      { property: "og:description", content: "Your craft, your account, safely." },
    ],
  }),
  component: AuthScreen,
});

const G = (
  <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

function AuthScreen() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: "/role", replace: true });
    });
  }, [navigate]);

  const validEmail = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email.trim());
  const validPw = password.length >= 8 && password.length <= 72;

  const submit = async () => {
    if (!validEmail || !validPw) return;
    setBusy(true);
    const creds = { email: email.trim().toLowerCase(), password };
    const { data, error } =
      mode === "up"
        ? await supabase.auth.signUp({ ...creds, options: { emailRedirectTo: window.location.origin } })
        : await supabase.auth.signInWithPassword(creds);
    setBusy(false);
    if (error) {
      toast.error(mode === "up" ? "Could not create account. Try another email." : "Email or password is wrong.");
      return;
    }
    if (mode === "up" && !data.session) {
      setSent(true);
      return;
    }
    navigate({ to: "/role", replace: true });
  };

  const social = async (p: "google" | "lovable") => {
    const r = await lovable.auth.signInWithOAuth(p, { redirect_uri: window.location.origin });
    if (r.error) {
      toast.error("Sign in did not finish. Please try again.");
      return;
    }
    if (r.redirected) return;
    navigate({ to: "/role", replace: true });
  };

  const input =
    "w-full rounded-2xl border-2 border-charcoal/12 bg-white px-4 py-3.5 text-base outline-hidden focus:border-terracotta";

  return (
    <Screen className="px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <TopBar />
      <div className="animate-rise pt-4">
        <Motif />
        <h1 className="mt-4 text-[2.3rem] leading-tight">
          {sent ? "Check your email" : mode === "in" ? "Welcome back" : "Join ShilpSetu"}
        </h1>
        <p className="mt-2 opacity-70">
          {sent
            ? `We sent a link to ${email}. Open it to finish creating your account.`
            : "One account for selling your craft and buying from artisans."}
        </p>
      </div>

      {!sent ? (
        <div className="mt-6 space-y-3">
          <button
            onClick={() => social("google")}
            className="press flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl border border-[#747775] bg-white text-sm font-medium text-[#1F1F1F]"
          >
            {G}
            Continue with Google
          </button>
          <button
            onClick={() => social("lovable")}
            className="press flex h-14 w-full items-center justify-center rounded-2xl border-2 border-charcoal/12 bg-white text-sm font-bold"
          >
            Continue with Lovable
          </button>
          <div className="flex items-center gap-3 py-1 text-xs font-bold uppercase opacity-45">
            <span className="h-px flex-1 bg-charcoal/20" />or<span className="h-px flex-1 bg-charcoal/20" />
          </div>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wide opacity-60">Email</span>
            <input className={`${input} mt-1`} type="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wide opacity-60">Password</span>
            <input className={`${input} mt-1`} type="password" autoComplete={mode === "up" ? "new-password" : "current-password"} maxLength={72} value={password} onChange={(e) => setPassword(e.target.value)} />
            {password && !validPw ? <span className="mt-1 block text-xs text-terracotta">At least 8 characters.</span> : null}
          </label>
        </div>
      ) : null}

      <div className="mt-auto space-y-2 pt-6 pb-6">
        {sent ? (
          <Btn variant="outline" onClick={() => { setSent(false); setMode("in"); }}>Back to sign in</Btn>
        ) : (
          <>
            <Btn onClick={submit} disabled={busy || !validEmail || !validPw}>
              {busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}
            </Btn>
            <Btn variant="ghost" onClick={() => setMode(mode === "in" ? "up" : "in")}>
              {mode === "in" ? "New here? Create an account" : "Have an account? Sign in"}
            </Btn>
          </>
        )}
      </div>
    </Screen>
  );
}
