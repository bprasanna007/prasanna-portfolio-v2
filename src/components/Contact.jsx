import { FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen text-white py-24 px-8"
    >
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-6">
          <span className="text-red-500">Contact</span>{" "}
          <span className="text-blue-500">Me</span>
        </h2>

        <p className="text-gray-400 text-lg mb-16">
          Feel free to connect with me for opportunities and collaborations.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}
          <a
            href="mailto:bprasanna1202@gmail.com"
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-10
              hover:border-red-500
              hover:scale-105
              transition-all
              duration-500
            "
          >
            <FaEnvelope className="text-6xl text-red-500 mx-auto mb-5" />

            <h3 className="text-2xl font-bold">
              Email
            </h3>

            <p className="text-gray-400 mt-3">
              bprasanna1202@gmail.com
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/prasannab04/"
            target="_blank"
            rel="noreferrer"
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-10
              hover:border-blue-500
              hover:scale-105
              transition-all
              duration-500
            "
          >
            <FaLinkedin className="text-6xl text-blue-500 mx-auto mb-5" />

            <h3 className="text-2xl font-bold">
              LinkedIn
            </h3>

            <p className="text-gray-400 mt-3">
              Connect With Me
            </p>
          </a>

        </div>

      </div>
    </section>
  );
}