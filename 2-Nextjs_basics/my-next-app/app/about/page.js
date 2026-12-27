
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Welcome to Hassan's Next.js Journey!</h1>

      <p>
        Hello! I'm learning React and Next.js.
        This website is part of my web development course,
        where I practice building modern web applications.
      </p>

      <Link href="/about">
        Go to About Page
      </Link>
    </main>
  );
}
