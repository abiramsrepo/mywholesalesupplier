"use client";

import React, { useState, useMemo, useCallback } from 'react';
import { customers, suppliers, products, Customer, Supplier, Product } from '@/data/datasets';
import { DataTable } from '@/components/directory/DataTable';
import { Toolbar } from '@/components/directory/Toolbar';
import { FilterPanel } from '@/components/directory/FilterPanel';

type Tab = 'suppliers' | 'products' | 'customers';

export default function DirectoryPage() {
  const [activeTab, setActiveTab] = useState<Tab>('suppliers');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, Set<string>>>({});

  const handleFilterChange = useCallback((filterKey: string, option: string, isSelected: boolean) => {
    setActiveFilters(prev => {
      const newSet = new Set(prev[filterKey] || []);
      if (isSelected) {
        newSet.add(option);
      } else {
        newSet.delete(option);
      }
      return { ...prev, [filterKey]: newSet };
    });
  }, []);

  const debouncedSetSearchTerm = useCallback(
    (term: string) => {
        // In a real app, I'd use a proper debounce utility here.
        setSearchTerm(term);
    },
    []
  );

  const filteredData = useMemo(() => {
    let data: any[] = [];
    let searchFields: string[] = [];

    switch (activeTab) {
      case 'customers':
        data = customers;
        searchFields = ['name', 'contact_person', 'payment_terms'];
        break;
      case 'products':
        data = products;
        searchFields = ['productName', 'impaCode', 'category'];
        break;
      case 'suppliers':
      default:
        data = suppliers;
        searchFields = ['name', 'address', 'telephone'];
        break;
    }

    return data.filter(item => {
      // Search filter
      const term = searchTerm.toLowerCase();
      const matchesSearch = term === '' || searchFields.some(field =>
        item[field] && String(item[field]).toLowerCase().includes(term)
      );

      if (!matchesSearch) return false;

      // Checkbox filters
      for (const key in activeFilters) {
        const filterValues = activeFilters[key];
        if (filterValues.size > 0 && !filterValues.has(item[key])) {
          return false;
        }
      }

      return true;
    });
  }, [activeTab, searchTerm, activeFilters]);

  const supplierColumns = [
    { header: 'Name', accessor: 'name', width: '2fr' },
    { header: 'Code', accessor: 'code', width: '1fr' },
    { header: 'Telephone', accessor: 'telephone', width: '1fr' },
    { header: 'Address', accessor: 'address', width: '1.5fr' },
  ];

  const productColumns = [
    { header: 'IMPA Code', accessor: 'impaCode', width: '1fr' },
    { header: 'Product Name', accessor: 'productName', width: '3fr' },
    { header: 'Category', accessor: 'category', width: '1.5fr' },
  ];

  const customerColumns = [
    { header: 'Name', accessor: 'name', width: '2fr' },
    { header: 'Search Term', accessor: 'search_term', width: '1fr' },
    { header: 'Contact', accessor: 'contact_person', width: '1fr' },
    { header: 'Payment Terms', accessor: 'payment_terms', width: '1.5fr' },
  ];

  const getTableConfig = () => {
    switch (activeTab) {
      case 'customers': return { data: filteredData as Customer[], columns: customerColumns };
      case 'products': return { data: filteredData as Product[], columns: productColumns };
      case 'suppliers':
      default: return { data: filteredData as Supplier[], columns: supplierColumns };
    }
  };

  const { data: tableData, columns: tableColumns } = getTableConfig();

  // For simplicity, we'll just use the 'address' for suppliers as a filter example
  const filterOptions = useMemo(() => {
    if (activeTab === 'suppliers') {
      return [...new Set(suppliers.map(s => s.address).filter(Boolean))] as string[];
    }
    return [];
  }, [activeTab]);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Wholesale Directory</h1>
        <p className="mt-2 text-lg text-gray-600">Search, filter, and explore our network of partners.</p>
      </header>

      <div className="flex items-center gap-2 mb-4 border-b border-gray-200">
        <button onClick={() => setActiveTab('suppliers')} className={`py-2 px-4 text-sm font-medium rounded-t-lg ${activeTab === 'suppliers' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          Suppliers ({suppliers.length})
        </button>
        <button onClick={() => setActiveTab('products')} className={`py-2 px-4 text-sm font-medium rounded-t-lg ${activeTab === 'products' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          Products ({products.length})
        </button>
        <button onClick={() => setActiveTab('customers')} className={`py-2 px-4 text-sm font-medium rounded-t-lg ${activeTab === 'customers' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          Customers ({customers.length})
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64">
           {activeTab === 'suppliers' && (
             <FilterPanel
                title="Filter by Address"
                options={filterOptions}
                selectedOptions={activeFilters['address'] || new Set()}
                onFilterChange={(option, selected) => handleFilterChange('address', option, selected)}
              />
           )}
           {/* Add more filter panels for other tabs as needed */}
        </aside>

        <main className="flex-1">
          <Toolbar
            searchTerm={searchTerm}
            onSearchChange={debouncedSetSearchTerm}
            onExportCsv={() => alert('Exporting CSV...')}
          />
          <DataTable data={tableData} columns={tableColumns} />
        </main>
      </div>
    </div>
  );
}
