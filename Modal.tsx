
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  type: 'pdf' | 'image';
  src: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, type, src }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-10">
      <div className="relative w-full max-w-5xl h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-serif font-bold">{title || (type === 'pdf' ? 'PDF Viewer' : 'Image Preview')}</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-auto bg-neutral-50 flex items-center justify-center">
          {type === 'pdf' ? (
            <div className="w-full h-full flex flex-col items-center justify-center space-y-4 p-8">
              <iframe 
                src={`${src}#toolbar=0`} 
                className="w-full h-full border-0 rounded"
                title="PDF Content"
              />
              <p className="text-sm text-neutral-500 italic">PDF Preview is mocked. In production, this would load {src}</p>
            </div>
          ) : (
            <img src={src} alt={title} className="max-w-full max-h-full object-contain" />
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
