import { TextareaHTMLAttributes } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";


interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  icon?: any;
  wrapperClassName?: string;
  textareaClassName?: string;
  error?: string;
  ref?: React.Ref<HTMLTextAreaElement>;
}

export default function TextArea({
  label,
  icon,
  wrapperClassName,
  textareaClassName,
  error,
  ref,
  ...props
}: TextAreaProps) {
  return (
    <div className={cn("relative flex flex-col", wrapperClassName)}>
      <div className="relative">
        {icon && (
          <Image
            src={icon}
            alt={label || "Textarea Icon"}
            width={24}
            height={24}
            className="absolute top-[20px] filter-primary left-[20px] z-10 h-[24px] w-[24px] object-contain"
          />
        )}

        <textarea
          ref={ref}
          {...props}
          placeholder=" "
          className={cn(
            "peer text-dark h-[48px] min-h-[120px] w-full resize-y rounded-sm bg-white pt-4 text-[16px] placeholder-transparent focus:outline-none sm:h-[56px]",
            error
              ? "border border-red-500 focus:border-red-500"
              : "focus:border-primary border border-gray-200",
            icon ? "pl-[55px]" : "pl-4",
            textareaClassName,
          )}
        />

        {label && (
          <label
            className={cn(
              "pointer-events-none absolute left-0 text-[16px] font-medium tracking-wider transition-all duration-200 ease-in-out",
              "text-gray-dark top-[20px]",
              "peer-focus:top-[-20px] peer-focus:px-1 peer-focus:text-[14px] peer-focus:font-semibold",
              "peer-[:not(:placeholder-shown)]:top-[-20px] peer-[:not(:placeholder-shown)]:px-1 peer-[:not(:placeholder-shown)]:text-[14px]",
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

      {error && (
        <span className="absolute -bottom-[17.5px] left-0 text-[12px] text-red-500">
          {error}
        </span>
      )}
    </div>
  );
}