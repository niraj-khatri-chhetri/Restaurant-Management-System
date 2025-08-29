import { useMemo } from 'react';
import { CategoryHierarchy, Variant } from 'types/category';
import { ProductFormValues } from 'types/product';

interface ProductIntialValues {
  categoryVariants: Variant[];
  selectedCategory: CategoryHierarchy | null | undefined;
}

export const getEmptyVariantAttributes = (categoryVariants: any) => {
  const attributes: Record<string, string> = {};
  (categoryVariants || []).forEach((variant: any) => {
    attributes[variant.name] = '';
  });
  return attributes;
};

export const getProductInitialValues = ({
  categoryVariants,
  selectedCategory,
}: ProductIntialValues) => {
  //Initialize empty attributes
  const initializeVariantAttributes = useMemo(() => {
    return getEmptyVariantAttributes(categoryVariants);
  }, [categoryVariants]);

  const basicInfo = {
    title: '',
    discount: null,
    description: '',
  };

  const variantTemplates = {
    variantAttributes: initializeVariantAttributes,
    sku: '',
    price: null,
    stock: 5,
    images: ['https://example.com/images/jeans-blue-32.jpg'],
    isActive: true,
    isOpen: false,
  };

  const initialValues: ProductFormValues = useMemo(
    () => ({
      category: selectedCategory?._id,

      ...basicInfo,

      variants: [variantTemplates],
    }),
    [selectedCategory, initializeVariantAttributes]
  );

  return initialValues;
};
