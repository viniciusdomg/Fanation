import React from 'react';

const InfoModal = ({ isOpen, onClose, title, message, onConfirm, confirmText, cancelText, type = 'info' }) => {
  if (!isOpen) return null;

  const typeStyles = {
    success: { border: 'border-green-500', icon: <svg className="w-8 h-8 text-green-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
    error: { border: 'border-red-500', icon: <svg className="w-8 h-8 text-red-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
    warning: { border: 'border-yellow-500', icon: <svg className="w-8 h-8 text-yellow-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> },
    confirm: { border: 'border-gray-400', icon: <svg className="w-8 h-8 text-gray-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.546-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> }
  };

  const currentType = onConfirm ? 'confirm' : type;
  const { border, icon } = typeStyles[currentType];

  return (
    <>
      <div
        className="fixed inset-0 bg-black opacity-50 z-49"
      ></div>
      <div
        className="fixed inset-0 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
        onClick={onClose}
      >
        <div
          className={`bg-white rounded-lg shadow-2xl w-full max-w-sm z-50 border-t-4 ${border} transform transition-transform duration-300 scale-100`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 flex items-start">
            {icon}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
              <p className="text-gray-600" style={{ whiteSpace: 'pre-wrap' }}>{message}</p>
            </div>
          </div>
          <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 rounded-b-lg">
            {onConfirm ? (
              <>
                <button
                  onClick={onClose}
                  className="font-bold py-2 px-5 rounded hover:cursor-pointer duration-200 ease-out bg-gray-200 hover:bg-gray-300 text-black"
                >
                  {cancelText || 'Cancelar'}
                </button>
                <button
                  onClick={onConfirm}
                  className="font-bold py-2 px-5 rounded hover:cursor-pointer duration-200 ease-out bg-red-600 hover:bg-red-700 text-white"
                >
                  {confirmText || 'Excluir'}
                </button>
              </>
            ) : (
              <button
                onClick={onClose}
                className="font-bold py-2 px-5 rounded hover:cursor-pointer duration-200 ease-out bg-black hover:bg-gray-800 text-white"
              >
                OK
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default InfoModal;