'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { toPersianDigits, toLatinDigits } from '@/lib/format';

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  allowRemove?: boolean;
  onChange: (nextQty: number) => void;
  onRemove?: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'in-cart';
  displayTestId?: string;
  className?: string;
}

const SIZE_CLASSES = {
  sm: {
    container: 'p-0.5 rounded-lg gap-1',
    button: 'w-6 h-6 rounded-md',
    icon: 'w-3.5 h-3.5',
    display: 'min-w-[1.75rem] h-6 px-1 text-xs font-bold rounded-md',
    input: 'w-10 h-6 text-xs font-bold rounded-md',
  },
  md: {
    container: 'p-1 rounded-xl gap-1',
    button: 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg',
    icon: 'w-4 h-4',
    display: 'min-w-[2.25rem] h-7 sm:h-8 px-2 text-sm font-black rounded-lg',
    input: 'w-12 h-7 sm:h-8 text-sm font-black rounded-lg',
  },
  lg: {
    container: 'p-1.5 rounded-2xl gap-2',
    button: 'w-9 h-9 rounded-xl',
    icon: 'w-4 h-4',
    display: 'min-w-[3rem] h-9 px-3 text-base font-black rounded-xl',
    input: 'w-16 h-9 text-base font-black rounded-xl',
  },
} as const;

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  min = 1,
  max = 999,
  disabled = false,
  allowRemove = false,
  onChange,
  onRemove,
  size = 'md',
  variant = 'default',
  displayTestId,
  className = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const skipBlurCommitRef = useRef(false);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const stopEvent = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  const startEditing = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    skipBlurCommitRef.current = false;
    setDraft(String(value));
    setIsEditing(true);
  };

  const commitDraft = () => {
    const normalized = toLatinDigits(draft.trim());
    setIsEditing(false);

    if (!normalized || !/^\d+$/.test(normalized)) {
      return;
    }

    const parsed = parseInt(normalized, 10);
    if (Number.isNaN(parsed)) {
      return;
    }

    if (parsed === 0) {
      if (allowRemove && onRemove) {
        onRemove();
      } else if (min !== value) {
        onChange(min);
      }
      return;
    }

    const clamped = Math.min(Math.max(parsed, min), max);
    if (clamped !== value) {
      onChange(clamped);
    }
  };

  const cancelEditing = () => {
    skipBlurCommitRef.current = true;
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    if (/^[0-9۰-۹٠-٩]*$/.test(next)) {
      setDraft(next);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      e.preventDefault();
      skipBlurCommitRef.current = true;
      commitDraft();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      cancelEditing();
    }
  };

  const handleInputBlur = () => {
    if (skipBlurCommitRef.current) {
      skipBlurCommitRef.current = false;
      return;
    }
    commitDraft();
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled || value >= max) return;
    onChange(Math.min(value + 1, max));
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    if (value <= min) {
      if (allowRemove && onRemove) {
        onRemove();
      }
      return;
    }
    onChange(Math.max(value - 1, min));
  };

  const showRemoveIcon = allowRemove && value <= 1;
  const styles = SIZE_CLASSES[size];

  const containerStyle =
    variant === 'in-cart'
      ? 'bg-emerald-50/90 border border-emerald-200/90 shadow-xs'
      : 'bg-white border border-gray-200';

  const incrementBtnStyle =
    variant === 'in-cart'
      ? 'bg-emerald-600 hover:bg-emerald-700 text-white disabled:bg-emerald-200 disabled:text-emerald-50'
      : 'bg-gray-50 hover:bg-emerald-50 hover:text-emerald-600 text-gray-700 disabled:opacity-40 disabled:hover:bg-gray-50';

  const decrementBtnStyle = showRemoveIcon
    ? 'bg-white hover:bg-rose-50 text-rose-500 hover:text-rose-600 border border-rose-100/80 disabled:opacity-40'
    : variant === 'in-cart'
    ? 'bg-white hover:bg-rose-50 text-gray-700 hover:text-rose-600 border border-emerald-100 disabled:opacity-40'
    : 'bg-gray-50 hover:bg-rose-50 hover:text-rose-600 text-gray-700 disabled:opacity-40 disabled:hover:bg-gray-50';

  const displayStyle =
    variant === 'in-cart'
      ? 'text-emerald-900 hover:bg-white/90 focus:ring-emerald-500'
      : 'text-gray-900 hover:bg-gray-100 focus:ring-emerald-500';

  return (
    <div
      role="group"
      aria-label="انتخاب تعداد"
      onClick={stopEvent}
      className={`flex items-center justify-between ${styles.container} ${containerStyle} ${className}`}
    >
      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || value >= max}
        aria-label="افزایش تعداد"
        className={`${styles.button} ${incrementBtnStyle} flex items-center justify-center transition-all shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 shrink-0`}
      >
        <Plus className={`${styles.icon} stroke-[2.5]`} />
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          dir="ltr"
          aria-label="تعداد"
          value={draft}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          onBlur={handleInputBlur}
          onClick={stopEvent}
          className={`${styles.input} text-center bg-white text-gray-900 border border-emerald-500 ring-2 ring-emerald-500/20 focus:outline-none`}
        />
      ) : (
        <button
          type="button"
          onClick={startEditing}
          disabled={disabled}
          data-testid={displayTestId}
          aria-label="تغییر تعداد با کیبورد"
          title="برای وارد کردن تعداد کلیک کنید"
          className={`${styles.display} ${displayStyle} flex items-center justify-center cursor-text transition-colors focus:outline-none focus:ring-2 select-none`}
        >
          {toPersianDigits(value)}
        </button>
      )}

      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || (!allowRemove && value <= min)}
        aria-label={showRemoveIcon ? 'حذف محصول' : 'کاهش تعداد'}
        className={`${styles.button} ${decrementBtnStyle} flex items-center justify-center transition-all shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 shrink-0`}
      >
        {showRemoveIcon ? (
          <Trash2 className={styles.icon} />
        ) : (
          <Minus className={`${styles.icon} stroke-[2.5]`} />
        )}
      </button>
    </div>
  );
};

export default QuantityStepper;
