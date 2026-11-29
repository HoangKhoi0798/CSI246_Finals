export function validateProductInput(input: {
  name: string;
  category: string;
  price: number;
  stock: number;
}): string | null {
  if (!input.name || !input.name.trim()) {
    return "Product name cannot be empty.";
  }
  if (!input.category || !input.category.trim()) {
    return "Category cannot be empty.";
  }
  if (!Number.isFinite(input.price) || input.price < 0) {
    return "Price cannot be negative.";
  }
  if (!Number.isInteger(input.stock) || input.stock < 0) {
    return "Stock quantity must be a non-negative whole number.";
  }
  return null;
}

export function validateStockDeduction(
  availableStock: number,
  quantity: number,
): string | null {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return "Quantity to deduct must be greater than zero.";
  }
  if (quantity > availableStock) {
    return `Insufficient stock. Only ${availableStock} unit(s) available.`;
  }
  return null;
}
