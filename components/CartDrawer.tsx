import React from 'react';
import { X, Trash2, Plus, Minus, Lock, Archive as Box, RefreshCw, Truck, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

// Mock Data matching the screenshot
const MOCK_CART_ITEMS: CartItem[] = [
    {
        id: 1,
        name: 'Moletom Berná Essentials',
        price: 149.90,
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=300&q=80',
        size: 'M',
        color: 'Preto',
        quantity: 1,
    },
    {
        id: 2,
        name: 'Camiseta Berná Urban',
        price: 89.90,
        image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=300&q=80',
        size: 'P',
        color: 'Branco',
        quantity: 2,
    },
    {
        id: 3,
        name: 'Boné Berná Street',
        price: 69.90,
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=300&q=80',
        size: 'Único',
        color: 'Preto',
        quantity: 1,
    }
];

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
    const subtotal = MOCK_CART_ITEMS.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 0; // Grátis
    const total = subtotal + shipping;

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header */}
                <div className="p-6 flex items-center justify-between border-b">
                    <div className="flex items-center gap-3">
                        <div className="bg-berna-red p-2 rounded-full text-white">
                            <Box size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Meu Carrinho</h2>
                            <p className="text-sm text-gray-500">{MOCK_CART_ITEMS.length} itens</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
                    {MOCK_CART_ITEMS.map((item) => (
                        <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
                            <div className="w-20 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg leading-tight">{item.name}</h3>
                                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">Tamanho: {item.size}</span>
                                        <span className="flex items-center gap-1">Cor: {item.color}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center gap-3">
                                        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition">
                                            <Minus size={14} />
                                        </button>
                                        <span className="font-bold text-gray-900 w-4 text-center">{item.quantity}</span>
                                        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition">
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button className="text-gray-400 hover:text-red-500 transition">
                                            <Trash2 size={16} />
                                        </button>
                                        <span className="font-bold text-berna-red">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Coupon Input */}
                    <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
                        <div className="flex items-center gap-2 mb-3 text-green-800 font-bold text-sm">
                            <Tag size={16} /> Cupom de Desconto
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Digite seu cupom"
                                className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500 bg-white"
                            />
                            <button className="bg-green-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-green-700 transition">
                                Aplicar
                            </button>
                        </div>
                        <div className="mt-2 text-[10px] text-green-700 font-medium flex items-center gap-1">
                            <span>💡 Experimente: BERNA10 (10% off) ou FIRST20 (20% off)</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-white p-6 border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal:</span>
                            <span className="font-medium">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                        </div>
                        <div className="flex justify-between text-green-600">
                            <span>Frete:</span>
                            <span className="font-bold">Grátis</span>
                        </div>
                        <div className="flex justify-between text-xl font-extrabold text-gray-900 pt-3 border-t">
                            <span>Total:</span>
                            <span className="text-berna-red">R$ {total.toFixed(2).replace('.', ',')}</span>
                        </div>
                    </div>

                    <button className="w-full bg-berna-red text-white py-4 rounded-lg font-bold hover:bg-red-700 transition flex items-center justify-center gap-2 mb-3 shadow-lg shadow-red-500/20">
                        <Lock size={18} /> Finalizar Compra
                    </button>

                    <button
                        onClick={onClose}
                        className="w-full bg-white border border-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 transition"
                    >
                        Continuar Comprando
                    </button>

                    <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t">
                        <div className="flex flex-col items-center gap-1 text-center">
                            <Truck size={16} className="text-green-600" />
                            <span className="text-[10px] text-gray-600">Frete Grátis</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-center">
                            <Lock size={16} className="text-green-600" />
                            <span className="text-[10px] text-gray-600">Compra Segura</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-center">
                            <RefreshCw size={16} className="text-green-600" />
                            <span className="text-[10px] text-gray-600">Troca Fácil</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CartDrawer;
