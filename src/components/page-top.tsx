import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Title row with a back arrow, for the full-screen steps such as logging a meal. */
export function PageTop({
  title,
  back,
  backLabel,
}: {
  title: string;
  back: string;
  backLabel: string;
}) {
  return (
    <header className="page-top">
      <Link href={back} aria-label={backLabel} className="back-arrow">
        <ArrowLeft size={28} strokeWidth={3} />
      </Link>
      <h1>{title}</h1>
    </header>
  );
}
