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

export const getEmptyVariantState = (categoryVariants: any) => {
  const attributes: Record<string, string | string[]> = {};

  (categoryVariants || []).forEach((variant: any) => {
    attributes[variant.name] = [];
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
    hasVariants: false,
    description: '',
    brand: '',
    tags: [],
  };

  const variantTemplates = {
    variantAttributes: initializeVariantAttributes,
    sku: '',
    price: null,
    stock: null,
    images: [],
    isActive: true,
    isOpen: false,
  };

  const initialValues: ProductFormValues = {
    // category: selectedCategory?._id,
    category: null,

    ...basicInfo,

    // variants: [variantTemplates],

    // variantState: getEmptyVariantState(categoryVariants),

    ...(basicInfo.hasVariants && {
      variants: [variantTemplates],
      variantState: getEmptyVariantState(categoryVariants),
    }),
  };
  return initialValues;
};

// export type StepStatus = 'notStarted' | 'inProgress' | 'complete' | 'error';

// interface StepState {
//   step: number;
//   status: StepStatus;
// }

// export const getStepStatus = (
//   values: any,
//   errors: any,
//   touched: any
// ): StepState[] => {
//   const steps: StepState[] = [];

//   // Step 1: Basic info
//   const step1Fields = ['title', 'discount', 'description'];
//   const step1Touched = step1Fields.some((f) => touched[f]);
//   const step1Errors = step1Fields.some((f) => errors[f]);
//   const step1Complete = step1Fields.every((f) => values[f]);
//   steps.push({
//     step: 1,
//     status: step1Errors
//       ? 'error'
//       : step1Complete
//       ? 'complete'
//       : step1Touched
//       ? 'inProgress'
//       : 'notStarted',
//   });

//   // Step 2: Category + VariantState
//   const step2Fields = ['category', 'variantState'];
//   const step2Touched = step2Fields.some((f) => touched[f]);
//   const step2Errors = step2Fields.some((f) => errors[f]);
//   const step2Complete =
//     Boolean(values.category) &&
//     values.variantState &&
//     Object.values(values.variantState).every((v: string[] | string) =>
//       Array.isArray(v) ? v.length > 0 : !!v
//     );
//   steps.push({
//     step: 2,
//     status: step2Errors
//       ? 'error'
//       : step2Complete
//       ? 'complete'
//       : step2Touched
//       ? 'inProgress'
//       : 'notStarted',
//   });

//   // Step 3: Variants
//   const step3Touched = touched.variants;
//   const step3Errors = errors.variants;
//   const step3Complete =
//     values.variants &&
//     values.variants.length > 0 &&
//     values.variants.every(
//       (v: any) =>
//         v.sku &&
//         v.price !== null &&
//         v.stock !== null &&
//         v.images &&
//         v.images.length > 0
//     );
//   steps.push({
//     step: 3,
//     status: step3Errors
//       ? 'error'
//       : step3Complete
//       ? 'complete'
//       : step3Touched
//       ? 'inProgress'
//       : 'notStarted',
//   });

//   return steps;
// };
