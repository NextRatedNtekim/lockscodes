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

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget, f = new FormData(el);
    const svc = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID, tpl = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!svc || !tpl || !key) return setStatus("error");
    setStatus("sending");
    try {
      await emailjs.send(svc, tpl, {
        from_name: f.get("name"), reply_to: f.get("email"),
        subject: mode === "brief" ? `Project brief: ${f.get("type")}` : f.get("subject"),
        message: f.get("message"),
        project_type: f.get("type") ?? "", budget: f.get("budget") ?? "", timeline: f.get("timeline") ?? "",
      }, { publicKey: key });
      setStatus("sent"); el.reset();
    } catch { setStatus("error"); }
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
                <label className="block"><span className="mb-1.5 block text-sm text-paper/50">Budget</span><select name="budget" className={select}>{projectInquiry.budgets.map((o) => <option key={o} className="bg-ink">{o}</option>)}</select></label>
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
            {status === "error" && <motion.p key="e" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-paper/80">{form.errorMessage} <a className="underline decoration-lime underline-offset-4" href={`mailto:${contactInformation.email}`}>{contactInformation.email}</a></motion.p>}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}
