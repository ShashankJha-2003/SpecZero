import { AlertCircle, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { ConditionBadge } from './ConditionBadge';
import { cn } from '@/utils/cn';

const STATUS_STYLES = {
  verified: {
    icon: CheckCircle2,
    badgeClass:
      'border-status-success-border bg-status-success-bg text-status-success',
  },
  noted: {
    icon: AlertCircle,
    badgeClass:
      'border-status-warning-border bg-status-warning-bg text-status-warning',
  },
  pending: {
    icon: Clock,
    badgeClass: 'border-white/20 bg-white/[0.08] text-slate-200',
  },
};

/**
 * Physical Condition Report for second-hand hardware transparency.
 * Displays ONLY inspection rows actually present in the product record.
 */
export function ConditionReportCard({ report, condition, className = '' }) {
  const checks = Array.isArray(report?.checks) ? report.checks : [];

  return (
    <section
      id="condition-report"
      aria-labelledby="condition-report-heading"
      className={cn(
        'glass-card scroll-mt-28 rounded-[var(--radius-card-lg)] border-brand-violet-border/55 p-6 sm:p-8',
        className
      )}
    >
      {/* Grade Overview Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Physical Condition Report</span>
          </div>
          <h2
            id="condition-report-heading"
            className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-white sm:text-[28px]"
          >
            {report?.grade || condition}{' '}
            {report?.gradeCode ? (
              <span className="text-gradient-sport">— {report.gradeCode}</span>
            ) : null}
          </h2>
          {report?.gradeDescription ? (
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-secondary sm:text-[16px]">
              {report.gradeDescription}
            </p>
          ) : null}
        </div>

        <ConditionBadge condition={condition || report?.grade} size="md" showGradeCode />
      </div>

      {/* Per-Area Recorded Checks */}
      {checks.length === 0 ? (
        <div className="mt-6 rounded-[var(--radius-control)] border border-dashed border-white/20 bg-white/[0.03] p-5 text-sm text-ink-secondary">
          Individual component inspection entries are not yet recorded for this unit. Contact
          support prior to ordering for a unit-specific physical summary.
        </div>
      ) : (
        <ul className="mt-6 space-y-3.5">
          {checks.map((item) => {
            const style = STATUS_STYLES[item.status] || STATUS_STYLES.pending;
            const StatusIcon = style.icon;
            return (
              <li
                key={item.id || item.area}
                className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-brand-cobalt/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[var(--font-display)] text-[17px] font-bold text-white">
                    {item.area}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-[var(--radius-badge)] border px-2.5 py-1 font-mono text-xs font-bold',
                      style.badgeClass
                    )}
                  >
                    <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.statusLabel}</span>
                  </span>
                </div>
                {item.detail ? (
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
