import { useMemo } from 'react';
import { CategoryHierarchy, Variant } from 'types/category';
import { ProductFormValues } from 'types/product';

interface ProductIntialValues {
  categoryVariants: Variant[];
  selectedCategory: CategoryHierarchy | null | undefined;
}

export const getProductInitialValues = ({
  categoryVariants,
  selectedCategory,
}: ProductIntialValues) => {
  const initializeVariantAttributes = useMemo(() => {
    const attributes: Record<string, string[]> = {};
    categoryVariants.forEach((variant: any) => {
      attributes[variant.name] = [];
    });
    return attributes;
  }, [categoryVariants]);

  const basicInfo = {
    title: '',
    price: null,
    discount: null,
    stock: null,
    description: '',
  };

  const variantTemplates = {
    variantAttributes: initializeVariantAttributes,
    sku: '',
    price: null,
    stock: null,
    images: null,
    isActive: true,
  };

  const initialValues: ProductFormValues = useMemo(
    () => ({
      parent: selectedCategory?._id,

      ...basicInfo,

      variants: [variantTemplates],
    }),
    [selectedCategory, initializeVariantAttributes]
  );

  return initialValues;
};
