import React from "react"

interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export default function Checkbox({
  label,
  ...props
}: CheckboxProps) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700">
      <input type="checkbox" {...props} />
      {label}
    </label>
  )
}
