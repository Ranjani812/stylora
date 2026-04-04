import React from "react";

interface DividerProps {
  label?: string;
}

const Divider: React.FC<DividerProps> = ({ label }) => {
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-px bg-gray-200" />
      {label && (
        <span className="text-xs text-gray-400 font-medium tracking-wider">
          {label}
        </span>
      )}
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
};

export default Divider;