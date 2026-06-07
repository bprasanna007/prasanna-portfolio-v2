import { useState } from "react";

import responsive from "../assets/responsive-web-design.png";
import javaCert from "../assets/javanptel.png";
import githubCert from "../assets/github foundation.png";
import springAiCert from "../assets/springai.png.png";
import introCert from "../assets/intro to github copilot.png.png";
import hpCert from "../assets/hp.png"

const certificates = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    image: responsive,
  },
  {
    title: "Java Programming",
    issuer: "NPTEL",
    image: javaCert,
  },
  {
    title: "GitHub Foundations",
    issuer: "GitHub",
    image: githubCert,
  },
  {
    title: "Spring AI",
    issuer: "Simplilearn",
    image: springAiCert,
  },
  {
    title: "Introduction to Promt Engg With GitHub Copilot",
    issuer: "Microsoft",
    image: introCert,
  },
  {
    title: " Ai For Beginners",
    issuer: "HP",
    image: hpCert,
  },
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="certificates"
      className="min-h-screen text-white py-24 px-8"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-red-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full"></div>

      {/* Title */}
      <h2 className="text-center text-5xl font-bold mb-16 relative z-10">
        <span className="text-red-500">My</span>{" "}
        <span className="text-blue-500">Certificates</span>
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {certificates.map((cert, index) => (
          <div
            key={index}
            onClick={() => setSelectedImage(cert.image)}
            className="
              cursor-pointer
              overflow-hidden
              rounded-3xl
              bg-white/5
              border
              border-white/10
              hover:border-blue-500
              hover:scale-105
              transition-all
              duration-500
              backdrop-blur-sm
            "
          >
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-64 object-contain bg-black"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold">
                {cert.title}
              </h3>

              <p className="text-gray-400 mt-2">
                {cert.issuer}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Full Screen Viewer */}
      {selectedImage && (
        <div
          className="
            fixed
            inset-0
            bg-black/95
            z-50
            flex
            items-center
            justify-center
            p-6
          "
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Certificate"
            className="
              max-w-[95%]
              max-h-[95%]
              rounded-2xl
              shadow-[0_0_60px_rgba(59,130,246,0.5)]
            "
          />

          <button
            className="
              absolute
              top-6
              right-6
              text-white
              text-4xl
              hover:text-red-500
            "
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}