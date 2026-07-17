import Link from "next/link";

export default function ContactPage() {
  return (
    <div>
      <div>
        <Link href="/">Home</Link> | <Link href="/about">About</Link> |{" "}
        <Link href="/contact">Contact</Link> |{" "}
        <Link href="/students">Student</Link> |{" "}
      </div>

      <br />
      <h1>CONTACT INFORMATION</h1>
      <br />

      <p>
        Thank you for visiting the Student Information Portal. If you have any
        questions or suggestions, you may contact us using the information
        below.
      </p>
      <br />
      <p>
        <strong>Email:</strong> studentportal@email.com
      </p>
      <p>
        <strong>Phone:</strong> +63 912 345 6789
      </p>
      <p>
        <strong>Address:</strong> Gubat, Sorsogon, Philippines
      </p>
      <p>
        <strong>Office Hours:</strong> Monday – Friday, 8:00 AM – 5:00 PM
      </p>
    </div>
  );
}
