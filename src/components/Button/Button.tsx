import Spinner from '../Loader/Spinner';

const Button = ({
  text,
  loading = false,
  className,
  onClick,
  type = 'button',
  icon,
}) => {
  return (
    <button
      className={` ${className} flex items-center justify-center px-4 py-2 rounded`}
      type={type}
      onClick={onClick}
      disabled={loading}
    >
      {icon ? icon : null}
      {loading ? <Spinner /> : <span>{text}</span>}
    </button>
  );
};

export default Button;
