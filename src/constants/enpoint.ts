const apiVersion = 'v1';
const baseUrl = `/api/${apiVersion}`;

export const config = {
  jsonConfig: {
    headers: {
      'Content-Type': 'application/json',
    },
  },
  multipartConfig: {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  },
};

export const api = {
  vendor: {
    create: `${baseUrl}/auth/user/signup`,
    requestOtp: `${baseUrl}/auth/user/requestotp`,
    verifyOtp: `${baseUrl}/auth/user/verifyotp`,

    signin: `${baseUrl}/auth/user/signin`,
    getVendor: `${baseUrl}/user/profile`,

    updateLocations: `${baseUrl}/vendor/location/update`,
    updateDocuments: `${baseUrl}/vendor/verification/update`,

    //Create category
    createCategory: `${baseUrl}/category/create`,
  },
};
