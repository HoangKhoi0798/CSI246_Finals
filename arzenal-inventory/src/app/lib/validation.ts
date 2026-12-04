export function validateProductInput(input: {
  name: string;
  category: string;
  price: number;
  stock: number;
}): string | null {
  if (!input.name || !input.name.trim()) {
    return "Enter the products name.";
  }
  if (!input.category || !input.category.trim()) {
    return "Enter products category.";
  }
  if (!Number.isFinite(input.price) || input.price < 0) {
    return "Enter a valid price.";
  }
  if (!Number.isInteger(input.stock) || input.stock < 0) {
    return "Enter a valid stock amount.";
  }
  return null;
}

export function validateStockDeduction(
  availableStock: number,
  quantity: number,
): string | null {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return "Enter a valid amount for transaction.";
  }
  if (quantity > availableStock) {
    return `Insufficient amount remaining. Only ${availableStock} unit(s) available.`;
  }
  return null;
}
