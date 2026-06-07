import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/10 bg-black text-white">

      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold">
          <span className="text-red-500">Prasanna</span>
          <span className="text-blue-500">.dev</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Java Full Stack Developer
        </p>

        <div className="flex justify-center gap-6 mt-6">

          <a
            href="https://github.com/bprasanna007"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/prasannab04/"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

        </div>

        <p className="mt-8 text-gray-500 text-sm flex justify-center items-center gap-2">
          Made with <FaHeart className="text-red-500" />
          by Prasanna B
        </p>

        <p className="text-gray-600 text-sm mt-2">
          © 2026 All Rights Reserved
        </p>

      </div>

    </footer>
  );
}