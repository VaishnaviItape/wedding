import { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from "framer-motion";
import { wedding as w, type GalleryItem } from "./data";
import "./style.css";

const text = {
  mr: {
    doorHint: "प्रवेशासाठी स्पर्श करा • संगीत सुरू होईल",
    curtainHint: "पडदे उघडण्यासाठी स्पर्श करा",
    musicPlay: "♫ संगीत सुरू करा",
    musicPause: "♫ संगीत थांबवा",
    musicUnavailable: "संगीत उपलब्ध नाही",
    galleryPlay: "चित्रफीत सुरू करा",
    galleryPause: "चित्रफीत थांबवा",
    galleryReduced: "कमी हालचालीच्या सेटिंगमुळे चित्रफीत बंद",
    scrollDown: "खाली स्क्रोल करून सोहळ्याचे तपशील पहा",
    openingTitle: "धनाजी ♥ साक्षी",
    openingSubtitle: "शुभविवाह सोहळा",
    lightboxPrev: "मागील छायाचित्र",
    lightboxNext: "पुढील छायाचित्र",
    weds: "व",
    scratchTitle: "शुभ तारीख पाहण्यासाठी टॅप किंवा स्क्रॅच करा",
    scratchTap: "✨ टॅप करून तारीख पहा",
    scratchHint: "येथे टॅप किंवा स्क्रॅच करा",
    enterCard: "संपूर्ण निमंत्रण पहा →",
    invite: "...सस्नेह निमंत्रण...",
    shubhvivah: "शुभविवाह",
    skip: "पुढे जा",
    muhuratTitle: "शुभविवाह मुहूर्त",
    count: "शुभ घटिका येईपर्यंत",
    cal: "कॅलेंडरमध्ये जतन करा",
    units: ["दिवस", "तास", "मिनिटे", "सेकंद"],
    done: "विवाह सोहळा आनंदात पार पडला",
    hosts: "आपले नम्र",
    familiesTitle: "स्नेही परिवार",
    cer: "मंगल सोहळे व वेळापत्रक",
    venue: "विवाहस्थळ व आदरातिथ्य",
    map: "नकाशावर पाहा",
    gal: "मंगल क्षणचित्रे",
    varmalaReplay: "अंतरपाट सोहळा पुन्हा पहा",
    akshataBtn: "✨ अक्षता व शुभाशीर्वाद अर्पण करा",
    akshataDone: "तुमचे मंगल शुभाशीर्वाद धनाजी व साक्षीपर्यंत पोहोचले!",
    akshataCountLabel: "स्नेही शुभाशीर्वाद",
    msg: "आपल्या उपस्थितीने आमच्या आनंदात भर पडेल. आपण सहकुटुंब सहपरिवार उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
    share: "WhatsApp वर पाठवा",
    print: "प्रिंट / डाउनलोड",
    again: "निमंत्रण पुन्हा अनुभवा",
    made: "Digital Wedding Invitation Crafted with 💗 by",
    close: "बंद करा",
    prev: "मागील",
    next: "पुढील",
  },
  en: {
    doorHint: "Tap to enter and start the music",
    curtainHint: "Tap anywhere to part the royal curtains",
    musicPlay: "♫ Play music",
    musicPause: "♫ Pause music",
    musicUnavailable: "Music unavailable",
    galleryPlay: "Play slideshow",
    galleryPause: "Pause slideshow",
    galleryReduced: "Slideshow off for reduced motion",
    scrollDown: "Scroll to explore the wedding details",
    openingTitle: "Dhanaji ♥ Sakshi",
    openingSubtitle: "Wedding Celebration",
    lightboxPrev: "Previous image",
    lightboxNext: "Next image",
    weds: "weds",
    scratchTitle: "Tap or Scratch the Golden Card to Reveal the Wedding Date",
    scratchTap: "✨ Tap to Scratch & Reveal Date",
    scratchHint: "Tap or scratch here",
    enterCard: "Open Full Invitation →",
    invite: "...Cordial Invitation...",
    shubhvivah: "Shubhvivah",
    skip: "Skip",
    muhuratTitle: "Auspicious Muhurat",
    count: "Until the auspicious moment",
    cal: "Save to Google Calendar",
    units: ["Days", "Hours", "Minutes", "Seconds"],
    done: "The wedding has been joyfully celebrated",
    hosts: "With Warm Regards",
    familiesTitle: "Uniting Families",
    cer: "Ceremonies & Schedule",
    venue: "Venue & Hospitality",
    map: "Get Directions",
    gal: "Cherished Moments",
    varmalaReplay: "Replay Antarpat Ceremony",
    akshataBtn: "✨ Shower Virtual Akshata & Blessings",
    akshataDone: "Your heartfelt blessings have been showered on Dhanaji & Sakshi!",
    akshataCountLabel: "Blessings Received",
    msg: "Your presence will add warmth and joy to our celebration. We warmly invite you and your family to bless Dhanaji and Sakshi on their special day.",
    share: "Share on WhatsApp",
    print: "Print / Download",
    again: "Replay Invitation",
    made: "Digital Wedding Invitation Crafted with 💗 by",
    close: "Close",
    prev: "Prev",
    next: "Next",
  },
};

/** Smooth accessible text element — always opacity 1 in both Marathi and English */
const AnimatedWords = ({
  text: sentence,
  className = "",
  as = "p",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
}) => {
  const Tag = as;
  return <Tag className={`animated-words ${className}`}>{sentence}</Tag>;
};

const Logo = () => (
  <motion.svg
    className="logo"
    viewBox="0 0 120 120"
    role="img"
    aria-label="D and S"
    whileHover={{ rotateY: 18, rotateX: -10, scale: 1.08 }}
    transition={{ type: "spring", stiffness: 220, damping: 16 }}
  >
    <circle className="ring" cx="60" cy="60" r="54" />
    <circle cx="60" cy="60" r="46" fill="#5B1B2D" />
    <text x="38" y="70">
      D
    </text>
    <text x="60" y="66" className="amp">
      &amp;
    </text>
    <text x="83" y="78">
      S
    </text>
  </motion.svg>
);

/** Clean Gold Divider */
const GoldDivider = () => (
  <div className="gold-divider" aria-hidden="true">
    <span className="line" />
    <span className="gem">❖</span>
    <span className="line" />
  </div>
);

const WeddingParticles = ({ className = "" }: { className?: string }) => (
  <div className={`wedding-particles ${className}`} aria-hidden="true">
    {Array.from({ length: 8 }, (_, index) => (
      <span className="wedding-particle" key={index} />
    ))}
  </div>
);

/** Intertwined Golden Engagement Rings */
const WeddingRings = () => (
  <motion.svg
    className="rings-svg"
    viewBox="0 0 120 70"
    aria-hidden="true"
    animate={{ rotateY: [0, 12, 0, -12, 0], scale: [1, 1.04, 1] }}
    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
  >
    <circle cx="46" cy="40" r="20" fill="none" stroke="#C9A45C" strokeWidth="5.5" />
    <circle cx="46" cy="40" r="20" fill="none" stroke="#fef08a" strokeWidth="1.5" />
    <circle cx="74" cy="40" r="20" fill="none" stroke="#b38b3e" strokeWidth="5.5" />
    <circle cx="74" cy="40" r="20" fill="none" stroke="#fef08a" strokeWidth="1.5" />
    <polygon points="74,12 80,20 74,24 68,20" fill="#fff" stroke="#C9A45C" strokeWidth="1.5" />
  </motion.svg>
);

/** Clean Golden Stardust Burst */
const GoldSparkleBurst = ({ active, burstKey = 1 }: { active: boolean; burstKey?: number }) => {
  if (!active) return null;
  const pieces = Array.from({ length: 32 }, (_, i) => {
    const angle = (i / 32) * Math.PI * 2;
    const dist = 110 + (i % 5) * 42;
    return {
      id: i,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist - 40,
      size: 6 + (i % 4) * 3,
      gold: i % 2 === 0,
    };
  });

  return (
    <div className="sparkle-burst" aria-hidden="true" key={burstKey}>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={p.gold ? "sparkle-dot gold-dot" : "sparkle-dot"}
          style={{ width: `${p.size}px`, height: `${p.size}px` }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{
            x: p.dx,
            y: p.dy + 90,
            scale: [0, 1.4, 0],
            opacity: [1, 1, 0],
            rotate: 360,
          }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};

/** Interactive Tap / Scratch-Off Date Card */
const ScratchDateCard = ({
  lang,
  revealed,
  onReveal,
  onEnterCard,
}: {
  lang: "mr" | "en";
  revealed: boolean;
  onReveal: () => void;
  onEnterCard: () => void;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratching = useRef(false);
  const strokeCount = useRef(0);
  const t = text[lang];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#d7b46a");
    grad.addColorStop(0.5, "#f3dc9e");
    grad.addColorStop(1, "#b89042");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 2;
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + canvas.height, canvas.height);
      ctx.stroke();
    }

    ctx.fillStyle = "#4b1626";
    ctx.font = "bold 15px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(t.scratchHint, canvas.width / 2, canvas.height / 2 + 5);
  }, [revealed, t.scratchHint]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokeCount.current += 1;
    if (strokeCount.current >= 10) {
      onReveal();
    }
  };

  return (
    <div className="scratch-wrapper">
      <p className="scratch-title">{t.scratchTitle}</p>
      <div className="scratch-card">
        <GoldSparkleBurst active={revealed} burstKey={revealed ? 99 : 0} />
        <div className="scratch-prize">
          <span className="prize-kicker">💍 {t.shubhvivah}</span>
          <strong>{w.scratchDateDisplay[lang]}</strong>
          <span>{w.scratchTimeDisplay[lang]}</span>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            width={320}
            height={118}
            className="scratch-canvas"
            onPointerDown={(e) => {
              scratching.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (scratching.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              scratching.current = false;
            }}
            onPointerLeave={() => {
              scratching.current = false;
            }}
          />
        )}
      </div>

      {!revealed ? (
        <button type="button" className="gold scratch-tap-btn" onClick={onReveal}>
          {t.scratchTap}
        </button>
      ) : (
        <motion.button
          type="button"
          className="gold enter-btn"
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          onClick={onEnterCard}
        >
          {t.enterCard}
        </motion.button>
      )}
    </div>
  );
};

