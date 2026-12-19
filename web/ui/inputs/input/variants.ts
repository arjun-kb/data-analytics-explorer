import { cva } from "class-variance-authority";

export const inputVariants = cva(
  [
    "flex w-full rounded-md border bg-white text-slate-900",
    "placeholder:text-slate-400 transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium",
  ],
  {
    variants: {
      variant: {
        default: "border-slate-300 focus-visible:ring-blue-500",
        filled: "border-transparent bg-slate-100 focus-visible:ring-blue-500",
        ghost: "border-transparent bg-transparent hover:bg-slate-100 focus-visible:ring-blue-500",
      },
      size: {
        sm: "h-8 px-2.5 text-sm",
        md: "h-10 px-3 text-sm",
        lg: "h-12 px-4 text-base",
      },
      state: {
        default: "",
        error: "border-red-500 focus-visible:ring-red-500",
        success: "border-green-500 focus-visible:ring-green-500",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      state: "default",
    },
  }
);