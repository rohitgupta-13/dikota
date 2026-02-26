import React from "react";
import { ArrowRight, CheckCircle, Sparkles, Code2 } from "lucide-react";

/* Form Link */
const FORM_LINK = "https://forms.gle/DPqUuF4ide9utPGj8";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative pt-32 pb-16 min-h-screen transition-colors duration-500 overflow-hidden 
      bg-slate-50 dark:bg-gray-950 scroll-mt-24"
    >
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div className="space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center bg-orange-100 dark:bg-orange-500/10 
            text-orange-600 dark:text-orange-400 px-4 py-1.5 rounded-full 
            text-sm font-bold border border-orange-200 dark:border-orange-500/20">
              <Sparkles className="w-4 h-4 mr-2" />
              Next-Gen AI Learning Hub
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black 
            text-gray-900 dark:text-white leading-[1.1] tracking-tighter">
              Master Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
                Skills with Dikota
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
              Become a <b>MERN Stack Developer</b>, <b>Pro Video Editor</b>, or{" "}
              <b>Fashion Designer</b>. Our courses are integrated with{" "}
              <b>AI tools</b> to keep you ahead of the curve.
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {[
                "HTML5",
                "CSS3",
                "Tailwind",
                "JavaScript",
                "React",
                "MongoDB",
                "Node.js",
                "AI Tools",
              ].map((tech) => (
                <span
                  key={tech}
                  className="bg-orange-50 dark:bg-gray-900/50 px-3 py-1 
                  rounded-lg text-xs font-bold text-orange-600 
                  dark:text-orange-400 border border-orange-100 dark:border-orange-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">

              {/* Join Course */}
              <a
  href={FORM_LINK}
  target="_blank"
  rel="noopener noreferrer"
  className="bg-orange-500 dark:bg-gray-900 text-white px-5 py-2.5 
  rounded-xl font-bold text-sm hover:opacity-90 transition-all 
  flex items-center gap-2 shadow-lg shadow-orange-500/20"
>
  Join Now <ArrowRight size={14} />
</a>

              {/* Portfolio */}
              <a
                href="https://protfolio4-j8bk.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-white dark:bg-gray-900 text-gray-700 
                dark:text-gray-200 px-8 py-4 rounded-2xl font-bold 
                text-lg hover:bg-gray-50 dark:hover:bg-gray-800 
                transition-all duration-300 border border-gray-200 
                dark:border-gray-800 shadow-sm text-center"
              >
                View Portfolio
              </a>

            </div>
          </div>

          {/* Right Side */}
          <div className="relative">

            <div className="absolute inset-0 bg-orange-500/20 blur-[80px] rounded-full" />

            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl 
            rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative 
            border-2 border-white dark:border-gray-800">

              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-gray-800 dark:text-white">
                  Our <span className="text-orange-500">Programs</span>
                </h3>

                <div className="bg-orange-500/10 p-2 rounded-xl">
                  <Code2 className="text-orange-500 w-6 h-6" />
                </div>
              </div>

              {/* Programs */}
              <div className="space-y-6">

                {/* MERN */}
                <div className="p-4 rounded-2xl bg-orange-50 
                dark:bg-orange-500/5 border border-orange-100 
                dark:border-orange-500/10">

                  <div className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-orange-500 mr-2" />
                    <h4 className="font-bold text-gray-800 dark:text-gray-200">
                      MERN Full Stack + AI
                    </h4>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 ml-7">
                    HTML, CSS, Tailwind, JavaScript, React, Node, Express,
                    MongoDB & AI assistants.
                  </p>
                </div>

                {/* Video */}
                <Feature
                  color="blue"
                  title="Video Editing & AI"
                  desc="Premiere Pro & AI tools for viral content."
                />

                {/* Fashion */}
                <Feature
                  color="rose"
                  title="Fashion Designing"
                  desc="Creative design with AI-powered trend analysis."
                />

                {/* Business */}
                <Feature
                  color="green"
                  title="Business Promotion"
                  desc="Strategic marketing to scale your brand."
                />

              </div>

              {/* Enroll Button */}
              <a
                href={FORM_LINK}
                target="_blank"
                rel="noreferrer"
                className="block w-full mt-8 text-center bg-gradient-to-r 
                from-orange-500 to-rose-500 text-white py-4 
                rounded-2xl font-black text-lg shadow-lg 
                hover:shadow-orange-500/40 hover:-translate-y-1 
                transition-all"
              >
                Enroll Today
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/* Reusable Feature Component */
const Feature = ({ color, title, desc }) => {
  const colors = {
    blue: "bg-blue-100 dark:bg-blue-500/10 text-blue-500",
    rose: "bg-rose-100 dark:bg-rose-500/10 text-rose-500",
    green: "bg-green-100 dark:bg-green-500/10 text-green-500",
  };

  return (
    <div className="flex items-start ml-2">
      <div className={`${colors[color]} p-2 rounded-lg mr-4`}>
        <CheckCircle className="w-5 h-5" />
      </div>

      <div>
        <h4 className="font-bold text-gray-800 dark:text-gray-200">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
      </div>
    </div>
  );
};

export default Hero;