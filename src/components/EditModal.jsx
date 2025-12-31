import React, { useState, useEffect, useRef } from 'react';
import { RxCross2 } from 'react-icons/rx';
import { FaChevronDown, FaPencilAlt, FaMapMarkerAlt } from 'react-icons/fa';

const EditModal = ({ isOpen, onClose, onSave, initialData, countries }) => {
    const [formData, setFormData] = useState({
        name: '',
        country: ''
    });
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                country: initialData.country || ''
            });
        }
    }, [initialData]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        if (isDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isDropdownOpen]);

    if (!isOpen) return null;

    const handleSave = () => {
        onSave(formData);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const selectCountry = (countryName) => {
        setFormData({ ...formData, country: countryName });
        setIsDropdownOpen(false);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000]">
            <div className="bg-white rounded-xl w-full max-w-[500px] shadow-modal animate-[slideIn_0.2s_ease-out]">
                <div className="p-6 flex items-center justify-between border-b border-border-lighter">
                    <h2 className="m-0 text-xl font-semibold text-text-header">Edit Customer</h2>
                    <button
                        className="bg-none border-none cursor-pointer text-text-grey p-1 flex items-center justify-center text-xl transition-colors duration-200 hover:text-text-dark"
                        onClick={onClose}
                    >
                        <RxCross2 />
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium text-text-grey">
                            Name <span className="text-status-error ml-0.5">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 border border-border-light rounded-md text-[15px] text-text-dark bg-bg-light transition-all duration-200 focus:outline-none focus:border-primary focus:bg-white focus:shadow-focus"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium text-text-grey">Country</label>
                        <div className="relative" ref={dropdownRef}>
                            <div
                                className={`flex items-center justify-between px-4 py-3 border border-border-light rounded-md bg-bg-light cursor-pointer transition-all duration-200 hover:bg-bg-hover ${isDropdownOpen ? 'border-primary bg-white shadow-focus' : ''
                                    }`}
                                onClick={toggleDropdown}
                            >
                                <span className="text-[15px] text-text-dark">{formData.country || 'Select Country'}</span>
                                <div className="flex items-center gap-3 text-text-grey">
                                    <FaPencilAlt className="text-sm text-text-light-grey" />
                                    <FaChevronDown className="text-xs" />
                                </div>
                            </div>

                            {isDropdownOpen && (
                                <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white border border-border-lighter rounded-lg shadow-dropdown z-[100] max-h-[240px] overflow-y-auto">
                                    {countries.map((country) => (
                                        <div
                                            key={country.id}
                                            className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors duration-200 hover:bg-bg-hover group ${formData.country === country.name ? 'bg-bg-selected' : ''
                                                }`}
                                            onClick={() => selectCountry(country.name)}
                                        >
                                            <div className="flex items-center gap-3">
                                                <FaMapMarkerAlt className="text-text-light-grey text-sm" />
                                                <span className="text-sm text-text-dark">{country.name}</span>
                                            </div>
                                            <FaPencilAlt className="text-primary text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-border-lighter flex justify-end gap-3">
                    <button
                        className="px-5 py-2.5 border border-border-light rounded-md bg-white text-text-dark text-sm font-medium cursor-pointer transition-all duration-200 hover:bg-bg-hover hover:border-[#d0d0d0]"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-6 py-2.5 border-none rounded-md bg-primary text-white text-sm font-medium cursor-pointer transition-all duration-200 hover:bg-primary-dark hover:shadow-[0_2px_8px_rgba(91,76,255,0.3)]"
                        onClick={handleSave}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditModal;
