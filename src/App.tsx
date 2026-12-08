import type * as React from 'react';
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Compass,
  HeartHandshake,
  Home,
  Layers,
  ListChecks,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageCircleQuestion,
  Pause,
  Phone,
  PhoneCall,
  Pill,
  Play,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Star,
  UsersRound,
  X,
} from 'lucide-react';
import { ArrowLink } from './components/ArrowButton';
import InsuranceForm from './components/InsuranceForm';
import {
  admissionsSteps,
  facilityImages,
  faqs,
  insuranceLogos,
  PHONE_DISPLAY,
  PHONE_LINK,
  programs,
  reviews,
  rightForYou,
  SECURE_FORM,
  standoutItems,
  team,
  treatmentServices,
} from './data';

const LOGO = 'https://raw.githubusercontent.com/Binec/lp-crc/refs/heads/main/src/Captura%20de%20pantalla%202026-09-17%20004355%20(1).png';
const HERO_POSTER = 'https://images.pexels.com/videos/7200766/adolescent-adult-affection-blond-7200766.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200';
const HERO_VIDEO = 'https://videos.pexels.com/video-files/7200766/7200766-uhd_3840_2160_25fps.mp4';

type NavSubItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href?: string;
  children?: NavSubItem[];
};

const navItems: NavItem[] = [
  { label: 'About Us', href: 'https://createrecoverycenter.com/about-us/' },
  {
    label: 'Our Programs',
    href: 'https://createrecoverycenter.com/addiction-treatment-programs/',
    children: [
      { label: 'Substance Abuse Treatment', href: 'https://createrecoverycenter.com/substance-abuse-treatment-los-angeles/' },
      { label: 'Mental Health Treatment', href: 'https://createrecoverycenter.com/mental-health-treatment-los-angeles/' },
      { label: 'Partial Hospitalization Program', href: 'https://createrecoverycenter.com/addiction-treatment-programs/partial-hospitalization/' },
      { label: 'Intensive Outpatient Program', href: 'https://createrecoverycenter.com/addiction-treatment-programs/intensive-outpatient/' },
      { label: 'Dual Diagnosis Treatment', href: 'https://createrecoverycenter.com/dual-diagnosis-treatment-los-angeles/' },
      { label: 'Evening IOP', href: 'https://createrecoverycenter.com/evening-iop-los-angeles/' },
      { label: 'Medication-Assisted Treatment', href: 'https://createrecoverycenter.com/medication-assisted-treatment/' },
    ],
  },
  { label: 'Areas We Serve', href: 'https://createrecoverycenter.com/areas-we-serve/' },
  {
    label: 'Resources',
    children: [
      { label: 'Life After Addiction', href: 'https://createrecoverycenter.com/life-after-addiction-what-recovery-really-looks-like/' },
      { label: 'How to Get Started With Treatment', href: 'https://createrecoverycenter.com/how-to-get-started-with-outpatient-treatment-los-angeles/' },
      { label: 'View All Resources', href: 'https://createrecoverycenter.com/blog/' },
    ],
  },
  {
    label: 'Admissions',
    href: 'https://createrecoverycenter.com/admissions/',
    children: [
      { label: 'Accepted Insurances', href: 'https://createrecoverycenter.com/accepted-insurance/' },
      { label: 'Contact Us', href: 'https://createrecoverycenter.com/contact-us/' },
    ],
  },
];

const serviceIcons = {
  clipboard: ClipboardCheck,
  users: UsersRound,
  brain: Brain,
  pill: Pill,
  briefcase: BriefcaseBusiness,
  anchor: Anchor,
};

const admissionStepIcons = [
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  ClipboardCheck,
];

