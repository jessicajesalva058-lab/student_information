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
      <h1>STUDENT PROFILE</h1>
      <br />

      <div style={{ marginBottom: "15px" }}>
        <h3>Juan Dela Cruz</h3>
        <p>Student ID: 2024-0001</p>
        <p>Course: BS Information Technology</p>
        <p>Year Level: 3rd Year</p>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <h3>Maria Santos</h3>
        <p>Student ID: 2024-0002</p>
        <p>Course: BS Computer Science</p>
        <p>Year Level: 2nd Year</p>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <h3>Jose Reyes</h3>
        <p>Student ID: 2024-0003</p>
        <p>Course: BS Information Systems</p>
        <p>Year Level: 4th Year</p>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <h3>Ana Cruz</h3>
        <p>Student ID: 2024-0004</p>
        <p>Course: BS Information Technology</p>
        <p>Year Level: 1st Year</p>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <h3>Mark Garcia</h3>
        <p>Student ID: 2024-0005</p>
        <p>Course: BS Computer Science</p>
        <p>Year Level: 3rd Year</p>
      </div>
    </div>
  );
}
