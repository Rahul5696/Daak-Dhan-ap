// src/utils/helpers.js

// Format Date
export const formatDate = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return d.toLocaleDateString("en-IN");
};

// Format DateTime
export const formatDateTime = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return `${d.toLocaleDateString("en-IN")} ${d.toLocaleTimeString("en-IN")}`;
};

// Capitalize First Letter
export const capitalize = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
};

// Currency Formatter
export const formatCurrency = (amount) => {
    if (!amount) return "₹0";
    return `₹${Number(amount).toLocaleString("en-IN")}`;
};

// LocalStorage helpers
export const setStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const getStorage = (key) => {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
};

export const removeStorage = (key) => {
    localStorage.removeItem(key);
};

// Debounce (useful for search input)
export const debounce = (func, delay = 500) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => func(...args), delay);
    };
};