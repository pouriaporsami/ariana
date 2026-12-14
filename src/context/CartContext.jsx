"use client";
import { createContext, useContext, useEffect, useState } from "react";
const CartContext = createContext(undefined);
export default function CartProvider({ children }) {
 const [cartItems,setCartItems]=useState([]); const [loaded,setLoaded]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("cart");if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed)){setCartItems(parsed.filter(item=>item&&Number.isFinite(item.id)&&Number.isFinite(item.price)&&Number.isFinite(item.stock)&&Number.isFinite(item.quantity)&&item.quantity>0&&item.stock>0).map(item=>({...item,quantity:Math.min(Math.floor(item.quantity),Math.floor(item.stock))})));}}}catch{localStorage.removeItem("cart");}finally{setLoaded(true);}},[]);
 useEffect(()=>{if(loaded)localStorage.setItem("cart",JSON.stringify(cartItems));},[cartItems,loaded]);
 const addToCart=(product)=>setCartItems(prev=>{const existing=prev.find(item=>item.id===product.id);if(product.stock<=0)return prev;if(existing){if(existing.quantity>=product.stock)return prev;return prev.map(item=>item.id===product.id?{...item,quantity:item.quantity+1,stock:product.stock}:item);}return [...prev,{...product,quantity:1}];});
 const increaseNumber=(id)=>setCartItems(prev=>prev.map(item=>item.id===id&&item.quantity<item.stock?{...item,quantity:item.quantity+1}:item));
 const reductionNumber=(id)=>setCartItems(prev=>prev.map(item=>item.id===id&&item.quantity>1?{...item,quantity:item.quantity-1}:item));
 const deleteProduct=(id)=>setCartItems(prev=>prev.filter(item=>item.id!==id));
 return <CartContext.Provider value={{cartItems,addToCart,increaseNumber,reductionNumber,deleteProduct,loaded}}>{children}</CartContext.Provider>;
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used within CartProvider");return value;}
