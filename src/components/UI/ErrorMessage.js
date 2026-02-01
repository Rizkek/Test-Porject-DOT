import React from 'react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-red-800">
      <p className="font-semibold">Error</p>
      <p className="text-sm mt-1 opacity-90">{message}</p>
    </div>
  );
};

export default ErrorMessage;
