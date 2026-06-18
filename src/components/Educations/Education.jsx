import React, { useState } from "react";
import { education } from "../../constants";

const Education = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Academic foundations that shaped my engineering mindset
        </p>
      </div>

      {/* Education Cards */}
      <div className="flex flex-col gap-8">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="bg-gray-900 border border-white rounded-2xl p-6 sm:p-8 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:shadow-purple-500/40 transition-all duration-300"
          >
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 bg-white rounded-md overflow-hidden flex-shrink-0">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">{edu.school}</h3>
                  <span className="text-sm text-gray-500 whitespace-nowrap">{edu.date}</span>
                </div>
                <p className="text-purple-400 font-semibold mt-1">{edu.degree}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-gray-400">GPA/Grade:</span>
                  <span className="text-sm font-bold text-white">{edu.grade}</span>
                </div>
                <p className="text-gray-400 mt-3 text-sm leading-relaxed">{edu.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
