import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

const Skill = () => {
  return (
    <section
      id="skills"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient"
    >
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">SKILLS</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Backend-focused expertise refined through production microservices and real-world systems
        </p>
      </div>

      {/* Core Concepts */}
      <div className="mb-10">
        <h3 className="text-center text-gray-400 text-sm uppercase tracking-widest mb-4 font-semibold">Core Concepts</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            "Microservices Architecture",
            "RESTful API Design",
            "Event-Driven Architecture (Kafka)",
            "gRPC Inter-Service Communication",
            "JWT / OAuth2 / Azure AD",
            "Redis Caching",
            "Role-Based Access Control (RBAC)",
            "ACID Transactions",
            "RAG Architecture",
            "WebSocket",
            "Domain-Driven Design",
            "System Design",
          ].map((concept) => (
            <span
              key={concept}
              className="px-3 py-1 text-xs sm:text-sm rounded-full border border-purple-600 text-purple-300 bg-purple-900/20"
            >
              {concept}
            </span>
          ))}
        </div>
      </div>

      {/* Skills Categories */}
      <div className="flex flex-wrap gap-1 lg:gap-5 py-6 justify-content">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="bg-gray-900 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border border-white shadow-(0_0_20px_1px_rgba(130,69,236,0.3)"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-400 mb-4 text-center">
              {category.title}
            </h3>
            <Tilt
              tiltMaxAngleX={20}
              tiltMaxAngleY={20}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-center space-x-2 bg-transparent border-2 border-gray-700 rounded-3xl py-2 px-2 sm:py-2 sm:px-2 text-center"
                  >
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-6 h-6 sm:w-8 sm:h-8"
                    />
                    <span className="text-xs sm:text-sm text-gray-300">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </Tilt>
          </div>
        ))}
      </div>

      {/* Problem Solving */}
      <div className="mt-4 bg-gray-900 rounded-2xl border border-purple-800 p-8 text-center shadow-[0_0_20px_1px_rgba(130,69,236,0.2)]">
        <h3 className="text-2xl font-semibold text-white mb-2">Problem Solving</h3>
        <p className="text-gray-400 mb-6">Solved <span className="text-purple-400 font-bold">350+</span> problems across competitive programming platforms</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://leetcode.com/mehedy22"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 rounded-xl border border-yellow-500 text-yellow-400 font-semibold hover:bg-yellow-500/10 transition"
          >
            <SiLeetcode size={22} />
            <div className="text-left">
              <div className="text-xs text-gray-400">LeetCode</div>
              <div>mehedy22</div>
            </div>
          </a>
          <a
            href="https://codeforces.com/profile/flop_signing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 rounded-xl border border-blue-400 text-blue-300 font-semibold hover:bg-blue-400/10 transition"
          >
            <SiCodeforces size={22} />
            <div className="text-left">
              <div className="text-xs text-gray-400">Codeforces</div>
              <div>flop_signing</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skill;
