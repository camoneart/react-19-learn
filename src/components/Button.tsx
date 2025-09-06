"use client";
import React, { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = PropsWithChildren<
  Pick<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick" | "disabled" | "type">
>;

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  disabled,
  type = "button",
}) => {
  return (
    <button
      className="p-4 rounded-md bg-blue-500 text-white cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed"
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
