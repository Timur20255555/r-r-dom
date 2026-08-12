import React from "react";

const About = () => {
  return (
    <div className="bg-[#0b0c10] text-white min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Intro */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">About Nexus</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We are building the infrastructure for the next generation of web applications.
          </p>
        </div>

        {/* Mission & Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#181824] p-8 rounded-2xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-4 text-indigo-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              To empower developers and businesses by eliminating technical friction. We believe that building software should be intuitive, fast, and accessible to everyone, regardless of scale.
            </p>
          </div>

          <div className="bg-[#181824] p-8 rounded-2xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-4 text-indigo-400">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              We envision a web where performance and security aren't trade-offs. Nexus is designed to be the foundational backbone for high-impact digital experiences worldwide.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Meet the Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Alex Vance", role: "CEO & Co-founder", initial: "A" },
              { name: "Sarah Chen", role: "Chief Technology Officer", initial: "S" },
              { name: "Marcus Ross", role: "Head of Product Design", initial: "M" },
            ].map((member, i) => (
              <div key={i} className="bg-[#181824] p-6 rounded-xl border border-gray-800 text-center space-y-3">
                <div className="w-16 h-16 bg-indigo-600/30 text-indigo-400 font-bold text-xl rounded-full flex items-center justify-center mx-auto border border-indigo-500/30">
                  {member.initial}
                </div>
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-xs text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;