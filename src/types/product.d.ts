export interface ProductVariant {
  variantAttributes: Record<string, string[]>;
  sku: string;
  price: number | null;
  stock: number | null;
  images: any;
  isActive: boolean;
}

export interface ProductFormValues {
  title: string;
  price: number | null;
  discount: number | null;
  stock: number | null;
  description: string;
  parent: string | undefined;
  variants: ProductVariant[];
}
