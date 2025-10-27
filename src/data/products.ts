import productDrill from "@/assets/product-drill.jpg";
import productGrinder from "@/assets/product-grinder.jpg";
import productWrench from "@/assets/product-wrench.jpg";
import productHammerDrill from "@/assets/product-hammer-drill.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  inStock: boolean;
  specs: Record<string, string>;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Professional Electric Drill 850W",
    description: "High-performance electric drill with variable speed control and ergonomic design. Perfect for both professional and home use.",
    price: 89.99,
    originalPrice: 129.99,
    image: productDrill,
    category: "Power Tools",
    brand: "PowerPro",
    inStock: true,
    specs: {
      Power: "850W",
      "Chuck Size": "13mm",
      "No Load Speed": "0-3000 RPM",
      Weight: "2.1kg",
    },
  },
  {
    id: "2",
    name: "Angle Grinder 900W",
    description: "Robust angle grinder with safety guard and auxiliary handle for precise cutting and grinding operations.",
    price: 75.50,
    originalPrice: 99.99,
    image: productGrinder,
    category: "Power Tools",
    brand: "JoyFincer",
    inStock: true,
    specs: {
      Power: "900W",
      "Disc Size": "125mm",
      "No Load Speed": "11000 RPM",
      Weight: "2.3kg",
    },
  },
  {
    id: "3",
    name: "Cordless Impact Wrench 18V",
    description: "Powerful cordless impact wrench with brushless motor and LED work light. Includes battery and charger.",
    price: 159.99,
    originalPrice: 199.99,
    image: productWrench,
    category: "Power Tools",
    brand: "CorpWest",
    inStock: true,
    specs: {
      Voltage: "18V",
      "Max Torque": "320 Nm",
      "Battery Capacity": "4.0Ah",
      Weight: "1.8kg",
    },
  },
  {
    id: "4",
    name: "Rotary Hammer Drill 1050W",
    description: "Heavy-duty rotary hammer with three operating modes for drilling, hammer drilling and chiseling.",
    price: 199.99,
    image: productHammerDrill,
    category: "Power Tools",
    brand: "JoHL",
    inStock: true,
    specs: {
      Power: "1050W",
      "Impact Energy": "3.5J",
      "Chuck Type": "SDS-Plus",
      Weight: "3.2kg",
    },
  },
  {
    id: "5",
    name: "Circular Saw 1400W",
    description: "Professional circular saw with laser guide and dust extraction port for clean, precise cuts.",
    price: 119.99,
    originalPrice: 149.99,
    image: productDrill,
    category: "Power Tools",
    brand: "PowerPro",
    inStock: true,
    specs: {
      Power: "1400W",
      "Blade Size": "190mm",
      "Cutting Depth": "65mm",
      Weight: "4.5kg",
    },
  },
  {
    id: "6",
    name: "Reciprocating Saw 1200W",
    description: "Versatile reciprocating saw for demolition and rough cutting work in wood and metal.",
    price: 95.00,
    image: productGrinder,
    category: "Power Tools",
    brand: "JoyFincer",
    inStock: false,
    specs: {
      Power: "1200W",
      "Stroke Length": "28mm",
      "Strokes per Minute": "0-2800",
      Weight: "3.6kg",
    },
  },
  {
    id: "7",
    name: "Random Orbital Sander 450W",
    description: "Efficient orbital sander with dust collection system for smooth finishing on various surfaces.",
    price: 65.99,
    originalPrice: 85.99,
    image: productWrench,
    category: "Power Tools",
    brand: "CorpWest",
    inStock: true,
    specs: {
      Power: "450W",
      "Orbit Diameter": "5mm",
      "Pad Size": "150mm",
      Weight: "2.4kg",
    },
  },
  {
    id: "8",
    name: "Heat Gun 2000W",
    description: "Dual temperature heat gun for paint stripping, shrink wrapping and general heating applications.",
    price: 45.99,
    image: productHammerDrill,
    category: "Power Tools",
    brand: "JoHL",
    inStock: true,
    specs: {
      Power: "2000W",
      "Temperature Range": "300-600°C",
      "Airflow": "500 L/min",
      Weight: "0.9kg",
    },
  },
];
