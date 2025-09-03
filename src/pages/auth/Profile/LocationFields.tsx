import { Home, MapIcon } from 'lucide-react';
import Input from '../../../components/Input';
import Row from '../../../components/Wrapper/Row';
import Dropdown from '../../../components/Dropdown/Dropdown';
import { weekdays } from '../vendor/UpdateLocation';

interface LocationFieldsProps {
  index: number;
  location: any;
  touched: any;
  errorMsg: any;
  formik: any;
  openDropdownIndex: number | null;
  toggleDropdown: (index: number) => void;
  handleDaySelect: (index: number, day: any) => void;
}

const LocationFields: React.FC<LocationFieldsProps> = ({
  index,
  location,
  touched,
  errorMsg,
  formik,
  openDropdownIndex,
  toggleDropdown,
  handleDaySelect,
}) => {
  const { handleChange, values } = formik;
  return (
    <div>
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
            icon={<MapIcon className="h-5 w-5 text-gray-400" />}
            errorMessage={touched?.location_name && errorMsg?.location_name}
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
            errorMessage={touched?.address && errorMsg?.address}
          />
        </Row>
      </section>

      <section className="mb-4">
        <h2 className="mb-2 px-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-gray-500">
          Business Operations - {index + 1}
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
            errors={touched?.weekdays && errorMsg?.weekdays}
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
            errorMessage={touched?.start_time && errorMsg?.start_time}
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
            errorMessage={touched?.end_time && errorMsg?.end_time}
          />
        </Row>
      </section>
    </div>
  );
};

export default LocationFields;
