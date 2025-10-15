import React from 'react';

const ToggleSwitch = ({ label, enabled, onToggle, activeColorClass }) => {
  const tooltipText = enabled ? 'Produto Ativo' : 'Produto Inativo';

  return (
    <div className="flex items-center" title={tooltipText}>
      <label className="flex items-center cursor-pointer">
        <div className="relative">
          <input type="checkbox" className="sr-only" checked={enabled} onChange={onToggle} />
          <div className={`block w-14 h-8 rounded-full border-2 transition-colors ${enabled ? activeColorClass : 'border-gray-300'}`}></div>
          <div className={`dot absolute left-1 top-1 w-6 h-6 border-2 rounded-full transition-all transform ${enabled ? `translate-x-6 ${activeColorClass}` : 'translate-x-0 border-gray-300'}`}></div>
        </div>
        <div className="ml-3 text-gray-700 font-medium">
          {label}
        </div>
      </label>
    </div>
  );
};

export default ToggleSwitch;