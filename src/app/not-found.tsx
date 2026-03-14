import Link from "next/link";

export default function NotFound() {
  return (
    <section className="archive-hero">
      <h1>Not Found</h1>
      <p>The page you requested does not exist in this archive.</p>
      <Link href="/">Return home</Link>
    </section>
  );
}
