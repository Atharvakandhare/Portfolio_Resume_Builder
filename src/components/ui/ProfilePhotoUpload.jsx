import { useState, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Camera, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProfilePhotoUpload() {
    const { userData, updateUserData } = usePortfolio();
    const fileInputRef = useRef(null);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('Please upload an image file (JPG, PNG).');
            return;
        }

        if (file.size > 2 * 1024 * 1024) { // 2MB limit
            setError('Image size should be less than 2MB.');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            updateUserData('profileImage', reader.result);
            setError(null);
        };
        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        updateUserData('profileImage', null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className="flex flex-col items-center space-y-4">
            <div className="relative group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100 flex items-center justify-center">
                    {userData.profileImage ? (
                        <img src={userData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <User className="w-16 h-16 text-gray-400" />
                    )}
                </div>

                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 p-2 bg-indigo-600 rounded-full text-white shadow-md hover:bg-indigo-700 transition-colors"
                    title="Upload Photo"
                >
                    <Camera className="w-5 h-5" />
                </button>

                {userData.profileImage && (
                    <button
                        onClick={removeImage}
                        className="absolute top-0 right-0 p-1 bg-red-500 rounded-full text-white shadow-md hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                        title="Remove Photo"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />

            {error && <p className="text-xs text-red-500">{error}</p>}
            <p className="text-sm text-gray-500">Allowed: JPG, PNG. Max 2MB.</p>
        </div>
    );
}
