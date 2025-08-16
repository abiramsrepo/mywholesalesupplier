"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface Column<T> {
  header: string;
  accessor: keyof T;
  width: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowHeight?: number;
}

export function DataTable<T extends { [key: string]: any }>({
  data,
  columns,
  rowHeight = 45,
}: DataTableProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const totalHeight = data.length * rowHeight;
  const viewportHeight = viewportRef.current?.clientHeight || 0;

  const startIndex = Math.floor(scrollTop / rowHeight);
  const endIndex = Math.min(
    data.length - 1,
    Math.floor((scrollTop + viewportHeight) / rowHeight)
  );

  const visibleData = data.slice(startIndex, endIndex + 1);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 font-semibold text-sm text-gray-600 uppercase tracking-wider">
        <div className="flex" style={{ paddingRight: '15px' /* scrollbar width */ }}>
          {columns.map((col) => (
            <div key={String(col.accessor)} className="p-3 text-left" style={{ flex: col.width }}>
              {col.header}
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div
        ref={viewportRef}
        className="overflow-y-auto"
        style={{ height: '70vh' }}
        onScroll={handleScroll}
      >
        <div style={{ height: totalHeight, position: 'relative' }}>
          {visibleData.map((item, index) => {
            const rowIndex = startIndex + index;
            return (
              <div
                key={rowIndex}
                className="flex items-center border-b border-gray-200 hover:bg-gray-50"
                style={{
                  position: 'absolute',
                  top: `${rowIndex * rowHeight}px`,
                  left: 0,
                  right: 0,
                  height: `${rowHeight}px`,
                }}
              >
                {columns.map((col) => (
                  <div key={String(col.accessor)} className="p-3 text-sm text-gray-700 truncate" style={{ flex: col.width }}>
                    {col.render ? col.render(item) : String(item[col.accessor])}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
