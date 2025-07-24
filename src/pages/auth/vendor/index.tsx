import React, { useState } from 'react';

import { FormikValues, useFormik } from 'formik';
import * as Yup from 'yup';

import Stepper from '../../../components/Multi-step';
import Row from '../../../components/Wrapper/Row';
import Input from '../../../components/Input';
import {
  ArrowRight,
  ArrowRightFromLine,
  Check,
  Home,
  Mail,
  Map,
  MapIcon,
  Phone,
  User,
} from 'lucide-react';
import Dropdown from '../../../components/Dropdown/Dropdown';
import Button from '../../../components/Button/Button';

const steps = [
  { title: 'Address', content: 'Step 1: Enter your address details.' },
  {
    title: 'Verification Documents',
    content: 'Step 2: Verify your documents.',
  },
  { title: 'Confirm', content: 'Step 3: Confirm your information.' },
];

const weekdays = [
  { _id: 'monFri', label: 'Monday - Friday' },
  { _id: 'sunFri', label: 'Sunday - Friday' },
  // { _id: 'wed', label: 'Wednesday' },
  // { _id: 'thu', label: 'Thursday' },
  // { _id: 'fri', label: 'Friday' },
  // { _id: 'sat', label: 'Saturday' },
  // { _id: 'sun', label: 'Sunday' },
];

const Vendor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<{
    _id: string;
    label: string;
  } | null>(null);

  const validationSchema = Yup.object({
    location_name: Yup.string().required('Location name is required'),
    address: Yup.string().required('Address is required'),
    latitude: Yup.string().required('Latitude is required'),
    longitude: Yup.string().required('Longitude is required'),
  });

  const formik = useFormik<FormikValues>({
    enableReinitialize: true,

    initialValues: {
      location_name: '',
      address: '',
      latitude: '',
      longitude: '',
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      console.log('🚀 ~ onSubmit: ~ values:', values);
    },
  });

  const { handleSubmit, handleChange, values, errors, setFieldValue } = formik;

  const handleDropdownClick = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (day: { _id: string; label: string }) => {
    setSelectedDay(day);
    setIsOpen(false);
  };
  console.log('🚀 ~ SignupPage ~ errors:', errors);

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4 text-center dark:text-white-900 text-gray-800">
        Vendor Registration process
      </h1>
      <Stepper steps={steps} />

      <div className="custom-scrollbar bg-white mt-5 rounded-lg shadow-md px-8 py-4">
        <div className="border-b-2 border-stroke p-2 mb-4">
          <h1 className="font-medium text-gray-700 text-2xl">Address</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <section className="mb-2">
            <h2 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Locations
            </h2>

            <Row column={2}>
              <Input
                id="location_name"
                name="location_name"
                type="text"
                label="Location Name"
                onChange={handleChange}
                placeholder="Enter the name of location"
                value={values.location_name}
                formik={formik}
                icon={<Map className="h-5 w-5 text-gray-400" />}
                isRequired={true}
                size="lg"
              />
              <Input
                id="address"
                name="address"
                type="text"
                label="Address"
                onChange={handleChange}
                placeholder="Enter the address"
                value={values.address}
                formik={formik}
                icon={<Home className="h-5 w-5 text-gray-400" />}
                isRequired={true}
                size="lg"
              />
            </Row>
            <Row column={2}>
              <Input
                id="latitude"
                name="latitude"
                type="text"
                label="Latitude"
                onChange={handleChange}
                placeholder="The latitude"
                value={values.latitude}
                formik={formik}
                icon={<Home className="h-5 w-5 text-gray-400" />}
                isRequired={true}
                size="lg"
              />
              <Input
                id="longitude"
                name="longitude"
                type="text"
                label="Longitude"
                onChange={handleChange}
                placeholder="The longitude"
                value={values.longitude}
                formik={formik}
                icon={<Home className="h-5 w-5 text-gray-400" />}
                isRequired={true}
                size="lg"
              />
            </Row>
          </section>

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
              handleSelect={handleSelect}
              isRequired={true}
            />
            <Input
              id="startTime"
              name="startTime"
              type="time"
              label="Start Time"
              onChange={handleChange}
              placeholder="Enter the starting time of the offer"
              formik={formik}
              value={values.startTime}
              icon={null}
              isRequired={true}
            />
            <Input
              id="endTime"
              name="endTime"
              type="time"
              label="End Time"
              onChange={handleChange}
              placeholder="Enter the ending time of the offer"
              formik={formik}
              value={values.endTime}
              icon={null}
              isRequired={true}
            />
          </Row>

          <Button
            text="Submit"
            type="submit"
            variant="primary"
            size="md"
            rounded="full"
            loading={false}
            onClick={() => {}}
            className='mt-4'
            icon={<ArrowRight className="w-4 h-4" />}
          />
        </form>
      </div>
    </div>
  );
};

export default Vendor;
