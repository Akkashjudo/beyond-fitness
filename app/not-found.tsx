import { Button } from "@/components/ui/Button";
import { LogoLockup } from "@/components/layout/Logo";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-void">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,26,110,0.12), transparent 70%)",
        }}
      />
      <div className="shell py-24">
        <LogoLockup width={140} priority />
        <p className="eyebrow mt-12 text-pink">404</p>
        <h1 className="display mt-6 max-w-[16ch] text-[length:var(--step-h1)] text-chalk">
          That page isn&rsquo;t here.
        </h1>
        <p className="lede mt-5">
          The link may be out of date. Everything about {site.name} lives on the
          main page.
        </p>
        <div className="mt-9">
          <Button href="/" arrow>
            Back to {site.name}
          </Button>
        </div>
      </div>
    </main>
  );
}