const VishnuLogo = () => (
  <motion.div
    className="vishnu-badge"
    aria-label="VISHNU Software Solutions logo"
    whileHover={{ rotateY: 14, rotateX: -10, scale: 1.06 }}
    transition={{ type: "spring", stiffness: 240, damping: 16 }}
  >
    <svg viewBox="0 0 120 114" role="img" aria-hidden="true">
      <circle cx="60" cy="31" r="24" fill="#fff" stroke="#F8D2B3" strokeWidth="1.8" />
      <polygon points="60,12 76,21 76,41 60,50 44,41 44,21" fill="#FBE6D6" />
      <circle cx="60" cy="19" r="3.4" fill="#1C3F94" />
      <path d="M48 25 L60 44 L72 25 L66.5 25 L60 35.5 L53.5 25 Z" fill="#E85A0C" />
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill="#1C3F94"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="1"
      >
        VISHNU
      </text>
      <text
        x="60"
        y="87"
        textAnchor="middle"
        fill="#E85A0C"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontWeight="700"
        fontSize="6.7"
        letterSpacing="0.8"
      >
        SOFTWARE SOLUTIONS
      </text>
      <text
        x="60"
        y="99"
        textAnchor="middle"
        fill="#64748B"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontStyle="italic"
        fontSize="6.1"
      >
        Innovating Your Digital Future
      </text>
    </svg>
  </motion.div>
);

