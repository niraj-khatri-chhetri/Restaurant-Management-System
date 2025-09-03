import {
  AddCircle as AddCircleIcon,
  Image as ImageIcon,
  FlashOn as FlashOnIcon,
  Settings as SettingsIcon,
  Edit as EditIcon,
  FormatListBulleted as FormatListBulletedIcon,
  Event as EventIcon,
  RestaurantMenu as RestaurantMenuIcon,
  Restaurant as RestaurantIcon,
  Fastfood as FastfoodIcon,
  LocalOffer,
  TableRestaurant,
} from '@mui/icons-material';
import { paths } from './paths';

const iconStyle = { color: '#fff' };

const sidebarItems = [
  {
    text: 'Add Table',
    icon: <TableRestaurant style={iconStyle} />,
    to: paths.createTable,
    showCount: true,
    countName: 'tables',
    role: ['superadmin'],
  },
  {
    text: 'View Tables',
    icon: <TableRestaurant style={iconStyle} />,
    to: paths.viewTables,
    showCount: true,
    countName: 'tables',
    role: ['superadmin'],
  },

  {
    text: 'Recieved Orders',
    icon: <FastfoodIcon style={iconStyle} />,
    to: paths.viewOrders,
    showCount: true,
    countName: 'orders',
  },
  {
    text: 'Create Menu',
    icon: <RestaurantMenuIcon style={iconStyle} />,
    to: paths.createMenu,
  },
  {
    text: 'Add Food to menu',
    icon: <RestaurantIcon style={iconStyle} />,
    to: paths.createFood,
  },
  {
    text: 'Add reservations offer',
    icon: <LocalOffer style={iconStyle} />,
    to: paths.createReservationOffer,
  },
  {
    text: 'View Offers',
    icon: <FormatListBulletedIcon style={iconStyle} />,
    to: paths.viewOffers,
  },
  {
    text: 'View Menu lists',
    icon: <FormatListBulletedIcon style={iconStyle} />,
    to: paths.viewMenu,
  },
  {
    text: 'View Foods',
    icon: <FormatListBulletedIcon style={iconStyle} />,
    to: paths.viewFoods,
  },
  {
    text: 'Reservations',
    icon: <EventIcon style={iconStyle} />,
    to: paths.reservations,
    count: 'reservations',
    showCount: true,
    countName: 'reservations',
  },
  {
    text: 'Cancelled Reservations',
    icon: <EventIcon style={iconStyle} />,
    to: paths.cancelledReservations,
    count: 'cancelledReservations',
  },
  {
    text: 'Setting',
    icon: <SettingsIcon style={iconStyle} />,
    to: paths.setting,
    count: 'setting',
  },
];

export default sidebarItems;
