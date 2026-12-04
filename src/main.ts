import type { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import calculateTax from "./utils/taxCalculator";

const inventory: Product[] = [
  new PhysicalProduct("PHY-101", "Mechanical Keyboard", 120, 0.85),
  new DigitalProduct("DIG-202", "TypeScript Mastery Course", 50, 1250),
];

for (const item of inventory) {
  console.log(item.displayDetails());

  if (item instanceof PhysicalProduct) {
    console.log(`Weight: ${item.formattedWeight}`);
  } else if (item instanceof DigitalProduct) {
    console.log(`File Size: ${item.formattedFileSize}`);
  }

  const finalPrice = calculateTax(item);
  console.log(`Price with Tax: $${finalPrice.toFixed(2)}`);
  console.log("---");
}