import React from 'react';
import { STEPS } from '../data/products';
import type { BundleState } from '../types';
import { QuantityStepper } from './QuantityStepper';
import Gartnee from "../assets/gartnee.png";
import Truck from "../assets/carbon_delivery.svg";

interface ReviewPanelProps {
  bundle: BundleState;
  onIncrement: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onSave: () => void;
}

const REVIEW_CATEGORY_MAP: Record<string, string> = {
  cameras: 'CAMERAS',
  sensors: 'SENSORS',
  protection: 'ACCESSORIES',
  plan: 'PLAN',
};

function buildReviewLines(bundle: BundleState) {
  const lines: Array<{
    productId: string;
    variantId: string;
    name: string;
    variantLabel?: string;
    image?: string;
    qty: number;
    price: number;
    comparePrice?: number;
    category: string;
    priceLabel?: string;
    required?: boolean;
  }> = [];

  for (const step of STEPS) {
    for (const product of step.products) {
      const sel = bundle[product.id];
      if (!sel) continue;

      for (const [variantId, qty] of Object.entries(sel.quantities)) {
        if (qty <= 0) continue;
        const variant = product.variants?.find(v => v.id === variantId);
        lines.push({
          productId: product.id,
          variantId,
          name: product.name,
          variantLabel: variant?.label,
          image: variant?.image ?? product.image,
          qty,
          price: product.price,
          comparePrice: product.comparePrice,
          category: step.id,
          priceLabel: product.priceLabel,
          required: product.required,
        });
      }
    }
  }
  return lines;
}

export const ReviewPanel: React.FC<ReviewPanelProps> = ({
  bundle,
  onIncrement,
  onDecrement,
  onSave,
}) => {
  const lines = buildReviewLines(bundle);
  const [checkedOut, setCheckedOut] = React.useState(false);

  let total = 0;
  let compareTotal = 0;
  for (const line of lines) {
    total += line.price * line.qty;
    compareTotal += (line.comparePrice || line.price) * line.qty;
  }

  const savings = compareTotal - total;
  const SHIPPING_COMPARE = 5.99;
  const grandTotal = total;
  const grandCompare = compareTotal + SHIPPING_COMPARE;

  const categories = ['cameras', 'sensors', 'protection', 'plan'];
  const grouped: Record<string, typeof lines> = {};
  for (const cat of categories) {
    grouped[cat] = lines.filter(l => l.category === cat);
  }

  return (
    <div className="sticky px-3 py-2 bg-sky-200/20 rounded-xl top-4">
      <div className="mb-3">
        <span className="text-xs font-medium tracking-widest text-gray-500 uppercase">REVIEW</span>
      </div>
      <h2 className="mb-1 text-xl font-semibold text-gray-900">Your security system</h2>
      <p className="mb-4 text-sm leading-snug text-gray-600">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {categories.map(cat => {
        const catLines = grouped[cat];
        if (!catLines || catLines.length === 0) return null;
        return (
          <div key={cat} className="py-3 border-t border-gray-400">
            <p className="mb-1 text-xs font-light tracking-widest text-gray-400 uppercase border-b border-gray-100">
              {REVIEW_CATEGORY_MAP[cat]}
            </p>
            <div className="space-y-3">
              {catLines.map(line => (
                <div key={`${line.productId}-${line.variantId}`} className="flex items-center gap-2">
                  <img
                    src={line.image}
                    alt={line.name}
                    className="flex-shrink-0 object-contain w-10 h-10 rounded-lg bg-gray-50"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold leading-tight text-gray-800 truncate">
                      {line.name}{line.variantLabel ? ` – ${line.variantLabel}` : ''}
                    </div>
                  </div>
                  <div className="flex items-center flex-shrink-0 gap-2">
                    <QuantityStepper
                      value={line.qty}
                      onIncrement={() => onIncrement(line.productId, line.variantId)}
                      onDecrement={() => onDecrement(line.productId, line.variantId)}
                      disabled={line.required}
                      small
                    />
                    <div className="text-right min-w-[52px]">
                      {line.comparePrice && line.comparePrice !== line.price ? (
                        <div className="text-sm text-gray-600 line-through">
                          ${(line.comparePrice * line.qty).toFixed(2)}
                        </div>
                      ) : null}
                      <div className="text-sm text-indigo-700">
                        {line.price === 0 ? 'FREE' : `$${(line.price * line.qty).toFixed(2)}`}
                        {line.priceLabel}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div className="flex items-center gap-2 py-2 border-t border-gray-100">
        <div className="p-1.5 bg-white">
          <img src={Truck} className='size-8' />
        </div>
        <span className="flex-1 text-xs text-gray-600">Fast Shipping</span>
        <div className="text-right">
          <div className="text-sm text-gray-600 line-through">${SHIPPING_COMPARE.toFixed(2)}</div>
          <div className="text-sm font-semibold text-indigo-600">FREE</div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-2 pb-0 mt-3">
        <img src={Gartnee} className='size-24' />
        <div className='flex flex-col items-stretch justify-between h-full space-y-1.5'>
          <div className="flex-shrink-0 ml-auto text-right">
            <p className="px-2 py-0.5 text-xs text-white bg-indigo-600 rounded">as low as $179/mo</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg text-gray-500 line-through">${grandCompare.toFixed(2)}</span>
            <span className="text-2xl font-semibold text-indigo-600">${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="pt-3 mb-3 border-t border-gray-100">
        {savings > 0 && (
          <div className="text-xs text-emerald-600 font-medium text-right mt-0.5">
            Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
          </div>
        )}
      </div>

      {checkedOut ? (
        <div className="w-full py-3 text-sm font-bold text-center text-white bg-green-500 rounded-xl">
          Order placed! We'll be in touch.
        </div>
      ) : (
        <button
          onClick={() => setCheckedOut(true)}
          className="w-full py-3.5 cursor-pointer rounded-md bg-indigo-700 hover:bg-indigo-600 active:bg-indigo-800 text-white font-bold text-sm transition-colors shadow-lg shadow-indigo-200"
        >
          Checkout
        </button>
      )}

      <button
        onClick={onSave}
        className="w-full py-1 mt-2 cursor-pointer text-base font-light text-gray-600 underline transition-colors hover:text-indigo-600 underline-offset-2"
      >
        Save my system for later
      </button>
    </div>
  );
};
