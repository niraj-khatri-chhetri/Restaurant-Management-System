import { useState } from 'react';

export const useToggle = <T extends Record<string, string | boolean>>(
  initial: T
) => {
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
