import { Check, Circle } from 'lucide-react';
import { evaluatePasswordStrength } from '@/utils/authValidation';
import { cn } from '@/utils/cn';

const RULE_ITEMS = [
  { key: 'minLength', label: '8+ characters' },
  { key: 'hasUpper', label: 'Uppercase letter' },
  { key: 'hasNumber', label: 'Number' },
  { key: 'hasSymbol', label: 'Symbol (!@#$)' },
];

export function PasswordStrengthMeter({ password = '' }) {
  const analysis = evaluatePasswordStrength(password);

  return (
    <div className="space-y-2.5 pt-1" aria-live="polite">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono uppercase tracking-wider text-ink-muted">
          Password Strength
        </span>
        <span className={cn('font-mono font-bold', analysis.textClass)}>
          {analysis.label}
        </span>
      </div>

      {/* 4-Segment Strength Bar */}
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={cn(
              'h-1.5 rounded-full transition-colors duration-200',
              analysis.score >= segment ? analysis.colorClass : 'bg-white/12'
            )}
          />
        ))}
      </div>

      {/* Concise Requirement Checklist */}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
        {RULE_ITEMS.map((rule) => {
          const passed = Boolean(analysis.checks[rule.key]);
          return (
            <li
              key={rule.key}
              className={cn(
                'inline-flex items-center gap-1.5 transition-colors',
                passed ? 'text-status-success' : 'text-ink-muted'
              )}
            >
              {passed ? (
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Circle className="h-2.5 w-2.5 shrink-0 opacity-60" aria-hidden="true" />
              )}
              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
