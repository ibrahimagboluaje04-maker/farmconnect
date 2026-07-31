import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-green-50 p-8">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-block bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800"
      >
        ← Back to Home
      </Link>

      <div className="max-w-5xl mx-auto mt-10">
        <h1 className="text-5xl font-bold text-green-700 text-center mb-4">
          Contact FarmConnect
        </h1>

        <p className="text-center text-gray-600 mb-10">
          We'd love to hear from you. Contact us anytime.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Information */}
          <div className="bg-white shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-bold text-green-700 mb-6">
              Contact Information
            </h2>

            <div className="space-y-5 text-lg">
              <p>
                <strong>📍 Address:</strong><br />
                Osogbo, Osun State, Nigeria
              </p>

              <p>
                <strong>📞 Phone:</strong><br />
                +234 800 123 4567
              </p>

              <p>
                <strong>📧 Email:</strong><br />
                support@farmconnect.com
              </p>

              <p>
                <strong>🕒 Working Hours:</strong><br />
                Monday - Saturday<br />
                8:00 AM - 6:00 PM
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-bold text-green-700 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-lg p-3"
              />

              <textarea
                rows={5}
                placeholder="Type your message..."
                className="w-full border rounded-lg p-3"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-600">
          © 2026 FarmConnect. All Rights Reserved.
        </footer>
      </div>
    </main>
  );
}