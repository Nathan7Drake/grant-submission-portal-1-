/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, GrantSubmission, GrantStatus, ReviewHistoryEntry } from './types';
import { INITIAL_SUBMISSIONS, DEMO_USERS } from './data';
import LandingPage from './components/LandingPage';
import ApplicantDashboard from './components/ApplicantDashboard';
import AdminDashboard from './components/AdminDashboard';
import GrantDetailsModal from './components/GrantDetailsModal';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Users, ArrowLeftRight, CheckCircle } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [submissions, setSubmissions] = useState<GrantSubmission[]>([]);
  const [selectedGrant, setSelectedGrant] = useState<GrantSubmission | null>(null);
  const [showSandboxBanner, setShowSandboxBanner] = useState(true);

  // Fetch all submissions from backend
  const fetchSubmissions = async () => {
    try {
      const res = await fetch("/api/submissions");
      if (res.ok) {
        const data = await res.json();
        setSubmissions(data);

        // Keep active modal detailed grant in sync if it is open
        if (selectedGrant) {
          const updatedMatch = data.find((s: GrantSubmission) => s.id === selectedGrant.id);
          if (updatedMatch) {
            setSelectedGrant(updatedMatch);
          }
        }
      }
    } catch (e) {
      console.error("Error fetching submissions from backend:", e);
    }
  };

  // Initialize and load persistent local storage states and backend data
  useEffect(() => {
    const savedUser = localStorage.getItem("grant_portal_user");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Error parsing stored user:", e);
      }
    }
    fetchSubmissions();
  }, []);

  const handleLogin = async (user: User) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: user.name,
          organization: user.organization,
          role: user.role,
          action: "login"
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        localStorage.setItem("grant_portal_user", JSON.stringify(data.user));
        fetchSubmissions();
      }
    } catch (e) {
      console.error("Error logging in:", e);
      // Fallback
      setCurrentUser(user);
      localStorage.setItem("grant_portal_user", JSON.stringify(user));
    }
  };

  const handleRegister = async (newUser: { name: string; email: string; organization: string; role: "applicant" | "admin" }) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: newUser.email,
          name: newUser.name,
          organization: newUser.organization,
          role: newUser.role,
          action: "register"
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        localStorage.setItem("grant_portal_user", JSON.stringify(data.user));
        fetchSubmissions();
      }
    } catch (e) {
      console.error("Error registering:", e);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("grant_portal_user");
  };

  const handleSubmitGrant = async (grantData: Partial<GrantSubmission>, isDraft: boolean) => {
    if (!currentUser) return;

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...grantData,
          applicantId: currentUser.id,
          applicantName: currentUser.name,
          applicantOrg: currentUser.organization,
          isDraft
        })
      });
      if (res.ok) {
        await fetchSubmissions();
      }
    } catch (e) {
      console.error("Error submitting grant:", e);
    }
  };

  const handleUpdateStatus = async (grantId: string, newStatus: GrantStatus, comment: string) => {
    if (!currentUser) return;

    try {
      const res = await fetch(`/api/submissions/${grantId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          comment,
          reviewerId: currentUser.id,
          reviewerName: currentUser.name
        })
      });
      if (res.ok) {
        await fetchSubmissions();
      }
    } catch (e) {
      console.error("Error updating status:", e);
    }
  };

  // Quick switch role sandbox feature (makes evaluation of status and review history testing incredibly easy)
  const handleSandboxSwitch = () => {
    if (!currentUser) return;

    // Switch to alternative demo account role
    if (currentUser.role === "applicant") {
      const adminMatch = DEMO_USERS.find((u) => u.role === "admin") || DEMO_USERS[2];
      handleLogin(adminMatch);
    } else {
      const applicantMatch = DEMO_USERS.find((u) => u.role === "applicant") || DEMO_USERS[0];
      handleLogin(applicantMatch);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 selection:bg-emerald-500 selection:text-white" id="main-app-container">
      <AnimatePresence mode="wait">
        {!currentUser ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            id="motion-landing-container"
          >
            <LandingPage onLogin={handleLogin} onRegister={handleRegister} />
          </motion.div>
        ) : currentUser.role === 'applicant' ? (
          <motion.div
            key="applicant-workspace"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            id="motion-applicant-container"
          >
            <ApplicantDashboard
              user={currentUser}
              submissions={submissions}
              onLogout={handleLogout}
              onSubmitGrant={handleSubmitGrant}
              onSelectGrant={setSelectedGrant}
            />
          </motion.div>
        ) : (
          <motion.div
            key="admin-workspace"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            id="motion-admin-container"
          >
            <AdminDashboard
              user={currentUser}
              submissions={submissions}
              onLogout={handleLogout}
              onUpdateStatus={handleUpdateStatus}
              onSelectGrant={setSelectedGrant}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grant Details Overlay Modal */}
      {selectedGrant && (
        <GrantDetailsModal
          grant={selectedGrant}
          onClose={() => setSelectedGrant(null)}
        />
      )}

      {/* Persistent sandbox role-switching helper (Interactive workspace tester) */}
      {currentUser && showSandboxBanner && (
        <div 
          className="fixed bottom-4 right-4 z-50 bg-slate-900 text-slate-100 p-4 rounded-2xl shadow-2xl border border-slate-800 flex flex-col gap-2.5 max-w-sm"
          id="sandbox-persistent-toast"
        >
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 font-mono tracking-wider">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              SANDBOX CONTROL PANEL
            </span>
            <button 
              id="close-sandbox-btn"
              onClick={() => setShowSandboxBanner(false)}
              className="text-slate-500 hover:text-slate-300 text-[10px] uppercase font-mono font-bold"
            >
              Hide
            </button>
          </div>
          <p className="text-[11px] text-slate-400 leading-normal">
            You are logged in as <strong className="text-white">{currentUser.name}</strong> ({currentUser.role}). Use the button below to instantly switch roles to test submissions and administrative review compliance timelines!
          </p>
          <button
            id="sandbox-switch-role-btn"
            onClick={handleSandboxSwitch}
            className="w-full py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Switch to {currentUser.role === 'applicant' ? 'Board Reviewer' : 'Grant Applicant'}
          </button>
        </div>
      )}
    </div>
  );
}
