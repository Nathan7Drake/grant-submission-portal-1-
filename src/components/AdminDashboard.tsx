import React, { useState } from 'react';
import { User, GrantSubmission, GrantStatus } from '../types';
import { GRANT_TRACKS } from '../data';
import { LogOut, RefreshCw, FileText, CheckCircle2, AlertCircle, XCircle, Search, Filter, MessageSquare, History, Calendar, ShieldAlert, ChevronRight, ArrowRight, CornerDownRight } from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  submissions: GrantSubmission[];
  onLogout: () => void;
  onUpdateStatus: (grantId: string, newStatus: GrantStatus, comment: string) => void;
  onSelectGrant: (grant: GrantSubmission) => void;
}

export default function AdminDashboard({ user, submissions, onLogout, onUpdateStatus, onSelectGrant }: AdminDashboardProps) {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [trackFilter, setTrackFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Reviewer form state
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<GrantStatus>('Under Review');
  const [reviewComment, setReviewComment] = useState('');
  const [updateError, setUpdateError] = useState('');
  const [updateSuccess, setUpdateSuccess] = useState('');

  const selectedGrantForReview = submissions.find(s => s.id === selectedReviewId);

  // Filter Submissions
  const filteredSubmissions = submissions.filter(s => {
    // Exclude drafts from administrator general queue (admins only review submitted/active grants)
    if (s.status === 'Draft') return false;

    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    const matchesTrack = trackFilter === 'ALL' || s.trackId === trackFilter;
    const matchesSearch = 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.applicantOrg.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesTrack && matchesSearch;
  });

  // Master Stats for Admin Bar
  const totalInQueue = submissions.filter(s => s.status !== 'Draft').length;
  const pendingCount = submissions.filter(s => s.status === 'Submitted').length;
  const underReviewCount = submissions.filter(s => s.status === 'Under Review').length;
  const approvedCount = submissions.filter(s => s.status === 'Approved').length;
  const totalDisbursed = submissions
    .filter(s => s.status === 'Approved')
    .reduce((sum, s) => sum + s.budgetRequested, 0);

  // Compile ALL reviews globally to create a comprehensive "System Audit Log / History Log"
  const globalAuditLogs = submissions
    .flatMap(s => s.reviews.map(r => ({
      ...r,
      grantId: s.id,
      grantTitle: s.title,
      applicantOrg: s.applicantOrg
    })))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUpdateError('');
    setUpdateSuccess('');

    if (!selectedReviewId) return;
    if (!reviewComment.trim()) {
      setUpdateError('An administrative audit comment is required to record a state transition.');
      return;
    }

    onUpdateStatus(selectedReviewId, newStatus, reviewComment);
    setUpdateSuccess('Application status updated successfully. System log appended.');
    setReviewComment('');
    
    setTimeout(() => {
      setSelectedReviewId(null);
      setUpdateSuccess('');
    }, 1500);
  };

  const getStatusBadgeClasses = (status: GrantStatus) => {
    switch (status) {
      case 'Draft': return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Submitted': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Under Review': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Revision Required': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Approved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Rejected': return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  const formatDate = (isoStr: string) => {
    return new Date(isoStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="admin-workspace">
      {/* Workspace Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40 shadow-sm" id="admin-header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-900 rounded-xl flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6 text-indigo-200 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">Cap Corporate AI</h1>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">BOARD ADMINISTRATOR DASHBOARD</p>
            </div>
          </div>

          {/* Admin profile & signout */}
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-slate-900">{user.name}</div>
              <div className="text-xs text-indigo-600 font-bold font-mono">SENIOR PORTFOLIO REVIEWER</div>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" />
            <button
              id="admin-logout-btn"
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
        
        {/* Statistics Dashboard widgets */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="admin-stats-widgets">
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase">ACTIVE EVALUATION QUEUE</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-slate-900">{totalInQueue}</span>
              <span className="text-xs text-slate-400 font-mono">Applications</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase">NEW UNASSIGNED</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-blue-600">{pendingCount}</span>
              <span className="text-xs text-slate-400 font-mono">Awaiting Review</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase">UNDER ACTIVE AUDIT</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-amber-500">{underReviewCount}</span>
              <span className="text-xs text-slate-400 font-mono">Deep Review</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase font-mono text-emerald-600">TOTAL DISBURSED</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-extrabold text-emerald-700">${(totalDisbursed / 1000).toFixed(0)}k</span>
              <span className="text-xs text-slate-400 font-mono">Approved Funds</span>
            </div>
          </div>
        </section>

        {/* Filters and Submissions grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Block: Search, Filter & Submission List */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Filter Bar Controls */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-3.5" id="admin-filter-bar">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    id="admin-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, applicant, or company..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex gap-2">
                  <div className="relative flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      id="status-filter-select"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-slate-50 text-slate-700 px-2 py-1 text-xs focus:outline-none"
                    >
                      <option value="ALL">All Statuses</option>
                      <option value="Submitted">Submitted (New)</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Revision Required">Revision Required</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  <select
                    id="track-filter-select"
                    value={trackFilter}
                    onChange={(e) => setTrackFilter(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-slate-50 text-slate-700 px-2 py-1 text-xs focus:outline-none"
                  >
                    <option value="ALL">All Tracks</option>
                    {GRANT_TRACKS.map(t => (
                      <option key={t.id} value={t.id}>{t.title.split(' & ')[0]}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submissions List Queue */}
            <div className="space-y-3" id="admin-submissions-queue">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase font-mono">PROPOSALS UNDER CONSIDERATION ({filteredSubmissions.length})</h3>
              </div>

              {filteredSubmissions.length === 0 ? (
                <div className="p-12 text-center bg-white border border-slate-200 rounded-xl text-slate-400 text-xs">
                  No submissions matching active criteria were found.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSubmissions.map((grant) => {
                    const track = GRANT_TRACKS.find(t => t.id === grant.trackId);
                    return (
                      <div 
                        key={grant.id}
                        id={`admin-proposal-${grant.id}`}
                        className={`bg-white p-5 rounded-xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                          selectedReviewId === grant.id 
                            ? 'border-indigo-500 ring-1 ring-indigo-500 shadow-md bg-indigo-50/5' 
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                              {grant.id}
                            </span>
                            <span className="text-xs font-semibold text-slate-500 font-mono">
                              {grant.applicantOrg}
                            </span>
                          </div>
                          
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug truncate" title={grant.title}>
                            {grant.title}
                          </h4>
                          
                          <div className="flex items-center gap-2.5 text-xs text-slate-400">
                            <span>By: {grant.applicantName}</span>
                            <span>•</span>
                            <span className="font-mono text-indigo-700 font-semibold">${grant.budgetRequested.toLocaleString()}</span>
                            <span>•</span>
                            <span>{grant.timelineMonths} mos</span>
                          </div>
                        </div>

                        {/* Status badges & interactive triggers */}
                        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeClasses(grant.status)}`}>
                            {grant.status}
                          </span>
                          
                          <div className="flex gap-2">
                            <button
                              id={`view-details-${grant.id}`}
                              onClick={() => onSelectGrant(grant)}
                              className="px-2.5 py-1 text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded transition-all"
                            >
                              Details
                            </button>
                            <button
                              id={`evaluate-btn-${grant.id}`}
                              onClick={() => {
                                setSelectedReviewId(grant.id);
                                setNewStatus(grant.status === 'Submitted' ? 'Under Review' : grant.status);
                              }}
                              className="px-2.5 py-1 text-[11px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded transition-all shadow shadow-indigo-600/5"
                            >
                              Evaluate
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Global Audit History Logs Section */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4" id="admin-audit-logs-section">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <History className="w-4 h-4 text-slate-500" />
                <h3 className="text-sm font-bold text-slate-800 tracking-wider">SYSTEM-WIDE ADMINISTRATIVE CHANGE LOGS</h3>
              </div>

              {globalAuditLogs.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-xs">
                  No status transition events logged in this session yet.
                </div>
              ) : (
                <div className="max-h-[300px] overflow-y-auto space-y-3 pr-2">
                  {globalAuditLogs.map((log) => (
                    <div key={log.id} className="text-xs border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-center gap-2 text-[10px] text-slate-400 font-mono">
                        <span>ACTION BY: <span className="font-bold text-slate-700">{log.reviewerName}</span></span>
                        <span>{formatDate(log.createdAt)}</span>
                      </div>
                      
                      <div className="mt-1 flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-slate-900 hover:underline cursor-pointer" onClick={() => {
                          const matchingGrant = submissions.find(s => s.id === log.grantId);
                          if (matchingGrant) onSelectGrant(matchingGrant);
                        }}>
                          [{log.grantId}] {log.grantTitle}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500 italic">{log.applicantOrg}</span>
                      </div>

                      <div className="mt-1.5 flex items-start gap-1.5 bg-slate-50 p-2 rounded border border-slate-100">
                        <CornerDownRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-mono mb-1">
                            <span className="bg-slate-100 px-1 py-0.2 rounded text-slate-500">{log.previousStatus}</span>
                            <ArrowRight className="w-3 h-3 text-slate-400" />
                            <span className="bg-emerald-50 text-emerald-800 font-bold px-1 py-0.2 rounded border border-emerald-100">{log.newStatus}</span>
                          </div>
                          <p className="text-slate-600 text-xs font-sans leading-relaxed">
                            "{log.comment}"
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Block: Active Reviewer Workbench Card */}
          <div className="lg:col-span-4" id="admin-reviewer-workbench">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-lg sticky top-24">
              <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase font-mono mb-4">REVIEWER ACTION WORKBENCH</h3>
              
              {!selectedGrantForReview ? (
                <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-xs space-y-3">
                  <div className="mx-auto w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <p>Select "Evaluate" on any proposal in the queue to write a status update or log an administrative review commentary.</p>
                </div>
              ) : (
                <form onSubmit={handleStatusSubmit} className="space-y-5" id="evaluation-composer-form">
                  <div className="border-b border-slate-100 pb-3">
                    <div className="text-[10px] font-bold font-mono text-indigo-600 uppercase tracking-widest">ACTIVELY EVALUATING</div>
                    <h4 className="font-bold text-slate-950 text-sm mt-1 line-clamp-2 leading-tight">
                      {selectedGrantForReview.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">Applicant: {selectedGrantForReview.applicantName} ({selectedGrantForReview.applicantOrg})</p>
                  </div>

                  {updateError && (
                    <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg text-rose-700 text-xs font-medium" id="evaluation-error">
                      {updateError}
                    </div>
                  )}

                  {updateSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-700 text-xs font-medium" id="evaluation-success">
                      {updateSuccess}
                    </div>
                  )}

                  {/* Transition Select */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">Update Portfolio Status</label>
                    <select
                      id="action-status-select"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as GrantStatus)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:bg-white focus:border-indigo-500 focus:outline-none transition-all font-semibold"
                    >
                      <option value="Under Review">Under Review</option>
                      <option value="Revision Required">Revision Required</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  {/* Evaluation Commentary */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-1.5">Reviewer Audit Comments</label>
                    <textarea
                      id="action-comment-input"
                      rows={5}
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Write administrative review, required revisions, or funding rationale. This will be visible to the applicant on their status dashboard."
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Submit actions */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      id="cancel-evaluation-btn"
                      type="button"
                      onClick={() => setSelectedReviewId(null)}
                      className="py-2 text-center text-xs font-bold border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-600 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      id="save-evaluation-btn"
                      type="submit"
                      className="py-2 text-center text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all shadow shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20"
                    >
                      Commit Decision
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
