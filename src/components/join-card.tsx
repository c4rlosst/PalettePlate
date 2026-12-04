import Link from "next/link";

/** Invites a visitor without an account to make one. */
export function JoinCard({ title, text }: { title: string; text: string }) {
  return (
    <section className="join-card">
      <h2>{title}</h2>
      <p>{text}</p>
      <Link className="button" href="/auth">
        Get started
      </Link>
    </section>
  );
}
