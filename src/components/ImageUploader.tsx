import { useRef, useState, type DragEvent } from 'react';
import { UploadCloud, FileImage, AlertCircle } from 'lucide-react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  onError: (message: string) => void;
}

export default function ImageUploader({ onImageSelected, onError }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateFile = (file: File): string | null => {
    if (!file) return 'No file selected. Please choose an image.';
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Unsupported file type. Please upload a JPG, PNG, or WEBP image.';
    }
    if (file.size > MAX_SIZE) {
      return 'File is too large. Maximum size is 10 MB.';
    }
    return null;
  };

  const handleFile = (file: File) => {
    const error = validateFile(file);
    if (error) {
      onError(error);
      return;
    }
    onError('');
    onImageSelected(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset so selecting the same file again still fires onChange
    e.target.value = '';
  };

  return (
    <div className="w-full">
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-8 sm:p-12 text-center group
          ${
            isDragging
              ? 'border-accent-violet bg-accent-violet/10 scale-[1.01]'
              : 'border-white/15 hover:border-accent-violet/50 hover:bg-white/[0.03]'
          }`}
      >
        {/* Hidden input */}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          className="hidden"
        />

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="relative">
            <div className="absolute inset-0 bg-accent-violet/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-violet/20 to-accent-blue/20 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <UploadCloud className="w-8 h-8 text-accent-violet" />
            </div>
          </div>
        </div>

        {/* Text */}
        <p className="text-lg font-medium text-white mb-1.5">
          Drag &amp; drop your image here
        </p>
        <p className="text-sm text-gray-400 mb-5">
          or browse from your device
        </p>

        {/* Specs */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <FileImage className="w-3.5 h-3.5" />
            Supported formats: JPG, PNG, WEBP
          </span>
          <span className="text-white/10">•</span>
          <span>Maximum size: 10 MB</span>
        </div>

        {/* Browse button */}
        <button
          type="button"
          className="btn-primary mt-6 text-sm px-6 py-2.5 pointer-events-none"
          tabIndex={-1}
        >
          <UploadCloud className="w-4 h-4" />
          Browse Image
        </button>
      </div>

      {/* Hint */}
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-500">
        <AlertCircle className="w-3.5 h-3.5" />
        Your image is processed locally and never stored on a server.
      </p>
    </div>
  );
}
