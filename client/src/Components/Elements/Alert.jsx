import React,{useState} from "react";

const Alert = ({
  show,
  title = "Alert",
  message,
  confirmText = "Yes",
  cancelText = "No",
  onConfirm,
  onCancel,
  onClose,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
      <div className="w-[500px] min-h-[200px] bg-white relative rounded-2xl shadow-md flex flex-col justify-center items-center text-center px-6 py-8">
        
       
        <h2 className="text-xl font-bold mb-4">{title}</h2>        
        
        <p className="text-gray-700 mb-6">{message}</p>
        
        <div className="flex gap-6">
          <button
            className="px-6 py-2 text-white bg-blue-600 rounded-xl hover:bg-blue-400 transition"
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
          >
            {confirmText}
          </button>
          <button
            className="px-6 py-2 text-white bg-gray-600 rounded-xl hover:bg-gray-400 transition"
            onClick={() => {
              onCancel?.();
              onClose?.();
            }}
          >
            {cancelText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alert;