function SectionHeading({
  eyebrow,
  icon,
  title,
  lead,
  align = 'center',
  light = false,
}: {
  eyebrow: string;
  icon?: ReactNode;
  title: ReactNode;
  lead?: string;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${align}${light ? ' light' : ''}`} data-reveal>
      <p className="eyebrow">{icon}{eyebrow}</p>
      <h2>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

function PhoneLink({ inverse = false, className = '' }: { inverse?: boolean; className?: string }) {
  return (
    <a className={`phone-link${inverse ? ' inverse' : ''} ${className}`.trim()} href={PHONE_LINK}>
      <span className="phone-circle" aria-hidden="true"><Phone /></span>
      <strong>{PHONE_DISPLAY}</strong>
    </a>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [facilityIndex, setFacilityIndex] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const galleryRef = useRef<HTMLDialogElement>(null);
  const reviewTouch = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowFab(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('revealed'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setOpenSubmenu(null);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenSubmenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause();
      setVideoPlaying(false);
    }
  }, []);

  const toggleVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        setVideoPlaying(false);
      }
    } else {
      video.pause();
    }
  };

  const goToReview = (index: number) => {
    setReviewIndex((index + reviews.length) % reviews.length);
  };

  const onReviewTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (reviewTouch.current === null) return;
    const distance = event.changedTouches[0].clientX - reviewTouch.current;
    reviewTouch.current = null;
    if (Math.abs(distance) > 45) goToReview(reviewIndex + (distance < 0 ? 1 : -1));
  };

  const openFacility = (index: number) => {
    setFacilityIndex(index);
    galleryRef.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
  };

  const moveFacility = (direction: number) => {
    setFacilityIndex((current) => (current + direction + facilityImages.length) % facilityImages.length);
  };

  const currentReview = reviews[reviewIndex];
  const currentFacility = facilityImages[facilityIndex];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="topbar">
          <div className="wrap topbar-inner">
            <p><span className="live-dot" /> 100% Confidential Admissions — 24/7</p>
            <a className="topbar-phone" href={PHONE_LINK} aria-label={`Call ${PHONE_DISPLAY}`}>
              <span className="phone-circle" aria-hidden="true"><Phone /></span>
              <strong>{PHONE_DISPLAY}</strong>
            </a>
          </div>
        </div>
        <div className="wrap navbar">
          <a
            className="brand"
            href="#top"
            aria-label="Create Recovery Center home"
            onClick={() => {
              setMenuOpen(false);
              setOpenSubmenu(null);
            }}
          >
            <img src={LOGO} alt="Create Recovery Center" />
          </a>
          <nav ref={navRef} className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <ul className="nav-list">
              {navItems.map((item) => {
                const isOpen = openSubmenu === item.label;
                if (!item.children) {
                  return (
                    <li key={item.label} className="nav-item">
                      <a
                        href={item.href}
                        className="nav-link"
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenSubmenu(null);
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                }
                return (
                  <li
                    key={item.label}
                    className={`nav-item has-dropdown${isOpen ? ' open' : ''}`}
                    onMouseEnter={() => {
                      if (window.innerWidth > 1050) setOpenSubmenu(item.label);
                    }}
                    onMouseLeave={() => {
                      if (window.innerWidth > 1050) setOpenSubmenu(null);
                    }}
                    onBlur={(event) => {
                      if (window.innerWidth > 1050 && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setOpenSubmenu((current) => (current === item.label ? null : current));
                      }
                    }}
                  >
                    <div className="nav-parent">
                      {item.href ? (
                        <>
                          <a
                            href={item.href}
                            className="nav-link"
                            onClick={() => {
                              setMenuOpen(false);
                              setOpenSubmenu(null);
                            }}
                          >
                            {item.label}
                          </a>
                          <button
                            type="button"
                            className="submenu-toggle"
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={isOpen}
                            onClick={() => setOpenSubmenu((current) => (current === item.label ? null : item.label))}
                          >
                            <ChevronDown aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="nav-link nav-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenSubmenu((current) => (current === item.label ? null : item.label))}
                        >
                          <span>{item.label}</span>
                          <ChevronDown aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <ul className="nav-dropdown">
                      {item.children.map((subItem) => (
                        <li key={subItem.label}>
                          <a
                            href={subItem.href}
                            onClick={() => {
                              setMenuOpen(false);
                              setOpenSubmenu(null);
                            }}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <ArrowLink
              href="#verify"
              inverse
              small
              className="mobile-menu-cta"
              onClick={() => {
                setMenuOpen(false);
                setOpenSubmenu(null);
              }}
            >
              Verify Insurance
            </ArrowLink>
          </nav>
          <div className="nav-actions">
            <ArrowLink href="#verify" inverse small className="desktop-menu-cta">Verify Insurance</ArrowLink>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((open) => {
                  if (open) setOpenSubmenu(null);
                  return !open;
                });
              }}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <video
            ref={videoRef}
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_POSTER}
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
            aria-label="Supportive conversation during a therapy session"
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
          <div className="hero-wash" />
          <div className="wrap hero-grid">
            <div className="hero-copy" data-reveal>
              <h1 id="hero-title">Outpatient Treatment Programs in Los Angeles for Mental Health and Substance Use</h1>
              <p className="hero-lead">Create Recovery Center offers outpatient rehab in West Los Angeles through partial hospitalization (PHP) and intensive outpatient (IOP) programs, with day and evening schedules, for those who need structured care for substance use, mental health, or a dual diagnosis of both.</p>
              <div className="hero-actions">
                <PhoneLink />
                <ArrowLink href="#verify">Verify Your Insurance</ArrowLink>
              </div>
            </div>
            <div id="verify" className="hero-form" data-reveal>
              <InsuranceForm compact />
            </div>
          </div>
          <button
            className="video-control"
            type="button"
            onClick={toggleVideo}
            aria-label={videoPlaying ? 'Pause background video' : 'Play background video'}
          >
            {videoPlaying ? <Pause /> : <Play />}
            <span>{videoPlaying ? 'Pause video' : 'Play video'}</span>
          </button>
        </section>

        <div className="trust-band" aria-label="Program benefits">
          <div className="trust-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                <li><BadgeCheck />Joint Commission-accredited</li>
                <li><ShieldCheck />Most PPO plans accepted</li>
                <li><CalendarDays />Same-day admissions</li>
                <li><Clock3 />Day & Evening IOP</li>
              </ul>
            ))}
          </div>
        </div>

        <section className="section programs-section" id="programs" data-nav-section>
          <div className="wrap">
            <SectionHeading
              eyebrow="Outpatient Treatment Programs"
              icon={<Layers aria-hidden="true" />}
              title="Structured Care That Fits Your Life"
              lead="Structured outpatient treatment programs in Los Angeles provide clinical care several times a week while allowing you to live at home and maintain your daily responsibilities. Addiction and mental health treatment can be coordinated under a single care program."
            />
            <div className="program-grid">
              {programs.map((program, index) => (
                <article className="program-card" key={program.id} id={program.id} data-reveal style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}>
                  <div className="program-image">
                    <img src={program.image} alt={`${program.title} at Create Recovery Center`} loading="lazy" />
                    <span>{program.eyebrow}</span>
                  </div>
                  <div className="program-body">
                    <p className="program-schedule"><Clock3 />{program.schedule}</p>
                    <h3>{program.title}</h3>
                    <p>{program.description}</p>
                    <ul>{program.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul>
                    <ArrowLink href={program.href} external small>Learn More</ArrowLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section life-section" id="why-create" data-nav-section>
          <div className="wrap split-layout">
            <div className="life-visual" data-reveal>
              <img src="https://createrecoverycenter.com/wp-content/uploads/2026/05/daly-life.jpg" alt="Two women talking together during a supportive conversation" loading="lazy" />
              <div className="floating-note"><HeartHandshake /><span><strong>Care without pressing pause</strong>Keep showing up for your daily life.</span></div>
            </div>
            <div className="split-copy" data-reveal>
              <p className="eyebrow"><Home aria-hidden="true" /> Why Outpatient Treatment Works</p>
              <h2>Meaningful Care for Those With Full Lives</h2>
              <p className="section-lead">Outpatient rehab in Los Angeles allows you to receive meaningful clinical care while showing up for your daily life.</p>
              <p>You receive therapy, medication, community, and tools for stabilization – similar services as residential treatment, without putting your life on hold. For many, outpatient treatment provides the clinical structure and oversight needed to make meaningful growth while continuing to live at home and maintain daily responsibilities.</p>
              <div className="mini-features">
                <div><ClipboardCheck /><strong>Clinical structure</strong><span>Consistent, licensed care</span></div>
                <div><UsersRound /><strong>Real community</strong><span>Support from peers</span></div>
                <div><CalendarDays /><strong>Real flexibility</strong><span>Day and evening options</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section right-section" aria-labelledby="right-title">
          <div className="wrap">
            <SectionHeading
              eyebrow="Personalized Outpatient Care"
              icon={<Compass aria-hidden="true" />}
              title={<span id="right-title">Is Outpatient Treatment Right for You?</span>}
              lead="Substance use and mental health concerns develop slowly. When anxiety, mood changes, stress, burnout, or alcohol and drug use begin to impact daily life, personalized outpatient care can meet you where you are."
            />
            <div className="right-grid">
              {rightForYou.map((item, index) => (
                <article className="right-card" key={item.title} data-reveal style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}>
                  <div className="right-card-image"><img src={item.image} alt="" loading="lazy" /></div>
                  <div><p className="card-kicker">{item.shortTitle}</p><h3>{item.title}</h3><p>{item.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section treatment-section" id="treatment" data-nav-section>
          <div className="wrap treatment-layout">
            <div className="treatment-intro" data-reveal>
              <p className="eyebrow"><ListChecks aria-hidden="true" /> One Coordinated Plan</p>
              <h2>What Happens in Outpatient Rehab in Los Angeles?</h2>
              <p className="section-lead">Treatment at Create Recovery combines clinical care and practical recovery services, so you receive everything below in one coordinated plan.</p>
              <div className="treatment-actions"><ArrowLink href="#verify">Explore Your Options</ArrowLink><PhoneLink /></div>
            </div>
            <div className="service-list">
              {treatmentServices.map((service) => {
                const Icon = serviceIcons[service.icon as keyof typeof serviceIcons];
                return (
                  <article key={service.title} data-reveal>
                    <span className="service-icon"><Icon /></span>
                    <div><h3>{service.title}</h3><p>{service.text}</p></div>

                  </article>
                );
              })}
            </div>
          </div>
          <div className="therapy-marquee" aria-label="Therapies and services">
            <div>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                  {['1-on-1 Counseling', 'CBT', 'DBT', 'Medication Management', 'Case Management', 'Family & Group Therapy', 'Dual-Diagnosis Treatment', 'Evening IOP', 'Aftercare'].map((item) => <li key={item}>{item}<span /></li>)}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="section standout-section" aria-labelledby="standout-title">
          <div className="wrap">
            <SectionHeading
              eyebrow="How to Choose an Outpatient Program"
              icon={<Award aria-hidden="true" />}
              title={<span id="standout-title">Why Create Recovery?</span>}
              lead="Look for state licensure, third-party accreditation, a licensed clinical team, integrated substance use and mental health care, and a schedule that fits your life. Here is how Create Recovery stands out."
              light
            />
            <div className="standout-panel" data-reveal>
              <div className="standout-panel-heading"><span><Award /></span><div><p>What Makes Us Different</p><h3>What Makes Create Recovery Stand Out?</h3></div><small>8 commitments</small></div>
              <ul>{standoutItems.map((item) => <li key={item}><Check />{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section location-section" id="location" data-nav-section>
          <div className="wrap location-layout">
            <div className="location-copy" data-reveal>
              <p className="eyebrow"><MapPin /> West Los Angeles</p>
              <h2>Outpatient Treatment in West Los Angeles</h2>
              <p>Located near Playa Vista and the Westside’s major employment centers, including the area often referred to as Silicon Beach, Create Recovery provides outpatient treatment that’s accessible for those balancing school, work, family, and daily responsibilities.</p>
              <p>Our <a href="https://createrecoverycenter.com/evening-iop-los-angeles/" target="_blank" rel="noreferrer">evening IOP</a> fits around work, careers, and real-life responsibilities. We welcome clients from Playa Vista, Culver City, Mar Vista, Venice, and Santa Monica.</p>
              <p>Create Recovery offers a relaxed, safe, and non-judgmental environment that feels more like home than a facility – it is where you can slow down, reset, and move toward healing.</p>
              <div className="area-tags">{['Playa Vista', 'Culver City', 'Mar Vista', 'Venice', 'Santa Monica'].map((area) => <span key={area}>{area}</span>)}</div>
              <ArrowLink href="https://www.google.com/maps/search/?api=1&query=Create+Recovery+Center+5300A+Beethoven+Street+Los+Angeles+CA+90066" external small>Get Directions</ArrowLink>
            </div>
            <div className="facility-grid" data-reveal>
              {facilityImages.map((facility, index) => (
                <button key={facility.title} type="button" className={`facility-photo photo-${index + 1}`} onClick={() => openFacility(index)} aria-label={`View photo: ${facility.title}`}>
                  <img src={facility.image} alt={facility.alt} loading="lazy" />
                  <span className="facility-caption"><small>{facility.category}</small><strong>{facility.title}</strong></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section reviews-section" id="reviews" data-nav-section>
          <div className="wrap reviews-layout">
            <div className="reviews-intro" data-reveal>
              <p className="eyebrow"><Star aria-hidden="true" /> Google Reviews</p>
              <h2>What Are Our Clients Saying About Create Recovery</h2>
              <p className="section-lead">Here is a glimpse at just a few real stories – real stories of real healing with Create Recovery.</p>
              <div className="review-score"><strong>5-Star</strong><span><span className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}</span><small>Rated client experiences</small></span></div>
            </div>
            <div className="review-carousel" data-reveal>
              <article
                key={reviewIndex}
                className="review-card"
                onTouchStart={(event) => { reviewTouch.current = event.touches[0].clientX; }}
                onTouchEnd={onReviewTouchEnd}
                aria-live="polite"
              >
                <div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}</div>
                <blockquote>“{currentReview.text}”</blockquote>
                <footer><span className="review-avatar" aria-hidden="true">{currentReview.name.charAt(0)}</span><div><strong>{currentReview.name}</strong><small>Google Review · Verified</small></div><BadgeCheck /></footer>
              </article>
              <div className="carousel-controls">
                <span>{String(reviewIndex + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}</span>
                <div className="review-dots" role="group" aria-label="Choose a review">
                  {reviews.map((review, index) => <button key={review.name} type="button" className={index === reviewIndex ? 'active' : ''} onClick={() => goToReview(index)} aria-label={`Show review from ${review.name}`} aria-pressed={index === reviewIndex} />)}
                </div>
                <div className="carousel-arrows">
                  <button type="button" onClick={() => goToReview(reviewIndex - 1)} aria-label="Previous review"><ArrowLeft /></button>
                  <button type="button" onClick={() => goToReview(reviewIndex + 1)} aria-label="Next review"><ArrowRight /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section team-section" id="team" data-nav-section>
          <div className="wrap">
            <SectionHeading
              eyebrow="Licensed & Credentialed"
              icon={<UsersRound aria-hidden="true" />}
              title="Meet Our Team"
              lead="Our licensed and credentialed clinicians and staff lead your care from your first call through aftercare."
            />
            <div className="team-grid">
              {team.map((member, index) => (
                <article className="team-card" key={member.name} data-reveal style={{ '--delay': `${(index % 4) * 70}ms` } as React.CSSProperties}>
                  <div className="team-image"><img src={member.image} alt={`${member.name}, ${member.role} at Create Recovery Center`} loading="lazy" /></div>
                  <div><h3>{member.name}</h3><p>{member.role}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section admissions-section" aria-labelledby="admissions-title">
          <div className="wrap">
            <SectionHeading
              eyebrow="A Simple, Supportive Process"
              icon={<PhoneCall aria-hidden="true" />}
              title={<span id="admissions-title">What Happens After You Reach Out?</span>}
              lead="Here is an overview of what you can expect when you reach out to us at Create Recovery."
            />
            <div className="steps-grid">
              {admissionsSteps.map((step, index) => {
                const StepIcon = admissionStepIcons[index] || ClipboardCheck;
                return (
                  <article className="step-card" key={step.title} data-reveal style={{ '--delay': `${index * 80}ms` } as React.CSSProperties}>
                    <span className="step-number">0{index + 1}</span>
                    <span className="step-icon" aria-hidden="true"><StepIcon /></span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                );
              })}
            </div>
            <div className="center-actions" data-reveal><PhoneLink /><ArrowLink href="#verify">Verify Your Insurance Confidentially</ArrowLink></div>
          </div>
        </section>

        <section className="section insurance-section" id="insurance">
          <div className="wrap insurance-layout">
            <div className="insurance-copy" data-reveal>
              <p className="eyebrow"><ShieldCheck /> Insurance & Accessibility</p>
              <h2>Insurance Can Help Cover Outpatient Treatment</h2>
              <p className="section-lead">Many PPO plans include benefits for outpatient behavioral health care, including PHP and IOP. Create Recovery’s insurance team will verify your benefits quickly and confidentially.</p>
              <p>Verification is only for your information – you are not required to commit or decide anything right away.</p>
              <div className="insurance-actions"><ArrowLink href={SECURE_FORM} external>Verify Your Insurance</ArrowLink><PhoneLink /></div>
            </div>
            <div className="insurance-logo-panel" data-reveal>
              <p>We work with many PPO plans</p>
              <div className="insurance-logos">
                {insuranceLogos.map((logo) => <div key={logo.name}><img src={logo.image} alt={logo.name} loading="lazy" /></div>)}
              </div>
              <small>Don’t see your provider? Our admissions team can still help you understand your options.</small>
            </div>
          </div>
        </section>

        <section className="closing-cta" aria-labelledby="cta-title">
          <div className="wrap cta-inner" data-reveal>
            <p className="eyebrow"><Sparkles aria-hidden="true" /> Start Your Recovery Today</p>
            <h2 id="cta-title">Call now to verify your insurance — our admissions team is available 24/7, 100% confidential.</h2>
            <p className="cta-lead">You do not need to have everything figured out to take the next step. Reaching out earlier means you can start getting support sooner.</p>
            <PhoneLink inverse className="cta-call" />
            <ul className="cta-checks">
              <li><Check />Most private insurance accepted</li>
              <li><Check />Exceptional remission rates</li>
              <li><Check />Career and educational planning</li>
            </ul>
            <div className="cta-badges">
              <span><Clock3 />24/7 Admissions</span>
              <span><Award />Joint Commission Accredited</span>
            </div>
          </div>
        </section>

        <section className="section faq-section" aria-labelledby="faq-title">
          <div className="wrap faq-layout">
            <div className="faq-intro" data-reveal>
              <p className="eyebrow"><MessageCircleQuestion aria-hidden="true" /> Frequently Asked Questions</p>
              <h2 id="faq-title">Answers About Create Recovery’s Outpatient Treatment</h2>
              <p className="section-lead">Still have a question? Our admissions team is available for a confidential, no-pressure conversation.</p>
              <PhoneLink />
            </div>
            <div className="faq-list" data-reveal>
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <article className={`faq-item${isOpen ? ' open' : ''}`} key={faq.question}>
                    <h3>
                      <button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={`faq-answer-${index}`}>
                        <span><small>0{index + 1}</small>{faq.question}</span><ChevronDown />
                      </button>
                    </h3>
                    <div className="faq-answer" id={`faq-answer-${index}`} aria-hidden={!isOpen}><div><p>{faq.answer}</p></div></div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <a href="#top"><img src={LOGO} alt="Create Recovery Center" /></a>
            <p>Top-rated PHP & IOP outpatient programs designed to fit your life. Confidential, evidence-based care, 24/7 admissions.</p>
            <PhoneLink inverse />
            <a href="mailto:admissions@createrecoverycenter.com"><Mail />admissions@createrecoverycenter.com</a>
            <span className="footer-location"><MapPin />West Los Angeles, California</span>
          </div>
          <div className="footer-column"><h2>On This Page</h2><a href="#programs">Programs</a><a href="#why-create">Why Create</a><a href="#treatment">What to Expect</a><a href="#location">Our Location</a><a href="#reviews">Reviews</a><a href="#team">Our Team</a></div>
          <div className="footer-column"><h2>Programs</h2><a href={programs[0].href} target="_blank" rel="noreferrer">Partial Hospitalization (PHP)</a><a href={programs[1].href} target="_blank" rel="noreferrer">Intensive Outpatient (IOP)</a><a href="https://createrecoverycenter.com/evening-iop-los-angeles/" target="_blank" rel="noreferrer">Evening IOP</a><a href={programs[2].href} target="_blank" rel="noreferrer">Dual Diagnosis Treatment</a></div>
          <div className="footer-column"><h2>Resources</h2><a href={SECURE_FORM} target="_blank" rel="noreferrer">Free Insurance Verification</a><a href="https://createrecoverycenter.com/admissions/" target="_blank" rel="noreferrer">Admissions 24/7</a><a href="https://createrecoverycenter.com/about-us/" target="_blank" rel="noreferrer">About Create Recovery</a><a href="https://createrecoverycenter.com/privacy-policy/" target="_blank" rel="noreferrer">Privacy Policy</a></div>
        </div>
        <div className="wrap footer-badges"><span><Award />Joint Commission Accredited</span><span><LockKeyhole />HIPAA Compliant</span><span><ShieldCheck />Insurance Accepted</span><span><BadgeCheck />Cash Pay Options</span></div>
        <div className="wrap footer-bottom"><p>Copyright © {new Date().getFullYear()} Create Recovery Center. All Rights Reserved.</p><a href="#top">Back to top <ArrowRight /></a></div>
      </footer>

      <a className={`phone-fab${showFab ? ' show' : ''}`} href={PHONE_LINK} aria-label={`Call ${PHONE_DISPLAY}`}><span className="phone-circle" aria-hidden="true"><Phone /></span></a>

      <dialog
        ref={galleryRef}
        className="gallery-dialog"
        aria-label="Facility photo gallery"
        onClose={() => { document.documentElement.style.overflow = ''; }}
        onClick={(event) => { if (event.target === galleryRef.current) galleryRef.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') moveFacility(1);
          if (event.key === 'ArrowLeft') moveFacility(-1);
        }}
      >
        <div className="gallery-dialog-inner">
          <button className="gallery-close" type="button" onClick={() => galleryRef.current?.close()} aria-label="Close gallery"><X /></button>
          <img src={currentFacility.image} alt={currentFacility.alt} />
          <div className="gallery-info"><div><small>{currentFacility.category}</small><h2>{currentFacility.title}</h2><p>{facilityIndex + 1} of {facilityImages.length}</p></div><div><button type="button" onClick={() => moveFacility(-1)} aria-label="Previous facility photo"><ArrowLeft /></button><button type="button" onClick={() => moveFacility(1)} aria-label="Next facility photo"><ArrowRight /></button></div></div>
        </div>
      </dialog>
    </div>
  );
}
