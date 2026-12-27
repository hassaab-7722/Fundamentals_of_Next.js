
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Welcome to my Next.js course!</h1>

      <p>This is my home page.</p>

      <Link href="/about">
        Go to About Page
      </Link>
    </main>
  );
}
