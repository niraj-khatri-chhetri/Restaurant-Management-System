import * as Yup from 'yup';
import { validationSchemas } from '@validation/commonSchemas';

export const getProductValidationSchema = (categoryVariants: any[]) =>
  Yup.object().shape({
    title: validationSchemas.dynamicName('Title'),
    discount: validationSchemas.dynamicNumber('Discount'),
    description: validationSchemas.description,
    category: validationSchemas.dynamicName('Category'),

    // Dynamically build schema based on categoryVariants
    variantState: Yup.object(
      (categoryVariants || []).reduce((acc: any, variant: any) => {
        acc[variant.name] = Yup.array()
          .of(Yup.string().trim())
          .min(1, `${variant.name} is required`)
          .required(`${variant.name} is required`);
        return acc;
      }, {} as Record<string, Yup.AnySchema>)
    ),

    variants: Yup.array().of(
      Yup.object({
        price: validationSchemas.dynamicNumber('Price'),
        sku: validationSchemas.dynamicName('SKU'),
        stock: validationSchemas.dynamicNumber('Stock'),
      })
    ),
  });
