import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <p className="eyebrow">ERROR 404</p>
        <h1 className="mt-5 text-[2.5rem] leading-tight lg:text-[3.5rem]">
          This page drifted <em className="display-italic">off course.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[32rem] text-[15px] text-muted">
          The link is broken or the page has moved. Head back and start from the
          beginning.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to home
          <ArrowRight className="h-[13px] w-[13px]" />
        </Link>
      </div>
    </main>
  );
}
