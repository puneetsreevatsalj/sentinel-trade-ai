"use client";
import { useState } from "react";
import ShaderFlow from "@/components/ShaderFlow";

export default function Settings() {
  const [settings, setSettings] = useState<{
    theme: string;
    notifications: boolean;
    riskLevel: string;
    twoFactor: boolean;
  }>({
    theme: "dark",
    notifications: true,
    riskLevel: "moderate",
    twoFactor: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChange = (key: keyof typeof settings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 relative z-10">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="bg-slate-900 border border-slate-700 p-8 rounded-lg shadow-lg space-y-8">
          
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">Settings</h1>
            <p className="text-slate-400">Manage your account preferences and configuration</p>
          </div>

          {/* Display Settings */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Display Settings</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                <div>
                  <p className="text-white font-medium">Theme</p>
                  <p className="text-slate-400 text-sm">Choose your preferred theme</p>
                </div>
                <select
                  value={settings.theme}
                  onChange={(e) => handleChange("theme", e.target.value)}
                  className="bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Notifications</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-slate-400 text-sm">Receive updates about trades and alerts</p>
                </div>
                <button
                  onClick={() => handleToggle("notifications")}
                  className={`w-14 h-8 rounded-full transition flex items-center px-1 ${
                    settings.notifications ? "bg-blue-600" : "bg-slate-600"
                  }`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full transition ${settings.notifications ? "translate-x-6" : ""}`}></div>
                </button>
              </div>
            </div>
          </div>

          {/* Trading Settings */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Trading Settings</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                <div>
                  <p className="text-white font-medium">Risk Level</p>
                  <p className="text-slate-400 text-sm">Set your preferred trading risk level</p>
                </div>
                <select
                  value={settings.riskLevel}
                  onChange={(e) => handleChange("riskLevel", e.target.value)}
                  className="bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
                >
                  <option value="low">Low</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High</option>
                </select>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                <div>
                  <p className="text-white font-medium">Daily Trade Limit</p>
                  <p className="text-slate-400 text-sm">Maximum trades per day</p>
                </div>
                <input
                  type="number"
                  defaultValue="10"
                  className="bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 w-20"
                />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Security</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                <div>
                  <p className="text-white font-medium">Two-Factor Authentication</p>
                  <p className="text-slate-400 text-sm">Add an extra layer of security</p>
                </div>
                <button
                  onClick={() => handleToggle("twoFactor")}
                  className={`w-14 h-8 rounded-full transition flex items-center px-1 ${
                    settings.twoFactor ? "bg-blue-600" : "bg-slate-600"
                  }`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full transition ${settings.twoFactor ? "translate-x-6" : ""}`}></div>
                </button>
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Account Actions</h2>
            
            <div className="space-y-2">
              <button className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg font-semibold">
                Change Password
              </button>
              <button className="w-full bg-slate-700 hover:bg-slate-600 transition p-3 rounded-lg font-semibold">
                Download Data
              </button>
              <button className="w-full bg-red-600 hover:bg-red-700 transition p-3 rounded-lg font-semibold">
                Logout
              </button>
            </div>
          </div>

          {/* Save Button */}
          <button className="w-full bg-green-600 hover:bg-green-700 transition p-4 rounded-lg font-semibold text-lg">
            Save Changes
          </button>

        </div>
      </div>
      <ShaderFlow height="300px" />
    </div>
  );
}
