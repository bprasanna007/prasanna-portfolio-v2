import { FaGraduationCap, FaCode, FaDatabase, FaRocket } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-5xl font-bold mb-16">
          <span className="text-red-500">About</span>{" "}
          <span className="text-blue-500">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-red-500 transition-all duration-500">
            <FaGraduationCap className="text-4xl text-red-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Education</h3>
            <p className="text-gray-300">
              Final Year Computer Science Engineering student at
              PSR Engineering College, Sivakasi.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-blue-500 transition-all duration-500">
            <FaCode className="text-4xl text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Development</h3>
            <p className="text-gray-300">
              Passionate about Java Full Stack Development using
              Spring Boot, React and modern web technologies.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-red-500 transition-all duration-500">
            <FaDatabase className="text-4xl text-red-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Database</h3>
            <p className="text-gray-300">
              Experienced in MySQL database design, JDBC,
              CRUD operations and backend integration.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-blue-500 transition-all duration-500">
            <FaRocket className="text-4xl text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Career Goal</h3>
            <p className="text-gray-300">
              Looking for opportunities as a Java Full Stack Developer
              and continuously improving problem solving skills.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}