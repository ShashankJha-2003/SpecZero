import { forwardRef, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { TextInput } from './TextInput';

export const PasswordInput = forwardRef(function PasswordInput(
  {
    label = 'Password',
    placeholder = 'Enter your password',
    autoComplete = 'current-password',
    showIcon = true,
    disabled = false,
    ...props
  },
  ref
) {
  const [visible, setVisible] = useState(false);

  return (
    <TextInput
      ref={ref}
      type={visible ? 'text' : 'password'}
      label={label}
      placeholder={placeholder}
      autoComplete={autoComplete}
      disabled={disabled}
      leftIcon={showIcon ? <Lock className="h-4 w-4" /> : null}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          disabled={disabled}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-badge)] text-ink-muted hover:bg-canvas hover:text-ink-primary transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
      {...props}
    />
  );
});
