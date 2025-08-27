// import React from 'react';
// import { Variant } from './types';
// import { Modal } from '@components/Modal';

// interface VariantModalProps {
//   isOpen: boolean;
//   closeModal: () => void;
//   variantLoading: boolean;
//   variantTemplates: Variant[];
// }

// const VariantModal: React.FC<VariantModalProps> = ({
//   isOpen,
//   closeModal,
//   variantLoading,
//   variantTemplates,
// }) => {
//   return (
//     <Modal
//       isOpen={isOpen}
//       onClose={closeModal}
//       className="max-w-[712px] m-4"
//       title="Variant Details"
//     >
//       {variantLoading ? (
//         <div>Loading...</div>
//       ) : variantTemplates && variantTemplates.length > 0 ? (
//         <div className="mt-8 max-h-[510px] overflow-y-auto space-y-2">
//           <div className="px-4 flex flex-col gap-4">
//             {variantTemplates.map((variant: Variant, index: number) => (
//               <div
//                 key={index}
//                 className="p-4 bg-gray-50 rounded-lg shadow-sm hover:shadow-sm transition-shadow duration-200 border border-gray-200"
//               >
//                 <div className="flex justify-between items-center mb-3">
//                   <h2 className="text-lg font-semibold text-gray-800">
//                     {variant.name}
//                   </h2>
//                   <span
//                     className={`px-2 py-1 text-xs font-medium rounded ${
//                       variant.isRequired
//                         ? 'bg-green-100 text-green-800'
//                         : 'bg-yellow-100 text-yellow-800'
//                     }`}
//                   >
//                     {variant.isRequired ? 'Required' : 'Optional'}
//                   </span>
//                 </div>

//                 <div className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
//                   <div className="flex flex-col">
//                     <span className="font-medium text-gray-700">Type</span>
//                     <span>{variant.type}</span>
//                   </div>
//                   <div className="flex flex-col">
//                     <span className="font-medium text-gray-700">Options</span>
//                     <span>{variant.options?.join(', ') || '-'}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       ) : (
//         <div className="flex flex-col items-center justify-center text-gray-400 py-12 space-y-4">
//           {/* Friendly Box SVG */}
//           <svg
//             className="w-24 h-24 text-gray-300"
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 64 64"
//             stroke="currentColor"
//             strokeWidth="2"
//           >
//             <rect
//               x="12"
//               y="16"
//               width="40"
//               height="32"
//               rx="4"
//               ry="4"
//               strokeDasharray="4 2"
//             />
//             <line x1="20" y1="24" x2="44" y2="24" />
//             <line x1="20" y1="32" x2="44" y2="32" />
//             <line x1="20" y1="40" x2="44" y2="40" />
//             <circle cx="32" cy="48" r="2" fill="currentColor" />
//           </svg>
//           <p className="text-center text-sm italic">
//             No variants available for this category.
//           </p>
//         </div>
//       )}
//     </Modal>
//   );
// };

// export default VariantModal;

import React from 'react';
import { Modal } from '@components/Modal';
import { ShimmerEffect2 } from '@components/Loader/LoadingSpinner';
import { Variant } from 'types/categoryTypes';

interface VariantModalProps {
  isOpen: boolean;
  closeModal: () => void;
  variantLoading: boolean;
  variantTemplates: Variant[];
}

const VariantModal: React.FC<VariantModalProps> = ({
  isOpen,
  closeModal,
  variantLoading,
  variantTemplates,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      className="max-w-[712px] m-4"
      title="Variant Details"
    >
      {variantLoading ? (
        <div className="mt-8 max-h-[510px] overflow-y-auto space-y-4 px-4">
          {/* shimmer placeholders while loading */}
          <ShimmerEffect2
            height="h-24"
            width="w-full"
            itemsCount={4}
            className="rounded-lg"
          />
        </div>
      ) : variantTemplates && variantTemplates.length > 0 ? (
        <div className="mt-8 max-h-[510px] overflow-y-auto space-y-2">
          <div className="px-4 flex flex-col gap-4">
            {variantTemplates.map((variant: Variant, index: number) => (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-lg shadow-sm hover:shadow-sm transition-shadow duration-200 border border-gray-200"
              >
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {variant.name}
                  </h2>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      variant.isRequired
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {variant.isRequired ? 'Required' : 'Optional'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-700">Type</span>
                    <span>{variant.type}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-700">Options</span>
                    <span>{variant.options?.join(', ') || '-'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-gray-400 py-12 space-y-4">
          <svg
            className="w-24 h-24 text-gray-300"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 64 64"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect
              x="12"
              y="16"
              width="40"
              height="32"
              rx="4"
              ry="4"
              strokeDasharray="4 2"
            />
            <line x1="20" y1="24" x2="44" y2="24" />
            <line x1="20" y1="32" x2="44" y2="32" />
            <line x1="20" y1="40" x2="44" y2="40" />
            <circle cx="32" cy="48" r="2" fill="currentColor" />
          </svg>
          <p className="text-center text-sm italic">
            No variants available for this category.
          </p>
        </div>
      )}
    </Modal>
  );
};

export default VariantModal;
