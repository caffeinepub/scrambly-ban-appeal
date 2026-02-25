import { useState } from 'react';
import { useSubmitAppeal } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { Ban, Send, CheckCircle2, AlertTriangle, Search } from 'lucide-react';

export default function BanAppeal() {
  const [appealText, setAppealText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [searchAccessGranted, setSearchAccessGranted] = useState(false);
  const submitAppeal = useSubmitAppeal();

  const MIN_LENGTH = 5;
  const MAX_LENGTH = 2000;
  const charCount = appealText.length;
  const isTooShort = charCount > 0 && charCount < MIN_LENGTH;
  const isValid = charCount >= MIN_LENGTH && charCount <= MAX_LENGTH;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    try {
      await submitAppeal.mutateAsync(appealText);
      setSubmitted(true);
      setSearchAccessGranted(true);
      toast.success('Your appeal has been submitted!');

      // Send appeal data to external URL
      try {
        await fetch('https://commercial-indigo-r5e-draft.caffeine.xyz/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ appeal: appealText }),
        });
      } catch {
        // External request failure should not affect the user experience
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to submit appeal. Please try again.';
      toast.error(message);
    }
  }

  return (
    <div className="appeal-root">
      {/* Sonic crying background */}
      <div
        className="appeal-bg"
        style={{
          backgroundImage: "url('/assets/generated/sonic-crying.dim_1920x1080.png')",
        }}
      />

      {/* Dark overlay */}
      <div className="appeal-overlay" />

      {/* Page content */}
      <div className="appeal-content">
        {/* Header */}
        <header className="appeal-header">
          <div className="appeal-logo">
            <Ban className="appeal-logo-icon" />
            <span className="appeal-logo-text">scrambly</span>
          </div>
        </header>

        {/* Main */}
        <main className="appeal-main">
          <div className="appeal-badge">
            <AlertTriangle className="appeal-badge-icon" />
            <span>Account Suspended</span>
          </div>

          <h1 className="appeal-title">You've Been Banned</h1>
          <p className="appeal-subtitle">
            Your account has been suspended from Scrambly for violating our community guidelines.
            If you believe this was a mistake, you may submit an appeal below.
          </p>

          <Card className="appeal-card">
            <CardHeader className="appeal-card-header">
              <CardTitle className="appeal-card-title">
                {submitted ? 'Appeal Submitted' : 'Submit Your Appeal'}
              </CardTitle>
              <CardDescription className="appeal-card-desc">
                {submitted
                  ? 'Our moderation team will review your appeal within 3–5 business days.'
                  : 'Explain why you believe your ban was issued in error. Be honest and respectful.'}
              </CardDescription>
            </CardHeader>

            <CardContent>
              {submitted ? (
                <div className="appeal-success">
                  <CheckCircle2 className="appeal-success-icon" />
                  <p className="appeal-success-title">We've received your appeal</p>
                  <p className="appeal-success-body">
                    Thank you for reaching out. Our team will carefully review your case and
                    respond to the email associated with your account.
                  </p>
                  <Button
                    variant="outline"
                    className="appeal-reset-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setAppealText('');
                    }}
                  >
                    Submit Another Appeal
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="appeal-form">
                  <div className="appeal-field">
                    <label htmlFor="appeal-textarea" className="appeal-label">
                      Your Appeal
                    </label>
                    <Textarea
                      id="appeal-textarea"
                      placeholder="Explain your situation clearly and honestly. Include any relevant context that may help our team understand what happened..."
                      value={appealText}
                      onChange={(e) => setAppealText(e.target.value)}
                      maxLength={MAX_LENGTH}
                      rows={7}
                      className="appeal-textarea"
                      disabled={submitAppeal.isPending}
                    />
                    <div className="appeal-field-footer">
                      {isTooShort && (
                        <span className="appeal-error">
                          Appeal must be at least {MIN_LENGTH} characters.
                        </span>
                      )}
                      {!isTooShort && <span />}
                      <span
                        className={`appeal-char-count ${charCount > MAX_LENGTH * 0.9 ? 'appeal-char-warn' : ''}`}
                      >
                        {charCount}/{MAX_LENGTH}
                      </span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={!isValid || submitAppeal.isPending}
                    className="appeal-submit-btn"
                  >
                    {submitAppeal.isPending ? (
                      <>
                        <span className="appeal-spinner" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <Send className="appeal-btn-icon" />
                        Submit Appeal
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* 4th Warning — Search Access Granted (shown only after successful submission) */}
          {searchAccessGranted && (
            <div className="appeal-warning-4">
              <div className="appeal-warning-4-icon-wrap">
                <Search className="appeal-warning-4-icon" />
              </div>
              <div className="appeal-warning-4-body">
                <p className="appeal-warning-4-title">⚠ Warning #4 — Search Access Granted</p>
                <p className="appeal-warning-4-text">
                  You have earned search access. Be careful what you search for from now on.
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="appeal-footer">
          <p className="appeal-footer-text">
            &copy; {new Date().getFullYear()} Scrambly. All rights reserved.
          </p>
          <p className="appeal-footer-credit">
            Built with{' '}
            <span className="appeal-heart" aria-label="love">
              ♥
            </span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'scrambly-ban-appeal'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="appeal-footer-link"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
