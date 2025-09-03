export interface ProductVariant {
  variantAttributes: Record<string, string>;
  sku: string;
  price: number | null;
  stock: number | null;
  images: any;
  isActive: boolean;
}

export interface ProductFormValues {
  title: string;
  discount: number | null;
  description: string;
  category: string | undefined | null;
  variants?: ProductVariant[];
  variantState?: Record<string, string | string[]>;
  hasVariants: boolean;
  tags: string[];
  brand: string;
}
