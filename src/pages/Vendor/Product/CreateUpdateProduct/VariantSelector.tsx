import SectionWrapper from '@components/Wrapper/SectionWrapper';
import React, { useEffect, useState } from 'react';

import { Variant } from '@pages/Vendor/Category/CreateUpdateCategory/TemplateSection';
import Dropdown from '@components/Dropdown/Dropdown';
import { useDataOverlay as useVariantToggle } from '@hooks/useModal';

interface VariantSelectorProps {
  categoryVariants: Variant[];
  setFieldValue: (field: string, value: any) => void;
  values: any;
}

const normalizeVariants = (variants: any[]): Variant[] => {
  return variants.map((variant) => ({
    ...variant,
    options: (variant.options || []).map((option: string, index: number) => ({
      _id: `${variant.name}-${index}`,
      label: option,
      value: option,
    })),
  }));
};

const getEmptyVariants = (variants: Variant[]) => {
  return variants.map((variant) => ({ ...variant, options: [] }));
};

const VariantSelection: React.FC<VariantSelectorProps> = ({
  categoryVariants,
  setFieldValue,
  values,
}) => {
  const [selectedItems, setSelectedItems] = useState([]);

  const { overlay: toggle, toggleOverlay: onToggle } = useVariantToggle();

  const normalizedVariants = normalizeVariants(categoryVariants);

  const [variantTemplates, setVariantTemplates] = useState(
    getEmptyVariants(normalizedVariants)
  );
  console.log('🚀 ~ VariantSelection ~ variantTemplates:', variantTemplates);

  // const handleMultiSelect = (variantName: any, options: any) => {
  //   setSelectedItems(options);

  //   if (options.length > 0) {
  //     options.forEach((option: any, index: number) => {
  //       const fieldPath = `variants.[${index}].variantAttributes.${variantName}`;
  //       setFieldValue(fieldPath, option.value);
  //     });
  //   }
  // };

  // const handleOptionChange = (variantName: any, option: any) => {
  //   const fieldPath = `variants[0].variantAttributes.${variantName}`;
  //   setFieldValue(fieldPath, option?.value || '');
  //   onToggle(null, variantName);
  // };

  const handleMultiSelect = (variantName: any, options: any) => {
    setSelectedItems(options);

    const variantTemplatesValue = variantTemplates.map((variant) =>
      variant.name === variantName
        ? { ...variant, options: options.map((option: any) => option.value) }
        : variant
    );

    setVariantTemplates(variantTemplatesValue);
  };

  const handleOptionChange = (variantName: string, option: any) => {
    const variantTemplatesValue = variantTemplates.map((variant) =>
      variant.name === variantName ? { ...variant, options: option } : variant
    );
    setVariantTemplates(variantTemplatesValue);
  };

  return (
    <SectionWrapper
      className="lg:p-6 p-4 border rounded-2xl bg-white dark:bg-gray-800"
      title="Select Variant"
    >
      <div className="grid grid-cols-1 ">
        {normalizedVariants.map((variant: any, index: number) => {
          // const currentSelected = selectedOptionsByVariant[variant.name] || '';

          const currentSelected =
            values?.variants?.[0].variantAttributes?.[variant.name] || '';

          if (variant.type === 'multi-select') {
            return (
              <Dropdown
                label={variant?.name}
                data={variant?.options}
                selectedItems={selectedItems}
                multi
                handleSelect={(options) =>
                  handleMultiSelect(variant?.name, options)
                }
                isOpen={toggle?.type === variant?.name}
                onClick={() => onToggle(null, variant.name)}
              />
            );
          }

          return (
            <Dropdown
              label={variant?.name}
              data={variant?.options}
              selectedItem={
                variant.options.find(
                  (opt: any) => opt.value === currentSelected
                ) || null
              }
              handleSelect={(item: any) => {
                handleOptionChange(variant?.name, item);
              }}
              isOpen={toggle?.type === variant?.name}
              onClick={() => onToggle(null, variant.name)}
            />
          );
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
        })}
      </div>
    </SectionWrapper>
  );
};

export default VariantSelection;
