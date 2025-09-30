import { InputHTMLAttributes } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: any;
  wrapperClassName?: string;
  inputClassName?: string;
  error?: string;
  ref?: React.Ref<HTMLInputElement>;
}

export default function TextInput({
  label,
  icon,
  wrapperClassName,
  inputClassName,
  error,
  ref,
  ...props
}: TextInputProps) {
  console.log(error);
  return (
    <div className={cn("relative flex flex-col", wrapperClassName)}>
      <div className="relative">
        {icon && (
          <Image
            src={icon}
            alt={label || "Input Icon"}
            width={24}
            height={24}
            className="filter-primary absolute top-1/2 left-[10px] z-10 h-[24px] w-[24px] -translate-y-1/2 object-contain md:left-[20px]"
          />
        )}

        <input
          ref={ref}
          {...props}
          placeholder=" "
          className={cn(
            "peer text-dark h-[48px] w-full rounded-sm bg-white text-[16px] placeholder-transparent focus:outline-none sm:h-[56px]",
            error
              ? "border border-red-500 focus:border-red-500"
              : "focus:border-primary border border-gray-200",
            icon ? "pl-[55px]" : "pl-4",
            inputClassName,
          )}
        />

        {label && (
          <label
            className={cn(
              "pointer-events-none absolute left-0 text-[16px] font-medium tracking-wider transition-all duration-200 ease-in-out",
              "text-gray-dark top-1/2 -translate-y-1/2",
              "peer-focus:top-[-12px] peer-focus:px-1 peer-focus:text-[14px] peer-focus:font-semibold",
              "peer-[:not(:placeholder-shown)]:top-[-12px] peer-[:not(:placeholder-shown)]:px-1 peer-[:not(:placeholder-shown)]:text-[14px]",
              icon
                ? "left-[55px] peer-focus:left-[52px] peer-[:not(:placeholder-shown)]:left-[52px]"
                : "peer-focus:left-4 peer-[:not(:placeholder-shown)]:left-4",
              error
                ? "peer-focus:text-red-500 peer-[:not(:placeholder-shown)]:text-red-500"
                : "peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-primary",
            )}
          >
            {label}
          </label>
        )}
      </div>

      <p
        role="alert"
        className={cn(
          "mt-1 min-h-[16px] text-[12px]", // reserves space
          error ? "text-red-500" : "invisible", // keep height when no error
        )}
      >
        {error || "placeholder"}
      </p>
    </div>
  );
}
