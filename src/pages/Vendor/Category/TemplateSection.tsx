import { useFormik } from 'formik';
import { CategoryFormValues } from './CreateCategory';
import SectionWrapper from '../../../components/Wrapper/SectionWrapper';
import Row from '../../../components/Wrapper/Row';
import Input from '../../../components/Input';
import { getFormikErrorMessage } from '../../../utils/helpers';
import MultiSelect from '../../../components/Input/MultiSelect';
import Switch from '../../../components/Input/Switch';
import Button from '../../../components/Button/Button';
import { Plus } from 'lucide-react';

export interface Variant {
  name: string;
  type?: string;
  options: string[];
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
}

const TemplateSection: React.FC<TemplateSectionProps> = ({
  title,
  values,
  baseName,
  setFieldValue,
  formik,
  addTemplate,
}) => {
  const { errors, touched } = formik;

  return (
    <SectionWrapper
      className="p-4 shadow-sm border rounded-xl mb-6"
      title={title}
    >
      {values.map((item, index) => (
        <Row
          className="mb-4 border-primary-200 border rounded-md bg-primary-50 p-6"
          column={2}
          key={index}
        >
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
          />

          {/* Options */}
          <MultiSelect
            label={`${title} Options`}
            options={[]} // dynamic options if needed
            defaultSelected={item.options.map((opt) => ({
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
          />
        </Row>
      ))}

      <div className="ml-auto">
        <Button
          type="button"
          text="Add more"
          variant="primary"
          className="mt-2"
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
