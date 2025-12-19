import React from 'react';
import { Search, X, History, ArrowUp, ArrowDown, Shirt, User, ShoppingBag, Watch } from 'lucide-react';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CATEGORIES = ['All Categories', 'Masculino', 'Feminino', 'Acessórios', 'Unissex'];

const POPULAR_SEARCHES = [
    'moletom', 'camiseta', 'boné', 'jaqueta', 'calça', 'cropped', 'tênis', 'mochila'
];

const RECENT_SEARCHES = [
    'moletom preto', 'camiseta feminina', 'boné street'
];

const BROWSE_CATEGORIES = [
    { name: 'Masculino', count: '45 products', icon: User, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Feminino', count: '38 products', icon: Shirt, color: 'text-pink-500', bg: 'bg-pink-50' },
    { name: 'Acessórios', count: '23 products', icon: ShoppingBag, color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'Unissex', count: '19 products', icon: Watch, color: 'text-orange-500', bg: 'bg-orange-50' },
];

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[80] flex items-start justify-center pt-24 px-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl relative z-[90] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">

                {/* Header (Search Input) */}
                <div className="p-4 border-b border-gray-100">
                    <div className="relative flex items-center mb-4">
                        <Search className="absolute left-4 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search for products, categories..."
                            className="w-full pl-12 pr-10 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none border border-gray-200 rounded-lg focus:border-berna-red focus:ring-1 focus:ring-berna-red transition-all"
                            autoFocus
                        />
                        <button
                            onClick={onClose}
                            className="absolute right-3 p-1 hover:bg-gray-100 rounded-md transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Category Pills */}
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {CATEGORIES.map((cat, idx) => (
                            <button
                                key={idx}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${idx === 0
                                        ? 'bg-berna-red text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-4 max-h-[60vh] overflow-y-auto custom-scrollbar">

                    {/* Popular Searches */}
                    <div className="mb-8">
                        <h3 className="text-sm font-extrabold text-gray-900 mb-3 block">Popular Searches</h3>
                        <div className="flex flex-wrap gap-2">
                            {POPULAR_SEARCHES.map((term, idx) => (
                                <button
                                    key={idx}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-600 hover:border-gray-300 hover:bg-white transition-all group"
                                >
                                    <Search className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" />
                                    {term}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Searches */}
                    <div className="mb-8">
                        <h3 className="text-sm font-extrabold text-gray-900 mb-3 block">Recent Searches</h3>
                        <div className="space-y-1">
                            {RECENT_SEARCHES.map((term, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer group transition-colors">
                                    <History className="w-4 h-4 text-gray-400 group-hover:text-berna-red" />
                                    <span className="text-gray-600 text-sm group-hover:text-gray-900">{term}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Browse Categories */}
                    <div>
                        <h3 className="text-sm font-extrabold text-gray-900 mb-3 block">Browse Categories</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {BROWSE_CATEGORIES.map((cat, idx) => (
                                <button key={idx} className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all text-left bg-white group">
                                    <div className={`w-10 h-10 rounded-lg ${cat.bg} flex items-center justify-center`}>
                                        <cat.icon className={`w-5 h-5 ${cat.color}`} />
                                    </div>
                                    <div>
                                        <span className="block font-bold text-gray-900 text-sm group-hover:text-berna-red transition-colors">{cat.name}</span>
                                        <span className="block text-xs text-gray-500">{cat.count}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-6 text-[11px] text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <Search className="w-3 h-3" />
                        <span>Search products</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="flex gap-0.5">
                            <ArrowUp className="w-3 h-3 bg-gray-200 rounded px-0.5" />
                            <ArrowDown className="w-3 h-3 bg-gray-200 rounded px-0.5" />
                        </div>
                        <span>Navigate</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="bg-gray-200 rounded px-1 min-w-[20px] text-center font-medium">ESC</span>
                        <span>Close</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
