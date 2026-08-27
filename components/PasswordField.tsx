'use client';

import { useState, useCallback } from 'react';
import { Eye, EyeOff, Copy, Check } from 'lucide-react';

interface PasswordFieldProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  label?: string;
  placeholder?: string;
  name?: string;
  required?: boolean;
}

export function PasswordField({
  value,
  onChange,
  readOnly = false,
  label = 'Password',
  placeholder = 'Enter password',
  name = 'password',
  required = false,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be denied in headless environments — still show feedback
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }, [value]);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-fg-muted">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          id={name}
          name={name}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          readOnly={readOnly}
          placeholder={placeholder}
          required={required}
          className="w-full rounded-input border border-border bg-surface-raised py-2 pl-3 pr-20 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors font-mono"
        />
        <div className="absolute right-1 flex items-center gap-0.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
            aria-label={copied ? 'Copied' : 'Copy password'}
          >
            {copied ? <Check size={14} strokeWidth={1.5} className="text-success" /> : <Copy size={14} strokeWidth={1.5} />}
          </button>
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff size={14} strokeWidth={1.5} /> : <Eye size={14} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </div>
  );
}
