import React, { useEffect, useMemo } from 'react';
import SectionWrapper from '@components/Wrapper/SectionWrapper';
import TextDropdown from '@components/Dropdown/TextDropdown';
import { Variant } from '@pages/Vendor/Category/CreateUpdateCategory/TemplateSection';
import { useDataOverlay as useVariantToggle } from '@hooks/useModal';
import { ProductFormValues } from 'types/product';
import Row from '@components/Wrapper/Row';
import { ErrorMessage, useFormik } from 'formik';
import { getFormikErrorMessage } from '@utils/helpers';

interface VariantSelectorProps {
  categoryVariants: Variant[];
  formik: ReturnType<typeof useFormik<ProductFormValues>>;
}

// Cartesian product helper
const generateCombinations = (
  attributes: Record<string, string[]>
): Record<string, string>[] => {
  const keys = Object.keys(attributes);
  if (!keys.length) return [];

  return keys.reduce<Record<string, string>[]>(
    (acc, key) => {
      const values = attributes[key] || [];
      if (!values.length) return acc;
      return acc.flatMap((prev) =>
        values.map((val) => ({ ...prev, [key]: val }))
      );
    },
    [{}]
  );
};

const VariantSelection: React.FC<VariantSelectorProps> = ({
  categoryVariants,
  formik,
}) => {
  const { values, setFieldValue, setFieldTouched, touched, errors } = formik;
  console.log('🚀 ~ VariantSelection ~ values:', values);
  const { overlay: toggle, toggleOverlay: onToggle } = useVariantToggle();

  //  Run effect whenever dropdown closes
  useEffect(() => {
    if (!toggle.isOpen && toggle.type) {
      setFieldTouched(`variantState.[${toggle.type}]`, true);
    }
  }, [toggle.isOpen, toggle.type, setFieldTouched]);

  const updateVariantOptions = (
    variantName: string,
    options: string | string[]
  ) => {
    const updatedVariantState = {
      ...values?.variantState,
      [variantName]: options,
    };

    setFieldValue('variantState', updatedVariantState);

    // Convert all values to "string arrays" before generating combinations
    const normalizedVariantState: Record<string, string[]> = Object.entries(
      updatedVariantState
    ).reduce((acc, [key, value]) => {
      acc[key] = Array.isArray(value) ? value : [value];
      return acc;
    }, {} as Record<string, string[]>);
    console.log(
      '🚀 ~ updateVariantOptions ~ normalizedVariantState:',
      normalizedVariantState
    );

    //buil variant combos

    const comboVariants = generateCombinations(normalizedVariantState);
    console.log('🚀 ~ updateVariantOptions ~ comboVariants:', comboVariants);

    const generatedVariants = comboVariants.map((attrs) => ({
      variantAttributes: attrs,
      sku: Object.values(attrs).join('-').toUpperCase(),
      price: (values.variants && values.variants[0]?.price) || 0,
      stock: (values.variants && values.variants[0]?.stock) || 0,
      images: (values.variants && values.variants[0]?.images) || [],
      isActive: true,
    }));

    setFieldValue('variants', generatedVariants);

    onToggle(null, variantName);
  };

  return (
    <SectionWrapper
      className="lg:px-6 lg:py-4 p-4 border rounded-xl bg-white dark:bg-gray-800 shadow-sm"
      title="Select Variant"
    >
      <Row column={1} className="gap-4">
        {categoryVariants.map((variant: any) => {
          const isMulti = variant.type === 'multi-select';
          return (
            <TextDropdown
              key={variant.name}
              label={variant.name}
              data={variant.options} // string[]
              multi={isMulti}
              isOpen={toggle?.type === variant.name && toggle.isOpen}
              onClick={() => onToggle(null, variant.name)}
              onChange={(options) => {
                updateVariantOptions(variant.name, options);
              }}
              errors={getFormikErrorMessage(
                `variantState.[${variant.name}]`,
                errors,
                touched
              )}
              isRequired
            />
          );
        })}
      </Row>
    </SectionWrapper>
  );
};

export default VariantSelection;

// <div
//   key={index}
//   className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-700 p-4 transition-all duration-200 bg-gray-50 dark:bg-gray-900"
// >
//   <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">
//     {variant?.name}
//   </span>

//   <div className="flex flex-wrap gap-3">
//     {(variant.options || []).map((option, idx) => (
//       <label
//         key={idx}
//         className={clsx(
//           'flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all duration-200',
//           ' dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:bg-primary-50 hover:border-primary-300',
//           currentSelected === option.value
//             ? 'bg-primary-50 border-primary-300 dark:bg-primary-900 dark:border-primary-600'
//             : 'bg-white'
//         )}
//       >
//         <Checkbox
//           label=""
//           checked={currentSelected === option.value}
//           onChange={(e) =>
//             handleOptionChange(variant.name, option.value)
//           }
//         />
//         <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
//           {option.value}
//         </span>
//       </label>
//     ))}
//   </div>
// </div>
