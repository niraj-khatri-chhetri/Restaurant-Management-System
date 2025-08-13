import { FormikValues, useFormik } from 'formik';
import * as Yup from 'yup';

import { ShimmerEffect2 } from '../../../components/Loader/LoadingSpinner';
import { Modal } from '../../../components/Modal';
import { useUserProfile } from '../../../hooks/api/useUser';
import { useModal } from '../../../hooks/useModal';

import { weekdays } from '../vendor/UpdateLocation';
import { useState } from 'react';
import Row from '../../../components/Wrapper/Row';
import Input from '../../../components/Input';
import {
  ArrowRight,
  Delete,
  DeleteIcon,
  Home,
  Map as MapIcon,
  Plus,
  Trash,
  Trash2,
} from 'lucide-react';
import Dropdown from '../../../components/Dropdown/Dropdown';
import Button from '../../../components/Button/Button';
import { useUpdateProfileMutation } from '../../../store/vendor/profile';
import { handleApiRequest } from '../../../utils/apiHandlers';
import LocationFields from './LocationFields';

import moment from 'moment';

interface VendorLocation {
  location_name: string;
  address: string;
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

const InfoItem = ({ title, value }: { title: string; value: any }) => {
  return (
    <div>
      <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
        {title}
      </p>
      <p className="text-sm text-nowrap font-medium text-gray-800 dark:text-white/90">
        {value}
      </p>
    </div>
  );
};

const AddressInfo = ({ location, index }: any) => {
  return (
    <div className="border mb-2 rounded-md py-4 px-2 bg-gray-50">
      <h2 className="mb-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-gray-500">
        Location - {index + 1}
      </h2>
      <div
        key={index}
        className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32 p-4"
      >
        <InfoItem title="Address" value={location?.address} />
        <InfoItem
          title="Start Time"
          value={moment(location?.start_time, 'HH:mm').format('hh:mm A')}
        />
        <InfoItem title="Week days" value={location?.weekdays} />
        <InfoItem
          title="End Time"
          value={moment(location?.end_time, 'HH:mm').format('hh:mm A')}
        />
      </div>
    </div>
  );
};

export default function UserAddressCard() {
  const { isOpen, openModal, closeModal } = useModal();
  const { userData, isLoading } = useUserProfile();

  const vendorLocations = userData?.vendor_locations || [];

  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );

  const [updateVendor, { isLoading: profileLoading }] =
    useUpdateProfileMutation();

  const toggleDropdown = (index: number) => {
    setOpenDropdownIndex((prev) => (prev === index ? null : index));
  };

  const initialValues = {
    user_id: userData?._id,
    vendor_locations: !!vendorLocations.length
      ? vendorLocations
      : [
          {
            weekdays: '',
            start_time: '',
            end_time: '',
            address: '',
            location_name: '',
          },
        ],
  };

  const formik = useFormik<FormikValues>({
    enableReinitialize: true,
    initialValues,
    validationSchema: Yup.object({
      vendor_locations: Yup.array().of(
        Yup.object().shape({
          location_name: Yup.string().required('Location name is required'),
          address: Yup.string().required('Address is required'),
          // latitude: Yup.string().required('Latitude is required'),
          // longitude: Yup.string().required('Longitude is required'),

          location: Yup.object().shape({
            type: Yup.string()
              .oneOf(['Point'])
              .required('Location type is required'),
            coordinates: Yup.array()
              .of(
                Yup.number()
                  .typeError('Must be a number')
                  .required('Coordinate is required')
              )
              .min(2, 'Both latitude and longitude are required')
              .max(2, 'Only latitude and longitude are allowed'),
          }),

          start_time: Yup.string().required('Start Time is required'),
          end_time: Yup.string().required('End Time is required'),
        })
      ),
    }),
    onSubmit: async (values, { resetForm }) => {
      const requestFn = () => updateVendor(values).unwrap();
      const options = {
        successMessage: 'Vendor Location updated successfully',
        errorMessage: 'Failed to update vendor location. Please try again.',
        onSuccess: () => {
          closeModal();
        },
      };

      handleApiRequest(requestFn, options);
    },
  });

  const { values, touched, errors, setFieldValue, handleChange, handleSubmit } =
    formik;

