import ReactTypingEffect from "react-typing-effect";
import profileImage from "../../assets/DSC03767.JPG";
import Tilt from "react-parallax-tilt";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Md Mehedi Hassan
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={["Backend Engineer", "Software Engineer", "Microservices Architect"]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>

          <p className="text-base sm:text-lg text-gray-400 mb-6 mt-6 leading-relaxed">
            Backend Software Engineer with 1.5+ years of experience building
            scalable microservices in Java and Spring Boot across ridesharing,
            AI-powered SaaS, and enterprise ERP domains. Proficient in
            event-driven architecture with Apache Kafka, distributed caching
            with Redis, inter-service communication via gRPC, and secure
            authentication using JWT, OAuth2, and Azure AD.
          </p>

          {/* Problem Solving Badge */}
          <div className="flex flex-wrap gap-3 mb-6 justify-center md:justify-start">
            <a
              href="https://leetcode.com/mehedy22"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500 text-yellow-400 text-sm font-semibold hover:bg-yellow-500/10 transition"
            >
              <SiLeetcode size={16} />
              LeetCode · mehedy22
            </a>
            <a
              href="https://codeforces.com/profile/flop_signing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400 text-blue-300 text-sm font-semibold hover:bg-blue-400/10 transition"
            >
              <SiCodeforces size={16} />
              Codeforces · flop_signing
            </a>
          </div>

          <div className="flex flex-wrap gap-3 mb-8 justify-center md:justify-start">
            <a
              href="mailto:connectmyself.mehedy@gmail.com"
              className="flex items-center gap-2 text-gray-400 hover:text-[#8245ec] text-sm transition"
            >
              <FaEnvelope size={14} />
              connectmyself.mehedy@gmail.com
            </a>
            <span className="flex items-center gap-2 text-gray-400 text-sm">
              <FaPhone size={14} />
              +880 1792140454
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="https://drive.google.com/file/d/1wiJJnh5H5bc5kWMhDcmHS275qO2n09jl/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-white py-3 px-8 rounded-full text-lg font-bold transition duration-300 transform hover:scale-105"
              style={{
                background: "linear-gradient(90deg,#8245ec,#a855f7)",
                boxShadow: "0 0 2px #8245ec, 0 0 40px #8245ec",
              }}
            >
              Download CV
            </a>
            <a
              href="https://www.linkedin.com/in/mehedyhassan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white py-3 px-8 rounded-full text-lg font-bold border border-purple-600 hover:border-purple-400 transition duration-300 hover:scale-105 transform"
            >
              <FaLinkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side - Profile Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Md Mehedi Hassan"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
