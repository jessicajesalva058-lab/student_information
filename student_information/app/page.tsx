import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <div>
        <Link href="/">Home</Link> | <Link href="/about">About</Link> |{" "}
        <Link href="/contact">Contact</Link> |{" "}
        <Link href="/students">Student</Link> |{" "}
      </div>

      <br />
      <h1>STUDENT INFORMATION PORTAL</h1>
      <br />
      <p>Welcome to the Student Information Portal.</p>
      <p>Use the navigation menu to explore the website.</p>
    </div>
  );
}
