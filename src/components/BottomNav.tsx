import Link from 'next/link';

export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <Link href="/" className="nav-item">
        <span className="material-symbols-outlined">home</span>
        <span className="nav-label">Home</span>
      </Link>
      <Link href="/decision/options" className="nav-item nav-item-primary">
        <span className="material-symbols-outlined nav-icon-primary">add_circle</span>
        <span className="nav-label">New</span>
      </Link>
      <Link href="/history" className="nav-item">
        <span className="material-symbols-outlined">history</span>
        <span className="nav-label">History</span>
      </Link>
    </nav>
  );
}
