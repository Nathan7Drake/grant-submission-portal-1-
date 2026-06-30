import React, { useState } from 'react';
import { GRANT_TRACKS, DEMO_USERS } from '../data';
import { User, GrantTrack } from '../types';
import { Cpu, ShieldCheck, Eye, LogIn, UserPlus, Sparkles, Key, Building, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onLogin: (user: User) => void;
  onRegister: (newUser: { name: string; email: string; organization: string; role: 'applicant' | 'admin' }) => void;
}

export default function LandingPage({ onLogin, onRegister }: LandingPageProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Auth Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [role, setRole] = useState<'applicant' | 'admin'>('applicant');
  const [error, setError] = useState('');

  const handleDemoLogin = (demoUserEmail: string) => {
    const foundUser = DEMO_USERS.find(u => u.email === demoUserEmail);
    if (foundUser) {
      onLogin(foundUser);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (activeTab === 'login') {
      if (!email || !password) {
        setError('Please fill in all credentials.');
        return;
      }
      
      // Look up in DEMO_USERS or match local registrations
      const match = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (match) {
        onLogin(match);
      } else if (email.includes('@')) {
        // Dynamic mock login for new emails
        onLogin({
          id: `user-${Date.now()}`,
          email,
          name: email.split('@')[0].replace('.', ' '),
          organization: 'Independent Researcher',
          role: 'applicant',
          createdAt: new Date().toISOString()
        });
      } else {
        setError('User not found. Use a demo account or register below!');
      }
    } else {
      if (!name || !email || !organization) {
        setError('All fields are required for registration.');
        return;
      }
      onRegister({ name, email, organization, role });
    }
  };

  // Helper to map icons string to lucide components
  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-5 h-5 text-indigo-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-indigo-600" />;
      case 'Eye': return <Eye className="w-5 h-5 text-indigo-600" />;
      default: return <Sparkles className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Top Accent line */}
      <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 w-full" id="portal-accent-bar" />
      
      {/* Header */}
      <header className="border-b border-slate-200 bg-white py-4 px-6 md:px-12 sticky top-0 z-40" id="portal-header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-indigo-600 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                Cap Corporate AI
              </h1>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">SUBMISSION PORTAL</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
              2026 Funding Cycles Open
            </span>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Hand: Grant Tracks & Program Information */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-8" id="portal-info-panel">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Investments in Next-Generation <span className="text-indigo-600 bg-indigo-50/50 px-2 rounded-lg">Corporate Intelligence</span>
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              We empower industry pioneers, researchers, and early-stage ventures building highly scalable, cost-efficient, and secure AI technology. Explore our funded tracks and submit your proposal for milestone-based investment.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400">AVAILABLE FUNDING TRACKS</h3>
            
            <div className="grid gap-4">
              {GRANT_TRACKS.map((track) => (
                <div 
                  key={track.id} 
                  className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all duration-300"
                  id={`track-card-${track.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-indigo-50 rounded-lg border border-indigo-100 shrink-0">
                      {getTrackIcon(track.icon)}
                    </div>
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className="font-semibold text-slate-950 text-base">{track.title}</h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          Up to ${(track.maxFunding / 1000).toFixed(0)}k
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                        {track.description}
                      </p>
                      
                      <div className="mt-3.5 pt-3 border-t border-slate-100">
                        <p className="text-[11px] font-bold text-slate-400 font-mono tracking-wider uppercase mb-1.5">MANDATORY ELIGIBILITY</p>
                        <ul className="grid gap-1">
                          {track.requirements.map((req, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                              <span className="text-indigo-500 text-[10px] mt-0.5">■</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Hand: Auth Control Box */}
        <div className="lg:col-span-5 flex flex-col justify-start" id="portal-auth-panel">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
            {/* Tab header */}
            <div className="flex border-b border-slate-200 bg-slate-50">
              <button
                id="btn-login-tab"
                onClick={() => { setActiveTab('login'); setError(''); }}
                className={`flex-1 py-4 text-center font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'login' 
                    ? 'bg-white text-slate-900 border-b-2 border-indigo-500' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                }`}
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
              <button
                id="btn-register-tab"
                onClick={() => { setActiveTab('register'); setError(''); }}
                className={`flex-1 py-4 text-center font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'register' 
                    ? 'bg-white text-slate-900 border-b-2 border-indigo-500' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Register New User
              </button>
            </div>

            <div className="p-6 md:p-8">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                {activeTab === 'login' ? 'Access Submission Hub' : 'Create Grant Applicant Account'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {activeTab === 'login' 
                  ? 'Sign in to compose draft proposals, finalize applications, or audit ongoing administrative evaluations.' 
                  : 'Register to immediately submit funding proposals and track official review decisions.'}
              </p>

              {error && (
                <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs font-medium" id="auth-error-msg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {activeTab === 'register' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">Your Full Name</label>
                      <div className="relative">
                        <input
                          id="register-name-input"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Dr. Sarah Jenkins"
                          className="w-full pl-3 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">Organization / Institution</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <Building className="w-4 h-4" />
                        </span>
                        <input
                          id="register-org-input"
                          type="text"
                          required
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="e.g. NeoTech Innovations Inc."
                          className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">Desired Account Role</label>
                      <div className="grid grid-cols-2 gap-3">
                        <label className={`border rounded-lg p-2.5 flex items-center gap-2 cursor-pointer transition-all ${
                          role === 'applicant' 
                            ? 'border-indigo-500 bg-indigo-50/40 text-indigo-900' 
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}>
                          <input 
                            type="radio" 
                            name="role" 
                            value="applicant" 
                            checked={role === 'applicant'} 
                            onChange={() => setRole('applicant')}
                            className="text-indigo-500 focus:ring-indigo-500"
                          />
                          <span className="text-xs font-semibold">Applicant</span>
                        </label>
                        <label className={`border rounded-lg p-2.5 flex items-center gap-2 cursor-pointer transition-all ${
                          role === 'admin' 
                            ? 'border-indigo-500 bg-indigo-50/40 text-indigo-900' 
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}>
                          <input 
                            type="radio" 
                            name="role" 
                            value="admin" 
                            checked={role === 'admin'} 
                            onChange={() => setRole('admin')}
                            className="text-indigo-500 focus:ring-indigo-500"
                          />
                          <span className="text-xs font-semibold">Administrator</span>
                        </label>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1.5">
                        * Administrators can advance statuses, add reviews, and modify funding states.
                      </p>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">Work Email Address</label>
                  <input
                    id="auth-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">Security Password</label>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Key className="w-4 h-4" />
                    </span>
                    <input
                      id="auth-password-input"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={activeTab === 'login' ? '••••••••' : 'Create strong password'}
                      required={activeTab === 'login'}
                      className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <button
                  id="auth-submit-btn"
                  type="submit"
                  className="w-full mt-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-lg transition-all shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 flex items-center justify-center gap-2"
                >
                  {activeTab === 'login' ? 'Enter Submission Portal' : 'Register & Log In'}
                </button>
              </form>

              {/* Quick Demo Access (Sandbox) */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="p-1 bg-indigo-50 rounded text-indigo-600">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-xs font-bold text-slate-500 tracking-wider uppercase font-mono">SANDBOX QUICK-START DEMOS</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    id="demo-applicant-btn"
                    onClick={() => handleDemoLogin('sarah.jenkins@neotech.io')}
                    className="flex flex-col items-start p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 text-left transition-all group cursor-pointer"
                  >
                    <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-700">Dr. Sarah Jenkins</span>
                    <span className="text-[10px] text-slate-500">Applicant • NeoTech Inc.</span>
                    <span className="text-[9px] font-mono text-indigo-600 font-semibold mt-1 flex items-center gap-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5" /> Log in as Applicant
                    </span>
                  </button>

                  <button
                    id="demo-admin-btn"
                    onClick={() => handleDemoLogin('marcus.vance@capcorporate.ai')}
                    className="flex flex-col items-start p-3 rounded-lg border border-slate-200 hover:border-violet-300 hover:bg-violet-50/20 text-left transition-all group cursor-pointer"
                  >
                    <span className="text-xs font-bold text-slate-900 group-hover:text-violet-700">Marcus Vance</span>
                    <span className="text-[10px] text-slate-500">Board Admin • Cap Corp</span>
                    <span className="text-[9px] font-mono text-violet-600 font-semibold mt-1 flex items-center gap-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5" /> Log in as Admin
                    </span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-6 text-center text-xs text-slate-400 font-mono mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>© 2026 CAP CORPORATE AI INVESTMENT CORP. ALL RIGHTS RESERVED.</span>
          <span>SYSTEM SECURITY CODE: ZT-9482-AI</span>
        </div>
      </footer>
    </div>
  );
}
