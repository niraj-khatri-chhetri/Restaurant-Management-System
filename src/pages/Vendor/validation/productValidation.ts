// import * as Yup from 'yup';
// import { validationSchemas } from '@validation/commonSchemas';

// export const getProductValidationSchema = (categoryVariants: any[]) =>
//   Yup.object().shape({
//     title: validationSchemas.dynamicName('Title'),
//     discount: validationSchemas.dynamicNumber('Discount'),
//     description: validationSchemas.description,
//     category: validationSchemas.dynamicName('Category'),

//     hasVariants: validationSchemas.boolean,

//     // Dynamically build schema based on categoryVariants
//     variantState: Yup.object(
//       (categoryVariants || []).reduce((acc: any, variant: any) => {
//         acc[variant.name] = Yup.array()
//           .of(Yup.string().trim())
//           .min(1, `${variant.name} is required`)
//           .required(`${variant.name} is required`);
//         return acc;
//       }, {} as Record<string, Yup.AnySchema>)
//     ),

//     variants: Yup.array().of(
//       Yup.object({
//         price: validationSchemas.dynamicNumber('Price'),
//         sku: validationSchemas.dynamicName('SKU'),
//         stock: validationSchemas.dynamicNumber('Stock'),
//       })
//     ),
//   });

import * as Yup from 'yup';
import { validationSchemas } from '@validation/commonSchemas';

export const getProductValidationSchema = (categoryVariants: any[]) =>
  Yup.object().shape({
    // Basic fields
    title: validationSchemas.dynamicName('Title'),
    discount: validationSchemas.dynamicNumber('Discount'),
    description: validationSchemas.description,
    category: validationSchemas.dynamicName('Category'),
    brand: validationSchemas.dynamicName('Brand'),
    tags: validationSchemas.optionString,

    // Toggle for variants
    hasVariants: validationSchemas.boolean,

    // Variant State (dynamic based on categoryVariants)
    variantState: Yup.mixed().when('hasVariants', {
      is: true,
      then: () =>
        Yup.object(
          (categoryVariants || []).reduce(
            (acc: Record<string, Yup.AnySchema>, variant: any) => {
              acc[variant.name] = Yup.array()
                .of(Yup.string().trim())
                .min(1, `${variant.name} is required`)
                .required(`${variant.name} is required`);
              return acc;
            },
            {}
          )
        ),
      otherwise: () => Yup.mixed().strip(), // ignore if no variants
    }),

    // Variants (array of objects)
    variants: Yup.array().when('hasVariants', {
      is: true,
      then: () =>
        Yup.array().of(
          Yup.object().shape({
            price: validationSchemas.dynamicNumber('Price'),
            sku: validationSchemas.dynamicName('SKU'),
            stock: validationSchemas.dynamicNumber('Stock'),
          })
        ),
      otherwise: () => Yup.array().strip(), // ignore if no variants
    }),
  });
