import React from "react";

const Settings = () => {
  return (
    <div className="bg-[#0b0c10] text-white min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Account Settings</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your profile, preferences, and system settings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Settings Sidebar */}
          <div className="space-y-1">
            {["Profile", "Account Security", "Notifications", "API Keys", "Billing"].map((item, idx) => (
              <button
                key={idx}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  idx === 0 ? "bg-indigo-600/10 text-indigo-400 font-semibold" : "text-gray-400 hover:bg-[#181824] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Main Settings Panel */}
          <div className="md:col-span-3 space-y-6">
            {/* Profile Section */}
            <div className="bg-[#181824] p-6 rounded-2xl border border-gray-800 space-y-6">
              <h2 className="text-lg font-bold border-b border-gray-800 pb-4">Personal Information</h2>
              
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center font-bold text-xl">
                  N
                </div>
                <div>
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors">
                    Upload New Avatar
                  </button>
                  <p className="text-xs text-gray-500 mt-1">JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">Display Name</label>
                  <input
                    type="text"
                    defaultValue="Alex Dev"
                    className="w-full bg-[#0b0c10] border border-gray-800 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    defaultValue="alex@nexus.platform"
                    className="w-full bg-[#0b0c10] border border-gray-800 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Toggles Section */}
            <div className="bg-[#181824] p-6 rounded-2xl border border-gray-800 space-y-6">
              <h2 className="text-lg font-bold border-b border-gray-800 pb-4">Preferences</h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold">Email Digest</h3>
                    <p className="text-xs text-gray-400">Get a weekly summary of your project activity.</p>
                  </div>
                  <input type="checkbox" className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold">Two-Factor Authentication</h3>
                    <p className="text-xs text-gray-400">Add an extra layer of security to your account.</p>
                  </div>
                  <input type="checkbox" className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                  Cancel
                </button>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2 px-5 rounded-lg transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;