import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      <div>
        <Link href="/">Home</Link> | <Link href="/about">About</Link> |{" "}
        <Link href="/contact">Contact</Link> |{" "}
        <Link href="/students">Student</Link> |{" "}
      </div>

      <br />
      <h1>ABOUT THE PORTAL</h1>
      <br />
      <p>
        This portal demonstrates File-Based Routing using the Next.js App
        Router.
      </p>
    </div>
  );
}
