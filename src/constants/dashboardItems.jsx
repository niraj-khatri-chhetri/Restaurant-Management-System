import {
  Assignment as TotalQuestionsIcon,
  EmojiPeople as GeneralRoundIcon,
  CheckCircle as MultipleChoiceRoundIcon,
  Image as VisualRoundIcon,
  Subject as SubjectiveRoundIcon,
  FlashOn as RapidFireRoundIcon,
  RestaurantMenu as RestaurantMenuIcon,
  Restaurant as RestaurantIcon,
  Fastfood as FastfoodIcon,
} from '@mui/icons-material';

import CancelIcon from '@mui/icons-material/Cancel';

const statsData = [
  {
    label: 'Total Orders',
    value: 120,
    textColor: 'text-green-600',
    icon: <FastfoodIcon className="text-xl text-violet-500" />,
    name: 'orders',
  },
  {
    label: 'Total Reservations',
    value: 120,
    textColor: 'text-green-600',
    icon: <TotalQuestionsIcon className="text-xl text-green-500" />,
    name: 'reservations',
  },
  {
    label: 'Cancelled Reservations',
    value: 5,
    textColor: 'text-red-600',
    icon: <CancelIcon className="text-xl text-red-500" />,
    name: 'cancelledReservations',
  },
  {
    label: 'Total Menus',
    value: 5,
    textColor: 'text-green-600',
    icon: <RestaurantMenuIcon className="text-xl text-green-500" />,
    name: 'menus',
  },
  {
    label: 'Total Foods',
    value: 5,
    textColor: 'text-green-600',
    icon: <RestaurantIcon className="text-xl text-green-500" />,
    name: 'foods',
  },
  // {
  //   label: 'Approve Reservations',
  //   value: 5,
  //   textColor: 'text-green-600',
  //   icon: <MultipleChoiceRoundIcon className="text-xl text-green-500" />,
  //   name: 'approvedReservations',
  // },
];

export default statsData;
