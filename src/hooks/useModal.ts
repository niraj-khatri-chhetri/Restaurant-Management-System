import { useState, useCallback, useMemo } from 'react';

type OverlayType = string | null;

interface OverlayState<T = unknown> {
  isOpen: boolean;
  data: T | null;
  type: OverlayType;
}

export const useModal = (initialState: boolean = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);
  const toggleModal = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, openModal, closeModal, toggleModal };
};

export const useDataOverlay = <T = unknown>() => {
  const [overlay, setOverlay] = useState<OverlayState<T>>({
    isOpen: false,
    data: null,
    type: null,
  });

  const openOverlay = useCallback((data: T, type: OverlayType) => {
    setOverlay({ data, type, isOpen: true });
  }, []);

  const closeOverlay = useCallback((type: OverlayType = null) => {
    setOverlay({ data: null, type, isOpen: false });
  }, []);

  // memoize return object to keep stable reference
  return useMemo(
    () => ({ overlay, openOverlay, closeOverlay }),
    [overlay, openOverlay, closeOverlay]
  );
};
