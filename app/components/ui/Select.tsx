import {
  SelectHTMLAttributes,
  forwardRef,
  useRef,
  useState,
  useEffect,
} from "react";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
  onChange?: (value: string) => void;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, error, options, className = "", onChange, value, ...props },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string>(
      (value as string) || ""
    );
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedLabel =
      options.find((opt) => opt.value === selectedValue)?.label ||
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
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-[#1C1E1A]">
            {label}
          </label>
        )}
        <div className="relative" ref={containerRef}>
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
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-[#E5E7EB] rounded-xl shadow-lg z-50">
              <div className="py-2">
                {options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`
                      w-full px-4 py-3 text-left
                      transition-colors duration-150
                      flex items-center justify-between
                      ${
                        selectedValue === option.value
                          ? "bg-[#2F6F4E] text-white"
                          : "text-[#1C1E1A] hover:bg-[#F7F8F5]"
                      }
                    `}
                  >
                    <span>{option.label}</span>
                    {selectedValue === option.value && (
                      <CheckRoundedIcon sx={{ fontSize: 18 }} />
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
  }
);

Select.displayName = "Select";