const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.03 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5-1.31A9.95 9.95 0 1 0 12.03 2Zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.45-.14-1.02-.33-1.75-.65-3.08-1.33-5.09-4.44-5.24-4.65-.15-.2-1.25-1.66-1.25-3.17 0-1.51.79-2.25 1.07-2.56.28-.3.61-.38.82-.38h.59c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.02.54-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.31.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.2-.3.41-.25.69-.15.28.1 1.79.84 2.1.99.31.15.51.23.59.36.07.13.07.75-.17 1.43Z" />
  </svg>
);

const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

/** Clean hover card wrapper without preserve-3d layer clipping */
const TiltCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) => (
  <motion.div
    className={`tilt-card ${className}`}
    whileHover={{ y: -3, scale: 1.01 }}
    transition={{ duration: 0.25 }}
  >
    {children}
  </motion.div>
);

/** Smooth slide-in transition for each wedding section (always opacity 1) */
const SlideSection = ({
  children,
  className = "",
  style,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  style?: MotionStyle;
  id?: string;
}) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      className={className}
      style={style}
      initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
};

const Countdown = ({ lang, targetDate }: { lang: "mr" | "en"; targetDate: string }) => {
  const [now, setNow] = useState(Date.now());
  const t = text[lang];
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const date = new Date(targetDate);
  const left = Number.isNaN(date.getTime()) ? null : date.getTime() - now;
  const parts =
    left !== null && left > 0
      ? [left / 864e5, (left / 36e5) % 24, (left / 6e4) % 60, (left / 1e3) % 60].map((n) =>
          String(Math.floor(n)).padStart(2, "0")
        )
      : null;

  return (
    <SlideSection className="countdown-section" id="wedding-details">
      <AnimatedWords text={t.count} as="h2" />
      {left !== null && left <= 0 ? (
        <p className="big">{t.done}</p>
      ) : (
        <div className="count" role="timer" aria-label={t.count}>
          {t.units.map((unit, index) => (
            <motion.div
              key={unit}
              className="count-tile"
              initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6, rotateX: 10, scale: 1.05 }}
            >
              <motion.b
                key={parts ? parts[index] : "dash"}
                initial={prefersReducedMotion ? false : { rotateX: -70, opacity: 0.4 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.35 }}
              >
                {parts ? parts[index] : "--"}
              </motion.b>
              <span>{unit}</span>
            </motion.div>
          ))}
        </div>
      )}
      <a className="gold cal-btn" href={w.calendarUrl} target="_blank" rel="noreferrer">
        📅 {t.cal}
      </a>
    </SlideSection>
  );
};

