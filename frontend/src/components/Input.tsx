import { forwardRef } from "react";

interface InputProps {
  placeholder: string;
  ref: any;
  type?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder, type = "text" }, ref) => {
    return (
      <input 
        ref={ref}
        placeholder={placeholder}
        type={type}
        className="px-4 py-2 border rounded m-2"
      />
    );
  }
);

Input.displayName = "Input";
