import {
  FaJava,
  FaReact,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
} from "react-icons/si";

const skills = [
  { icon: <FaJava />, name: "Java" },
  { icon: <SiSpringboot />, name: "Spring Boot" },
  { icon: <FaReact />, name: "React" },
  { icon: <SiMysql />, name: "MySQL" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <FaGithub />, name: "GitHub" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen text-white py-24 px-8"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        <span className="text-red-500">My</span>{" "}
        <span className="text-blue-500">Skills</span>
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="
              group
              bg-white/10
              border
              border-white/10
              backdrop-blur-xl
              rounded-3xl
              p-8
              flex
              flex-col
              items-center
              justify-center
              hover:border-blue-500
              hover:shadow-[0_0_50px_rgba(59,130,246,0.5)]
              hover:scale-105
              transition-all
              duration-500
            "
          >
            <div className="text-6xl mb-4 text-blue-400 group-hover:text-red-500 transition-all">
              {skill.icon}
            </div>

            <h3 className="text-xl font-semibold">
              {skill.name}
            </h3>
          </div>
        ))}

      </div>
    </section>
  );
}