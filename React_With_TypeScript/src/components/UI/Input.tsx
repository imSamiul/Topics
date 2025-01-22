import { forwardRef } from 'react';

type InputProps = {
  className: string;
  type: string;
  onInputChange?: () => void;
};

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  return <input className={props.className} type={props.type} ref={ref} />;
});

Input.displayName = 'Input';
export default Input;
