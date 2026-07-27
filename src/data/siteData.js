import heroVisual from '../assets/reference-hero-crop.png'
import processVisual from '../assets/industrial-process.svg'
import contactVisual from '../assets/contact-grid.svg'
import waterProductVisual from '../assets/product-water.svg'
import mangoProductVisual from '../assets/product-mango.svg'
import jeeraProductVisual from '../assets/product-jeera.svg'
import colaProductVisual from '../assets/product-cola.svg'
import lemonProductVisual from '../assets/product-lemon.svg'
import featuredMineralWaterPlant from '../assets/featured-mineral-water-plant.png'
import featuredRoWaterPlant from '../assets/featured-ro-water-plant.png'
import featuredJuicePlant from '../assets/featured-juice-plant.png'
import featuredCarbonatedDrinkPlant from '../assets/featured-carbonated-drink-plant.png'
import featuredPackingLine from '../assets/featured-packing-line.png'
import featuredBottleFillingMachine from '../assets/featured-bottle-filling-machine.png'
import {
  FiActivity,
  FiBox,
  FiClipboard,
  FiCpu,
  FiDroplet,
  FiHeadphones,
  FiLayers,
  FiPackage,
  FiSettings,
  FiShield,
  FiTool,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi'

export const company = {
  name: 'NexGen Beverage Solutions',
  shortName: 'NexGen',
  tagline: 'Design. Setup. Production. Growth.',
  phonePrimary: '+91 9746548866',
  phoneSecondary: '+91 8303779557',
  email: 'info@nexgenbeveragesolutions.com',
  address: 'Gorakhpur, Uttar Pradesh, India',
}

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products' },
  { name: 'Contact', path: '/contact' },
]

export const stats = [
  { value: 100, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '+', label: 'Happy Clients' },
  { value: 28, suffix: '+', label: 'Pan India Presence' },
  { value: 24, suffix: '/7', label: 'Support Coverage' },
]

export const expertise = [
  {
    title: 'Plant Design',
    description: 'Smart layouts, utility mapping, process flow and capacity planning tailored to your site and category.',
    icon: FiLayers,
  },
  {
    title: 'Machinery Selection',
    description: 'Performance-led equipment sourcing for filtration, blending, bottling, labelling and packaging lines.',
    icon: FiCpu,
  },
  {
    title: 'Installation',
    description: 'Precision execution with commissioning support, operator onboarding and compliance-focused setup.',
    icon: FiTool,
  },
  {
    title: 'After Sales Support',
    description: 'Long-term technical guidance, AMC planning, troubleshooting and production optimization support.',
    icon: FiHeadphones,
  },
]

export const processSteps = [
  'Consultation',
  'Planning',
  'Engineering',
  'Manufacturing',
  'Installation',
  'Production',
]

export const featuredProducts = [
  {
    label: 'Water Solutions',
    title: 'Mineral Water Plant',
    description: 'End-to-end water purification and bottling systems with hygienic design and scalable throughput.',
    capacity: '2,000 to 24,000 BPH',
    image: featuredMineralWaterPlant,
    icon: FiDroplet,
  },
  {
    label: 'Water Solutions',
    title: 'RO Water Plant',
    description: 'Reliable RO treatment lines engineered for purity, uptime and efficient operating cost.',
    capacity: '500 LPH to 20,000 LPH',
    image: featuredRoWaterPlant,
    icon: FiActivity,
  },
  {
    label: 'Juice Processing',
    title: 'Juice Plant',
    description: 'Fruit beverage processing and filling solutions from blending to hot-fill and packaging.',
    capacity: '1,000 to 12,000 BPH',
    image: featuredJuicePlant,
    icon: FiPackage,
  },
  {
    label: 'Carbonated Systems',
    title: 'Carbonated Drink Plant',
    description: 'Integrated carbonation, chilling, filling and capping systems for sparkling beverage brands.',
    capacity: '3,000 to 18,000 BPH',
    image: featuredCarbonatedDrinkPlant,
    icon: FiZap,
  },
  {
    label: 'Filling Systems',
    title: 'Bottle Filling Machine',
    description: 'Servo-controlled filling systems optimized for PET, glass and custom bottle formats.',
    capacity: '24 to 72 heads',
    image: featuredBottleFillingMachine,
    icon: FiSettings,
  },
  {
    label: 'Packaging Systems',
    title: 'Packing Line',
    description: 'Shrink wrapping, carton packing and conveyor automation built for high-volume dispatch.',
    capacity: 'Custom line integration',
    image: featuredPackingLine,
    icon: FiBox,
  },
]

export const whyChooseUs = [
  'Complete Turnkey Solutions',
  'Experienced Engineers',
  'Advanced Technology',
  'Cost Effective Execution',
  'Timely Delivery',
  'Long-Term Support',
]

