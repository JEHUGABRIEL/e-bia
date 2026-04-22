import React, { useRef, useState } from 'react';
import { Camera, Loader2, Upload } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

interface ProfilePhotoUploadProps {
  currentPhotoURL?: string | null;
  size?: 'sm' | 'md' | 'lg';
}

export const ProfilePhotoUpload: React.FC<ProfilePhotoUploadProps> = ({ currentPhotoURL, size = 'md' }) => {
  const { updateProfilePhoto } = useAppState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type and size (limit to 2MB for base64 storage demo)
    if (!file.type.startsWith('image/')) {
      alert("Veuillez sélectionner une image.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert("L'image est trop grande (max 2Mo).");
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        await updateProfilePhoto(base64String);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Upload failed:", error);
      setIsUploading(false);
    }
  };

  const dimensions = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 24
  };

  return (
    <div className="relative group">
      <div className={`${dimensions[size]} rounded-[24px] overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-xl transition-all group-hover:border-primary/50`}>
        {currentPhotoURL ? (
          <img src={currentPhotoURL} alt="Profile" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-400">
            <Upload size={iconSizes[size] * 1.5} />
          </div>
        )}
        
        {isUploading && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10">
            <Loader2 className="text-white animate-spin" size={iconSizes[size]} />
          </div>
        )}

        <button 
          onClick={() => fileInputRef.current?.click()}
          className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
          title="Modifier la photo"
        >
          <Camera className="text-white" size={iconSizes[size]} />
        </button>
      </div>
      
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange} 
      />
    </div>
  );
};
