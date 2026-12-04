import type { Product } from "../models/Product";

function calculateTax(product: Product): number {
  return product.getPriceWithTax();
}

export = calculateTax;