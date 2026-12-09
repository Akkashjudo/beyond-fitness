import { Button } from "@/components/ui/Button";
import { LogoLockup } from "@/components/layout/Logo";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-void">
      <div className="shell py-20">
        <LogoLockup width={132} priority />
        <p className="label mt-10 text-pink">404</p>
        <h1 className="display mt-5 max-w-[18ch] text-[length:var(--step-h1)] text-chalk">
          That page isn&rsquo;t here.
        </h1>
        <p className="lede mt-5">
          The link may be out of date. Everything about {site.name} lives on the
          main page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" arrow>
            Back to {site.name}
          </Button>
          <Button href="/#contact" variant="outline">
            Book a consultation
          </Button>
        </div>
      </div>
    </main>
  );
}
