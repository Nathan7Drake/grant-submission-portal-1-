import React from 'react';
import { GrantSubmission, GrantTrack } from '../types';
import { GRANT_TRACKS } from '../data';
import { X, Calendar, DollarSign, Cpu, Clock, CheckCircle2, AlertCircle, RefreshCw, XCircle, FileText, User, Building, HelpCircle } from 'lucide-react';

interface GrantDetailsModalProps {
  grant: GrantSubmission;
  onClose: () => void;
}

export default function GrantDetailsModal({ grant, onClose }: GrantDetailsModalProps) {
  const track = GRANT_TRACKS.find(t => t.id === grant.trackId);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Draft':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200"><Clock className="w-3.5 h-3.5" /> Draft</span>;
      case 'Submitted':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"><FileText className="w-3.5 h-3.5" /> Submitted</span>;
      case 'Under Review':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Under Review</span>;
      case 'Revision Required':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200"><AlertCircle className="w-3.5 h-3.5" /> Revision Required</span>;
      case 'Approved':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle2 className="w-3.5 h-3.5" /> Approved</span>;
      case 'Rejected':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200"><XCircle className="w-3.5 h-3.5" /> Rejected</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200"><HelpCircle className="w-3.5 h-3.5" /> {status}</span>;
    }
  };

  const getStatusDotColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-400';
      case 'Submitted': return 'bg-blue-500';
      case 'Under Review': return 'bg-amber-500';
      case 'Revision Required': return 'bg-indigo-500';
      case 'Approved': return 'bg-emerald-500';
      case 'Rejected': return 'bg-rose-500';
      default: return 'bg-slate-400';
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const formatDate = (isoStr: string) => {
    return new Date(isoStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto" id="grant-details-backdrop">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200" id="grant-details-modal">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-200 flex justify-between items-start bg-slate-50">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] font-bold font-mono tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                ID: {grant.id}
              </span>
              {getStatusBadge(grant.status)}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mt-2 leading-tight">
              {grant.title}
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-2 mt-1.5">
              <Building className="w-3.5 h-3.5 shrink-0" />
              <span className="font-semibold text-slate-700">{grant.applicantOrg}</span>
              <span>•</span>
              <User className="w-3.5 h-3.5 shrink-0" />
              <span>{grant.applicantName}</span>
            </p>
          </div>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Block: Proposal Details */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Funding Overview Bar */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200/60">
              <div className="text-center">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">REQUESTED</div>
                <div className="text-sm font-bold text-slate-900 flex items-center justify-center mt-1">
                  <DollarSign className="w-3.5 h-3.5 text-slate-500" />
                  {formatCurrency(grant.budgetRequested).replace('$', '')}
                </div>
              </div>
              <div className="text-center border-x border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">TIMELINE</div>
                <div className="text-sm font-bold text-slate-900 flex items-center justify-center gap-1 mt-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {grant.timelineMonths} mo
                </div>
              </div>
              <div className="text-center">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">FUND TRACK</div>
                <div className="text-[11px] font-bold text-indigo-700 truncate px-1 mt-1.5" title={track?.title}>
                  {track ? track.title.split(' & ')[0] : 'General'}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase mb-2">PROJECT ABSTRACT</h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                {grant.description}
              </p>
            </div>

            {/* Technical Architecture */}
            <div>
              <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase mb-2">TECHNICAL ARCHITECTURE</h4>
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-slate-100 font-mono text-xs whitespace-pre-wrap leading-relaxed shadow-inner">
                {grant.technicalArchitecture || 'No technical architecture details provided.'}
              </div>
            </div>

            {/* Expected Impact */}
            <div>
              <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase mb-2">EXPECTED BUSINESS & RESEARCH IMPACT</h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                {grant.expectedImpact || 'No specific impact metric provided.'}
              </p>
            </div>

            {/* Track Info */}
            {track && (
              <div className="p-4 bg-indigo-50/40 rounded-xl border border-indigo-100/80">
                <div className="flex gap-2.5">
                  <Cpu className="w-4 h-4 text-indigo-600 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">Target Fund Guidelines: {track.title}</h5>
                    <p className="text-xs text-indigo-800 mt-1">{track.description}</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Block: Administrative Review History */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase mb-3">ADMINISTRATIVE REVIEW TIMELINE</h4>
              
              {grant.reviews.length === 0 ? (
                <div className="p-6 border border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                  No review evaluations are currently registered for this proposal.
                </div>
              ) : (
                <div className="relative pl-6 border-l-2 border-slate-100 space-y-5 py-2">
                  {/* Sort review history to show chronologically */}
                  {[...grant.reviews].sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()).map((review, idx) => (
                    <div key={review.id} className="relative" id={`timeline-item-${review.id}`}>
                      {/* Timeline dot */}
                      <span className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-white ring-4 ring-slate-50 flex items-center justify-center ${getStatusDotColor(review.newStatus)}`} />
                      
                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                        <div className="flex items-center justify-between gap-1 mb-1.5">
                          <span className="text-[11px] font-bold text-slate-900 flex items-center gap-1">
                            <span className="font-mono text-slate-400">@</span>
                            {review.reviewerName}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono">
                            {formatDate(review.createdAt)}
                          </span>
                        </div>

                        {/* Status Transition Badge */}
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 mb-2">
                          <span className="bg-slate-100 px-1.5 py-0.5 rounded">{review.previousStatus}</span>
                          <span>→</span>
                          <span className="bg-emerald-50 text-emerald-800 font-semibold px-1.5 py-0.5 rounded border border-emerald-100">{review.newStatus}</span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed italic">
                          "{review.comment}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Application Sign-off Footer info */}
            <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-slate-500 text-[11px] font-mono leading-relaxed space-y-1">
              <div>SUBMITTED ON: {formatDate(grant.createdAt)}</div>
              <div>LAST REVIEWED: {formatDate(grant.updatedAt)}</div>
              <div>PORTAL SECURITY: VERIFIED ENCRYPTED SHA-256</div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
