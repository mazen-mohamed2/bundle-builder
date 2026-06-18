import { useState } from 'react';
import { STEPS } from './data/products';
import { useBundleState } from './hooks/useBundleState';
import { StepAccordion } from './components/StepAccordion';
import { ReviewPanel } from './components/ReviewPanel';

function App() {
  const [openStep, setOpenStep] = useState<string>('cameras');
  const [savedToast, setSavedToast] = useState(false);

  const {
    bundle,
    saveBundle,
    setActiveVariant,
    increment,
    decrement,
    getQuantity,
    getActiveVariant,
    isProductSelected,
  } = useBundleState();

  const handleToggle = (stepId: string) => {
    setOpenStep(prev => (prev === stepId ? '' : stepId));
  };

  const handleNext = (currentIdx: number) => {
    const next = STEPS[currentIdx + 1];
    if (next) setOpenStep(next.id);
  };

  const handleSave = () => {
    saveBundle();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const getSelectedCount = (stepId: string) => {
    const step = STEPS.find(s => s.id === stepId);
    if (!step) return 0;
    return step.products.filter(p => isProductSelected(p.id)).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 py-4 text-center bg-white border-b border-gray-100 lg:hidden">
        <h1 className="text-2xl font-bold text-gray-900">Let's get started!</h1>
      </div>

      <div className="px-4 py-6 mx-auto max-w-7xl lg:py-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1 min-w-0">
            <div className="space-y-3">
              {STEPS.map((step, idx) => (
                <StepAccordion
                  key={step.id}
                  step={step}
                  isOpen={openStep === step.id}
                  onToggle={() => handleToggle(step.id)}
                  onNext={() => handleNext(idx)}
                  selectedCount={getSelectedCount(step.id)}
                  getQuantity={(productId, variantId) => getQuantity(productId, variantId)}
                  getActiveVariant={getActiveVariant}
                  onVariantSelect={setActiveVariant}
                  onIncrement={increment}
                  onDecrement={decrement}
                  isLast={idx === STEPS.length - 1}
                  isProductSelected={isProductSelected}
                />
              ))}
            </div>
          </div>

          <div className="flex-shrink-0 w-full lg:w-80 xl:w-96">
            <ReviewPanel
              bundle={bundle}
              onIncrement={increment}
              onDecrement={decrement}
              onSave={handleSave}
            />
          </div>
        </div>
      </div>

      {savedToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-medium px-4 py-2.5 rounded-full shadow-xl z-50">
          System saved! We'll restore it on your next visit.
        </div>
      )}
    </div>
  );
}

export default App;
