import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
export function generateStaticParams(){return articles.map((article)=>({slug:article.slug}));}
export default async function ArticleDetails({params}){const {slug}=await params;const article=articles.find((item)=>item.slug===slug);if(!article)notFound();return <main><div className="container" style={{paddingTop:36}}><p className="breadcrumb"><Link href="/">خانه</Link> / <Link href="/articles">مقالات</Link> / {article.title}</p><article className="surface article-detail"><Image src={article.image} alt={article.title} width={1200} height={650} priority/><span className="badge">{article.category}</span><h1>{article.title}</h1><p className="muted">{article.author} · {new Date(article.publishedAt).toLocaleDateString("fa-IR")} · {article.readingTime} دقیقه مطالعه</p>{article.content.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</article></div></main>; }
