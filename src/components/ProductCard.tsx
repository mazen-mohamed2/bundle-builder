import React from 'react';
import clsx from 'clsx';
import type { Product } from '../types';
import { QuantityStepper } from './QuantityStepper';

interface ProductCardProps {
  product: Product;
  activeVariantId: string;
  getQuantity: (variantId: string) => number;
  onVariantSelect: (variantId: string) => void;
  onIncrement: (variantId: string) => void;
  onDecrement: (variantId: string) => void;
  isSelected: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  activeVariantId,
  getQuantity,
  onVariantSelect,
  onIncrement,
  onDecrement,
  isSelected,
}) => {
  const hasVariants = !!product.variants;
  const currentQty = getQuantity(activeVariantId);
  const variantReady = hasVariants
    ? product.variants!.some(v => v.id === activeVariantId) && activeVariantId !== 'default'
    : true;

  const displayImage = hasVariants
    ? product.variants!.find(v => v.id === activeVariantId)?.image ?? product.image
    : product.image;

  return (
    <div
      className={clsx(
        'rounded-xl border-2 p-3 bg-white transition-all duration-200 pb-1.5 h-full',
        isSelected
          ? 'border-indigo-500 shadow-md shadow-indigo-100'
          : 'border-gray-100 hover:border-gray-200'
      )}
    >
      <div className="flex justify-start gap-5">
        {product.badge && (
          <span className="inline-block text-xs font-semibold bg-indigo-700 text-indigo-100 rounded-full px-2 py-0.5 mb-2">
            {product.badge}
          </span>
        )}
        <h4 className="text-base font-semibold text-gray-900">{product.name}</h4>
      </div>

      <div className="flex gap-3">
        <img
          src={displayImage}
          alt={product.name}
          className="flex-shrink-0 object-contain w-20 h-24"
        />

        <div className="flex-1 min-w-0">
          <div>
            <p className="text-xs font-medium text-gray-600">{product.description}</p>
            {product.hasLearnMore && (
              <a href="#" className="text-xs text-indigo-600 hover:underline">
                Learn More
              </a>
            )}
          </div>

          {hasVariants && (
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {product.variants!.map(variant => {
                const isActive = activeVariantId === variant.id;
                const variantQty = getQuantity(variant.id);
                return (
                  <button
                    key={variant.id}
                    onClick={() => onVariantSelect(variant.id)}
                    className={clsx(
                      'flex items-center cursor-pointer gap-1 px-2 py-1 rounded border text-xs transition-all',
                      isActive
                        ? 'border-green-500 bg-green-50 text-green-700 font-medium'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    )}
                  >
                    {variant.image ? (
                      <img
                        src={variant.image}
                        alt={variant.label}
                        className="flex-shrink-0 object-contain w-5 h-5 rounded bg-gray-50"
                      />
                    ) : (
                      <span
                        className="flex-shrink-0 w-3 h-3 border border-gray-300 rounded-full"
                        style={{ backgroundColor: variant.color }}
                      />
                    )}
                    {variant.label}
                    {variantQty > 0 && !isActive && (
                      <span className="ml-0.5 text-indigo-500 font-semibold">{variantQty}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 mt-2">
            <QuantityStepper
              value={hasVariants ? currentQty : getQuantity('default')}
              onIncrement={() => {
                if (hasVariants && !variantReady) return;
                onIncrement(hasVariants ? activeVariantId : 'default');
              }}
              onDecrement={() => onDecrement(hasVariants ? activeVariantId : 'default')}
              disabled={hasVariants && !variantReady}
            />
            <div className="flex flex-col items-center">
              {product.comparePrice && (
                <span className="text-base text-red-400 line-through">
                  ${product.comparePrice.toFixed(2)}
                </span>
              )}
              <span className="text-base text-gray-600">
                ${product.price.toFixed(2)}{product.priceLabel || ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
