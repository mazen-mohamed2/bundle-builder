import type { Step } from '../types';

export const STEPS: Step[] = [
  {
    id: 'cameras',
    stepNumber: 1,
    title: 'Choose your cameras',
    icon: 'camera',
    nextLabel: 'Choose your plan',
    products: [
      {
        id: 'wyze-cam-v4',
        name: 'Wyze Cam v4',
        description: 'The clearest Wyze Cam ever made.',
        image: '/images/1.png',
        badge: 'Save 22%',
        comparePrice: 35.98,
        price: 27.98,
        hasLearnMore: true,
        variants: [
          { id: 'white', label: 'White', color: '#FFFFFF', image: '/images/1-white.png' },
          { id: 'gray',  label: 'Gray',  color: '#9CA3AF', image: '/images/1-gray.png'  },
          { id: 'black', label: 'Black', color: '#1F2937', image: '/images/1-black.png' },
        ],
      },
      {
        id: 'wyze-cam-pan-v3',
        name: 'Wyze Cam Pan v3',
        description: '360° pan and 180° tilt security camera.',
        image: '/images/2.png',
        badge: 'Save 12%',
        comparePrice: 39.98,
        price: 34.98,
        hasLearnMore: true,
        variants: [
          { id: 'white', label: 'White', color: '#FFFFFF', image: '/images/2.png'   },
          { id: 'black', label: 'Black', color: '#1F2937', image: '/images/2-1.png' },
        ],
      },
      {
        id: 'wyze-cam-floodlight-v2',
        name: 'Wyze Cam Floodlight v2',
        description: '2K floodlight camera with a 160° wide-angle view for your garage.',
        image: '/images/3.png',
        badge: 'Save 22%',
        comparePrice: 89.98,
        price: 69.98,
        hasLearnMore: true,
        variants: [
          { id: 'white', label: 'White', color: '#FFFFFF', image: '/images/3-white.png' },
          { id: 'black', label: 'Black', color: '#1F2937', image: '/images/3-black.png' },
        ],
      },
      {
        id: 'wyze-duo-cam-doorbell',
        name: 'Wyze Duo Cam Doorbell',
        description: 'Two cameras. Two views. Double the porch protection.',
        image: '/images/4.png',
        comparePrice: undefined,
        price: 69.98,
        hasLearnMore: true,
      },
      {
        id: 'wyze-battery-cam-pro',
        name: 'Wyze Battery Cam Pro',
        description: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
        image: '/images/5-white.png',
        price: 89.98,
        hasLearnMore: true,
        variants: [
          { id: 'white', label: 'White', color: '#FFFFFF', image: '/images/5-white.png' },
          { id: 'black', label: 'Black', color: '#1F2937', image: '/images/5-black.png' },
        ],
      },
    ],
  },
  {
    id: 'plan',
    stepNumber: 2,
    title: 'Choose your plan',
    icon: 'shield',
    nextLabel: 'Choose your sensors',
    products: [
      {
        id: 'cam-unlimited',
        name: 'Cam Unlimited',
        description: 'Unlimited cameras, 14-day cloud storage, and more.',
        image: '/images/plan.png',
        comparePrice: 13.99,
        price: 9.99,
        priceLabel: '/mo',
        required: false,
      },
    ],
  },
  {
    id: 'sensors',
    stepNumber: 3,
    title: 'Choose your sensors',
    icon: 'sensor',
    nextLabel: 'Add extra protection',
    products: [
      {
        id: 'wyze-sense-motion',
        name: 'Wyze Sense Motion Sensor',
        description: 'Detects motion in your home.',
        image: '/images/1-1.png',
        price: 59.98,
      },
      {
        id: 'wyze-sense-hub',
        name: 'Wyze Sense Hub (Required)',
        description: 'The hub required for all Wyze sensors.',
        image: '/images/1-2.png',
        comparePrice: 29.92,
        price: 0,
        required: true,
      },
    ],
  },
  {
    id: 'protection',
    stepNumber: 4,
    title: 'Add extra protection',
    icon: 'lock',
    products: [
      {
        id: 'wyze-microsd',
        name: 'Wyze MicroSD Card (256GB)',
        description: 'Local storage for your cameras.',
        image: '/images/2-1.png',
        price: 41.96,
      },
    ],
  },
];

export const SEED_BUNDLE: Record<string, { quantities: Record<string, number>; activeVariantId: string }> = {
  'wyze-cam-v4': {
    quantities: { white: 1 },
    activeVariantId: 'white',
  },
  'wyze-cam-pan-v3': {
    quantities: { white: 2 },
    activeVariantId: 'white',
  },
  'wyze-sense-motion': {
    quantities: { default: 2 },
    activeVariantId: 'default',
  },
  'wyze-sense-hub': {
    quantities: { default: 1 },
    activeVariantId: 'default',
  },
  'wyze-microsd': {
    quantities: { default: 2 },
    activeVariantId: 'default',
  },
  'cam-unlimited': {
    quantities: { default: 1 },
    activeVariantId: 'default',
  },
};