export const services = [
  {
    title: 'Plant Consultancy',
    description: 'Feasibility, budgeting, utility planning and commercialization strategy for new beverage ventures.',
    icon: FiClipboard,
  },
  {
    title: 'Plant Design',
    description: 'Process design, layout engineering and hygienic flow planning that balances efficiency with safety.',
    icon: FiLayers,
  },
  {
    title: 'Machinery Selection',
    description: 'Choosing the right equipment stack for treatment, mixing, filling, labelling and packing.',
    icon: FiCpu,
  },
  {
    title: 'Installation',
    description: 'On-site execution with structured deployment, alignment, testing and operator handover.',
    icon: FiTool,
  },
  {
    title: 'Automation',
    description: 'PLC, HMI and instrumentation integration for modern, data-aware production lines.',
    icon: FiSettings,
  },
  {
    title: 'Quality Control',
    description: 'Process safeguards, testing checkpoints and documentation support for dependable output.',
    icon: FiShield,
  },
  {
    title: 'Commissioning',
    description: 'Performance validation, trial runs and controlled go-live with production benchmarks.',
    icon: FiTrendingUp,
  },
  {
    title: 'AMC Support',
    description: 'Annual maintenance planning, emergency assistance and process upgrades to protect uptime.',
    icon: FiHeadphones,
  },
]

export const products = [
  {
    category: 'Water',
    title: 'NexGen Pure Water',
    description: 'Clean and refreshing packaged drinking water with advanced filtration for daily supply, retail and events.',
    capacity: '250ml, 500ml, 1L, 2L, 20L jars',
    sizes: ['250ml', '500ml', '1L', '2L', '20L Jar'],
    features: ['Multi-stage filtration', 'Crystal clear taste', 'Bulk supply available'],
    image: waterProductVisual,
    accent: 'from-sky-100 via-white to-blue-50',
  },
  {
    category: 'Soft Drinks',
    title: 'Jeera Masala',
    description: 'Bold jeera masala soft drink with a spicy refreshing taste ideal for stores, functions and summer sales.',
    capacity: '250ml, 300ml, 600ml',
    sizes: ['250ml', '300ml', '600ml'],
    features: ['Masala flavor', 'Party and shop supply', 'Available in bulk orders'],
    image: jeeraProductVisual,
    accent: 'from-orange-100 via-white to-amber-50',
  },
  {
    category: 'Soft Drinks',
    title: 'Mango Juice',
    description: 'Smooth mango beverage with a bright fruity profile for cafes, retailers and distribution partners.',
    capacity: '250ml, 600ml, 1L',
    sizes: ['250ml', '600ml', '1L'],
    features: ['Rich mango taste', 'Ready for retail supply', 'Attractive bottle packaging'],
    image: mangoProductVisual,
    accent: 'from-amber-100 via-white to-orange-50',
  },
  {
    category: 'Soft Drinks',
    title: 'Cola Classic',
    description: 'Classic cola soft drink with strong fizz and familiar taste for regular market and wholesale delivery.',
    capacity: '300ml, 750ml, 1.25L',
    sizes: ['300ml', '750ml', '1.25L'],
    features: ['Strong carbonation', 'Retail-ready bottle design', 'Fast wholesale fulfilment'],
    image: colaProductVisual,
    accent: 'from-rose-100 via-white to-red-50',
  },
  {
    category: 'Soft Drinks',
    title: 'Lemon Fizz',
    description: 'Lemon-based fizzy drink with a crisp sparkling finish for youth-focused and impulse-buy channels.',
    capacity: '250ml, 600ml, 1L',
    sizes: ['250ml', '600ml', '1L'],
    features: ['Fresh lemon profile', 'Sharp fizz', 'Retail and event supply'],
    image: lemonProductVisual,
    accent: 'from-lime-100 via-white to-green-50',
  },
]

export const achievements = [
  { label: 'Projects Delivered', value: 120, suffix: '+' },
  { label: 'Cities Served', value: 28, suffix: '+' },
  { label: 'Client Retention', value: 96, suffix: '%' },
  { label: 'Response Commitment', value: 24, suffix: ' hrs' },
]

export const values = [
  'Integrity & Transparency',
  'Customer Satisfaction',
  'Innovation & Excellence',
  'Quality & Safety',
  'Commitment & Support',
]

export const timeline = [
  { year: '2020', title: 'Foundation', description: 'NexGen launched with a focus on turnkey water and beverage consulting.' },
  { year: '2022', title: 'Pan India Expansion', description: 'Broadened support footprint and installation capability across multiple states.' },
  { year: '2024', title: 'Advanced Automation', description: 'Expanded into integrated control systems and productivity-focused upgrades.' },
  { year: '2026', title: 'Growth Partner', description: 'Positioned as a long-term operations partner for emerging and established brands.' },
]

export const visuals = {
  hero: heroVisual,
  process: processVisual,
  contact: contactVisual,
}
