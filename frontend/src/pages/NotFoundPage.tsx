import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { ButtonLink, Container } from "@/components/Ui";

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found" />
      <section className="py-28">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Page not found</p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight md:text-6xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            The address may have changed. You can browse our products or get in touch with us.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/products" variant="ghost">
              Our products
            </ButtonLink>
          </div>
          <p className="mt-10 text-sm text-muted">
            <Link to="/contact" className="text-accent hover:underline">
              Contact us
            </Link>{" "}
            if you need help.
          </p>
        </Container>
      </section>
    </>
  );
}
