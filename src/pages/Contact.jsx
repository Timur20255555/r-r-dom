import React from "react";

const Contact = () => {
  return (
    <div className="bg-[#0b0c10] text-white min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold">Get in Touch</h1>
          <p className="text-gray-400">Have a question or need assistance? Reach out to our team.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="space-y-6">
            <div className="bg-[#181824] p-6 rounded-2xl border border-gray-800 space-y-2">
              <span className="text-indigo-400 font-bold text-sm">📍 Address</span>
              <h3 className="font-semibold">Headquarters</h3>
              <p className="text-gray-400 text-sm">100 Innovation Way, Tech Suite 400<br />San Francisco, CA 94105</p>
            </div>

            <div className="bg-[#181824] p-6 rounded-2xl border border-gray-800 space-y-2">
              <span className="text-indigo-400 font-bold text-sm">📧 Email Us</span>
              <h3 className="font-semibold">Support & Sales</h3>
              <p className="text-gray-400 text-sm">support@nexus.platform<br />sales@nexus.platform</p>
            </div>

            <div className="bg-[#181824] p-6 rounded-2xl border border-gray-800 space-y-2">
              <span className="text-indigo-400 font-bold text-sm">⚡ Response Time</span>
              <h3 className="font-semibold">Fast Support</h3>
              <p className="text-gray-400 text-sm">We usually respond within 2-4 business hours.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2 bg-[#181824] p-8 rounded-2xl border border-gray-800">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-[#0b0c10] border border-gray-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-[#0b0c10] border border-gray-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Work Email</label>
                <input
                  type="email"
                  className="w-full bg-[#0b0c10] border border-gray-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <select className="w-full bg-[#0b0c10] border border-gray-800 rounded-xl py-3 px-4 text-gray-300 focus:outline-none focus:border-indigo-500 transition-colors">
                  <option>General Inquiry</option>
                  <option>Technical Support</option>
                  <option>Sales & Pricing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  rows="4"
                  className="w-full bg-[#0b0c10] border border-gray-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors shadow-lg shadow-indigo-600/20"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;