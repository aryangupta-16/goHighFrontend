export function Divider({ text = undefined }: { text?: string }) {
  return (
    <div className="relative flex items-center my-6">
      <div className="flex-grow border-t border-gray-200"></div>
      {text && (
        <span className="flex-shrink mx-4 text-sm text-[#6B7280] font-medium">
          {text}
        </span>
      )}
      <div className="flex-grow border-t border-gray-200"></div>
    </div>
  );
}
