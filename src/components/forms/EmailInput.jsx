import { forwardRef } from 'react';
import { Mail } from 'lucide-react';
import { TextInput } from './TextInput';

export const EmailInput = forwardRef(function EmailInput(
  {
    label = 'Email Address',
    placeholder = 'name@company.com',
    autoComplete = 'email',
    showIcon = true,
    ...props
  },
  ref
) {
  return (
    <TextInput
      ref={ref}
      type="email"
      label={label}
      placeholder={placeholder}
      autoComplete={autoComplete}
      leftIcon={showIcon ? <Mail className="h-4 w-4" /> : null}
      {...props}
    />
  );
});
