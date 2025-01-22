import React from "react";

const Input = React.forwardRef((props, ref) => {
  return (
    <input
      className={props.className}
      type={props.type}
      id={props.id}
      ref={ref}
      onChange={props.onInputChange}
    ></input>
  );
});
Input.displayName = "Input";
export default Input;
