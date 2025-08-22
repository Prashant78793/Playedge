import React from "react";
import { useCart } from "./CartContext";
import { FiTrash2 } from "react-icons/fi";

export default function CartPage() {
  const { cartItems, setCartItems } = useCart();

  // Calculate total price (assuming price is a string like '₹1,499')
  const total = cartItems.reduce((sum, item) => {
    const priceNum = Number(item.price.replace(/[^\d]/g, ""));
    return sum + priceNum;
  }, 0);

  const handleRemove = (idx) => {
    setCartItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleConfirm = () => {
    alert("Purchase confirmed! (Demo)");
    setCartItems([]);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-blue-700 dark:text-yellow-300">Your Cart</h2>
      {cartItems.length === 0 ? (
        <div className="text-center text-slate-500">Your cart is empty.</div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {cartItems.map((item, idx) => (
              <div key={idx} className="flex items-center bg-white dark:bg-slate-800 rounded shadow p-4 gap-4 border border-gray-100 dark:border-slate-700">
                <img src={item.image} alt={item.name} className="h-20 w-20 object-contain rounded" />
                <div className="flex-1">
                  <div className="font-bold text-lg text-blue-700 dark:text-yellow-300">{item.name}</div>
                  <div className="text-pink-600 font-semibold">{item.price}</div>
                  <div className="text-slate-600 dark:text-slate-300 text-sm">{item.description}</div>
                </div>
                <button onClick={() => handleRemove(idx)} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900 transition-colors" aria-label="Remove">
                  <FiTrash2 className="w-6 h-6 text-red-500" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center border-t pt-4">
            <div className="text-xl font-bold text-blue-700 dark:text-yellow-300">Total: ₹{total.toLocaleString()}</div>
            <button onClick={handleConfirm} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold px-6 py-3 rounded shadow hover:from-pink-600 hover:to-purple-600 transition-colors">Confirm Purchase</button>
          </div>
        </>
      )}
    </div>
  );
} 