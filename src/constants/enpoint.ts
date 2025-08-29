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
    signOut: `${baseUrl}/auth/user/logout`,
    getVendor: `${baseUrl}/user/profile`,

    fetchRefreshToken: `${baseUrl}/auth/user/refresh/token`,

    updateLocations: `${baseUrl}/vendor/location/update`,
    updateDocuments: `${baseUrl}/vendor/verification/update`,

    //CREATE PRODUCT
    createProduct: `${baseUrl}/product/create`,

    //Create category
    createCategory: `${baseUrl}/category/create`,
    fetchCategoryHierarchy: `${baseUrl}/category/list/heirarchy`,
    fetchCategories: `${baseUrl}/category`,

    //Fetch Category
    fetchCategoryById: (categoryId: number) =>
      `${baseUrl}/category/${categoryId}`,

    //Delete Category

    deleteCategory: (categoryId: number) =>
      `${baseUrl}/category/${categoryId}/delete`,

    //Update Category
    updateCategory: (categoryId: number) =>
      `${baseUrl}/category/${categoryId}/update`,

    //View Categories
    fetchCategoryVariants: (categoryId: number) =>
      `${baseUrl}/category/${categoryId}/variants`,

    //UPDATE PROFILE
    updateProfile: `${baseUrl}/user/update`,
  },
};
