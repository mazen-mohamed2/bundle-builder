import React from 'react';
import { Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  disabled?: boolean;
  small?: boolean;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  onIncrement,
  onDecrement,
  disabled,
  small,
}) => {
  return (
    <div className={clsx(
      'flex items-center ',
      small ? 'h-7' : 'h-8'
    )}>
      <button
        onClick={onDecrement}
        disabled={disabled || value <= 0}
        className={clsx(
          'flex items-center justify-center  transition-colors rounded-md ',
          small ? 'size-5 bg-white' : 'size-6 bg-gray-100',
          value <= 0 || disabled
            ? 'text-gray-300 cursor-not-allowed border border-gray-300'
            : 'text-gray-600 cursor-pointer hover:bg-gray-100 active:bg-gray-200'
        )}
        aria-label="Decrease quantity"
      >
        <Minus size={small ? 10 : 12} />
      </button>
      <span className={clsx(
        'text-center font-medium text-gray-800 select-none',
        small ? 'w-5 text-xs' : 'w-6 text-sm'
      )}>
        {value}
      </span>
      <button
        onClick={onIncrement}
        disabled={disabled}
        className={clsx(
          'flex items-center justify-center  transition-colors rounded-md bg-gray-100',
          small ? 'size-5 bg-white' : 'size-6 bg-gray-100',
          disabled
            ? 'text-gray-300 cursor-not-allowed'
            : 'text-gray-600 cursor-pointer hover:bg-gray-100 active:bg-gray-200'
        )}
        aria-label="Increase quantity"
      >
        <Plus size={small ? 10 : 12} />
      </button>
    </div>
  );
};
