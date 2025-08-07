// import React, { useEffect, useState } from 'react';

// interface FileUploaderProps {
//   id: string;
//   name: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   onBlur?: (e: React.FocusEvent<any, Element>) => void;
//   disabled?: boolean;
//   previewMode?: boolean;
//   existingImageUrl?: string;
// }

// const FileUploader: React.FC<FileUploaderProps> = ({
//   id,
//   name,
//   onChange,
//   onBlur,
//   disabled = false,
//   previewMode = false,
//   existingImageUrl,
// }) => {
//   const [imagePreview, setImagePreview] = useState<string | null>(null);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     onChange(e);

//     if (previewMode && e.target.files?.[0]) {
//       const file = e.target.files[0];
//       if (file.type.startsWith('image/')) {
//         const reader = new FileReader();
//         reader.onloadend = () => {
//           setImagePreview(reader.result as string);
//         };
//         reader.readAsDataURL(file);
//       } else {
//         setImagePreview(null);
//       }
//     }
//   };

//   return (
//     <div className="flex items-start gap-4">
//       <input
//         type="file"
//         id={id}
//         name={name}
//         onChange={handleFileChange}
//         onBlur={onBlur}
//         disabled={disabled}
//         accept="image/*"
//         className="block w-full text-sm cursor-pointer bg-gray-100 hover:bg-gray-200 text-slate-500 border border-slate-300 rounded-lg
//           file:mr-4 file:py-3 file:px-5 file:rounded-lg file:border-0 file:text-sm file:font-semibold
//           file:bg-gradient-to-r from-primary to-primary-300 file:text-white hover:file:from-primary hover:file:to-primary-300
//           focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300 ease-in-out
//           dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:border-slate-600"
//       />

//       {(imagePreview || existingImageUrl) && (
//         <div className="flex-shrink-0">
//           <img
//             src={imagePreview || existingImageUrl!}
//             alt="Preview"
//             className="h-20 w-20 object-cover rounded-md border border-slate-300 dark:border-slate-600"
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default FileUploader;

import React, { useEffect, useState } from 'react';

interface FileUploaderProps {
  id: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<any, Element>) => void;
  disabled?: boolean;
  previewMode?: boolean;
  existingImageUrl?: string;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  id,
  name,
  onChange,
  onBlur,
  disabled = false,
  previewMode = false,
  existingImageUrl,
}) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(
    !!existingImageUrl
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);

    if (previewMode && e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result as string);
          setIsImageLoading(true); // Start loading
        };
        reader.readAsDataURL(file);
      } else {
        setImagePreview(null);
      }
    }
  };

  return (
    <div className="flex items-start gap-4">
      <input
        type="file"
        id={id}
        name={name}
        onChange={handleFileChange}
        onBlur={onBlur}
        disabled={disabled}
        accept="image/*"
        className="block w-full text-sm cursor-pointer bg-gray-100 hover:bg-gray-200 text-slate-500 border border-slate-300 rounded-lg
          file:mr-4 file:py-3 file:px-5 file:rounded-lg file:border-0 file:text-sm file:font-semibold
          file:bg-gradient-to-r from-primary to-primary-300 file:text-white hover:file:from-primary hover:file:to-primary-300
          focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300 ease-in-out
          dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:border-slate-600"
      />

      {(imagePreview || existingImageUrl) && (
        <div className="relative h-20 w-20 flex-shrink-0">
          {isImageLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-slate-800/50 rounded-md z-10">
              <div className="w-6 h-6 border-2 border-gray-300 border-t-primary rounded-full animate-spin" />
            </div>
          )}

          <img
            src={imagePreview || existingImageUrl!}
            alt="Preview"
            className="h-20 w-20 object-cover rounded-md border border-slate-300 dark:border-slate-600"
            onLoad={() => setIsImageLoading(false)}
            onError={() => setIsImageLoading(false)}
          />
        </div>
      )}
    </div>
  );
};

export default FileUploader;
