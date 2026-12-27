
import Link from "next/link";
import Navigation from "./components/Navigation";
import styles from "./home/home.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <Navigation />
      <h1 className={styles.heading}>
        Welcome to Hassan's Next.js Journey!
      </h1>

      <p className={styles.paragraph}>
        Hello! I'm learning React and Next.js.
        This website is part of my web development course,
        where I practice building modern web applications.
      </p>

      <Link href="/about" className={styles.link}>
        Go to About Page
      </Link>
    </main>
  );
}
