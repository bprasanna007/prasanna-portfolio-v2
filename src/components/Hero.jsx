import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";

import { TypeAnimation } from "react-type-animation";
import { useState, useEffect } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaVolumeUp,
} from "react-icons/fa";

const Hero = () => {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const speakIntro = () => {
  const speech = new SpeechSynthesisUtterance(
    "Hello and welcome to my portfolio. I am Prasanna B, a final year Computer Science Engineering student at PSR Engineering College. I am passionate about Java Full Stack Development and skilled in Java, Spring Boot, React, MySQL, HTML, CSS and GitHub. Thank you for visiting my portfolio."
  );

  speech.rate = 0.95;
  speech.pitch = 1;
  speech.volume = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
};

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Cursor Glow */}
      <div
        className="pointer-events-none fixed z-0 w-72 h-72 rounded-full blur-3xl"
        style={{
          left: position.x - 144,
          top: position.y - 144,
          background:
            "radial-gradient(circle, rgba(239,68,68,0.25) 0%, rgba(59,130,246,0.25) 50%, transparent 80%)",
        }}
      ></div>

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-950 via-black to-blue-950"></div>

      {/* Red Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-500 opacity-20 blur-[140px] rounded-full"></div>

      {/* Blue Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500 opacity-20 blur-[140px] rounded-full"></div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-10 items-center w-full">

          {/* LEFT */}
          <div>
            <span className="inline-block px-4 py-2 border border-red-500 rounded-full text-red-400 mb-6">
              Available For Opportunities
            </span>

            <h2 className="text-3xl md:text-4xl font-bold">
              Hi, I'm
            </h2>

            <h1 className="text-5xl md:text-6xl font-extrabold mt-2">
              <span className="text-red-500">Prasanna</span>
              <span className="text-blue-500"> B</span>
            </h1>

            <TypeAnimation
              sequence={[
                "Java Full Stack Developer",
                2000,
                "Spring Boot Developer",
                2000,
                "React Developer",
                2000,
                "MySQL Developer",
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-3xl text-blue-400 font-bold mt-6"
            />

            <p className="text-gray-300 mt-6 max-w-xl leading-8">
              Final Year Computer Science Engineering Student passionate about
              building scalable web applications using Java, Spring Boot,
              React.js and MySQL.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <span className="border border-red-500 px-4 py-2 rounded-full">
                Java
              </span>

              <span className="border border-blue-500 px-4 py-2 rounded-full">
                Spring Boot
              </span>

              <span className="border border-red-500 px-4 py-2 rounded-full">
                React
              </span>

              <span className="border border-blue-500 px-4 py-2 rounded-full">
                MySQL
              </span>

              <span className="border border-red-500 px-4 py-2 rounded-full">
                GitHub
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://github.com/bprasanna007"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl flex items-center gap-2"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/prasannab04/"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl flex items-center gap-2"
              >
                <FaLinkedin />
                LinkedIn
              </a>

              <a
                href={resume}
                download
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl flex items-center gap-2"
              >
                <FaDownload />
                Resume
              </a>

              <button
  onClick={speakIntro}
  className="
  bg-gradient-to-r
  from-red-500
  to-blue-500
  hover:scale-105
  px-6
  py-3
  rounded-xl
  flex
  items-center
  gap-2
  transition-all
  duration-300
  "
>
  <FaVolumeUp />
  Voice Intro
</button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center items-center">

            <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-r from-red-600 via-pink-500 via-purple-500 to-cyan-400"></div>

            <div className="absolute w-[390px] h-[390px] rounded-full bg-black"></div>

            <img
              src={profile}
              alt="Prasanna"
              className="
                relative
                z-10
                w-[360px]
                h-[360px]
                rounded-full
                object-cover
                object-top
                float-animation
                shadow-[0_0_80px_rgba(59,130,246,0.8)]
              "
            />

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;