import Link from "next/link";

export default function StudentProfile() {
  return (
    <div>
      <div>
        <Link href="/">Home</Link> | <Link href="/about">About</Link> |{" "}
        <Link href="/contact">Contact</Link> |{" "}
        <Link href="/students">Student</Link> |{" "}
      </div>
      <br />
      <h1>LIST OF STUDENTS</h1>
      <br />
      <p>Below are the enrolled students in the Student Information Portal.</p>

      <ol>
        <li>Juan Dela Cruz</li>
        <li>Maria Santos</li>
        <li>Jose Reyes</li>
        <li>Ana Cruz</li>
        <li>Mark Garcia</li>
      </ol>
      <br />
      <Link href="/profile">
        <button>[View Student Profile]</button>
      </Link>
    </div>
  );
}
