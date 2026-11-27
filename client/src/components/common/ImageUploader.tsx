import React, { useRef, useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  currentImageUrl?: string;
  onFileSelect: (file: File) => void;
  onRemove?: () => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
  loading?: boolean;
  hint?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  currentImageUrl,
  onFileSelect,
  onRemove,
  accept = 'image/jpeg,image/jpg,image/png,image/webp',
  maxSizeMB = 5,
  label = 'Upload Image',
  loading = false,
  hint,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndSelect = useCallback(
    (file: File) => {
      setError(null);
      const allowedTypes = accept.split(',').map((t) => t.trim());
      if (!allowedTypes.includes(file.type)) {
        setError(`Invalid file type. Allowed: JPG, JPEG, PNG, WebP`);
        return;
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File too large. Maximum size is ${maxSizeMB}MB.`);
        return;
      }
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      onFileSelect(file);
    },
    [accept, maxSizeMB, onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) validateAndSelect(file);
    },
    [validateAndSelect]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSelect(file);
  };

  const handleRemove = () => {
    setPreview(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
    onRemove?.();
  };

  const displayUrl = preview || currentImageUrl;

  return (
    <div className="space-y-2">
      {label && <label className="text-xs font-semibold text-foreground">{label}</label>}

      {displayUrl ? (
        // Preview mode
        <div className="relative group rounded-xl overflow-hidden border border-border bg-[#11131B]">
          <img
            src={displayUrl}
            alt="Preview"
            className="w-full h-48 object-cover"
            loading="lazy"
          />
          {loading && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="bg-primary/90 hover:bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="bg-danger/90 hover:bg-danger text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        // Drop zone
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3
            cursor-pointer transition-colors
            ${dragOver
              ? 'border-primary bg-primary/10'
              : 'border-border bg-[#11131B] hover:border-primary/60 hover:bg-primary/5'
            }
          `}
        >
          {loading ? (
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-primary" />
            </div>
          )}
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">
              {dragOver ? 'Drop to upload' : 'Drag & drop or click to browse'}
            </p>
            <p className="text-xs text-muted mt-1">
              {hint || `JPG, JPEG, PNG, WebP • Max ${maxSizeMB}MB`}
            </p>
          </div>
          <button
            type="button"
            className="mt-1 inline-flex items-center gap-2 bg-primary text-white text-xs font-semibold px-4 py-2 rounded-xl hover:brightness-110 transition-all"
          >
            <Upload className="w-3.5 h-3.5" />
            Browse Files
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleInputChange}
        className="hidden"
      />

      {error && (
        <p className="text-xs text-danger font-medium">{error}</p>
      )}
    </div>
  );
};
