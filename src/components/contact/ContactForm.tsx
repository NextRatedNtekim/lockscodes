"use client";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

type Mode = "message" | "brief";
type Status = "idle" | "sending" | "sent" | "error";

const field = "w-full rounded-xl border border-white/15 bg-white/[.04] px-4 py-3.5 text-[15px] outline-none transition-colors placeholder:text-paper/35 focus:border-lime";
const select = cn(field, "appearance-none");

export function ContactForm() {
  const { form, projectInquiry, contactInformation } = siteConfig.contact;
  const [mode, setMode] = useState<Mode>("message");
  const [status, setStatus] = useState<Status>("idle");
  const [detail, setDetail] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget, f = new FormData(el);
    const svc = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID, tpl = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!svc || !tpl || !key) {
      const missing = [!svc && "NEXT_PUBLIC_EMAILJS_SERVICE_ID", !tpl && "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", !key && "NEXT_PUBLIC_EMAILJS_PUBLIC_KEY"].filter(Boolean).join(", ");
      console.error(`[contact] Missing env variable(s): ${missing}. Add them to .env.local in the project root and restart the dev server.`);
      setDetail(`Missing env: ${missing}`);
      return setStatus("error");
    }
    setStatus("sending");
    try {
      const isBrief = mode === "brief";
      const name = String(f.get("name") ?? ""), email = String(f.get("email") ?? "");
      const subject = isBrief ? `Project brief: ${f.get("type")}` : String(f.get("subject") ?? "");
      await emailjs.send(svc, tpl, {
        kind: isBrief ? "Project brief" : "General message",
        from_name: name, reply_to: email, subject,
        message: f.get("message"),
        // blank for general messages so the template never shows an empty field
        project_type: isBrief ? f.get("type") : "-", budget: isBrief ? f.get("budget") : "-", timeline: isBrief ? f.get("timeline") : "-",
        submitted_at: new Date().toUTCString(),
      }, { publicKey: key });
      // optional confirmation email to the sender (needs its own template, see /emailjs)
      const autoTpl = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
      if (autoTpl) emailjs.send(svc, autoTpl, { to_name: name.split(" ")[0] || name, reply_to: email, kind: isBrief ? "project brief" : "message", subject }, { publicKey: key }).catch(() => {});
      setStatus("sent"); setDetail(""); el.reset();
    } catch (err) {
      const e = err as { status?: number; text?: string };
      console.error("[contact] EmailJS error:", e?.status, e?.text ?? err);
      setDetail(`EmailJS ${e?.status ?? ""}: ${e?.text ?? "request failed (check network / ad-blocker)"}`);
      setStatus("error");
    }
  }

  const tabs: [Mode, string][] = [["message", form.title], ...(projectInquiry.enabled ? [["brief", projectInquiry.title] as [Mode, string]] : [])];

  return (
    <div>
      <LayoutGroup>
        <div role="tablist" className="mb-8 inline-flex rounded-full border border-white/15 p-1">
          {tabs.map(([m, label]) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setStatus("idle"); }} className={cn("relative rounded-full px-5 py-2.5 text-sm transition-colors", mode === m ? "text-black" : "text-paper/70")}>
              {mode === m && <motion.span layoutId="contact-tab" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      {mode === "brief" && <p className="mb-6 max-w-[48ch] text-paper/60">{projectInquiry.description}</p>}

      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="sr-only">Your name</span><input required name="name" autoComplete="name" placeholder="Your name" className={field} /></label>
          <label className="block"><span className="sr-only">Email address</span><input required type="email" name="email" autoComplete="email" placeholder="Email address" className={field} /></label>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="space-y-4">
            {mode === "message" ? (
              <label className="block"><span className="sr-only">Subject</span><input required name="subject" placeholder="What would you like to discuss?" className={field} /></label>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block"><span className="mb-1.5 block text-sm text-paper/50">Project type</span><select name="type" className={select}>{projectInquiry.projectTypes.map((o) => <option key={o} className="bg-ink">{o}</option>)}</select></label>
                {/* <label className="block"><span className="mb-1.5 block text-sm text-paper/50">Budget</span><select name="budget" className={select}>{projectInquiry.budgets.map((o) => <option key={o} className="bg-ink">{o}</option>)}</select></label> */}
                <label className="block"><span className="mb-1.5 block text-sm text-paper/50">Timeline</span><select name="timeline" className={select}>{projectInquiry.timelines.map((o) => <option key={o} className="bg-ink">{o}</option>)}</select></label>
              </div>
            )}
            <label className="block"><span className="sr-only">Message</span><textarea required name="message" rows={6} placeholder={mode === "brief" ? "What are you building, who is it for, and what does done look like?" : "Tell me about your project or inquiry..."} className={field} /></label>
          </motion.div>
        </AnimatePresence>

        <button disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 text-[15px] font-semibold text-black transition-colors hover:bg-white disabled:opacity-60">
          {status === "sending" ? <><Loader2 size={17} className="animate-spin" />Sending</> : <>{form.submitLabel}<Send size={16} /></>}
        </button>

        <div aria-live="polite" className="min-h-6">
          <AnimatePresence mode="wait">
            {status === "sent" && <motion.p key="s" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-lime"><CheckCircle2 size={18} />{form.successMessage}</motion.p>}
            {status === "error" && <motion.p key="e" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-paper/80">{form.errorMessage} <a className="underline decoration-lime underline-offset-4" href={`mailto:${contactInformation.email}`}>{contactInformation.email}</a>{process.env.NODE_ENV === "development" && detail && <span className="mt-2 block text-sm text-lime/80">Dev only: {detail}</span>}</motion.p>}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}
