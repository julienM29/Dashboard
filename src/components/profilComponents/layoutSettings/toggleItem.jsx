import { Switch } from "@mui/material";

 function ToggleItem({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="pr-6">
        <p className="font-medium text-gray-900">{label}</p>
        {description && (
          <p className="text-sm text-gray-500">{description}</p>
        )}
      </div>

      <Switch
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
}
export default ToggleItem   ;