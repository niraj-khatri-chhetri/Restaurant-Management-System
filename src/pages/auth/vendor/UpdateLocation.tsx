import React, { useState } from 'react';

import { FormikValues, useFormik } from 'formik';
import * as Yup from 'yup';
import { ArrowRight, Plus } from 'lucide-react';

import LocationCard from './LocationCard';
import Row from '../../../components/Wrapper/Row';
import Button from '../../../components/Button/Button';
import Toast from '../../../components/Toast/Toast';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';

import { useUpdateLocationsMutation } from '../../../store/vendor/auth';
import { useStepperContext } from '../../../context/StepperContext';
import { handleApiRequest } from '../../../utils/apiHandlers';

const weekdays = [
  { _id: 'monFri', label: 'Monday - Friday', value: 'Mon - Fri' },
  { _id: 'sunFri', label: 'Sunday - Friday', value: 'Sun - Fri' },
];

interface VendorLocation {
  location_name: string;
  address: string;
  latitude: string;
  longitude: string;
  weekdays: string;
  start_time: string;
  end_time: string;
}

// Define the interface for touched fields (FormikTouched uses partial types)
interface Touched {
  vendor_locations?: Array<Partial<VendorLocation>>;
}

// Define the interface for errors (FormikErrors uses partial types with strings)
interface Errors {
  vendor_locations?: Array<Partial<Record<keyof VendorLocation, string>>>;
}

const UpdateLocation: React.FC = () => {
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );
  const { goNext, updateFormData, STORAGE_KEY, status, updateStatus } =
    useStepperContext();

  const toggleDropdown = (index: number) => {
    setOpenDropdownIndex((prev) => (prev === index ? null : index));
  };

  const [updateLocations, { isLoading }] = useUpdateLocationsMutation();

  const validationSchema = Yup.object({
    vendor_locations: Yup.array().of(
      Yup.object().shape({
        location_name: Yup.string().required('Location name is required'),
        address: Yup.string().required('Address is required'),
        latitude: Yup.string().required('Latitude is required'),
        longitude: Yup.string().required('Longitude is required'),
        start_time: Yup.string().required('Start Time is required'),
        end_time: Yup.string().required('End Time is required'),
      })
    ),
  });

  //localstorage code
  const vendorLocationsString = sessionStorage.getItem(STORAGE_KEY);
  const vendorLocationsFromStorage = vendorLocationsString
    ? JSON.parse(vendorLocationsString)?.vendorLocations
    : [];

  const formik = useFormik<FormikValues>({
    enableReinitialize: true,
    initialValues: {
      user_id: '6874b0726841953b532fa5a5',
      vendor_locations:
        vendorLocationsFromStorage.length > 0
          ? vendorLocationsFromStorage
          : [
              {
                location_name: '',
                address: '',
                latitude: null,
                longitude: null,
                weekdays: '',
                start_time: '',
                end_time: '',
              },
            ],
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const result = await updateLocations(values).unwrap();
        Toast.success({
          message: 'Locations updated successfully!',
          position: 'top-center',
        });
        goNext();

        // ✅ Mark this step as completed in sessionStorage
        updateStatus(0, true);

        const objectToStore = {
          vendorLocations: result?.data?.vendor_locations,
        };

        updateFormData(objectToStore);
      } catch (error) {
        console.error('Error updating locations:', error);
        Toast.error({
          message: 'Failed to update locations. Please try again.',
          position: 'top-center',
        });
      }
    },
  });

  const { handleSubmit, handleChange, values, errors, touched, setFieldValue } =
    formik;

  const addLocation = () => {
    setFieldValue('vendor_locations', [
      ...values.vendor_locations,
      {
        location_name: '',
        address: '',
        latitude: '',
        longitude: '',
        weekdays: '',
        start_time: '',
        end_time: '',
      },
    ]);
  };

  const handleDaySelect = (index: number, day: any) => {
    setFieldValue(`vendor_locations[${index}].weekdays`, day.value);
    setOpenDropdownIndex(null);
  };

  return (
    <FormCardWrapper title="Vendor Locations">
      <form onSubmit={handleSubmit}>
        {values.vendor_locations.map((location: any, index: number) => {
          const touchedObject = (touched as Touched).vendor_locations?.[index];
          const errorMsg = (errors as Errors).vendor_locations?.[index];

          return (
            <LocationCard
              key={index}
              index={index}
              location={location}
              weekdays={weekdays}
              openDropdownIndex={openDropdownIndex}
              toggleDropdown={toggleDropdown}
              handleDaySelect={handleDaySelect}
              formik={formik}
              touchedObject={touchedObject}
              errorMsg={errorMsg}
            />
          );
        })}

        <div className="flex justify-end ml-auto items-end">
          <Row column={2}>
            <Button
              text="Add more locations"
              type="button"
              variant="secondary"
              size="md"
              rounded="full"
              onClick={addLocation}
              className="mt-4"
              icon={<Plus className="w-4 h-4" />}
            />

            <Button
              text="Submit"
              type="submit"
              variant="primary"
              size="md"
              rounded="full"
              loading={isLoading}
              className="mt-4"
              icon={<ArrowRight className="w-4 h-4" />}
            />
          </Row>
        </div>
      </form>
    </FormCardWrapper>
  );
};

export default UpdateLocation;
