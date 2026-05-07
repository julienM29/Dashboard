 function SettingsCard({ title, icon: Icon, children }) {
  return (
    <div className="bg-white dark:bg-transparent rounded-xl shadow-sm border border-gray-100 p-3 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        {Icon && (
          <div className="text-blue-600 dark:text-gray-200">
            <Icon fontSize="medium" />
          </div>
        )}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">
          {title}
        </h3>
      </div>

      <div className="divide-y divide-gray-100">
        {children}
      </div>
    </div>
  );
}
export default SettingsCard;
