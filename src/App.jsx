import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skill from "./components/Skills/Skill";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Educations/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./components/BlurBlob";

const App = () => {
  return (
    <div className="bg-[#050414]">
      <BlurBlob
        position={{ top: "35%", left: "20%" }}
        size={{ width: "30%", height: "40%" }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0"></div>

      <div className="relative pt-20">
        <Navbar />
        <About />
        <Skill />
        <Experience />
        <Work />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;

// const App = () => {
//   return (
//     <div
//     // style={{
//     //   backgroundColor: "#050414",
//     //   color: "#fff",
//     //   height: "100vh",
//     //   width: "100vw",
//     // }}
//     >
//       <h1 style={{ textAlign: "center", paddingTop: "50px" }}>Hello, World!</h1>
//       <p style={{ textAlign: "center" }}>This is a simple React test.</p>
//     </div>
//   );
// };

// export default App;
