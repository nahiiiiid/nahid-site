const ToolBox = ({ name, color }) => (
  <span
    className={`px-3 py-1 text-xs font-medium rounded-full ${color} dark:bg-opacity-20 bg-opacity-80 dark:text-gray-100 text-gray-900 border ${color} dark:border-opacity-30 border-opacity-30`}
  >
    {name}
  </span>
);
export default ToolBox;
