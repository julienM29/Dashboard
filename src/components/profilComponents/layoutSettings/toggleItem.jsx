import { Switch } from "@mui/material";

function ToggleItem({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}) {
  return (
    <div className="flex flex-col gap-1 mt-2">
      <p className="  font-medium text-gray-900 dark:text-gray-300">{label}</p>
      <div className="flex items-center justify-between py-3">
         
          {description && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
          )}
         

        <Switch checked={checked} onChange={onChange} disabled={disabled} />
      </div>
    </div>
  );
}
export default ToggleItem;
