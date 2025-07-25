import React, { useState } from 'react';

import { FormikValues, useFormik } from 'formik';
import * as Yup from 'yup';

import Stepper from '../../../components/Multi-step';
import Row from '../../../components/Wrapper/Row';
import Input from '../../../components/Input';
import { ArrowRight, Home, Map, MapIcon, Plus } from 'lucide-react';
import Dropdown from '../../../components/Dropdown/Dropdown';
import Button from '../../../components/Button/Button';

import { useUpdateLocationsMutation } from '../../../store/vendor/auth';

const steps = [
  { title: 'Address', content: 'Step 1: Enter your address details.' },
  {
    title: 'Verification Documents',
    content: 'Step 2: Verify your documents.',
  },
  { title: 'Confirm', content: 'Step 3: Confirm your information.' },
];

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

// Define the interface for the form values
interface VendorFormValues {
  vendor_locations: VendorLocation[];
}

// Define the interface for touched fields (FormikTouched uses partial types)
interface Touched {
  vendor_locations?: Array<Partial<VendorLocation>>;
}

// Define the interface for errors (FormikErrors uses partial types with strings)
interface Errors {
  vendor_locations?: Array<Partial<Record<keyof VendorLocation, string>>>;
}

const Vendor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<{
    _id: string;
    label: string;
  } | null>(null);

  const [updateLocations, { isLoading }] = useUpdateLocationsMutation();

  const validationSchema = Yup.object({
    vendor_locations: Yup.array().of(
      Yup.object().shape({
        location_name: Yup.string().required('Location name is required'),
        address: Yup.string().required('Address is required'),
        latitude: Yup.string().required('Latitude is required'),
        longitude: Yup.string().required('Longitude is required'),
        // weekdays: Yup.string().required('Weekday is required'),
        start_time: Yup.string().required('Start Time is required'),
        end_time: Yup.string().required('End Time is required'),
      })
    ),
  });

  const formik = useFormik<FormikValues>({
    enableReinitialize: true,
    initialValues: {
      vendor_locations: [
        {
          location_name: '',
          address: '',
          latitude: '',
          longitude: '',
          weekdays: '',
          start_time: '',
          end_time: '',
        },
      ],
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      console.log('🚀 ~ onSubmit: ~ values:', values);
      try {
        const result = await updateLocations(values).unwrap();
        console.log('Locations updated successfully:', result);
        resetForm();
      } catch (error) {
        console.error('Error updating locations:', error);
      }
    },
  });

  const { handleSubmit, handleChange, values, errors, touched, setFieldValue } =
    formik;
  console.log('🚀 ~ Vendor ~ values:', values);
  console.log('🚀 ~ Vendor ~ errors:', errors);

  const handleDropdownClick = () => {
    setIsOpen((prev) => !prev);
  };

  const handleMoreLocations = () => {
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

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4 text-center dark:text-white-900 text-gray-800">
        Vendor Registration process
      </h1>
      <Stepper steps={steps} />

      <div className="custom-scrollbar bg-white mt-5 rounded-lg shadow-md px-8 py-4">
        <div className="border-b-2 border-stroke p-2 mb-4">
          <h1 className="font-medium text-gray-700 text-2xl">
            Vendor Locations
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          {values.vendor_locations.map((location: any, index: any) => {
            const touchedObject = (touched as Touched).vendor_locations?.[
              index
            ];
            const errorMsg = (errors as Errors).vendor_locations?.[index];

            return (
              <div key={index} className="mb-4 border-b pb-4">
                <h2 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Location - {index + 1}
                </h2>
                <Row column={2}>
                  <Input
                    id={`vendor_locations[${index}].location_name`}
                    name={`vendor_locations[${index}].location_name`}
                    type="text"
                    label="Location Name"
                    onChange={handleChange}
                    placeholder="Enter the name of location"
                    value={location.location_name}
                    formik={formik}
                    icon={<Map className="h-5 w-5 text-gray-400" />}
                    isRequired={true}
                    size="lg"
                    errorMessage={
                      touchedObject?.location_name && errorMsg?.location_name
                    }
                  />
                  <Input
                    id={`vendor_locations[${index}].address`}
                    name={`vendor_locations[${index}].address`}
                    type="text"
                    label="Address"
                    onChange={handleChange}
                    placeholder="Enter the address"
                    value={location.address}
                    formik={formik}
                    icon={<Home className="h-5 w-5 text-gray-400" />}
                    isRequired={true}
                    size="lg"
                    errorMessage={touchedObject?.address && errorMsg?.address}
                  />
                </Row>
                <Row column={2}>
                  <Input
                    id={`vendor_locations[${index}].latitude`}
                    name={`vendor_locations[${index}].latitude`}
                    type="text"
                    label="Latitude"
                    onChange={handleChange}
                    placeholder="The latitude"
                    value={location.latitude}
                    formik={formik}
                    icon={<MapIcon className="h-5 w-5 text-gray-400" />}
                    isRequired={true}
                    size="lg"
                    errorMessage={touchedObject?.latitude && errorMsg?.latitude}
                  />
                  <Input
                    id={`vendor_locations[${index}].longitude`}
                    name={`vendor_locations[${index}].longitude`}
                    type="text"
                    label="Longitude"
                    onChange={handleChange}
                    placeholder="The longitude"
                    value={location.longitude}
                    formik={formik}
                    icon={<MapIcon className="h-5 w-5 text-gray-400" />}
                    isRequired={true}
                    size="lg"
                    errorMessage={
                      touchedObject?.longitude && errorMsg?.longitude
                    }
                  />
                </Row>

                {/* Businesss operations => start and end time  */}
                <h2 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Business operations
                </h2>

                <Row column={3}>
                  <Dropdown
                    label="Weekdays"
                    selectedItem={selectedDay}
                    data={weekdays}
                    isOpen={isOpen}
                    onClick={handleDropdownClick}
                    handleSelect={(day) => {
                      setFieldValue(
                        values.vendor_locations[index].weekdays,
                        day?.value
                      );
                      setSelectedDay(day);
                      setIsOpen(false);
                    }}
                    isRequired={true}
                    errors={touchedObject?.weekdays && errorMsg?.weekdays}
                  />
                  <Input
                    id={`vendor_locations[${index}].start_time`}
                    name={`vendor_locations[${index}].start_time`}
                    type="time"
                    label="Start Time"
                    onChange={handleChange}
                    placeholder="Enter the starting time of the offer"
                    formik={formik}
                    value={location.start_time}
                    icon={null}
                    isRequired={true}
                    errorMessage={
                      touchedObject?.start_time && errorMsg?.start_time
                    }
                    size="lg"
                  />
                  <Input
                    id={`vendor_locations[${index}].end_time`}
                    name={`vendor_locations[${index}].end_time`}
                    type="time"
                    label="End Time"
                    onChange={handleChange}
                    placeholder="Enter the ending time of the offer"
                    formik={formik}
                    value={location.end_time}
                    icon={null}
                    isRequired={true}
                    errorMessage={touchedObject?.end_time && errorMsg?.end_time}
                    size="lg"
                  />
                </Row>
              </div>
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
                onClick={handleMoreLocations}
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
      </div>
    </div>
  );
};

export default Vendor;
