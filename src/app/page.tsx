"use client";
import { useState } from "react";

type PageType = "home" | "invoices" | "clients" | "reports" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    invoices:"https://images.unsplash.com/photo-1581090700227-1e8a8c51e1a4",
    clients:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    reports:"https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-blue-100">
      <nav className="flex justify-between p-4 bg-blue-700 text-white">
        <h1>Billing</h1>
        <div className="flex gap-6">
          {(["home","invoices","clients","reports","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-blue-700 text-white mt-auto">© 2026</footer>
    </div>
  );
}