import React, { useMemo, useRef, useState } from 'react';
import { useFormik } from 'formik';

import Input from '@components/Input';
import { ProductFormValues } from 'types/product';
import Button from '@components/Button/Button';
import { Plus, X } from 'lucide-react';
import { getFormikErrorMessage } from '@utils/helpers';

interface ProductVariantSectionProps {
  formik: ReturnType<typeof useFormik<ProductFormValues>>;
}

const ProductVariantSection: React.FC<ProductVariantSectionProps> = ({
  formik,
}) => {
  const { values, handleChange, setFieldValue, errors, touched } = formik;

  // Refs for file inputs
  const fileInputRefs = useRef<HTMLInputElement[]>([]);

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const variantKeys = useMemo(
    () => Object.keys(values?.variantState || {}),
    [values?.variantState]
  );

  return (
    <>
      <div className="rounded-md border border-neutral-200 shadow-sm dark:border-neutral-800 bg-white dark:bg-neutral-950 w-full">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-md border-collapse">
            <thead className="bg-neutral-100 dark:bg-neutral-900">
              <tr>
                <th className="px-4 py-2 text-left font-medium border-r">
                  S.N.
                </th>
                {variantKeys.map((key) => (
                  <th
                    key={key}
                    className="px-4 py-2 text-left font-medium border-r"
                  >
                    {key}
                  </th>
                ))}
                <th className="px-4 py-2 text-left font-medium border-r">
                  SKU
                </th>
                <th className="px-4 py-2 text-left font-medium border-r">
                  Price
                </th>
                <th className="px-4 py-2 text-left font-medium border-r">
                  Stock
                </th>
                <th className="px-4 py-2 text-left font-medium border-r">
                  Image
                </th>
                <th className="px-4 py-2 text-left font-medium">Active</th>
              </tr>
            </thead>
            <tbody>
              {values?.variants?.map((variant, rowIndex) => (
                <tr key={rowIndex} className="border-b last:border-0">
                  <td className="px-4 py-2 border-r">{rowIndex + 1}</td>

                  {/* Dynamic attributes */}
                  {variantKeys.map((key) => (
                    <td key={key} className="px-4 py-2 border-r">
                      {variant.variantAttributes?.[key] ?? '-'}
                    </td>
                  ))}

                  {/* SKU */}
                  <td className="px-4 py-2 border-r">
                    <Input
                      type="text"
                      name={`variants[${rowIndex}].sku`}
                      id={`variants[${rowIndex}].sku`}
                      placeholder="Enter sku"
                      onChange={handleChange}
                      value={variant.sku}
                      formik={formik}
                      isRequired
                      margin="mb-0"
                      errorMessage={getFormikErrorMessage(
                        `variants[${rowIndex}].sku`,
                        errors,
                        touched
                      )}
                    />
                  </td>

                  {/* Price */}
                  <td className="px-4 py-2 border-r">
                    <Input
                      type="number"
                      name={`variants[${rowIndex}].price`}
                      id={`variants[${rowIndex}].price`}
                      placeholder="Enter price"
                      onChange={handleChange}
                      value={variant.price}
                      formik={formik}
                      isRequired
                      margin="mb-0"
                      errorMessage={getFormikErrorMessage(
                        `variants[${rowIndex}].price`,
                        errors,
                        touched
                      )}
                    />
                  </td>

                  {/* Stock */}
                  <td className="px-4 py-2 border-r">
                    <Input
                      type="number"
                      name={`variants[${rowIndex}].stock`}
                      id={`variants[${rowIndex}].stock`}
                      placeholder="Enter stock"
                      onChange={handleChange}
                      value={variant.stock}
                      formik={formik}
                      isRequired
                      margin="mb-0"
                      errorMessage={getFormikErrorMessage(
                        `variants[${rowIndex}].stock`,
                        errors,
                        touched
                      )}
                    />
                  </td>

                  {/* Image Upload */}
                  <td className="px-4 py-2 border-r">
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        className="hidden"
                        id={`file-input-${rowIndex}`}
                        ref={(el) => (fileInputRefs.current[rowIndex] = el!)}
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFieldValue(`variants[${rowIndex}].images`, [
                              ...values.variants[rowIndex]?.images,
                              file,
                            ]);
                          }
                        }}
                      />

                      <Button
                        text="Upload"
                        size="sm"
                        variant="secondary"
                        rounded="full"
                        icon={<Plus />}
                        onClick={() => fileInputRefs.current[rowIndex]?.click()}
                      />

                      {/* {variant.images?.length > 0 ? (
                        <Button
                          text="Preview"
                          size="sm"
                          variant="lightPrimary"
                          rounded="full"
                          onClick={() => setPreviewImage(variant.images[0])}
                        />
                      ) : (
                        <Button
                          text="Upload"
                          size="sm"
                          variant="secondary"
                          rounded="full"
                          icon={<Plus />}
                          onClick={() =>
                            document
                              .getElementById(`file-input-${rowIndex}`)
                              ?.click()
                          }
                        />
                      )} */}
                    </div>
                  </td>

                  {/* Active Checkbox */}
                  <td className="px-4 py-2 text-center">
                    <input
                      type="checkbox"
                      name={`variants[${rowIndex}].isActive`}
                      checked={!!variant.isActive}
                      onChange={handleChange}
                      className="w-4 h-4 cursor-pointer text-primary"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
          <div className="relative bg-white dark:bg-neutral-900 p-4 rounded-lg shadow-lg max-w-lg w-full">
            <button
              className="absolute top-2 right-2 text-neutral-600 dark:text-neutral-300 hover:text-red-500"
              onClick={() => setPreviewImage(null)}
            >
              <X size={20} />
            </button>
            <img
              src={previewImage}
              alt="Preview"
              className="max-h-[80vh] mx-auto rounded"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ProductVariantSection;
