import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="display text-[clamp(7rem,30vw,18rem)] text-lime">404</p>
      <p className="mt-4 text-lg text-paper/60">That page doesn&apos;t exist.</p>
      <div className="mt-8"><ButtonLink href="/" variant="light">Back to home</ButtonLink></div>
    </main>
  );
}
