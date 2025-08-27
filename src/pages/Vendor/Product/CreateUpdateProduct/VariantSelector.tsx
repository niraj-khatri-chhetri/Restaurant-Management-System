import SectionWrapper from '@components/Wrapper/SectionWrapper';
import React, { useState, useEffect } from 'react';
import Checkbox from '@components/Input/CheckBox/Checkbox';
import clsx from 'clsx';
import { Variant } from '@pages/Vendor/Category/CreateUpdateCategory/TemplateSection';

interface VariantSelectorProps {
  categoryVariants: Variant[];
  setFieldValue: (field: string, value: any) => void;
  values: any;
}

const VariantSelection: React.FC<VariantSelectorProps> = ({
  categoryVariants,
  setFieldValue,
  values,
}) => {
  // Initialize selected options from form values if they exist
  const initializeSelectedOptions = () => {
    const options: Record<string, string[]> = {};
    categoryVariants.forEach((variant, index) => {
      const fieldPath = `variants[0].variantAttributes.${variant.name}`;
      options[variant.name] =
        values?.variants?.[0]?.variantAttributes?.[variant.name] || [];
    });
    return options;
  };

  const [selectedOptionsByVariant, setSelectedOptionsByVariant] = useState<
    Record<string, string[]>
  >(initializeSelectedOptions);

  // Update local state when form values change
  useEffect(() => {
    setSelectedOptionsByVariant(initializeSelectedOptions());
  }, [categoryVariants, values]);

  const handleOptionChange = (
    variantName: string,
    option: string,
    isChecked: boolean
  ) => {
    setSelectedOptionsByVariant((prev) => {
      const currentOptions = prev[variantName] || [];
      let newOptions: string[];

      if (isChecked) {
        newOptions = [...currentOptions, option];
      } else {
        newOptions = currentOptions.filter((o) => o !== option);
      }

      // Update Formik field value
      const fieldPath = `variants[0].variantAttributes.${variantName}`;
      setFieldValue(fieldPath, newOptions);

      return {
        ...prev,
        [variantName]: newOptions,
      };
    });
  };

  return (
    <SectionWrapper
      className="lg:p-6 p-4 border rounded-2xl bg-white dark:bg-gray-800"
      title="Select Variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categoryVariants.map((variant: Variant, index: number) => {
          const currentSelectedOptions =
            selectedOptionsByVariant[variant.name] || [];

          return (
            <div
              key={index}
              className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-700 p-4 transition-all duration-200 bg-gray-50 dark:bg-gray-900"
            >
              {/* Variant Title */}
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                {variant?.name}
              </span>

              {/* Options */}
              <div className="flex flex-wrap gap-3">
                {(variant.options || []).map((option, idx) => (
                  <label
                    key={idx}
                    className={clsx(
                      'flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all duration-200',
                      ' dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:bg-primary-50 hover:border-primary-300',
                      currentSelectedOptions.includes(option)
                        ? 'bg-primary-50 border-primary-300 dark:bg-primary-900 dark:border-primary-600'
                        : 'bg-white'
                    )}
                  >
                    <Checkbox
                      label=""
                      checked={currentSelectedOptions.includes(option)}
                      onChange={(e) => {
                        handleOptionChange(variant.name, option, e);
                      }}
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default VariantSelection;
