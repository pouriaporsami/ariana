import ProductCatalog from "@/components/layout/products/ProductCatalog";
import { products } from "@/data/products";
export default async function ProductsPage({ searchParams }) { const params = await searchParams; return <main><div className="page-hero"><div className="container"><div className="page-hero-panel"><span className="eyebrow">فروشگاه آریانا</span><h1>محصولات دیجیتال</h1><p>محصول موردنظرت را پیدا کن و با خیال راحت انتخاب کن.</p></div></div></div><ProductCatalog products={products} initialSearch={params?.q || ""} initialCategory={params?.category || "all"}/></main>; }
