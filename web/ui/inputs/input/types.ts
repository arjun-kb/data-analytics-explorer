import type { InputHTMLAttributes, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import type { inputVariants } from "./variants";

export type InputVariantProps = VariantProps<typeof inputVariants>;

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    Omit<InputVariantProps, "state"> {
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}