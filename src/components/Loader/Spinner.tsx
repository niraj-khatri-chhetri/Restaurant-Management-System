import React from 'react';

interface SpinnerProps {
  submitting?: boolean;
  text?: string;
}

const Spinner: React.FC<SpinnerProps> = ({
  submitting = true,
  text = 'Submitting',
}) => {
  return (
    <>
      <span className="h-5 w-5 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
      {submitting && <span className="ml-3">{text}</span>}
    </>
  );
};

export default Spinner;
