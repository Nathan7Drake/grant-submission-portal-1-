import React, { useState } from 'react';
import { User, GrantSubmission, GrantTrack, GrantStatus } from '../types';
import { GRANT_TRACKS } from '../data';
import { PlusCircle, FileText, CheckCircle2, AlertCircle, RefreshCw, LogOut, Briefcase, Plus, Coins, BarChart3, Clock, Cpu, ChevronRight, HelpCircle } from 'lucide-react';

interface ApplicantDashboardProps {
  user: User;
  submissions: GrantSubmission[];
  onLogout: () => void;
  onSubmitGrant: (grantData: Partial<GrantSubmission>, isDraft: boolean) => void;
  onSelectGrant: (grant: GrantSubmission) => void;
}

export default function ApplicantDashboard({ user, submissions, onLogout, onSubmitGrant, onSelectGrant }: ApplicantDashboardProps) {
  const [activeTab, setActiveTab] = useState<'submissions' | 'submit-form'>('submissions');
  const mySubmissions = submissions.filter(s => s.applicantId === user.id);

  // Form State
  const [trackId, setTrackId] = useState(GRANT_TRACKS[0].id);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budgetRequested, setBudgetRequested] = useState<number>(50000);
  const [timelineMonths, setTimelineMonths] = useState<number>(6);
  const [expectedImpact, setExpectedImpact] = useState('');
  const [technicalArchitecture, setTechnicalArchitecture] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const selectedTrack = GRANT_TRACKS.find(t => t.id === trackId) || GRANT_TRACKS[0];

  // Stats calculation
  const totalSubmissions = mySubmissions.length;
  const approvedCount = mySubmissions.filter(s => s.status === 'Approved').length;
  const pendingCount = mySubmissions.filter(s => ['Submitted', 'Under Review', 'Revision Required'].includes(s.status)).length;
  const totalFundingRequested = mySubmissions.reduce((sum, s) => sum + s.budgetRequested, 0);

  const handleFormSubmit = (e: React.FormEvent, isDraft: boolean) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!title || !description || !expectedImpact) {
      setFormError('Please fill in all general details (Title, Description, and Expected Impact).');
      return;
    }

    if (budgetRequested > selectedTrack.maxFunding) {
      setFormError(`Requested budget exceeds the maximum funding limit of $${selectedTrack.maxFunding.toLocaleString()} for this track.`);
      return;
    }

    if (budgetRequested <= 0) {
      setFormError('Budget must be greater than zero.');
      return;
    }

    const grantData: Partial<GrantSubmission> = {
      title,
      trackId,
      description,
      budgetRequested,
      timelineMonths,
      expectedImpact,
      technicalArchitecture,
    };

    onSubmitGrant(grantData, isDraft);
    setFormSuccess(isDraft ? 'Draft saved successfully!' : 'Grant proposal submitted successfully! Track status on your dashboard.');
    
    // Reset Form
    setTitle('');
    setDescription('');
    setBudgetRequested(50000);
    setTimelineMonths(6);
    setExpectedImpact('');
    setTechnicalArchitecture('');

    // Switch view
    setTimeout(() => {
      setActiveTab('submissions');
      setFormSuccess('');
    }, 1500);
  };

  const getStatusIcon = (status: GrantStatus) => {
    switch (status) {
      case 'Draft': return <Clock className="w-4 h-4 text-slate-500" />;
      case 'Submitted': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'Under Review': return <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />;
      case 'Revision Required': return <AlertCircle className="w-4 h-4 text-indigo-500" />;
      case 'Approved': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'Rejected': return <AlertCircle className="w-4 h-4 text-rose-500" />;
      default: return <HelpCircle className="w-4 h-4 text-slate-500" />;
    }
  };

  const getStatusColorClasses = (status: GrantStatus) => {
    switch (status) {
      case 'Draft': return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Submitted': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Under Review': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Revision Required': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Approved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Rejected': return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  const getStepperStep = (status: GrantStatus) => {
    // Returns current progress percentage and labeled steps
    switch (status) {
      case 'Draft': return { percent: 10, label: 'Composing Draft' };
      case 'Submitted': return { percent: 35, label: 'Form Received' };
      case 'Under Review': return { percent: 65, label: 'Board Reviewing' };
      case 'Revision Required': return { percent: 50, label: 'Revision Requested' };
      case 'Approved': return { percent: 100, label: 'Funding Approved' };
      case 'Rejected': return { percent: 100, label: 'Proposal Declined' };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="applicant-workspace">
      {/* Workspace Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40 shadow-sm" id="applicant-header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">Cap Corporate AI</h1>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">APPLICANT HUB</p>
            </div>
          </div>

          {/* User profile & controls */}
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-slate-900">{user.name}</div>
              <div className="text-xs text-slate-500 font-medium">{user.organization}</div>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" />
            <button
              id="applicant-logout-btn"
              onClick={onLogout}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-lg transition-all flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Panel Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:py-10 space-y-8">
        
        {/* Statistics Widgets */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="applicant-stats-widgets">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase">MY APPLICATIONS</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-0.5">{totalSubmissions}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase">UNDER REVIEW</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-0.5">{pendingCount}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase font-mono text-emerald-600">APPROVED GRANTS</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-0.5">{approvedCount}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase font-mono text-indigo-600">FUNDING REQUESTED</p>
              <h3 className="text-xl font-bold text-indigo-700 mt-0.5">${totalFundingRequested.toLocaleString()}</h3>
            </div>
          </div>
        </section>

        {/* Action Tabs Menu */}
        <div className="flex border-b border-slate-200 gap-4" id="applicant-tab-nav">
          <button
            id="tab-my-submissions"
            onClick={() => setActiveTab('submissions')}
            className={`pb-3.5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'submissions' 
                ? 'border-indigo-600 text-slate-900' 
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            My Proposals & Tracks
          </button>
          <button
            id="tab-new-proposal"
            onClick={() => setActiveTab('submit-form')}
            className={`pb-3.5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'submit-form' 
                ? 'border-indigo-600 text-slate-900' 
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            Submit New Proposal
          </button>
        </div>

        {/* View Switches */}
        <div className="min-h-[400px]">
          
          {/* Submissions List */}
          {activeTab === 'submissions' && (
            <div className="space-y-4" id="applicant-proposals-list">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Your Submitted Portfolios</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Click any application card below to audit reviewer summaries and change history.</p>
                </div>
                <button
                  id="quick-new-proposal-btn"
                  onClick={() => setActiveTab('submit-form')}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-md shadow-slate-900/10"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Compose Proposal
                </button>
              </div>

              {mySubmissions.length === 0 ? (
                <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-white space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">No proposals created yet</h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">Click "Submit New Proposal" above to formulate, draft, or instantly finalize your corporate AI grant request.</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mySubmissions.map((grant) => {
                    const track = GRANT_TRACKS.find(t => t.id === grant.trackId);
                    const stepper = getStepperStep(grant.status);
                    
                    return (
                      <div
                        key={grant.id}
                        id={`submission-card-${grant.id}`}
                        onClick={() => onSelectGrant(grant)}
                        className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group relative"
                      >
                        <div>
                          {/* Upper Card Header */}
                          <div className="flex justify-between items-start gap-2 mb-3">
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-slate-400 tracking-wider">
                              ID: {grant.id}
                            </span>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColorClasses(grant.status)}`}>
                              {getStatusIcon(grant.status)}
                              {grant.status}
                            </span>
                          </div>

                          <h4 className="font-bold text-slate-900 text-base leading-snug group-hover:text-indigo-600 transition-all">
                            {grant.title}
                          </h4>
                          
                          <p className="text-xs text-slate-400 mt-1.5 font-mono">
                            Track: {track ? track.title : 'General'}
                          </p>

                          <p className="mt-3 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {grant.description}
                          </p>
                        </div>

                        {/* Status Stepper Indicator (Visual Dashboard tracking) */}
                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1.5">
                            <span className="font-bold text-slate-500 uppercase tracking-wider">STATION MONITOR</span>
                            <span className="font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">{stepper?.label}</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                grant.status === 'Approved' ? 'bg-emerald-500' : 
                                grant.status === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'
                              }`}
                              style={{ width: `${stepper?.percent}%` }}
                            />
                          </div>
                          
                          {/* Bottom Stats row */}
                          <div className="flex justify-between items-center mt-4">
                            <div className="flex gap-4">
                              <div>
                                <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider">REQUESTED</span>
                                <span className="text-xs font-bold text-slate-800">${grant.budgetRequested.toLocaleString()}</span>
                              </div>
                              <div>
                                <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider">TIMELINE</span>
                                <span className="text-xs font-bold text-slate-800">{grant.timelineMonths} mos</span>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-indigo-600 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all">
                              Review Audit <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>

                        {/* Revision Required Alert Badge */}
                        {grant.status === 'Revision Required' && (
                          <div className="absolute top-2 right-2 flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* New Proposal Composer Form */}
          {activeTab === 'submit-form' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 max-w-3xl mx-auto shadow-xl" id="applicant-composer-container">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Compose Grant Proposal</h3>
                <p className="text-xs text-slate-500 mt-0.5">Prepare details for corporate AI funding. Submit directly for review or save a temporary local draft.</p>
              </div>

              {formError && (
                <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-medium" id="composer-error">
                  {formError}
                </div>
              )}

              {formSuccess && (
                <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-xs font-medium" id="composer-success">
                  {formSuccess}
                </div>
              )}

              <form className="mt-6 space-y-6">
                
                {/* Track Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">1. Select AI Focus Track</label>
                  <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
                    {GRANT_TRACKS.map((track) => (
                      <label 
                        key={track.id} 
                        className={`border rounded-xl p-3.5 flex flex-col justify-between cursor-pointer transition-all text-left ${
                          trackId === track.id 
                            ? 'border-indigo-500 bg-indigo-50/20 shadow-sm ring-1 ring-indigo-500' 
                            : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="track"
                          value={track.id}
                          checked={trackId === track.id}
                          onChange={() => {
                            setTrackId(track.id);
                            // Adjust default budget if it exceeds max
                            if (budgetRequested > track.maxFunding) {
                              setBudgetRequested(track.maxFunding);
                            }
                          }}
                          className="sr-only"
                        />
                        <div>
                          <div className="font-semibold text-xs text-slate-900">{track.title.split(' & ')[0]}</div>
                          <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{track.description}</p>
                        </div>
                        <div className="mt-3 pt-2 border-t border-slate-200/50 flex justify-between items-center text-[9px] font-mono font-bold">
                          <span className="text-slate-400">MAX FUNDING:</span>
                          <span className="text-indigo-700 bg-indigo-100/50 px-1.5 py-0.5 rounded">${(track.maxFunding/1000).toFixed(0)}k</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">2. Proposal Title</label>
                  <input
                    id="proposal-title-input"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Distributed LLM Caching Matrix for Autonomous Logistics"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Abstract */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">3. Project Abstract & Description</label>
                  <textarea
                    id="proposal-desc-input"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the primary problem space, your research methodologies, and the corporate applications."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Financials & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">
                      4. Budget Requested (USD)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 font-mono text-sm">
                        $
                      </span>
                      <input
                        id="proposal-budget-input"
                        type="number"
                        required
                        value={budgetRequested}
                        onChange={(e) => setBudgetRequested(Number(e.target.value))}
                        className="w-full pl-7 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all font-mono"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Limit: ${selectedTrack.maxFunding.toLocaleString()} for this track.
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">5. Project Timeline (Months)</label>
                    <select
                      id="proposal-timeline-select"
                      value={timelineMonths}
                      onChange={(e) => setTimelineMonths(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                    >
                      <option value={3}>3 Months</option>
                      <option value={6}>6 Months</option>
                      <option value={9}>9 Months</option>
                      <option value={12}>12 Months</option>
                      <option value={18}>18 Months</option>
                    </select>
                  </div>
                </div>

                {/* Technical Architecture */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">6. Technical Architecture Specs (Code blocks or steps)</label>
                  <textarea
                    id="proposal-tech-input"
                    rows={4}
                    value={technicalArchitecture}
                    onChange={(e) => setTechnicalArchitecture(e.target.value)}
                    placeholder="Provide sequence layouts, model parameters, fine-tuning structures, or framework components."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all font-mono text-xs"
                  />
                </div>

                {/* Expected Business Impact */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">7. Expected Business Impact Metrics</label>
                  <input
                    id="proposal-impact-input"
                    type="text"
                    required
                    value={expectedImpact}
                    onChange={(e) => setExpectedImpact(e.target.value)}
                    placeholder="e.g. Reduces server operating costs by 30% and improves vision model precision by 4.5%."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Submit Controls */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    id="save-draft-btn"
                    type="button"
                    onClick={(e) => handleFormSubmit(e, true)}
                    className="py-2.5 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-all"
                  >
                    Save Temporary Draft
                  </button>
                  <button
                    id="submit-proposal-btn"
                    type="button"
                    onClick={(e) => handleFormSubmit(e, false)}
                    className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition-all shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Submit Application
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
