// import * as Yup from 'yup';

// export const firstNameSchema = Yup.string()
//   .trim()
//   .min(2, 'First name must be at least 2 characters')
//   .max(20, 'First name cannot be longer than 20 characters')
//   .required('First name is required');

// export const lastNameSchema = Yup.string()
//   .trim()
//   .min(2, 'Last name must be at least 2 characters')
//   .max(50, 'Last name cannot be longer than 50 characters')
//   .required('Last name is required');

// export const usernameSchema = Yup.string()
//   .trim()
//   .matches(
//     /^[a-zA-Z0-9_]+$/,
//     'Only letters, numbers, and underscores are allowed'
//   )
//   .min(3, 'Username must be at least 3 characters')
//   .max(30, 'Username cannot exceed 30 characters')
//   .required('Username is required');

// export const phoneSchema = Yup.string()
//   .matches(/^\+?\d{7,15}$/, 'Enter a valid phone number')
//   .required('Phone number is required');

// export const emailSchema = Yup.string()
//   .email('Invalid email')
//   .required('Email is required');

// export const businessNameSchema = Yup.string()
//   .trim()
//   .min(2, 'Business name must be at least 2 characters')
//   .max(100, 'Business name cannot exceed 100 characters')
//   .required('Business name is required');

// export const passwordSchema = Yup.string()
//   .min(6, 'Password must be at least 6 characters')
//   .max(100, 'Password cannot exceed 100 characters')
//   .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
//   .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
//   .matches(/[0-9]/, 'Password must contain at least one number')
//   .matches(
//     /[@$!%*?&]/,
//     'Password must contain at least one special character (@, $, !, %, *, ?, &)'
//   )
//   .required('Password is required');

// export const confirmPasswordSchema = (passwordField: string = 'password') =>
//   Yup.string()
//     .oneOf([Yup.ref(passwordField)], 'Passwords must match')
//     .required('Confirm your password');

// export const businessLicenseSchema = Yup.string().required(
//   'Business license is required'
// );

// export const dynamicNameSchema = (type: string) =>
//   Yup.string().required(`${type} is required`);

// export const descriptionSchema = Yup.string()
//   .min(10, 'Description must be at least 10 characters')
//   .required('Description is required');

// export const mediaSchema = Yup.mixed<File>()
//   .required('Image is required')
//   .test('fileType', 'Unsupported File Format', (value) =>
//     value
//       ? ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(
//           value.type
//         )
//       : false
//   )
//   .test('fileSize', 'File too large (max 5MB)', (value) =>
//     value ? value.size <= 5 * 1024 * 1024 : false
//   );

// export const optionStringSchema = Yup.array()
//   .of(Yup.string().trim().required('Option cannot be empty'))
//   .min(1, 'At least one option is required');

// export const booleanSchema = Yup.boolean().required();

import * as Yup from 'yup';

export const validationSchemas = {
  firstName: Yup.string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(20, 'First name cannot be longer than 20 characters')
    .required('First name is required'),

  lastName: Yup.string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name cannot be longer than 50 characters')
    .required('Last name is required'),

  username: Yup.string()
    .trim()
    .matches(
      /^[a-zA-Z0-9_]+$/,
      'Only letters, numbers, and underscores are allowed'
    )
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username cannot exceed 30 characters')
    .required('Username is required'),

  phone: Yup.string()
    .matches(/^\+?\d{7,15}$/, 'Enter a valid phone number')
    .required('Phone number is required'),

  email: Yup.string().email('Invalid email').required('Email is required'),

  businessName: Yup.string()
    .trim()
    .min(2, 'Business name must be at least 2 characters')
    .max(100, 'Business name cannot exceed 100 characters')
    .required('Business name is required'),

  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password cannot exceed 100 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(
      /[@$!%*?&]/,
      'Password must contain at least one special character (@, $, !, %, *, ?, &)'
    )
    .required('Password is required'),

  confirmPassword: (passwordField: string = 'password') =>
    Yup.string()
      .oneOf([Yup.ref(passwordField)], 'Passwords must match')
      .required('Confirm your password'),

  businessLicense: Yup.string().required('Business license is required'),

  dynamicName: (text: string) => Yup.string().required(`${text} is required`),
  dynamicNumber: (text: string) => Yup.number().required(`${text} is required`),

  description: Yup.string()
    .min(10, 'Description must be at least 10 characters')
    .required('Description is required'),

  media: Yup.mixed<File>()
    .required('Image is required')
    .test('fileType', 'Unsupported File Format', (value) =>
      value
        ? ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(
            value.type
          )
        : false
    )
    .test('fileSize', 'File too large (max 5MB)', (value) =>
      value ? value.size <= 5 * 1024 * 1024 : false
    ),

  optionString: Yup.array()
    .of(Yup.string().trim().required('Option cannot be empty'))
    .min(1, 'At least one option is required'),

  boolean: Yup.boolean().required(),
};
