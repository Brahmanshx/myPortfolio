import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="section-title">Page not found.</h1>
      <Link className="primary-button mt-8" href="/">Return home</Link>
    </main>
  );
}
