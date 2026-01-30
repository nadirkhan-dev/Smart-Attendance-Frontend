import type { UseFormRegisterReturn } from "react-hook-form";

export type InputVariant = 'primary' | 'outline' | 'ghost';
export type InputSize = 'sm' | 'md' | 'lg';

export interface BaseInputProps {
  variant?: InputVariant;
  inputSize?: InputSize;
  className?: string;
  label?: string;
  error?: string | Array<string>;
  register?: UseFormRegisterReturn;
  required?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement>, BaseInputProps {
  as?: 'input';
}

export interface TextareaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement>, BaseInputProps {
  as: 'textarea';
}

export type InputProps = InputFieldProps | TextareaFieldProps;


export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'dark'
  | 'red'
  | 'orange'
  | 'outline-icon';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  iconLeft?: React.ReactNode;
}