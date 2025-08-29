import { useFormik } from 'formik';
import { CategoryFormValues } from './CreateCategory';
import SectionWrapper from '@components/Wrapper/SectionWrapper';
import Row from '@components/Wrapper/Row';
import Input from '@components/Input';
import { getFormikErrorMessage } from '@utils/helpers';
import MultiSelect from '@components/Input/MultiSelect';
import Switch from '@components/Input/Switch';
import Button from '@components/Button/Button';
import { Plus, Trash2 } from 'lucide-react';

export interface VariantOption {
  _id: string | number;
  label: string;
  value: string;
}

export interface Variant {
  name: string;
  type?: string;
  options: string[] | VariantOption[];
  isRequired: boolean;
  displayOrder: number;
}

interface TemplateSectionProps {
  title: string;
  values: Variant[];
  baseName: keyof CategoryFormValues;
  setFieldValue: (field: string, value: any) => void;
  formik: ReturnType<typeof useFormik<CategoryFormValues>>;
  addTemplate: (key: keyof CategoryFormValues) => void;
  removeVariant: (key: keyof CategoryFormValues, index: number) => void;
}

const TemplateSection: React.FC<TemplateSectionProps> = ({
  title,
  values,
  baseName,
  setFieldValue,
  formik,
  addTemplate,
  removeVariant,
}) => {
  console.log('🚀 ~ TemplateSection ~ values:', values);
  const { errors, touched } = formik;

  return (
    <SectionWrapper
      className="lg:p-4 p-2 shadow-sm border rounded-xl mb-6"
      title={title}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:p-6 lg:p-2">
        {values.map((item, index) => (
          <Row
            className="mb-4 relative rounded-md bg-gray-50 border p-4"
            column={1}
            key={index}
          >
            {index > 0 && (
              <span
                onClick={() => removeVariant(baseName, index)}
                className=" border rounded-md shadow-sm p-1.5 bg-white absolute top-2 right-2"
              >
                <Trash2 className="h-5 w-5 text-red-500 transition-all cursor-pointer hover:text-red-700" />
              </span>
            )}

            <Row column={2}>
              {/* Name */}
              <Input
                id={`${baseName}[${index}].name`}
                name={`${baseName}[${index}].name`}
                type="text"
                placeholder={`Enter ${title.toLowerCase()} name`}
                label={`${title} Name`}
                onChange={formik.handleChange}
                value={item.name}
                formik={formik}
                isRequired
                errorMessage={getFormikErrorMessage(
                  `${baseName}[${index}].name`,
                  errors,
                  touched
                )}
                margin=""
              />

              {/* Required Toggle */}
              <Switch
                label="Is Required"
                defaultChecked={item.isRequired}
                onChange={() =>
                  setFieldValue(
                    `${baseName}[${index}].isRequired`,
                    !item.isRequired
                  )
                }
                isChecked={item.isRequired}
                className="mt-5"
              />
            </Row>

            <MultiSelect
              label={`${title} Options`}
              options={[]}
              value={(item.options || []).map((opt) => ({
                value: opt,
                text: opt,
              }))}
              onChange={(selectedOptions) =>
                setFieldValue(
                  `${baseName}[${index}].options`,
                  selectedOptions.map((opt) => opt.value)
                )
              }
              allowCustom={true}
              errorMessage={getFormikErrorMessage(
                `${baseName}[${index}].options`,
                errors,
                touched
              )}
            />
            {/* Options */}
          </Row>
        ))}
      </div>
      <div className="sm:p-6 lg:p-2">
        <Button
          type="button"
          text="Add more"
          variant="primary"
          size="sm"
          icon={<Plus className="w-5 h-5" />}
          rounded="full"
          onClick={() => addTemplate(baseName)}
        />
      </div>
    </SectionWrapper>
  );
};

export default TemplateSection;
