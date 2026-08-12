import React from "react";

const Home = () => {
  return (
    <div className="bg-[#0b0c10] text-white min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center space-y-6">
        <div className="inline-block bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 text-xs px-4 py-1.5 rounded-full font-medium tracking-wide">
          🚀 Nexus v2.0 is now live
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-tight">
          Build Faster, Smarter, Better with <span className="text-indigo-500">Nexus</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl">
          The ultimate platform for modern web development. Connect components, optimize build times, and ship products in record time.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-8 rounded-xl transition-all shadow-lg shadow-indigo-600/20">
            Get Started Free
          </button>
          <button className="w-full sm:w-auto bg-[#181824] hover:bg-gray-800 border border-gray-800 text-gray-300 font-semibold py-3.5 px-8 rounded-xl transition-colors">
            View Documentation
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-gray-800/60 bg-[#181824]/30 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white">99.9%</div>
            <div className="text-sm text-gray-400 mt-1">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-indigo-400">10x</div>
            <div className="text-sm text-gray-400 mt-1">Faster Builds</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white">50k+</div>
            <div className="text-sm text-gray-400 mt-1">Active Developers</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-indigo-400">4.9/5</div>
            <div className="text-sm text-gray-400 mt-1">User Rating</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Everything you need to scale</h2>
          <p className="text-gray-400 mt-2">Powerful tools designed for seamless developer workflow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#181824] p-8 rounded-2xl border border-gray-800 hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 bg-indigo-600/20 text-indigo-400 rounded-xl flex items-center justify-center font-bold text-xl mb-6">
              ⚡
            </div>
            <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Optimized for speed. Zero configuration needed to get instant reactivity and instant server response times.
            </p>
          </div>

          <div className="bg-[#181824] p-8 rounded-2xl border border-gray-800 hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 bg-indigo-600/20 text-indigo-400 rounded-xl flex items-center justify-center font-bold text-xl mb-6">
              🔒
            </div>
            <h3 className="text-xl font-bold mb-3">Enterprise Security</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              End-to-end encryption, automated role-based access control, and GDPR compliance out of the box.
            </p>
          </div>

          <div className="bg-[#181824] p-8 rounded-2xl border border-gray-800 hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 bg-indigo-600/20 text-indigo-400 rounded-xl flex items-center justify-center font-bold text-xl mb-6">
              🛠️
            </div>
            <h3 className="text-xl font-bold mb-3">Modular Architecture</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Plug and play components. Easily customize your stack with our suite of flexible SDKs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;