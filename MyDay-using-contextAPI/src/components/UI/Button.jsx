const Button = (props) => {
  return (
    <button
      className={`disabled:opacity-75 ${props.className}`}
      type={props.type}
      disabled={props.isDisabled}
    >
      {props.children}
    </button>
  );
};
export default Button;