  const addLocation = () => {
    setFieldValue('vendor_locations', [
      ...values.vendor_locations,
      {
        location_name: '',
        address: '',
        location: {
          type: 'Point',
          coordinates: [0, 0],
        },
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

  const removeLocation = (index: number) => {
    const filteredVendorLocations =
      !!values.vendor_locations.length &&
      values.vendor_locations.filter(
        (_: any, locationIndex: number) => index !== locationIndex
      );

    setFieldValue('vendor_locations', filteredVendorLocations);
  };

  return (
    <>
      {isLoading ? (
        <ShimmerEffect2 />
      ) : (
        <>
          <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-2 lg:mb-4">
                  Location
                </h4>

                <div className="grid gap-4 lg:grid-cols-2">
                  {!!userData?.vendor_locations.length &&
                    userData?.vendor_locations.map(
                      (location: any, index: any) => (
                        <AddressInfo
                          key={index}
                          index={index}
                          location={location}
                        />
                      )
                    )}
                </div>
              </div>

              <button
                onClick={openModal}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
              >
                <svg
                  className="fill-current"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                    fill=""
                  />
                </svg>
                Edit
              </button>
            </div>
          </div>
          <Modal
            isOpen={isOpen}
            onClose={closeModal}
            className="max-w-[900px] m-4"
            title="Update Location"
            info="Keep locations up-to-date"
          >
            <div className="max-h-[510px] overflow-y-auto space-y-2">
              <form onSubmit={handleSubmit}>
                {values.vendor_locations.map((location: any, index: number) => {
                  const touchedObject = (touched as Touched).vendor_locations?.[
                    index
                  ];
                  const errorMsg = (errors as Errors).vendor_locations?.[index];

                  return (
                    <div
                      key={index}
                      className={`relative z-0 mb-6 p-2 shadow-sm bg-gray-50 rounded-md border ${
                        index !== values.vendor_locations.length - 1 &&
                        'dark:border-gray-800'
                      }`}
                    >
                      <section className="mb-4">
                        <div className="flex justify-between">
                          <h2 className="mb-2 px-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-gray-500">
                            Location - {index + 1}
                          </h2>
                          <span className="text-red-400 ml-4 text-sm flex justify-between gap-2">
                            All fields are mandatory
                            {values.vendor_locations.length > 1 && (
                              <Trash2
                                onClick={() => removeLocation(index)}
                                className="h-7 w-7 text-red-400 transition-all cursor-pointer hover:text-red-700"
                              />
                            )}
                          </span>
                        </div>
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
                            icon={<MapIcon className="h-5 w-5 text-gray-400" />}
                            errorMessage={
                              touchedObject?.location_name &&
                              errorMsg?.location_name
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
                            errorMessage={
                              touchedObject?.address && errorMsg?.address
                            }
                          />
                        </Row>
                      </section>

                      <section>
                        <h2 className="mb-2 px-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-gray-500">
                          Business Operations - {index + 1}
                        </h2>

                        <Row column={3}>
                          <Dropdown
                            label="Weekdays"
                            selectedItem={
                              weekdays.find(
                                (w) =>
                                  w.value ===
                                  values.vendor_locations[index].weekdays
                              ) || null
                            }
                            data={weekdays}
                            isOpen={openDropdownIndex === index}
                            onClick={() => toggleDropdown(index)}
                            handleSelect={(day) => handleDaySelect(index, day)}
                            errors={
                              touchedObject?.weekdays && errorMsg?.weekdays
                            }
                            size="sm"
                          />
                          <Input
                            id={`vendor_locations[${index}].start_time`}
                            name={`vendor_locations[${index}].start_time`}
                            type="time"
                            label="Start Time"
                            onChange={handleChange}
                            placeholder="Start time"
                            formik={formik}
                            value={location.start_time}
                            errorMessage={
                              touchedObject?.start_time && errorMsg?.start_time
                            }
                          />
                          <Input
                            id={`vendor_locations[${index}].end_time`}
                            name={`vendor_locations[${index}].end_time`}
                            type="time"
                            label="End Time"
                            onChange={handleChange}
                            placeholder="End time"
                            formik={formik}
                            value={location.end_time}
                            errorMessage={
                              touchedObject?.end_time && errorMsg?.end_time
                            }
                          />
                        </Row>
                      </section>
                    </div>
                  );
                })}
              </form>
            </div>
            <Row column={2}>
              <Button
                text="Submit"
                type="submit"
                variant="primary"
                size="md"
                rounded="full"
                onClick={handleSubmit}
                loading={profileLoading}
                className="mt-4"
                icon={<ArrowRight className="w-4 h-4" />}
              />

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
            </Row>
          </Modal>
        </>
      )}
    </>
  );
}
