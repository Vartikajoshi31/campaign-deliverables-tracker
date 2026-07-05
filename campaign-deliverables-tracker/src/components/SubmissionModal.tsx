import { X, CheckCircle, Edit3, Image, ExternalLink, MessageSquare } from 'lucide-react';
import type { Creator, Deliverable, DeliverableStatus } from '../types';
import { formatDeliverableType, formatDate } from '../mockData';
import { useState } from 'react';

interface SubmissionModalProps {
  deliverable: Deliverable;
  creator: Creator;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (status: DeliverableStatus, feedback?: string) => void;
}

function FeedbackForm({
  onSubmit,
  onCancel,
}: {
  onSubmit: (feedback: string) => void;
  onCancel: () => void;
}) {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    if (feedback.trim()) {
      onSubmit(feedback.trim());
    }
  };

  return (
    <div className="mt-6 p-4 bg-surface-elevated rounded-xl border border-border animate-slide-down">
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare className="w-4 h-4 text-accent" />
        <h4 className="text-text-primary font-medium">Request Revisions</h4>
      </div>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback for the creator..."
        className="w-full h-24 bg-background border border-border rounded-lg p-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 resize-none transition-all"
      />
      <div className="flex items-center justify-end gap-3 mt-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={!feedback.trim()}
          className="px-4 py-2 bg-status-revision hover:bg-amber-600 text-white font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send Request
        </button>
      </div>
    </div>
  );
}

export function SubmissionModal({
  deliverable,
  creator,
  isOpen,
  onClose,
  onStatusChange,
}: SubmissionModalProps) {
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [approved, setApproved] = useState(false);

  const handleApprove = () => {
    setIsApproving(true);
    setTimeout(() => {
      onStatusChange('approved');
      setApproved(true);
      setTimeout(() => {
        onClose();
      }, 800);
    }, 500);
  };

  const handleRequestRevision = (feedback: string) => {
    onStatusChange('revision', feedback);
    setShowFeedbackForm(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      <div className="relative bg-surface border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-scale-in shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-text-primary font-semibold text-lg">Submission Review</h2>
            <p className="text-text-muted text-sm">
              {creator.name} - {formatDeliverableType(deliverable.type)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-elevated text-text-muted hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="aspect-video bg-surface-elevated rounded-xl border border-border overflow-hidden mb-6">
            {deliverable.submissionPreview ? (
              <div className="relative w-full h-full">
                <img
                  src={deliverable.submissionPreview}
                  alt="Submission preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 hover:opacity-100 transition-opacity">
                  <a
                    href={deliverable.submissionPreview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-surface rounded-lg text-text-primary"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View full
                  </a>
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-text-muted">
                <Image className="w-12 h-12" />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-surface-elevated rounded-xl">
              <p className="text-text-muted text-sm mb-1">Submitted</p>
              <p className="text-text-primary font-medium">
                {deliverable.submittedAt
                  ? new Date(deliverable.submittedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : 'Not submitted'}
              </p>
            </div>
            <div className="p-4 bg-surface-elevated rounded-xl">
              <p className="text-text-muted text-sm mb-1">Due Date</p>
              <p className="text-text-primary font-medium">{formatDate(deliverable.dueDate)}</p>
            </div>
          </div>

          {deliverable.submissionNotes && (
            <div className="p-4 bg-surface-elevated rounded-xl border border-border mb-6">
              <p className="text-text-muted text-sm mb-2">Creator Notes</p>
              <p className="text-text-secondary italic">"{deliverable.submissionNotes}"</p>
            </div>
          )}

          {approved ? (
            <div className="flex items-center justify-center gap-3 py-8 animate-fade-in">
              <CheckCircle className="w-8 h-8 text-status-approved" />
              <span className="text-status-approved text-lg font-semibold">Approved!</span>
            </div>
          ) : (
            !showFeedbackForm && (
              <div className="flex items-center gap-4">
                <button
                  onClick={handleApprove}
                  disabled={isApproving}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${isApproving ? 'bg-status-approved/50 text-white' : 'bg-status-approved hover:bg-emerald-600 text-white shadow-glow-green'}`}
                >
                  <CheckCircle className={`w-5 h-5 ${isApproving ? 'animate-ping' : ''}`} />
                  {isApproving ? 'Approving...' : 'Approve'}
                </button>
                <button
                  onClick={() => setShowFeedbackForm(true)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-status-revision/20 hover:bg-status-revision/30 text-status-revision border border-status-revision/30 rounded-xl font-medium transition-all"
                >
                  <Edit3 className="w-5 h-5" />
                  Request Revisions
                </button>
              </div>
            )
          )}

          {showFeedbackForm && (
            <FeedbackForm
              onSubmit={handleRequestRevision}
              onCancel={() => setShowFeedbackForm(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
