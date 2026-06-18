import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Step } from '../types';
import { ProductCard } from './ProductCard';

interface StepAccordionProps {
  step: Step;
  isOpen: boolean;
  onToggle: () => void;
  onNext: () => void;
  selectedCount: number;
  getQuantity: (productId: string, variantId: string) => number;
  getActiveVariant: (productId: string) => string;
  onVariantSelect: (productId: string, variantId: string) => void;
  onIncrement: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  isLast: boolean;
  isFirst?: boolean;
  isProductSelected: (productId: string) => boolean;
}

const STEP_ICONS: Record<string, string>  = {
  camera: "/images/sections/livestream.svg",
  shield: "/images/sections/plan.svg",
  sensor: "/images/sections/senseros.svg",
  lock: "/images/sections/protiction.svg",
};

export const StepAccordion: React.FC<StepAccordionProps> = ({
  step,
  isOpen,
  onToggle,
  onNext,
  selectedCount,
  getQuantity,
  getActiveVariant,
  onVariantSelect,
  onIncrement,
  onDecrement,
  isLast,
  isFirst,
  isProductSelected,
}) => {
  return (
    <div
      className={`overflow-hidden transition-colors ${
        isOpen
          ? 'bg-sky-200/20 rounded-xl'
          : `${isFirst ? 'rounded-t-xl' : ''} ${isLast ? 'rounded-b-xl' : ''}`
      }`}
    >
      <button
        onClick={onToggle}
        className={`flex items-center w-full text-left transition-colors ${
          isOpen ? '' : 'bg-gray-50'
        } ${!isOpen && !isLast ? 'border-b border-gray-400' : ''}`}
      >
        <div className="flex flex-col items-start flex-1 w-full">
          <span className="w-full px-3 py-2 text-xs font-semibold tracking-widest text-gray-500 uppercase border-b border-gray-600">
            STEP {step.stepNumber} OF 4
          </span>
          <div className="flex justify-between w-full p-3">
            <div className="flex items-center gap-2">
              {STEP_ICONS[step.icon] && (
                <img
                  src={STEP_ICONS[step.icon]}
                  alt={step.title}
                  className="object-contain w-5 h-5"
                />
              )}
              <span className="text-base font-semibold text-gray-900">{step.title}</span>
            </div>
            <div className="flex items-center flex-shrink-0">
              {selectedCount > 0 && (
                <span className="text-xs font-medium text-indigo-600 py-0.5 rounded-full">
                  {selectedCount} selected
                </span>
              )}
              <span className="text-indigo-600">
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </div>
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="px-4 pb-4">
          <div className="grid items-stretch grid-cols-1 gap-3 mb-4 sm:grid-cols-2 auto-rows-fr">
            {step.products.map((product, idx) => {
              const isLoneLast =
                step.products.length % 2 === 1 && idx === step.products.length - 1;

              const card = (
                <ProductCard
                  product={product}
                  activeVariantId={getActiveVariant(product.id)}
                  getQuantity={(variantId) => getQuantity(product.id, variantId)}
                  onVariantSelect={(variantId) => onVariantSelect(product.id, variantId)}
                  onIncrement={(variantId) => onIncrement(product.id, variantId)}
                  onDecrement={(variantId) => onDecrement(product.id, variantId)}
                  isSelected={isProductSelected(product.id)}
                />
              );

              if (isLoneLast) {
                return (
                  <div key={product.id} className="flex justify-center sm:col-span-2">
                    <div className="w-full h-full sm:max-w-[calc(50%-0.375rem)] [&>*]:h-full">
                      {card}
                    </div>
                  </div>
                );
              }

              return (
                <div key={product.id} className="h-full [&>*]:h-full">
                  {card}
                </div>
              );
            })}
          </div>

          {!isLast && step.nextLabel && (
            <div className="flex justify-center">
              <button
                onClick={onNext}
                className="py-1.5 px-6 mt-3 cursor-pointer mx-auto text-sm font-medium text-indigo-700 transition-colors border border-indigo-700 rounded-md hover:bg-indigo-50"
              >
                Next: {step.nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
