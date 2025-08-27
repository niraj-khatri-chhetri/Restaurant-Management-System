import { useGetVendorQuery } from '../../store/vendor/auth';
import { getLocalStorageItem } from '../../utils/storage';

export const useUserProfile = () => {
  const user = getLocalStorageItem('userInfo')?.user;

  const { data, isLoading } = useGetVendorQuery({
    uid: user?.uid,
    userType: user?.user_type,
  });

  const userData = data?.data;

  return { userData, isLoading };
};

export const useUser = () => getLocalStorageItem('userInfo')?.user;
