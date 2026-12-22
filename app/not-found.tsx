import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container inner">
      <h1>Page not found</h1>
      <Link href="/projects" className="text-link">
        Browse all projects
      </Link>
    </div>
  );
}
