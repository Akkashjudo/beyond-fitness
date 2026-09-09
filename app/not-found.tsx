import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-bone">
      <div className="shell">
        <p className="eyebrow text-crimson">404</p>
        <h1 className="display mt-6 max-w-[16ch] text-[length:var(--step-h1)] text-ink">
          That page isn&rsquo;t here.
        </h1>
        <p className="lede mt-5">
          The link may be out of date. Everything about Beyond Fitness lives on
          the main page.
        </p>
        <div className="mt-9">
          <Button href="/" arrow>
            Back to Beyond Fitness
          </Button>
        </div>
      </div>
    </main>
  );
}
