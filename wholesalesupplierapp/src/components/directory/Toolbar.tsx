"use client";

import React from 'react';

interface ToolbarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onExportCsv: () => void;
}

export function Toolbar({ searchTerm, onSearchChange, onExportCsv }: ToolbarProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="relative flex-grow">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full p-2 pl-10 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
        <svg className="w-5 h-5 text-gray-400 absolute top-1/2 left-3 transform -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <div className="ml-4">
        <button
          onClick={onExportCsv}
          className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-sm hover:bg-gray-300 transition-colors"
        >
          Export CSV
        </button>
      </div>
    </div>
  );
}
