import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="flex flex-col items-center justify-center text-center px-6"
      style={{
        minHeight: "100vh",
        background: "var(--color-bg-primary)",
      }}
    >
      <div
        className="text-8xl font-black mb-4"
        style={{ color: "var(--color-accent)" }}
      >
        404
      </div>
      <h1
        className="text-2xl font-bold mb-3"
        style={{ color: "var(--color-text-primary)" }}
      >
        Page Not Found
      </h1>
      <p
        className="text-base mb-8 max-w-md"
        style={{ color: "var(--color-text-secondary)" }}
      >
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn-primary">
        Back to Portfolio
      </Link>
    </div>
  );
}
