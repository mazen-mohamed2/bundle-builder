import { useState, useCallback } from 'react';
import type { BundleState } from '../types';
import { SEED_BUNDLE } from '../data/products';

const BUNDLE_STORAGE_KEY = 'security-bundle-v1';

function loadSaved(): BundleState | null {
  try {
    const raw = localStorage.getItem(BUNDLE_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (error) {
  console.error(error);
}
  return null;
}

function initBundleState(): BundleState {
  const saved = loadSaved();
  if (saved) return saved;

  const state: BundleState = {};
  for (const [productId, sel] of Object.entries(SEED_BUNDLE)) {
    state[productId] = {
      productId,
      quantities: { ...sel.quantities },
      activeVariantId: sel.activeVariantId,
    };
  }
  return state;
}

export function useBundleState() {
  const [bundle, setBundle] = useState<BundleState>(initBundleState);

  const saveBundle = useCallback(() => {
    localStorage.setItem(BUNDLE_STORAGE_KEY, JSON.stringify(bundle));
  }, [bundle]);

  const setActiveVariant = useCallback((productId: string, variantId: string) => {
    setBundle(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        productId,
        activeVariantId: variantId,
        quantities: prev[productId]?.quantities || {},
      },
    }));
  }, []);

  const increment = useCallback((productId: string, variantId: string) => {
    setBundle(prev => {
      const current = prev[productId] || { productId, quantities: {}, activeVariantId: variantId };
      const currentQty = current.quantities[variantId] || 0;
      return {
        ...prev,
        [productId]: {
          ...current,
          productId,
          quantities: { ...current.quantities, [variantId]: currentQty + 1 },
        },
      };
    });
  }, []);

  const decrement = useCallback((productId: string, variantId: string) => {
    setBundle(prev => {
      const current = prev[productId];
      if (!current) return prev;
      const currentQty = current.quantities[variantId] || 0;
      if (currentQty <= 0) return prev;
      const newQty = currentQty - 1;
      const newQuantities = { ...current.quantities, [variantId]: newQty };
      const hasAny = Object.values(newQuantities).some(q => q > 0);
     if (!hasAny) {
  const rest = { ...prev };
  delete rest[productId];
  return rest;
}
      return {
        ...prev,
        [productId]: { ...current, quantities: newQuantities },
      };
    });
  }, []);

  const getQuantity = useCallback((productId: string, variantId: string): number => {
    return bundle[productId]?.quantities[variantId] || 0;
  }, [bundle]);

  const getActiveVariant = useCallback((productId: string): string => {
    return bundle[productId]?.activeVariantId || '';
  }, [bundle]);

  const getTotalForProduct = useCallback((productId: string): number => {
    const sel = bundle[productId];
    if (!sel) return 0;
    return Object.values(sel.quantities).reduce((a, b) => a + b, 0);
  }, [bundle]);

  const isProductSelected = useCallback((productId: string): boolean => {
    return getTotalForProduct(productId) > 0;
  }, [getTotalForProduct]);

  return {
    bundle,
    saveBundle,
    setActiveVariant,
    increment,
    decrement,
    getQuantity,
    getActiveVariant,
    getTotalForProduct,
    isProductSelected,
  };
}
