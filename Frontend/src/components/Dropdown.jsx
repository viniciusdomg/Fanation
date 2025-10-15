import React, { useState, useEffect, useRef } from 'react';

const Dropdown = ({ trigger, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleTriggerClick = () => {
    setIsOpen(!isOpen);
  };
  
  const handleContentClick = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={handleTriggerClick}>
        {trigger}
      </div>

      {isOpen && (
        <div 
          className="absolute top-full mt-2 right-0 bg-white border rounded-md shadow-lg z-10 w-48"
          onClick={handleContentClick}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default Dropdown;