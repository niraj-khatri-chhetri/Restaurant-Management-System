import { useState } from 'react';

type ToggleState = Record<string, boolean>;

export const useToggle = (initial: ToggleState = {}) => {
  const [toggle, setToggle] = useState<ToggleState>(initial);

  const onToggle = (type: string) => {
    if (!type) {
      console.error('Type is required for toggle');
      return;
    }

    setToggle((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const setOn = (type: string) =>
    setToggle((prev) => ({ ...prev, [type]: true }));
  const setOff = (type: string) =>
    setToggle((prev) => ({ ...prev, [type]: false }));

  return { toggle, onToggle, setOn, setOff };
};
