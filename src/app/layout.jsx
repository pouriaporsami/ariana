import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartProvider from "@/context/CartContext";
import "./globals.css";

export const metadata = { title: "آریانا | فروشگاه محصولات دیجیتال", description: "خرید مطمئن محصولات دیجیتال از فروشگاه آریانا." };

export default function RootLayout({ children }) {
  return <html lang="fa" dir="rtl"><body><CartProvider><Header /><div>{children}</div><Footer /></CartProvider></body></html>;
}
