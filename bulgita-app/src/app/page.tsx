"use client";
import React, { useState } from 'react';
import { ShoppingCart, Search, User, Heart, Star, Menu, X } from "lucide-react";

// 1. Mock Data - የዕቃዎች ዝርዝር
const PRODUCTS = [
  { id: 1, name: "Premium Wireless Headphones", price: 299, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", rating: 4.8 },
  { id: 2, name: "Classic Leather Watch", price: 150, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", rating: 4.5 },
  { id: 3, name: "Smart Fitness Tracker", price: 89, category: "Wearables", image: "https://images.unsplash.com/photo-1575311373937-040b8e3fd5b6?w=500&q=80", rating: 4.2 },
  { id: 4, name: "Designer Sunglasses", price: 120, category: "Fashion", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80", rating: 4.7 },
  { id: 5, name: "Portable Bluetooth Speaker", price: 199, category: "Electronics", image: "https://images.unsplash.com/photo-1608156639585-34052e85a9a6?w=500&q=80", rating: 4.4 },
  { id: 6, name: "Minimalist Backpack", price: 75, category: "Fashion", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", rating: 4.6 },
];

export default function BulgitaStore() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tighter text-blue-600 italic">BULGITA.</span>
            </div>

            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input type="text" placeholder="Search products..." className="w-full bg-gray-100 border-none rounded-full py-2 px-10 focus:ring-2 focus:ring-blue-500 transition-all text-sm" />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
              </div>
            </div>

            <div className="flex items-center gap-5">
              <User className="cursor-pointer hover:text-blue-600 transition" size={22} />
              <div className="relative cursor-pointer group" onClick={() => setCartCount(cartCount + 1)}>
                <ShoppingCart className="group-hover:text-blue-600 transition" size={22} />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              </div>
              <Menu className="md:hidden cursor-pointer" size={24} />
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <span className="bg-blue-100 text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">New Collection 2026</span>
          <h1 className="mt-6 text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-none">
            Upgrade Your <span className="text-blue-600">Lifestyle.</span>
          </h1>
          <p className="mt-6 text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Experience the fusion of quality and elegance. At BULGITA, we bring you the finest products curated for your modern needs.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-600 transition-all shadow-xl">Shop Collection</button>
            <button className="bg-white border border-gray-200 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-all">View Deals</button>
          </div>
        </div>
      </section>

      {/* --- PRODUCT GRID --- */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured Products</h2>
            <div className="h-1 w-12 bg-blue-600 mt-2"></div>
          </div>
          <button className="text-blue-600 font-bold hover:underline">View All</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group relative">
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Heart size={18} className="text-gray-600 hover:text-red-500 transition-colors" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                  <button 
                    onClick={() => setCartCount(cartCount + 1)}
                    className="w-full bg-white/90 backdrop-blur py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-sm font-bold text-gray-700">{product.name}</h3>
                  <p className="mt-1 text-xs text-gray-400">{product.category}</p>
                </div>
                <p className="text-sm font-black text-blue-600">${product.price}</p>
              </div>
              <div className="mt-2 flex items-center gap-1 text-yellow-400">
                <Star size={12} fill="currentColor" />
                <span className="text-xs text-gray-500 font-medium">{product.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-50 border-t border-gray-100 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-2xl font-black italic tracking-tighter">BULGITA<span className="text-blue-600">.</span></p>
          <p className="text-gray-400 text-sm">© 2026 BULGITA E-commerce. Built with Next.js & Tailwind.</p>
          <div className="flex gap-6 text-gray-400">
             <span className="hover:text-blue-600 cursor-pointer">Privacy</span>
             <span className="hover:text-blue-600 cursor-pointer">Terms</span>
             <span className="hover:text-blue-600 cursor-pointer">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}