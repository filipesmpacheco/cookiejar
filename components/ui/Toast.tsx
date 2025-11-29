import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { Notification } from '@/types';

interface ToastProps {
  notification: Notification;
}

export const Toast: React.FC<ToastProps> = ({ notification }) => {
  return (
    <div 
      className={`fixed top-4 right-4 z-[100] px-6 py-3 rounded-lg shadow-xl text-white transform transition-all duration-300 ${
        notification.isError ? 'bg-red-600' : 'bg-green-700'
      }`}
    >
      <div className="flex items-center gap-2">
        {notification.isError ? <AlertCircle size={20}/> : <CheckCircle size={20}/>}
        {notification.msg}
      </div>
    </div>
  );
};
