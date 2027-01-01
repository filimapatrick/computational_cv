'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi';
import { leadership, discipline } from '../../data/identity';
import styles from './photos.module.css';

const oxford = ['centre', 'At the Wellcome Centre, Oxford', 'Patrick outside the Wellcome Centre for Integrative Neuroimaging', '48%'];
const gallery = [
  ['courtyard', 'In the courtyard', 'Patrick Filima standing in a courtyard in front of a stone tower', '68%'],
  ['seminar', 'Presenting MRI research at Oxford', 'Patrick discussing clinical MRI and Bayesian modelling at an Oxford lectern', '32%'],
  ['workshop', 'Teaching brain data science', 'Patrick presenting to workshop participants beside a projected diagram', '50%'],
  ['/talks/lagos_2025.png', 'Python for neuroimaging in Lagos', 'Patrick teaching MRI data analysis at the 2025 ABDN workshop in Lagos', 'left center'],
  ['group', 'Inside a training session', 'Workshop participants working on laptops around a conference table', '55%'],
  ['scanners', 'Brain imaging with colleagues', 'A group photograph with brain scanner display frames', '56%'],
  ['break', 'Between sessions', 'Patrick and a colleague outdoors', '45%']
];
const photos = [...gallery, oxford];
const oxfordIndex = gallery.length;
const source = file => file.startsWith('/') ? file : '/about/' + file + '.webp';

function Photo({ index, priority = false }) {
  const [file,,alt,position] = photos[index];
  return <Image src={source(file)} fill priority={priority} alt={alt}
    sizes={priority ? '(max-width: 720px) 95vw, 450px' : '(max-width: 720px) 95vw, 380px'}
    style={{objectFit:'cover', objectPosition:'center ' + position}}/>;
}

export default function PhotoStory() {
  const viewer = useRef(null);
  const touch = useRef(null);
  const [first, setFirst] = useState(0);
  const [active, setActive] = useState(0);
  const count = gallery.length - 1;
  const browse = delta => setFirst(n => (n + delta + count) % count);
  const move = delta => setActive(n => (n + delta + photos.length) % photos.length);
  function open(index) {
    setActive(index);
    viewer.current.showModal();
  }
  function navigation(change) {
    return {
      onKeyDown(e) {
        if (e.key === 'ArrowLeft') change(-1);
        if (e.key === 'ArrowRight') change(1);
      },
      onTouchStart(e) { touch.current = e.touches[0]; },
      onTouchEnd(e) {
        const start = touch.current;
        if (!start) return;
        const end = e.changedTouches[0];
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) change(dx < 0 ? 1 : -1);
        touch.current = null;
      }
    };
  }
  const [file, title, alt] = photos[active];
  return <>
    <section className={styles.intro}>
      <div>
        <small>About me</small>
        <h1>Patrick Filima</h1>
        <h2>{leadership}<br/>{discipline}</h2>
        <p>I study how brain structure varies across neurological disorders in Nigeria. That research shapes the software I build and the skills I teach.</p>
        <p>At the African Brain Data Network, I lead the development of tools for researchers, educators and fellowship reviewers. I work with scientific leads and engineers to decide what those tools need to do and how teams will use them.</p>
      </div>
      <button className={styles.portrait} onClick={() => open(0)} aria-label="Enlarge portrait" aria-haspopup="dialog">
        <Photo index={0} priority/><FiMaximize2/>
      </button>
    </section>
    <section className={styles.gallery} aria-label="Photo gallery" {...navigation(browse)}>
      <header>
        <h2>Research &amp; teaching</h2>
        <button aria-label="Previous photographs" onClick={() => browse(-1)}><FiArrowLeft/></button>
        <button aria-label="Next photographs" onClick={() => browse(1)}><FiArrowRight/></button>
      </header>
      <div className={styles.strip} aria-live="polite">
        {[0,1,2].map(offset => {
          const index = (first + offset) % count + 1;
          return <button key={index} onClick={() => open(index)} aria-haspopup="dialog">
            <span><Photo index={index}/><FiMaximize2/></span>
            {photos[index][1]}
          </button>;
        })}
      </div>
    </section>
    <section className={styles.oxford} aria-labelledby="oxford-title">
      <button className={styles.portrait} onClick={() => open(oxfordIndex)} aria-label="Enlarge Oxford photograph" aria-haspopup="dialog">
        <Photo index={oxfordIndex} priority/><FiMaximize2/>
      </button>
      <div>
        <small>University of Oxford · 2025–2026</small>
        <h2 id="oxford-title">My time at OxCIN</h2>
        <p>As an OxCIN Global Scholar, I studied MRI physics and image analysis at the University of Oxford. Working with clinical scans from Nigeria, I wanted to know which measurements of brain structure remain reliable when an MRI loses detail.</p>
        <p>In May 2026, I presented my Bayesian model of brain morphometry in an online seminar. Later that year, I spoke at the OxCIN Symposium in Oxford where I presented <em>What Survives the Blur?</em></p>
        <Link href="/speaking">Explore my talks and workshops ↗</Link>
      </div>
    </section>
    <dialog ref={viewer} aria-label="Enlarged photographs" className={styles.viewer}
      {...navigation(move)} onClick={e => { if(e.target === viewer.current) viewer.current.close(); }}>
      <button aria-label="Close photograph" onClick={() => viewer.current.close()}><FiX/></button>
      <div className={styles.full}>
        <Image src={source(file)} alt={alt} fill sizes="95vw" style={{objectFit:'contain'}}/>
      </div>
      <footer>
        <button aria-label="Previous photograph" onClick={() => move(-1)}><FiArrowLeft/></button>
        <p aria-live="polite">{active+1} / {photos.length} · {title}</p>
        <button aria-label="Next photograph" onClick={() => move(1)}><FiArrowRight/></button>
      </footer>
    </dialog>
  </>;
}
