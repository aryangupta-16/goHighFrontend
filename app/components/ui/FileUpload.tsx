import { InputHTMLAttributes, forwardRef, useRef, useState } from "react";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

interface FileUploadProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
  hint?: string;
}

export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
  ({ label, error, hint, className = "", onChange, ...props }, ref) => {
    const [fileName, setFileName] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        setFileName(file.name);
      }
      onChange?.(e);
    };

    const handleClick = () => {
      fileInputRef.current?.click();
    };

    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-[#1C1E1A]">
            {label}
          </label>
        )}

        <div
          onClick={handleClick}
          className={`
            relative w-full p-6 
            border-2 border-dashed border-[#D1D5DB]
            rounded-xl 
            bg-[#F7F8F5] 
            cursor-pointer
            transition-all duration-200
            hover:border-[#2F6F4E] 
            hover:bg-white
            flex items-center justify-center
            min-h-32
            ${error ? "border-red-500 bg-red-50" : ""}
            ${className}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
            {...props}
          />

          <div className="text-center space-y-2">
            {fileName ? (
              <>
                <CheckCircleRoundedIcon
                  className="text-[#2F6F4E] mx-auto"
                  sx={{ fontSize: 32 }}
                />
                <p className="text-sm font-semibold text-[#2F6F4E]">
                  {fileName}
                </p>
                <p className="text-xs text-[#6B7280]">Click to change file</p>
              </>
            ) : (
              <>
                <CloudUploadRoundedIcon
                  className="text-[#6B7280] mx-auto"
                  sx={{ fontSize: 32 }}
                />
                <p className="text-sm font-semibold text-[#1C1E1A]">
                  Click to upload
                </p>
                <p className="text-xs text-[#6B7280]">or drag and drop</p>
              </>
            )}
          </div>
        </div>

        {hint && !error && <p className="text-xs text-[#6B7280]">{hint}</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

FileUpload.displayName = "FileUpload";
