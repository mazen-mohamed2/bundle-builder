export interface Variant {
  id: string;
  label: string;
  color: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  badge?: string;
  comparePrice?: number;
  price: number;
  priceLabel?: string;
  learnMoreUrl?: string;
  variants?: Variant[];
  hasLearnMore?: boolean;
  required?: boolean;
}

export interface Step {
  id: string;
  stepNumber: number;
  title: string;
  icon: string;
  products: Product[];
  nextLabel?: string;
}

export interface BundleState {
  [productId: string]: {
    productId: string;
    quantities: { [variantId: string]: number };
    activeVariantId: string;
  };
}
