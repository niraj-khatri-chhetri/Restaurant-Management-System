import React, { useState } from 'react';
import Row from '../../../components/Wrapper/Row';
import Input from '../../../components/Input';
import Dropdown from '../../../components/Dropdown/Dropdown';
import { Map, MapIcon, Home } from 'lucide-react';
import GoogleMapModal from '../../../components/Map/GoogleMapModal';

interface Props {
  index: number;
  location: any;
  weekdays: { _id: string; label: string; value: string }[];
  openDropdownIndex: number | null;
  toggleDropdown: (index: number) => void;
  handleDaySelect: (index: number, day: any) => void;
  formik: any;
  touchedObject: any;
  errorMsg: any;
}

const LocationCard: React.FC<Props> = ({
  index,
  location,
  weekdays,
  openDropdownIndex,
  toggleDropdown,
  handleDaySelect,
  formik,
  touchedObject,
  errorMsg,
}) => {
  const { handleChange, values, setFieldValue } = formik;
  const [showMapModal, setShowMapModal] = useState(false);

  return (
    <div className="mb-4 border-b-2 dark:border-gray-800 pb-4">
      <section className="mb-4">
        <h2 className="mb-2 px-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-gray-500">
          Location - {index + 1}
          <span className="text-red-400 border px-2 py-1 bg-red-50 rounded-md ml-4">
            All fields are mandatory
          </span>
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
            size="lg"
            errorMessage={touchedObject?.address && errorMsg?.address}
          />
        </Row>
        <Row column={2}>
          {/* <Input
            id={`vendor_locations[${index}].latitude`}
            name={`vendor_locations[${index}].latitude`}
            type="number"
            label="Latitude"
            onChange={handleChange}
            placeholder="The latitude"
            value={location.latitude}
            formik={formik}
            icon={<MapIcon className="h-5 w-5 text-gray-400" />}
            size="lg"
            errorMessage={touchedObject?.latitude && errorMsg?.latitude}
          />
          <Input
            id={`vendor_locations[${index}].longitude`}
            name={`vendor_locations[${index}].longitude`}
            type="number"
            label="Longitude"
            onChange={handleChange}
            placeholder="The longitude"
            value={location.longitude}
            formik={formik}
            icon={<MapIcon className="h-5 w-5 text-gray-400" />}
            size="lg"
            errorMessage={touchedObject?.longitude && errorMsg?.longitude}
          /> */}
          <Input
            id={`vendor_locations[${index}]?.location.coordinates[0]`}
            name={`vendor_locations[${index}].location.coordinates[0]`}
            type="number"
            label="Latitude"
            onChange={(e) =>
              setFieldValue(
                `vendor_locations[${index}].location.coordinates[0]`,
                parseFloat(e.target.value)
              )
            }
            placeholder="The latitude"
            value={location?.location?.coordinates[0] || 0}
            formik={formik}
            icon={<MapIcon className="h-5 w-5 text-gray-400" />}
            size="lg"
            errorMessage={touchedObject?.latitude && errorMsg?.latitude}
          />
          <Input
            id={`vendor_locations[${index}]?.location.coordinates[1]`}
            name={`vendor_locations[${index}]?.location.coordinates[1]`}
            type="number"
            label="Longitude"
            onChange={(e) =>
              setFieldValue(
                `vendor_locations[${index}].location.coordinates[1]`,
                parseFloat(e.target.value)
              )
            }
            placeholder="The longitude"
            value={location?.location?.coordinates[1] || 0}
            formik={formik}
            icon={<MapIcon className="h-5 w-5 text-gray-400" />}
            size="lg"
            errorMessage={touchedObject?.longitude && errorMsg?.longitude}
          />
        </Row>

        <button
          type="button"
          onClick={() => setShowMapModal(true)}
          className="text-primary-500 text-sm underline my-2"
        >
          Pick from Map
        </button>

        {showMapModal && (
          <GoogleMapModal
            defaultLat={parseFloat(location.latitude) || 27.7172}
            defaultLng={parseFloat(location.longitude) || 85.324}
            onClose={() => setShowMapModal(false)}
            onSelect={(lat, lng) => {
              console.log('🚀 ~ lng:', lng);
              console.log('🚀 ~ lat:', lat);
              setFieldValue(`vendor_locations[${index}].latitude`, lat);
              setFieldValue(`vendor_locations[${index}].longitude`, lng);
            }}
          />
        )}
      </section>

      <section className="mb-4">
        <h2 className="mb-2 px-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-gray-500">
          Business Operations - {index + 1}
          <span className="text-red-400 border px-2 py-1 bg-red-50 rounded-md ml-4">
            All fields are mandatory
          </span>
        </h2>

        <Row column={3}>
          <Dropdown
            label="Weekdays"
            selectedItem={
              weekdays.find(
                (w) => w.value === values.vendor_locations[index].weekdays
              ) || null
            }
            data={weekdays}
            isOpen={openDropdownIndex === index}
            onClick={() => toggleDropdown(index)}
            handleSelect={(day) => handleDaySelect(index, day)}
            errors={touchedObject?.weekdays && errorMsg?.weekdays}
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
            size="lg"
            errorMessage={touchedObject?.start_time && errorMsg?.start_time}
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
            size="lg"
            errorMessage={touchedObject?.end_time && errorMsg?.end_time}
          />
        </Row>
      </section>
    </div>
  );
};

export default LocationCard;
