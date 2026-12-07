import { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'globebug', label: 'Globebug' },
  { id: 'resume', label: 'Resume' },
];

export default function Header({ resumeData }) {
  const headerRef = useRef(null);
  const [navState, setNavState] = useState({ hidden: false, opaque: false });
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const headerHeight = headerRef.current?.offsetHeight || window.innerHeight;
      const scrollY = window.scrollY;
      const isDesktop = window.innerWidth > 768;

      if (scrollY > headerHeight * 0.2 && scrollY < headerHeight && isDesktop) {
        setNavState({ hidden: true, opaque: false });
      } else if (scrollY < headerHeight * 0.2) {
        setNavState({ hidden: false, opaque: false });
      } else {
        setNavState({ hidden: false, opaque: true });
      }

      const triggerOffset = window.innerHeight * 0.35;
      let current = 'home';
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navClasses = [
    navState.opaque ? 'opaque' : '',
    navState.hidden ? 'nav-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header id="home" ref={headerRef}>
      <nav id="nav-wrap" className={navClasses}>
        <a className="mobile-btn" href="#nav-wrap" title="Show navigation">
          Show navigation
        </a>
        <a className="mobile-btn" href="#" title="Hide navigation">
          Hide navigation
        </a>
        <ul id="nav" className="nav">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id} className={activeSection === id ? 'current' : undefined}>
              <a className="smoothscroll" href={`#${id}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="row banner">
        <div className="banner-text">
          <h1>{resumeData.name}</h1>
          <h2>{resumeData.role}</h2>
          {resumeData.founderTitle && (
            <p className="founder-subtitle">
              <a className="smoothscroll" href="#globebug">
                {resumeData.founderTitle}
              </a>
            </p>
          )}
          <hr />
          <ul className="social">
            {resumeData.socialLinks?.map((item) => (
              <li key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                >
                  <i className={item.className} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="scrolldown">
        <a className="smoothscroll" href="#about" aria-label="Scroll down to About">
          <i className="icon-down-circle" aria-hidden="true" />
        </a>
      </p>
    </header>
  );
}
