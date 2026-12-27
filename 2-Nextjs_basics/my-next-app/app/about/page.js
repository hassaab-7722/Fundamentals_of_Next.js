
import Link from "next/link";

export default function About() {
  return (
    <main>
      <h1>About this course</h1>

      <p>
        This course introduces the fundamentals of Next.js.
        I am learning how to build modern web applications.
      </p>

      <Link href="/">
        Back to Home
      </Link>
    </main>
  );
}
