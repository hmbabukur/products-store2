import React from 'react';

interface TextInputProps<T extends string | number>{
  value: T;
  setValue: React.Dispatch<React.SetStateAction<any>>;
  placeholder?: string;
  className?: string;
  type?: "text" | "number" | "password";
}
function TextInput<T extends string | number>({ value, setValue, placeholder, className, type = "text", }: TextInputProps<T>) {
  return (
    <input
    className={className}
      type="text"
      placeholder={placeholder}
      value={value}
      required
      onChange={(e) => setValue((type === "number" ? Number(e.target.value) : e.target.value) as T)}
    />
  );
}

export default TextInput;
