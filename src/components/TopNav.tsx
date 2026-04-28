import Link from "next/link";

export function TopNav({ title = "WhatNOW" }: { title?: string }) {
  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <span className="material-symbols-outlined icon-btn">menu</span>
        <Link href="/" className="brand-link">
          <span className="brand-title">{title}</span>
        </Link>
      </div>
      <div className="top-nav-right">
        <div className="avatar">
           <span className="material-symbols-outlined" style={{fontSize: '20px', color: 'var(--on-surface-variant)'}}>account_circle</span>
        </div>
      </div>
    </header>
  );
}
