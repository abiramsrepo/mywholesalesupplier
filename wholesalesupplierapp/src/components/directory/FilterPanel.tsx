"use client";

import React from 'react';

interface FilterPanelProps {
  // A more robust implementation would take an array of filter configurations.
  // For now, we'll keep it simple.
  title: string;
  options: string[];
  selectedOptions: Set<string>;
  onFilterChange: (option: string, isSelected: boolean) => void;
}

export function FilterPanel({ title, options, selectedOptions, onFilterChange }: FilterPanelProps) {
  return (
    <div className="w-64 bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="font-semibold text-lg mb-4">{title}</h3>
      <div className="space-y-2">
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              checked={selectedOptions.has(option)}
              onChange={(e) => onFilterChange(option, e.target.checked)}
            />
            <span className="text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
