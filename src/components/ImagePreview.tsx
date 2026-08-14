import { useEffect, useState } from 'react';
import { X, FileImage, ScanEye } from 'lucide-react';

interface ImagePreviewProps {
  file: File;
  onRemove: () => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export default function ImagePreview({ file, onRemove, onAnalyze, isAnalyzing }: ImagePreviewProps) {
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    const img = new Image();
    img.onload = () => {
      setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.src = url;

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="glass-card p-5 sm:p-6 animate-scale-in">
      <div className="flex flex-col sm:flex-row gap-5">
        {/* Image */}
        <div className="relative shrink-0 mx-auto sm:mx-0">
          <div className="relative rounded-xl overflow-hidden border border-white/10 w-full sm:w-48 h-48">
            {previewUrl && (
              <img
                src={previewUrl}
                alt={file.name}
                className="w-full h-full object-cover"
              />
            )}
            <button
              onClick={onRemove}
              className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-lg bg-base-900/80 backdrop-blur-sm text-gray-300 hover:text-white hover:bg-red-500/80 transition-colors"
              aria-label="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-accent-violet/15 flex items-center justify-center">
                <FileImage className="w-4 h-4 text-accent-violet" />
              </div>
              <p className="text-sm font-medium text-white truncate" title={file.name}>
                {file.name}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">File Size</p>
                <p className="text-white font-medium">{formatSize(file.size)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Dimensions</p>
                <p className="text-white font-medium">
                  {dimensions ? `${dimensions.width} × ${dimensions.height}` : 'Loading...'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Format</p>
                <p className="text-white font-medium uppercase">
                  {file.type.split('/')[1]}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Status</p>
                <p className="text-real font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-real" />
                  Ready
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <button
              onClick={onRemove}
              disabled={isAnalyzing}
              className="btn-secondary text-sm flex-1 disabled:opacity-50"
            >
              <X className="w-4 h-4" />
              Change Image
            </button>
            <button
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="btn-primary text-sm flex-1"
            >
              <ScanEye className="w-4 h-4" />
              {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
