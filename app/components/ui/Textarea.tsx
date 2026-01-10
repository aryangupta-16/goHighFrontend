import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-[#1C1E1A]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full px-4 py-3 
            bg-[#F7F8F5] 
            border-2 border-transparent 
            rounded-xl 
            text-[#1C1E1A] 
            placeholder:text-[#6B7280]
            focus:outline-none 
            focus:border-[#2F6F4E] 
            focus:bg-white
            transition-all duration-200
            resize-vertical
            min-h-24
            ${error ? "border-red-500 bg-red-50" : ""}
            ${className}
          `}
          {...props}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
