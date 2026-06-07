import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
  <div
  className="relative text-white overflow-x-hidden"
  style={{
    background:
      "linear-gradient(135deg,#030712 0%,#0f172a 30%,#030712 60%,#111827 100%)",
  }}

>

    {/* GLOBAL BACKGROUND */}

    <div className="fixed inset-0 -z-10">

      {/* RED GLOW */}
<div
  className="
  absolute
  top-0
  left-0
  w-[1000px]
  h-[1000px]
  bg-red-600/30
  rounded-full
  blur-[250px]
  "
></div>

{/* BLUE GLOW */}
<div
  className="
  absolute
  bottom-0
  right-0
  w-[1000px]
  h-[1000px]
  bg-blue-600/30
  rounded-full
  blur-[250px]
  "
></div>

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>

    </div>
<div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
   <Navbar />

      <Hero />

      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>

      <About />

      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>

      <Skills />

      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>

      <Projects />

      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>

      <Certificates />

      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>

      <Contact />

      <Footer />

  </div>
);
}

export default App;