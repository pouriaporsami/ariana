import ArticlesCatalog from "@/components/layout/articles/ArticlesCatalog";
import { articles } from "@/data/articles";
export default function ArticlesPage() { return <main><div className="page-hero"><div className="container"><div className="page-hero-panel"><span className="eyebrow">مجله آریانا</span><h1>مقالات و راهنمای خرید</h1><p>راهنماها و نکته‌های کاربردی برای انتخاب بهتر محصولات دیجیتال.</p></div></div></div><ArticlesCatalog articles={articles}/></main>; }
