import React, { useState } from 'react';
import { User } from '../lib/types';
import { Edit, Trash2, Mail, Phone, MapPin, Calendar, User as UserIcon, QrCode } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

interface UserProfileCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  onEdit,
  onDelete
}) => {
  const [showQR, setShowQR] = useState(false);
  const formatDate = (dateString?: string): string => {
    if (!dateString) return '';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return '';
    }
  };

  const calculateAge = (dateString?: string): number | null => {
    if (!dateString) return null;
    
    try {
      const birthDate = new Date(dateString);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      
      return age;
    } catch {
      return null;
    }
  };

  const age = calculateAge(user.dateOfBirth);

  const handleDownloadQR = () => {
    const canvas = document.getElementById(`qr-${user.id}`) as HTMLCanvasElement;
    if (canvas) {
      const pngUrl = canvas
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = `${user.fullName}-profile-qr.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 h-24">
        <div className="absolute -bottom-8 left-6">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={`${user.fullName}'s avatar`}
              className="w-16 h-16 rounded-full border-4 border-white object-cover shadow-lg"
            />
          ) : (
            <div className="w-16 h-16 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center shadow-lg">
              <UserIcon className="w-8 h-8 text-gray-400" />
            </div>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(user)}
            className="bg-white bg-opacity-20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-opacity-30 transition-all"
            title="Edit profile"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(user)}
            className="bg-white bg-opacity-20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-red-500 hover:bg-opacity-100 transition-all"
            title="Delete profile"
          >
            <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowQR(true)}
              className="bg-white bg-opacity-20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-green-500 hover:bg-opacity-100 transition-all"
              title="Generate QR"
            >
              <QrCode className="w-4 h-4" />
            </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="pt-10 p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{user.fullName}</h3>
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Mail className="w-4 h-4 mr-2" />
            <a 
              href={`mailto:${user.email}`}
              className="hover:text-blue-600 transition-colors truncate"
            >
              {user.email}
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 mb-4">
          {user.phoneNumber && (
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
              <a 
                href={`tel:${user.phoneNumber}`}
                className="hover:text-blue-600 transition-colors"
              >
                {user.phoneNumber}
              </a>
            </div>
          )}

          {user.location && (
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="truncate">{user.location}</span>
            </div>
          )}

          {user.dateOfBirth && (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>
                {formatDate(user.dateOfBirth)}
                {age !== null && (
                  <span className="text-gray-500 ml-1">({age} years old)</span>
                )}
              </span>
            </div>
          )}
        </div>

        {/* Bio Section */}
        {user.bio && (
          <div className="border-t border-gray-100 pt-4">
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
              {user.bio}
            </p>
          </div>
        )}

        {/* QR Modal */}
        {showQR && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 shadow-lg relative max-w-sm w-full">
              <button
                onClick={() => setShowQR(false)}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
              <h2 className="text-lg font-bold mb-4">QR Code for {user.fullName}</h2>
              <div className="flex justify-center mb-4">
                <QRCodeCanvas
                  id={`qr-${user.id}`}
                  value={JSON.stringify(user)}
                  size={200}
                  level={"H"}
                  includeMargin={true}
                />
              </div>
              <button
                onClick={handleDownloadQR}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Download QR Code
              </button>
            </div>
          </div>
        )}

        {/* Footer with timestamps */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
          <span>Created: {formatDate(user.createdAt)}</span>
          {user.updatedAt !== user.createdAt && (
            <span>Updated: {formatDate(user.updatedAt)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;