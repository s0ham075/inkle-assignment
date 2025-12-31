import React, { useState, useEffect, useMemo } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    flexRender,
} from '@tanstack/react-table';
import { fetchTaxes, fetchCountries, updateTax } from '../services/apiService';
import { FaRegEdit } from 'react-icons/fa';
import { LuFilter } from 'react-icons/lu';
import EditModal from './EditModal';

const TaxTable = () => {
    const [data, setData] = useState([]);
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [columnFilters, setColumnFilters] = useState([]);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingRow, setEditingRow] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const [taxes, countryList] = await Promise.all([
                    fetchTaxes(),
                    fetchCountries()
                ]);
                setData(taxes);
                setCountries(countryList);
                setError(null);
            } catch (err) {
                setError('Failed to load data. Please try again.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const handleEditClick = (row) => {
        setEditingRow(row);
        setIsEditModalOpen(true);
    };

    const handleSave = async (updatedData) => {
        try {
            const updatedRow = await updateTax(editingRow.id, updatedData);
            setData((prevData) =>
                prevData.map((item) => (item.id === updatedRow.id ? updatedRow : item))
            );
            setIsEditModalOpen(false);
            setEditingRow(null);
        } catch (err) {
            console.error('Failed to update tax record:', err);

        }
    };


    const GenderBadge = ({ gender }) => {
        const isMale = gender?.toLowerCase() === 'male';
        const className = `inline-block px-3 py-1 rounded-xl text-[13px] font-medium ${isMale ? 'bg-status-errorBg text-status-error' : 'bg-status-infoBg text-status-info'
            }`;
        return <span className={className}>{gender}</span>;
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'name',
                header: 'Entity',
                cell: (info) => (
                    <span className="text-primary font-medium cursor-pointer transition-colors duration-200 hover:text-primary-dark hover:underline">
                        {info.getValue()}
                    </span>
                ),
            },
            {
                accessorKey: 'gender',
                header: 'Gender',
                cell: (info) => <GenderBadge gender={info.getValue()} />,
            },
            {
                accessorKey: 'requestDate',
                header: 'Request date',
                cell: (info) => {
                    const date = info.getValue();
                    if (!date) return '-';

                    const dateObj = new Date(date);
                    return dateObj.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                    });
                },
            },
            {
                accessorKey: 'country',
                header: ({ column }) => {
                    const currentFilter = (column.getFilterValue() || []);

                    const toggleCountry = (countryName) => {
                        const newFilter = currentFilter.includes(countryName)
                            ? currentFilter.filter(c => c !== countryName)
                            : [...currentFilter, countryName];
                        column.setFilterValue(newFilter.length ? newFilter : undefined);
                    };

                    return (
                        <div className="relative">
                            <div className="flex items-center justify-between gap-1.5 w-full">
                                Country
                                <button
                                    className="bg-transparent border-none p-0 cursor-pointer focus:outline-none"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsFilterOpen(!isFilterOpen);
                                    }}
                                >
                                    <LuFilter
                                        className={`text-base transition-colors duration-200 ${currentFilter.length ? 'text-primary' : 'text-text-light-grey hover:text-primary'
                                            }`}
                                    />
                                </button>
                            </div>
                            {isFilterOpen && (
                                <div
                                    className="absolute top-[calc(100%+8px)] right-0 bg-white rounded-lg shadow-dropdown py-2 min-w-[140px] z-[100] border border-border-lighter"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {countries.map((country) => (
                                        <label key={country.id} className="flex items-center gap-2.5 px-4 py-2.5 cursor-pointer transition-colors duration-200 text-sm text-text-dark hover:bg-bg-hover">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 cursor-pointer accent-primary"
                                                checked={currentFilter.includes(country.name)}
                                                onChange={() => toggleCountry(country.name)}
                                            />
                                            <span>{country.name}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                },
                cell: (info) => info.getValue() || '-',
                filterFn: (row, columnId, filterValue) => {
                    if (!filterValue || filterValue.length === 0) return true;
                    return filterValue.includes(row.getValue(columnId));
                }
            },
            {
                id: 'actions',
                header: '',
                cell: ({ row }) => (
                    <button
                        className="bg-none border-none cursor-pointer p-2 inline-flex items-center justify-center text-text-light-grey transition-all duration-200 rounded hover:text-primary hover:bg-bg-hover"
                        aria-label="Edit"
                        onClick={() => handleEditClick(row.original)}
                    >
                        <FaRegEdit className="w-[18px] h-[18px]" />
                    </button>
                ),
            },
        ],
        [countries, isFilterOpen]
    );

    const table = useReactTable({
        data,
        columns,
        state: {
            columnFilters,
        },
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    });

    useEffect(() => {
        const handleClickOutside = () => setIsFilterOpen(false);
        if (isFilterOpen) {
            window.addEventListener('click', handleClickOutside);
        }
        return () => window.removeEventListener('click', handleClickOutside);
    }, [isFilterOpen]);

    if (loading) {
        return <div className="w-full max-w-[1200px] mx-auto my-10 px-5 text-center p-10 text-base text-text-grey">Loading...</div>;
    }

    if (error) {
        return <div className="w-full max-w-[1200px] mx-auto my-10 px-5 text-center p-10 text-base text-status-error">{error}</div>;
    }

    return (
        <div className="w-full max-w-[1200px] mx-auto my-10 px-5 overflow-visible">
            <table className="w-full border-separate border-spacing-0 bg-white rounded-lg border border-border-light">
                <thead className="bg-bg-light">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header, index) => {
                                const isFirst = index === 0;
                                const isLast = index === headerGroup.headers.length - 1;
                                return (
                                    <th
                                        key={header.id}
                                        className={`px-5 py-4 text-left text-[13px] font-sans font-medium text-text-grey capitalize border-b border-border-light ${isLast ? 'text-right pr-[30px]' : ''
                                            } ${isFirst ? 'rounded-tl-lg' : ''} ${isLast ? 'rounded-tr-lg' : ''}`}
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </th>
                                );
                            })}
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map((row, rowIndex) => {
                        const isLastRow = rowIndex === table.getRowModel().rows.length - 1;
                        return (
                            <tr
                                key={row.id}
                                className={`transition-colors duration-200 hover:bg-bg-light ${isLastRow ? 'border-b-0' : 'border-b border-border-lighter'
                                    }`}
                            >
                                {row.getVisibleCells().map((cell, cellIndex) => {
                                    const isFirstCell = cellIndex === 0;
                                    const isLastCell = cellIndex === row.getVisibleCells().length - 1;
                                    return (
                                        <td
                                            key={cell.id}
                                            className={`px-5 py-[18px] text-sm text-text-dark ${isLastCell ? 'text-right pr-[30px]' : ''
                                                } ${isLastRow && isFirstCell ? 'rounded-bl-lg' : ''} ${isLastRow && isLastCell ? 'rounded-br-lg' : ''
                                                }`}
                                        >
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <EditModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSave={handleSave}
                initialData={editingRow}
                countries={countries}
            />
        </div>
    );
};

export default TaxTable;
