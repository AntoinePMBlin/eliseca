
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { Theme } from '../types';
import { CheckCircleIcon } from './icons/Icons';

const SettingsView: React.FC = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const themes: { id: Theme; name: string; description: string; style: string }[] = [
    {
      id: 'theme-default',
      name: 'Default',
      description: 'A modern, professional theme with a clean interface.',
      style: 'bg-white border-gray-300',
    },
    {
      id: 'theme-minimalist',
      name: 'Minimalist Dark',
      description: 'A sleek, minimalist black and white theme with subtle animations.',
      style: 'bg-black border-gray-700',
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-normal text-gray-800 dark:text-white">Settings</h1>
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
        <h2 className="text-xl font-medium mb-4 text-gray-700 dark:text-gray-300">Appearance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {themes.map(t => (
            <div
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`p-4 border cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                theme === t.id ? 'border-2 border-black dark:border-white' : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-lg text-gray-800 dark:text-gray-200">{t.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.description}</p>
                  </div>
                  {theme === t.id && <CheckCircleIcon className="text-black dark:text-white" />}
              </div>
              <div className={`mt-4 h-20 flex items-center justify-center border ${t.style}`}>
                <div className="flex space-x-2">
                    <div className="w-10 h-10 rounded-full bg-indigo-500"></div>
                    <div className="w-10 h-10 bg-gray-400"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;