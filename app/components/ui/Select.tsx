import {
  SelectHTMLAttributes,
  forwardRef,
  useRef,
  useState,
  useEffect,
} from "react";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "onChange"
> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
  onChange?: (value: string) => void;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, error, options, className = "", onChange, value, ...props },
    ref,
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string>(
      (value as string) || "",
    );
    const containerRef = useRef<HTMLDivElement>(null);

    // Sync internal state with controlled value
    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value as string);
      }
    }, [value]);

    const selectedLabel =
      options.find(opt => opt.value === selectedValue)?.label ||
      "Select an option";

    const handleSelect = (optionValue: string) => {
      setSelectedValue(optionValue);
      setIsOpen(false);
      onChange?.(optionValue);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    useEffect(() => {
      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
          document.removeEventListener("mousedown", handleClickOutside);
      }
    }, [isOpen]);

    return (
      <div className="space-y-2 overflow-visible">
        {label && (
          <label className="block text-sm font-medium text-[#1C1E1A]">
            {label}
          </label>
        )}
        <div className="relative z-50 overflow-visible" ref={containerRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`
              w-full px-4 py-3
              bg-[#F7F8F5] 
              border-2 border-transparent 
              rounded-xl 
              text-[#1C1E1A] 
              text-left
              focus:outline-none 
              focus:border-[#2F6F4E] 
              focus:bg-white
              transition-all duration-200
              cursor-pointer
              flex items-center justify-between
              ${error ? "border-red-500 bg-red-50" : ""}
              ${isOpen ? "border-[#2F6F4E] bg-white" : ""}
              ${className}
            `}
          >
            <span
              className={selectedValue ? "text-[#1C1E1A]" : "text-[#6B7280]"}
            >
              {selectedLabel}
            </span>
            <KeyboardArrowDownRoundedIcon
              sx={{ fontSize: 20 }}
              className={`text-[#6B7280] transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-[#E5E7EB] rounded-xl shadow-lg z-50 overflow-hidden max-h-64 overflow-y-auto">
              <div className="py-2">
                {options.map((option, index) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`
                      w-full px-4 py-3 text-left
                      transition-all duration-200
                      flex items-center justify-between gap-3
                      group
                      ${
                        selectedValue === option.value
                          ? "bg-[#E6F2EC] text-[#2F6F4E] font-semibold"
                          : "text-[#1C1E1A] hover:bg-[#F7F8F5] hover:pl-5"
                      }
                      ${index > 0 ? "border-t border-[#F3F4F6]" : ""}
                    `}
                  >
                    <span className="flex-1">{option.label}</span>
                    {selectedValue === option.value && (
                      <CheckRoundedIcon
                        sx={{ fontSize: 20 }}
                        className="text-[#2F6F4E] flex-shrink-0"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