export default function App() {
  const [lang, setLang] = useState<"mr" | "en">("en");
  const [stage, setStage] = useState<"door" | "curtain" | "intro" | "card">("door");
  const [openingDoor, setOpeningDoor] = useState(false);
  const [partingCurtains, setPartingCurtains] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [auto, setAuto] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [lightboxDirection, setLightboxDirection] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [compactViewport, setCompactViewport] = useState(false);
  const [varmalaPlayId, setVarmalaPlayId] = useState(1);
  const [blessingCount, setBlessingCount] = useState(108);
  const [hasBlessed, setHasBlessed] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const t = text[lang];
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const heroParallax = useTransform(scrollYProgress, [0, 1], [10, -10]);

  useEffect(() => {
    const revealImage = (image: HTMLImageElement) => {
      image.classList.add("image-reveal");
    };
    const handleImageLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) revealImage(event.target);
    };

    document.addEventListener("load", handleImageLoad, true);
    document.querySelectorAll("img").forEach((image) => {
      if (image.complete && image.naturalWidth > 0) revealImage(image);
    });

    return () => document.removeEventListener("load", handleImageLoad, true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    setReducedMotion(preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 599px)");
    const onChange = (event: MediaQueryListEvent) => setCompactViewport(event.matches);
    setCompactViewport(viewport.matches);
    viewport.addEventListener("change", onChange);
    return () => viewport.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
        return;
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const direction = e.key === "ArrowRight" ? 1 : -1;
      const currentIndex = w.gallery.findIndex((item) => item.src === lightbox.src);
      const nextIndex = (currentIndex + direction + w.gallery.length) % w.gallery.length;
      setLightboxDirection(direction);
      setLightbox(w.gallery[nextIndex]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  // Stage 1: Auto-open door if user doesn't tap
  useEffect(() => {
    if (stage !== "door" || openingDoor) return;
    const timer = setTimeout(() => setOpeningDoor(true), 1200);
    return () => clearTimeout(timer);
  }, [stage, openingDoor]);

  // Stage 1 -> Stage 2: 5-second slow zoom-in while door opens
  useEffect(() => {
    if (stage !== "door" || !openingDoor) return;
    const timer = setTimeout(() => {
      setStage("curtain");
      setOpeningDoor(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [stage, openingDoor]);

  // Stage 2: Auto-part curtains if user doesn't tap
  useEffect(() => {
    if (stage !== "curtain" || partingCurtains) return;
    const timer = setTimeout(() => setPartingCurtains(true), 1500);
    return () => clearTimeout(timer);
  }, [stage, partingCurtains]);

  // Stage 2 -> Stage 3 (Logo + Dhanaji weds Sakshi + Scratch Date Card)
  useEffect(() => {
    if (stage !== "curtain" || !partingCurtains) return;
    const timer = setTimeout(() => {
      setStage("intro");
      setPartingCurtains(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [stage, partingCurtains]);

  // Auto-advance photo carousel
  useEffect(() => {
    if (
      stage !== "card" ||
      lightbox ||
      galleryPaused ||
      reducedMotion
    ) {
      return;
    }
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % w.gallery.length);
    }, 3600);
    return () => clearInterval(id);
  }, [stage, lightbox, galleryPaused, reducedMotion]);

  // Default auto-scroll once full card opens
  useEffect(() => {
    if (!auto) return;
    let id = 0;
    let y = window.scrollY;
    let last = performance.now();
    const step = (time: number) => {
      y += Math.min(time - last, 50) * 0.04;
      last = time;
      window.scrollTo(0, y);
      if (y < document.body.scrollHeight - innerHeight - 2) {
        id = requestAnimationFrame(step);
      } else {
        setAuto(false);
      }
    };
    id = requestAnimationFrame(step);
    const stop = () => setAuto(false);
    addEventListener("wheel", stop, { passive: true });
    addEventListener("touchstart", stop, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("wheel", stop);
      removeEventListener("touchstart", stop);
    };
  }, [auto]);

  const startMusic = () => {
    if (!audioAvailable) return;
    audio.current?.play().catch(() => setIsAudioPlaying(false));
  };

  const toggleMusic = () => {
    const player = audio.current;
    if (!player) return;
    if (isAudioPlaying) {
      player.pause();
    } else {
      startMusic();
    }
  };

  const handleDoorTap = () => {
    startMusic();
    if (!openingDoor) setOpeningDoor(true);
  };

  const handleCurtainTap = () => {
    startMusic();
    if (!partingCurtains) setPartingCurtains(true);
  };

  const enterFullCard = () => {
    startMusic();
    setStage("card");
    window.scrollTo(0, 0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTimeout(() => setAuto(true), 900);
    }
  };

  const replay = () => {
    setAuto(false);
    window.scrollTo(0, 0);
    setOpeningDoor(false);
    setPartingCurtains(false);
    setDateRevealed(false);
    setStage("door");
  };

  const sendAkshata = () => {
    setBurstKey((k) => k + 1);
    if (!hasBlessed) {
      setBlessingCount((c) => c + 1);
      setHasBlessed(true);
    }
  };

  const shareText =
    lang === "mr"
      ? `सस्नेह निमंत्रण | शुभविवाह: ${w.groom.prefix.mr} ${w.groom.name.mr} ${t.weds} ${w.bride.prefix.mr} ${w.bride.name.mr}\n${w.muhuratText.mr}\nस्थळ: ${w.venue.name.mr}, ${w.venue.address.mr}\n${location.href}`
      : `Wedding Invitation | ${w.groom.prefix.en} ${w.groom.name.en} ${t.weds} ${w.bride.prefix.en} ${w.bride.name.en}\n${w.muhuratText.en}\nVenue: ${w.venue.name.en}, ${w.venue.address.en}\n${location.href}`;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const moveLightbox = (direction: -1 | 1) => {
    if (!lightbox) return;
    const currentIndex = w.gallery.findIndex((item) => item.src === lightbox.src);
    const nextIndex = (currentIndex + direction + w.gallery.length) % w.gallery.length;
    setLightboxDirection(direction);
    setLightbox(w.gallery[nextIndex]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio
        ref={audio}
        src={w.song}
        loop
        preload="none"
        onPlay={() => setIsAudioPlaying(true)}
        onPause={() => setIsAudioPlaying(false)}
        onError={() => {
          setAudioAvailable(false);
          setIsAudioPlaying(false);
        }}
      />

      {stage === "card" && (
        <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      )}

      {/* Language and music controls */}
      <nav aria-label="Language and music controls">
        <button
          type="button"
          onClick={toggleMusic}
          disabled={!audioAvailable}
          aria-pressed={isAudioPlaying}
        >
          {audioAvailable ? (isAudioPlaying ? t.musicPause : t.musicPlay) : t.musicUnavailable}
        </button>
        <button onClick={() => setLang(lang === "mr" ? "en" : "mr")}>
          {lang === "mr" ? "English" : "मराठी"}
        </button>
      </nav>

      {/* STAGE 1: Door Entrance (door1.jpg + 5-second zoom-in) */}
      {stage === "door" && (
        <div className="screen door-stage" onClick={handleDoorTap}>
          <motion.div
            className="doorway"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{
              scale: openingDoor ? 1.08 : 1,
              opacity: 1,
            }}
            transition={{
              scale: { duration: 5, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.8 },
            }}
          >
            <img src={w.images.door} alt="Royal carved wedding entrance" />
            <motion.div
              className="glow"
              animate={{
                opacity: openingDoor ? [0.65, 1, 1] : 0.7,
                scale: openingDoor ? 1.15 : 1,
              }}
              transition={{ duration: 4.5 }}
            />
            {["l", "r"].map((side) => (
              <motion.div
                key={side}
                className={`leaf ${side}`}
                style={{ backgroundImage: `url(${w.images.door})` }}
                animate={{ rotateY: openingDoor ? (side === "l" ? -115 : 115) : 0 }}
                transition={{ duration: 2.4, ease: [0.45, 0, 0.25, 1] }}
              />
            ))}
          </motion.div>

          <motion.p
            className="door-hint"
            animate={{ opacity: openingDoor ? 0 : [0.65, 1, 0.65] }}
            transition={{ repeat: openingDoor ? 0 : Infinity, duration: 2 }}
          >
            {t.doorHint}
          </motion.p>

          <button
            className="skip"
            onClick={(e) => {
              e.stopPropagation();
              startMusic();
              setOpeningDoor(false);
              setStage("curtain");
            }}
          >
            {t.skip}
          </button>
        </div>
      )}

      {/* STAGE 2: Royal Velvet Curtains */}
      {stage === "curtain" && (
        <div className="screen curtain-stage" onClick={handleCurtainTap}>
          <WeddingParticles className="opening-particles" />
          <div className="curtain-backdrop">
            <Logo />
            <div className="opening-title-lockup">
              <motion.p
                className="curtain-preview-names"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {w.groom.prefix[lang]} {w.groom.name[lang]} ♥ {w.bride.prefix[lang]}{" "}
                {w.bride.name[lang]}
              </motion.p>
              <motion.p
                className="opening-subtitle"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.openingSubtitle}
              </motion.p>
            </div>
          </div>

          <motion.div
            className="velvet-curtain left"
            initial={{ x: 0 }}
            animate={{
              x: partingCurtains ? "-102%" : "0%",
              rotateY: partingCurtains ? 14 : 0,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="curtain-gold-trim" />
          </motion.div>

          <motion.div
            className="velvet-curtain right"
            initial={{ x: 0 }}
            animate={{
              x: partingCurtains ? "102%" : "0%",
              rotateY: partingCurtains ? -14 : 0,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="curtain-gold-trim" />
          </motion.div>

          <motion.p
            className="door-hint"
            animate={{ opacity: partingCurtains ? 0 : [0.7, 1, 0.7] }}
            transition={{ repeat: partingCurtains ? 0 : Infinity, duration: 2 }}
          >
            {t.curtainHint}
          </motion.p>
        </div>
      )}

      {/* STAGE 3: Clean Intro Card (Logo + Shloka + Dhanaji weds Sakshi + Scratch Date Card) */}
      {stage === "intro" && (
        <div className="screen intro-stage">
          <motion.div
            className="intro-card"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo />

            <p className="ganesh-shloka">{w.ganeshShloka[lang]}</p>

            <div className="intro-couple-lockup">
              <AnimatedWords
                text={w.groom.prefix[lang]}
                className="intro-name-prefix"
                as="span"
              />
              <AnimatedWords
                text={w.groom.name[lang]}
                className="calligraphy-name"
                as="h1"
                delay={0.2}
              />
              <motion.span
                className="weds-badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
              >
                {t.weds}
              </motion.span>
              <AnimatedWords
                text={w.bride.prefix[lang]}
                className="intro-name-prefix"
                as="span"
              />
              <AnimatedWords
                text={w.bride.name[lang]}
                className="calligraphy-name"
                as="h1"
                delay={0.5}
              />
            </div>

            <ScratchDateCard
              lang={lang}
              revealed={dateRevealed}
              onReveal={() => setDateRevealed(true)}
              onEnterCard={enterFullCard}
            />

            {!dateRevealed && (
              <button type="button" className="skip-inline" onClick={enterFullCard}>
                {t.skip} →
              </button>
            )}
          </motion.div>
        </div>
      )}

      {/* STAGE 4: Clean Editorial Cards (Zero Cluttered Background Images!) */}
      {stage === "card" && (
        <motion.main
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Sacred Ganesh Shloka Before Header Image */}
          <div className="shloka-top-strip">
            <p>{w.ganeshShloka[lang]}</p>
          </div>

          {/* Royal Header Image Banner with ONLY Shree Ganesh in Center Arch */}
          <header className="card-header">
            <img src={encodeURI(w.images.headerBanner)} alt="Royal Peacock Wedding Header" />
            <div className="header-arch-text">
              <div className="header-ganpati-wrap">
                <img src={w.images.ganpati} alt="Shree Ganesh" />
              </div>
            </div>
          </header>

          {/* Slide 1: Hero Card */}
          <SlideSection className="hero-clean">
            <motion.div
              className="hero-parallax"
              style={{ y: prefersReducedMotion || compactViewport ? 0 : heroParallax }}
            >
              <div className="clean-card-panel hero-card-panel">
              <WeddingParticles className="hero-particles" />
              <motion.p
                className="hero-title"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.openingTitle}
              </motion.p>
              <div className="blessings">
                {w.blessings.map((b, i) => (
                  <AnimatedWords key={b.en} text={b[lang]} as="span" delay={i * 0.1} />
                ))}
              </div>

              <AnimatedWords text={t.invite} className="invite-kicker" as="p" delay={0.18} />

              <div className="save-date-pill">{w.saveTheDate[lang]}</div>

              <div className="couple-grid">
                <TiltCard intensity={8}>
                  <div className="person-card">
                    <span className="prefix">{w.groom.prefix[lang]}</span>
                    <AnimatedWords
                      text={w.groom.name[lang]}
                      className="calligraphy-name"
                      as="h1"
                      delay={0.3}
                    />
                    <AnimatedWords
                      text={w.groom.relation[lang]}
                      className="lineage"
                      as="p"
                      delay={0.4}
                    />
                  </div>
                </TiltCard>

                <div className="heart-divider">
                  <span className="floating-heart">♥</span>
                  <strong>{t.shubhvivah}</strong>
                </div>

                <TiltCard intensity={8}>
                  <div className="person-card">
                    <span className="prefix">{w.bride.prefix[lang]}</span>
                    <AnimatedWords
                      text={w.bride.name[lang]}
                      className="calligraphy-name"
                      as="h1"
                      delay={0.4}
                    />
                    <AnimatedWords
                      text={w.bride.relation[lang]}
                      className="lineage"
                      as="p"
                      delay={0.5}
                    />
                  </div>
                </TiltCard>
              </div>

              <Logo />
              <a className="scroll-cue" href="#wedding-details" onClick={() => setAuto(false)}>
                {t.scrollDown} <span aria-hidden="true">↓</span>
              </a>
              </div>
            </motion.div>
          </SlideSection>

          {/* Slide 2: Muhurat Card with Couple Image (single crisp image, no nested duplicate!) */}
          <SlideSection className="clean-section">
            <TiltCard intensity={8}>
              <div className="clean-card-panel">
                <div className="couple-spotlight">
                  <img
                    src={w.images.heroCouple}
                    alt={`${w.groom.name[lang]} & ${w.bride.name[lang]}`}
                  />
                </div>
                <GoldDivider />
                <AnimatedWords text={t.muhuratTitle} as="h2" />
                <AnimatedWords text={w.panchangDate[lang]} className="panchang" as="p" delay={0.12} />
                <AnimatedWords
                  text={w.muhuratText[lang]}
                  className="big muhurat-time"
                  as="p"
                  delay={0.22}
                />
                <AnimatedWords
                  text={w.muhuratNote[lang]}
                  className="muhurat-note"
                  as="p"
                  delay={0.32}
                />
              </div>
            </TiltCard>
          </SlideSection>

          {/* Slide 3: Live Countdown + Save to Calendar */}
          <Countdown lang={lang} targetDate={w.dateISO} />

          {/* Slide 4: Lotus Poster — आपले नम्र Placed On Top of Lotus.jpg */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <div className="lotus-poster">
                <img src={w.images.lotusBg} alt="Sacred Lotus" loading="lazy" />
                <div className="lotus-poster-text">
                  <div className="ornament">❖</div>
                  <AnimatedWords text={t.hosts} as="h2" />
                  <div className="hosts-list">
                    {w.hosts.map((host, i) => (
                      <AnimatedWords
                        key={host.en}
                        text={host[lang]}
                        className="host-name"
                        as="p"
                        delay={i * 0.14}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="sub-heading">{t.familiesTitle}</h3>
              <div className="families-grid">
                {w.families.map((fam, i) => (
                  <motion.div
                    key={fam.title.en}
                    className="family-pill-card"
                    initial={{ y: 10 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <strong>{fam.title[lang]}</strong>
                    <span>{fam.detail[lang]}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </SlideSection>

          {/* Slide 5: मेहंदी समारंभ (Mehendi — 13 Dec) using Mehndi 1.png */}
          <SlideSection className="clean-section">
            <TiltCard intensity={8}>
              <div className="clean-card-panel">
                <span className="ceremony-badge">🌿 13 Dec</span>
                <AnimatedWords text={w.mehendi.title[lang]} as="h2" />
                <AnimatedWords text={w.mehendi.date[lang]} className="template-date" as="p" delay={0.12} />
                <motion.div
                  className="ceremony-couple-art"
                  initial={{ scale: 0.94 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={encodeURI(w.mehendi.coupleImage)}
                    alt={`${w.groom.name[lang]} & ${w.bride.name[lang]} Mehendi`}
                    loading="lazy"
                  />
                </motion.div>
                <AnimatedWords
                  text={w.mehendi.subtitle[lang]}
                  className="template-sub"
                  as="p"
                  delay={0.25}
                />
              </div>
            </TiltCard>
          </SlideSection>

          {/* Slide 6: साखरपुडा व अंगठी समारंभ (Engagement & Ring Ceremony using Engement.avif + hands images.jpg) */}
          <SlideSection className="clean-section">
            <TiltCard intensity={8}>
              <div className="clean-card-panel">
                <WeddingRings />
                <AnimatedWords text={w.ringCeremony.title[lang]} as="h2" />
                <AnimatedWords
                  text={w.ringCeremony.date[lang]}
                  className="template-date"
                  as="p"
                  delay={0.12}
                />
                <motion.div
                  className="ceremony-couple-art"
                  initial={{ scale: 0.94 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={w.ringCeremony.engagementImage}
                    alt={`${w.groom.name[lang]} & ${w.bride.name[lang]} Engagement`}
                    loading="lazy"
                  />
                </motion.div>
                <div className="hands-union-frame">
                  <img
                    src={encodeURI(w.images.handsUnion)}
                    alt={`${w.groom.name[lang]} & ${w.bride.name[lang]} Hands`}
                    loading="lazy"
                  />
                </div>
                <AnimatedWords
                  text={w.ringCeremony.place[lang]}
                  className="template-place"
                  as="p"
                  delay={0.22}
                />
                <AnimatedWords
                  text={w.ringCeremony.subtitle[lang]}
                  className="template-sub"
                  as="p"
                  delay={0.32}
                />
              </div>
            </TiltCard>
          </SlideSection>

          {/* Slide 7: हळदी समारंभ (Haldi.jpg) */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <span className="ceremony-badge haldi-badge">14 Dec • 9:30 AM</span>
              <AnimatedWords text={w.haldi.title[lang]} as="h2" />
              <AnimatedWords text={w.haldi.date[lang]} className="template-date" as="p" delay={0.12} />
              <motion.div
                className="haldi-art-box"
                initial={{ scale: 0.94 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img src={w.haldi.image} alt={w.haldi.title[lang]} loading="lazy" />
              </motion.div>
              <AnimatedWords text={w.haldi.subtitle[lang]} className="template-sub" as="p" delay={0.22} />
            </div>
          </SlideSection>

          {/* Slide 8: वरात व नवरदेवाचे स्वागत (Baarat.jpg) */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <GoldDivider />
              <AnimatedWords text={w.baraat.title[lang]} as="h2" />
              <AnimatedWords text={w.baraat.subtitle[lang]} className="varmala-sub" as="p" delay={0.12} />
              <motion.div
                className="baraat-stage"
                initial={{ x: -16 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <motion.img
                  src={w.baraat.image}
                  alt={w.baraat.title[lang]}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                />
              </motion.div>
            </div>
          </SlideSection>

          {/* Slide 9: अंतरपाट व मंगलाष्टके + Wishes (Antarpath.jpg + Manglasthak.jpg) */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <AnimatedWords text={w.antarpatMangalashtak.title[lang]} as="h2" />
              <p className="mantra-banner">{w.antarpatMangalashtak.mantra[lang]}</p>

              <div className="antarpat-stage" key={varmalaPlayId}>
                <motion.div
                  className="antarpat-curtain"
                  initial={{ scaleX: 1, opacity: 0.94 }}
                  whileInView={{ scaleX: 0, opacity: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
                >
                  <span>॥ शुभमंगल सावधान ॥</span>
                </motion.div>
                <img
                  src={w.antarpatMangalashtak.coupleArt}
                  alt={`${w.groom.name[lang]} & ${w.bride.name[lang]} Antarpat`}
                  loading="lazy"
                />
              </div>

              <div className="arch-blessing-poster">
                <img
                  src={w.antarpatMangalashtak.backdrop}
                  alt="Maharashtrian Mangalashtak Mandap"
                  loading="lazy"
                />
                <div className="arch-poster-text saffron-sky-text">
                  <AnimatedWords
                    text={w.antarpatMangalashtak.subtitle[lang]}
                    className="poster-quote-font saffron-quote"
                    as="p"
                    delay={0.15}
                  />
                </div>
              </div>

              <div className="wishes-box">
                <h3>{w.antarpatMangalashtak.wishesTitle[lang]}</h3>
                <ul>
                  {w.antarpatMangalashtak.wishes.map((wish, idx) => (
                    <motion.li
                      key={wish.en}
                      initial={{ x: -10 }}
                      whileInView={{ x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      ✦ {wish[lang]}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="mini-nav varmala-replay"
                onClick={() => setVarmalaPlayId((id) => id + 1)}
              >
                ↻ {t.varmalaReplay}
              </button>
            </div>
          </SlideSection>

          {/* Slide 10: शुभ वरमाला व सहजीवन सोहळा (wedding lenga.jpg) */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <GoldDivider />
              <AnimatedWords text={w.varmala.title[lang]} as="h2" />
              <AnimatedWords text={w.varmala.subtitle[lang]} className="varmala-sub" as="p" delay={0.15} />

              <motion.div
                className="ceremony-couple-art"
                initial={{ scale: 0.94 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img src={encodeURI(w.varmala.image)} alt="Shubhvivah Couple" loading="lazy" />
              </motion.div>

              <div className="varmala-flow-steps">
                {w.varmala.steps.map((step, i) => (
                  <motion.div
                    key={step.en}
                    className="flow-step-pill"
                    initial={{ y: 10 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.12 }}
                  >
                    {step[lang]}
                  </motion.div>
                ))}
              </div>
            </div>
          </SlideSection>

          {/* Slide 11: सप्तपदी (Saftpadi.jpg) */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <div className="sacred-fire" aria-hidden="true">
                🔥
              </div>
              <AnimatedWords text={w.saptapadi.title[lang]} as="h2" />
              <div className="arch-blessing-poster">
                <img src={w.images.saptapadiBg} alt="Saptapadi Tradition" loading="lazy" />
                <div className="arch-poster-text saptapadi-arch-text">
                  <GoldDivider />
                  <AnimatedWords
                    text={w.saptapadi.subtitle[lang]}
                    className="poster-quote-font"
                    as="p"
                    delay={0.15}
                  />
                </div>
              </div>

              <ol className="saptapadi-grid">
                {w.saptapadi.vows.map((vow, i) => (
                  <motion.li
                    key={vow.en}
                    className="vow-chip"
                    initial={{ y: 10 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.45 }}
                  >
                    {vow[lang]}
                  </motion.li>
                ))}
              </ol>
            </div>
          </SlideSection>

          {/* Slide 12: मंगल सोहळे व वेळापत्रक (Full Schedule) */}
          <SlideSection className="clean-section">
            <div className="clean-card-panel">
              <AnimatedWords text={t.cer} as="h2" />
              <ol className="ceremony-list">
                {w.ceremonies.map((c, idx) => (
                  <motion.li
                    key={c.name.en}
                    className="ceremony-card"
                    initial={{ y: 12 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.55 }}
                  >
                    {c.image && (
                      <img
                        className="ceremony-thumb"
                        src={encodeURI(c.image)}
                        alt={c.name[lang]}
                        loading="lazy"
                      />
                    )}
                    <div className="ceremony-info">
                      <h3>{c.name[lang]}</h3>
                      <p className="ceremony-when">{c.when[lang]}</p>
                      <p className="ceremony-note">{c.note[lang]}</p>
                      <span className="ceremony-place">{c.place[lang]}</span>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </SlideSection>

          {/* Slide 13: विवाहस्थळ (Peacock1.jpg crisp banner + Venue & Directions) */}
          <SlideSection className="clean-section">
            <TiltCard intensity={8}>
              <div className="clean-card-panel">
                <div className="peacock-feature-banner">
                  <img src={w.images.peacockArch} alt="Royal Peacock Venue Crest" loading="lazy" />
                </div>
                <div className="ornament">❖</div>
                <AnimatedWords text={t.venue} as="h2" />
                <AnimatedWords
                  text={w.venue.name[lang]}
                  className="big venue-name"
                  as="p"
                  delay={0.12}
                />
                <AnimatedWords
                  text={w.venue.address[lang]}
                  className="venue-address"
                  as="p"
                  delay={0.22}
                />
                <p className="venue-hospitality">{w.venue.hospitality[lang]}</p>
                {w.mapsUrl && (
                  <a className="gold" href={w.mapsUrl} target="_blank" rel="noreferrer">
                    📍 {t.map}
                  </a>
                )}
              </div>
            </TiltCard>
          </SlideSection>

          {/* Slide 14: मंगल क्षणचित्रे (Photo Carousel) */}
          <SlideSection className="gallery-section">
            <AnimatedWords text={t.gal} as="h2" />

            <div
              className="coverflow-stage"
              role="region"
              aria-roledescription="carousel"
              aria-label={t.gal}
            >
              {w.gallery.map((item, idx) => {
                const total = w.gallery.length;
                let offset = idx - activeSlide;
                if (offset > Math.floor(total / 2)) offset -= total;
                if (offset < -Math.floor(total / 2)) offset += total;
                const isActive = offset === 0;
                const abs = Math.abs(offset);

                return (
                  <motion.button
                    type="button"
                    key={item.src}
                    className={`coverflow-card ${isActive ? "active" : ""}`}
                    onClick={() => {
                      if (isActive) {
                        setLightboxDirection(0);
                        setLightbox(item);
                      } else {
                        setActiveSlide(idx);
                      }
                    }}
                    aria-label={`${item.caption[lang]}${isActive ? (lang === "mr" ? " — मोठा फोटो पाहा" : " — open image") : ""}`}
                    animate={{
                      x: offset * 125,
                      scale: isActive ? 1 : Math.max(0.68, 1 - abs * 0.18),
                      rotateY: offset * -28,
                      zIndex: total - abs,
                      opacity: abs > 2 ? 0 : isActive ? 1 : 0.72,
                    }}
                    transition={{ type: "spring", stiffness: 180, damping: 22 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <img
                      src={encodeURI(item.src)}
                      alt={item.caption[lang]}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="coverflow-caption">
                      <strong>{item.caption[lang]}</strong>
                      <span>{item.subtitle[lang]}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="coverflow-controls">
              <button
                type="button"
                className="mini-nav"
                onClick={() => setGalleryPaused((paused) => !paused)}
                aria-pressed={!galleryPaused && !reducedMotion}
                disabled={reducedMotion}
              >
                {reducedMotion ? t.galleryReduced : galleryPaused ? t.galleryPlay : t.galleryPause}
              </button>
              <button
                type="button"
                className="mini-nav"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + w.gallery.length) % w.gallery.length)
                }
              >
                ‹ {t.prev}
              </button>
              <div className="coverflow-dots">
                {w.gallery.map((item, idx) => (
                  <button
                    type="button"
                    key={item.src}
                    className={idx === activeSlide ? "dot active" : "dot"}
                    aria-label={item.caption[lang]}
                    aria-current={idx === activeSlide ? "true" : undefined}
                    onClick={() => setActiveSlide(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="mini-nav"
                onClick={() => setActiveSlide((prev) => (prev + 1) % w.gallery.length)}
              >
                {t.next} ›
              </button>
            </div>
          </SlideSection>

          {/* Slide 15: Closing Blessings & Akshata Card */}
          <SlideSection className="clean-section">
            <div className="blessing-card-frame">
              <div className="arch-blessing-poster">
                <img src={encodeURI(w.images.havanArchBg)} alt="Sacred Wedding Blessings" loading="lazy" />
                <div className="arch-poster-text">
                  <GoldDivider />
                  <AnimatedWords text={t.msg} className="closing-msg-overlay" as="p" />
                </div>
              </div>

              <div className="akshata-box">
                <GoldSparkleBurst active={burstKey > 0} burstKey={burstKey} />
                <motion.button
                  type="button"
                  className="gold akshata-btn"
                  onClick={sendAkshata}
                  whileTap={{ scale: 0.94 }}
                  whileHover={{ scale: 1.04 }}
                >
                  {t.akshataBtn}
                </motion.button>
                <div className="akshata-counter-pill">
                  <span>💐 {blessingCount}</span>
                  <span>•</span>
                  <span>{t.akshataCountLabel}</span>
                </div>
                {hasBlessed && (
                  <motion.p
                    className="akshata-thanks"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {t.akshataDone}
                  </motion.p>
                )}
              </div>

              <div className="family-banner">
                <AnimatedWords text={w.familyCredit[lang]} className="family-credit" as="h2" />
              </div>

              <div className="actions">
                <a className="gold" href={shareUrl} target="_blank" rel="noreferrer">
                  {t.share}
                </a>
                <button className="gold" onClick={() => print()}>
                  {t.print}
                </button>
                <button className="gold" onClick={replay}>
                  {t.again}
                </button>
              </div>
            </div>
          </SlideSection>

          {/* Slide 16: Thank You Poster with Text Inside Upper Sky */}
          <SlideSection className="clean-section">
            <div className="thankyou-card">
              <div className="thankyou-poster">
                <img src={encodeURI(w.images.lakePalaceBg)} alt="Royal Palace Thank You" loading="lazy" />
                <div className="thankyou-poster-text">
                  <GoldDivider />
                  <AnimatedWords text={w.thankYou.title[lang]} className="calligraphy-title" as="h2" />
                  <AnimatedWords
                    text={w.thankYou.body[lang]}
                    className="thankyou-body"
                    as="p"
                    delay={0.15}
                  />
                  <p className="thankyou-sign">
                    {w.groom.name[lang]} ♥ {w.bride.name[lang]}
                  </p>
                </div>
              </div>
            </div>
          </SlideSection>

          {/* Slide 17: VISHNU Software Solutions Footer Advertisement */}
          <footer className="company-ad">
            <p className="ad-kicker">{t.made}</p>
            <VishnuLogo />
            <h3 className="ad-brand">{w.company.name}</h3>
            <p className="ad-tagline">{w.company.tagline}</p>

            <div className="ad-phones">
              {w.company.phones.map((phone) => {
                const digits = phone.replace(/\D/g, "");
                return (
                  <div key={phone} className="phone-pill">
                    <span>{phone}</span>
                    <a
                      href={`tel:+${digits}`}
                      className="icon-btn call-btn"
                      aria-label={`Call ${phone}`}
                      title={`Call ${phone}`}
                    >
                      <PhoneIcon />
                    </a>
                    <a
                      href={`https://wa.me/${digits}`}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-btn wa-btn"
                      aria-label={`WhatsApp ${phone}`}
                      title={`WhatsApp ${phone}`}
                    >
                      <WhatsAppIcon />
                    </a>
                  </div>
                );
              })}
            </div>

            <a className="ad-email" href={`mailto:${w.company.email}`}>
              <MailIcon />
              <span>{w.company.email}</span>
            </a>

            <div className="footer-divider" />
            <Logo />
            <p className="footer-credit">{w.familyCredit[lang]}</p>
          </footer>
        </motion.main>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption[lang]}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.78, rotateY: -28, rotateX: 10, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.82, rotateY: 24, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={lightbox.src}
                  src={encodeURI(lightbox.src)}
                  alt={lightbox.caption[lang]}
                  decoding="async"
                  initial={prefersReducedMotion ? false : {
                    opacity: 0,
                    x: lightboxDirection * 22,
                    scale: 0.98,
                  }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: lightboxDirection * -22, scale: 0.98 }
                  }
                  transition={{ duration: 0.24, ease: "easeOut" }}
                />
              </AnimatePresence>
              <p>{lightbox.caption[lang]}</p>
              <span className="lightbox-sub">{lightbox.subtitle[lang]}</span>
              <div className="lightbox-navigation">
                <button
                  type="button"
                  className="mini-nav"
                  onClick={() => moveLightbox(-1)}
                  aria-label={t.lightboxPrev}
                >
                  ‹ {t.prev}
                </button>
                <button
                  type="button"
                  className="mini-nav"
                  onClick={() => moveLightbox(1)}
                  aria-label={t.lightboxNext}
                >
                  {t.next} ›
                </button>
              </div>
              <button className="gold" onClick={() => setLightbox(null)}>
                {t.close}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
