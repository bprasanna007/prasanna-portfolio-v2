import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Smart Expense Tracker",
    tech: "React, Spring Boot, MySQL",
    desc: "Track income, expenses, budgets and analytics with secure authentication.",
    github: "https://github.com/bprasanna007/smart-expense-tracker",
  },
  {
    title: "Finance Management System",
    tech: "Java, Swing, MySQL",
    desc: "Loan management, CIBIL score checking and interest calculations.",
    github: "https://github.com/bprasanna007/Projects/tree/main/FinanceManagementSystem",
  },
  {
    title: "Airline Management System",
    tech: "Java, JDBC, MySQL",
    desc: "Flight booking, passenger management and ticket generation.",
    github: "https://github.com/bprasanna007/Projects/tree/main/airlinemanagement%20system",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen text-white py-24 px-8"
    >
      <h2 className="text-5xl font-bold text-center mb-16">
        <span className="text-red-500">My</span>{" "}
        <span className="text-blue-500">Projects</span>
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="
              group
              p-6
              rounded-3xl
              bg-white/5
              backdrop-blur-lg
              border
              border-white/10
              hover:border-red-500
              hover:scale-105
              transition-all
              duration-500
            "
          >
            <h3 className="text-2xl font-bold mb-4">
              {project.title}
            </h3>

            <p className="text-blue-400 mb-4">
              {project.tech}
            </p>

            <p className="text-gray-300 mb-6">
              {project.desc}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                px-5
                py-3
                rounded-xl
                bg-gradient-to-r
                from-red-500
                to-blue-500
              "
            >
              <FaGithub />
              GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}