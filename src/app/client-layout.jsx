'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FiHome, FiUsers, FiLayers, FiMic, FiBookOpen, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { IoFlaskOutline } from 'react-icons/io5';
import { contactLinks } from '../components/SideNav';

const sections = [
  ['Home', '/', FiHome], ['Leadership', '/experience', FiUsers],
  ['Projects', '/projects', FiLayers],
  ['Research', '/research', IoFlaskOutline], ['Speaking', '/speaking', FiMic],
  ['Publications', '/publications', FiBookOpen], ['About', '/about', FiUser]
];

export default function ClientLayout({ children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="folio" onKeyDown={e => { if (e.key === 'Escape') close(); }}>
      <header className="mast">
        <Link href="/" className="brand" onClick={close}>
          <Image src="/patrick.jpeg" width={150} height={150} alt="" priority />
          Patrick Filima
        </Link>
        <button aria-label="Toggle navigation" aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav aria-label="Portfolio" id="sections" className={open ? 'expanded' : ''}>
          {sections.map(([name, href, Icon]) =>
            <Link key={href} href={href} onClick={close}
              aria-current={path === href || path.startsWith(href + '/') ? 'page' : undefined}>
              <Icon aria-hidden="true" />{name}
            </Link>
          )}
          <div className="social">
            {contactLinks.map(({href, label, icon: Icon}) =>
              <a key={href} href={href} aria-label={label} title={label}><Icon /></a>)}
          </div>
        </nav>
      </header>
      <main className={path === '/' ? 'landing' : 'content'}>
        {children}
        {path !== '/' && <footer className="more">
          <Link href="/education">Education</Link><Link href="/skills">Skills</Link>
          <a href="/patrick_cv.pdf" download>Download CV ↓</a>
        </footer>}
      </main>
    </div>
  );
}
