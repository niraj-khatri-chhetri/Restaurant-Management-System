// import { useState } from 'react';

// type ToggleState = Record<string, boolean>;

// export const useToggle = (initial: ToggleState = {}) => {
//   const [toggle, setToggle] = useState<ToggleState>(initial);

//   const onToggle = (type: string) => {
//     if (!type) {
//       console.error('Type is required for toggle');
//       return;
//     }

//     setToggle((prev) => ({
//       ...prev,
//       [type]: !prev[type],
//     }));
//   };

//   const setOn = (type: string) =>
//     setToggle((prev) => ({ ...prev, [type]: true }));
//   const setOff = (type: string) =>
//     setToggle((prev) => ({ ...prev, [type]: false }));

//   return { toggle, onToggle, setOn, setOff };
// };

import { useState } from 'react';

export const useToggle = <T extends Record<string, boolean>>(initial: T) => {
  const [toggle, setToggle] = useState<T>(initial);

  const onToggle = (type: keyof T) => {
    setToggle((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const setOn = (type: keyof T) =>
    setToggle((prev) => ({ ...prev, [type]: true }));

  const setOff = (type: keyof T) =>
    setToggle((prev) => ({ ...prev, [type]: false }));

  return { toggle, onToggle, setOn, setOff };
};
