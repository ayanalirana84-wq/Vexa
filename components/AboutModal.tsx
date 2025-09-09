import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VexaLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.312l-4.12 3.535 1.217 5.273c.279 1.211-.976 2.134-2.09 1.544l-4.763-2.78-4.763 2.78c-1.114.59-2.37-.333-2.09-1.544l1.217-5.273-4.12-3.535c-.887-.767-.415-2.219.749-2.312l5.404-.434 2.082-5.006z" clipRule="evenodd" />
    </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
    </svg>
);


const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl shadow-pink-200/50 border border-white/50 w-full max-w-sm p-8 text-center relative transform transition-all duration-300 animate-popIn"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
          aria-label="Close modal"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <div className="flex flex-col items-center">
           <div className="p-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full mb-4">
             <VexaLogo className="w-10 h-10 text-white" />
           </div>
           <h2 className="text-3xl font-bold text-gray-800">Vexa</h2>
           <p className="text-gray-500 mt-1">Version 1.3.6</p>
           
           <div className="w-20 h-px bg-gray-200 my-6"></div>

           <p className="text-gray-600">Created by</p>
           <p className="text-xl font-semibold text-rose-500 mt-1">Ayan Ali</p>
        </div>

      </div>
    </div>
  );
};

export default AboutModal;