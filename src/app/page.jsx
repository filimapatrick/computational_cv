'use client';

import { leadership, discipline, introduction } from '../data/identity';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiDownload, FiMaximize2, FiX } from 'react-icons/fi';

const photos = [
  ['oxcin-blur', 'OxCIN Symposium · University of Oxford', '42%', 'Patrick presenting MRI research at the Oxford lectern'],
  ['kigali-oxcin', 'OxCIN engagement · Kigali', '66%', 'Patrick introducing research opportunities through OxCIN'],
  ['kigali-osf', 'Open science · Kigali', '58%', 'Patrick teaching open science at the African Brain Data Science Academy'],
  ['kigali-brainlife', 'Brainlife.io workshop · Kigali', '50%', 'Neuroimaging workshop participants in Kigali'],
  ['kigali-ezbids', 'From Raw MRI to BIDS · Kigali', '56%', 'Patrick demonstrating how to organise MRI data']
];

const work = [
  {
    category: 'Programme management', title: 'ABDN Annual Program',
    role: 'Technical Program Manager, Organiser & Faculty Member · 2023–2026',
    summary: '1,000+ applicants across 50 African countries.',
    photo: '/talks/lagos_2025.png', position: '50%', caption: 'African Brain Data Network Workshop, Lagos, 2025',
    detail: 'From 2023 to 2026, I managed the technical delivery of the African Brain Data Network’s annual program and helped organise each edition. As a faculty member, I taught hands-on sessions every year, including workshops on Python and MRI data analysis. I also led the development of the platform used to review applications from more than 1,000 people across 50 African countries.',
    href: '/experience', action: 'Explore my leadership roles'
  },
  {
    category: 'Scientific outreach', title: 'OxCIN engagement',
    summary: 'Introducing Oxford research opportunities in Kigali.',
    photo: '/talks/kigali-oxcin-session.webp', position: '52%', caption: 'OxCIN session with Professor Saad Jbabdi, Kigali',
    detail: 'As an OxCIN Global Scholar, I introduced researchers in Kigali to training and collaboration opportunities at Oxford before Professor Saad Jbabdi joined us online.',
    href: '/speaking', action: 'View speaking engagements'
  },
  {
    category: 'Research infrastructure', title: 'Brainlife.io',
    summary: 'Tools for tracking neuroimaging workflows.',
    photo: '/talks/kigali-ezbids.webp', position: '54%', caption: 'From Raw MRI to BIDS, Kigali',
    detail: 'I built tools that help researchers follow long-running brain imaging analyses and diagnose failed jobs. In Kigali, I taught participants to organise MRI data with ezBIDS, run workflows on brainlife.io and monitor them with Brainlife Mobile.',
    href: '/experience', action: 'Explore my Brainlife work'
  }
];
const src = name => '/talks/' + name + '.webp';

function Slideshow() {
  const [active, setActive] = useState(0);
  const start = useRef(null);
  const move = delta => setActive(i => (i + delta + photos.length) % photos.length);
  return (
    <section className="hero" aria-label="Speaking highlights" aria-roledescription="carousel"
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
      onTouchStart={e => { start.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
      }}>
      <div className="scene">
        {photos.map(([name,,position,alt],i) =>
          <Image key={name} src={src(name)} fill priority={i === 0} sizes="(max-width:760px) 100vw, 55vw"
            alt={alt} aria-hidden={active !== i} style={{objectPosition:'center '+position, opacity:active === i ? 1 : 0}} />
        )}
      </div>
      <div className="bio">
        <h1>Patrick Filima</h1>
        <h2>{leadership}<br/>{discipline}</h2>
        <p>{introduction}</p>
        <div className="actions">
          <a href="/patrick_cv.pdf" download><FiDownload/> Download CV</a>
          <a href="mailto:filimapatrick@gmail.com">Get in touch <FiArrowUpRight/></a>
        </div>
      </div>
      <div className="controls">
        <div>
          <span aria-live="polite">{photos[active][1]}</span>
          <div className="steps">{photos.map(([name, label],i) =>
            <button key={name} aria-label={label} aria-pressed={active === i} onClick={() => setActive(i)}/>
          )}</div>
        </div>
        <button aria-label="Previous photo" onClick={() => move(-1)}><FiArrowLeft/></button>
        <button aria-label="Next photo" onClick={() => move(1)}><FiArrowRight/></button>
      </div>
    </section>
  );
}

export default function Home() {
  const dialog = useRef(null);
  const [item, select] = useState(work[0]);
  return (
    <>
      <Slideshow/>
      <section className="practice">
        <div className="section-title">
          <h2>Leadership in practice</h2>
          <Link href="/projects">View all projects <FiArrowUpRight/></Link>
        </div>
        <div className="stories">
          {work.map(entry => (
            <button key={entry.title} aria-haspopup="dialog" onClick={() => { select(entry); dialog.current.showModal(); }}>
              <span className="thumbnail">
                <Image src={entry.photo} alt={entry.caption} fill style={{objectPosition:'center '+entry.position}} sizes="(max-width:760px) 94vw, 26vw"/>
                <FiMaximize2/>
              </span>
              <small>{entry.category}</small>
              <strong>{entry.title}</strong>
              {entry.role && <span className="mb-2 text-[0.9em] font-medium leading-snug text-[#775012]">{entry.role}</span>}
              {entry.summary}
            </button>
          ))}
        </div>
        <dialog ref={dialog} aria-labelledby="story" onClick={e => { if(e.target === dialog.current) dialog.current.close(); }}>
          <article>
            <button aria-label="Close details" onClick={() => dialog.current.close()}><FiX/></button>
            <Image src={item.photo} width={1080} height={810} alt={item.caption}/>
            <div>
              <small>{item.caption}</small>
              <h2 id="story">{item.title}</h2>
              {item.role && <p className="mb-3 font-semibold text-[#775012]">{item.role}</p>}
              <p>{item.detail}</p>
              <Link href={item.href}>{item.action} <FiArrowUpRight/></Link>
            </div>
          </article>
        </dialog>
      </section>
    </>
  );
}
