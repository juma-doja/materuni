"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import MateruniMap from "@/components/MateruniMap";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Coffee, Compass, Download, Droplets, Globe2,
  Home as HomeIcon, MapPin, Menu, Mountain, MoveUpRight, Pause, Play, Trees, Volume2, VolumeX, X,
} from "lucide-react";

type Language = "sw" | "en";
type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const translations = {
  sw: {
    navLabel: "Menyu kuu", home: "Mwanzo", waterfall: "Maporomoko", explore: "Gundua", stories: "Simulizi",
    plan: "Mahali pa Materuni", installApp: "Sakinisha app", installTitle: "Materuni kwenye kifaa chako", installHelp: "Kwenye Chrome ya Android fungua menyu ⋮ kisha uchague ‘Sakinisha app’ au ‘Ongeza kwenye skrini ya mwanzo’. Kwenye iPhone, bonyeza Share kisha ‘Add to Home Screen’. Kwenye kompyuta, tumia alama ya kusakinisha iliyo karibu na anwani ya tovuti.", installClose: "Nimeelewa", closeMenu: "Funga menyu", openMenu: "Fungua menyu", switchLanguage: "Badili lugha", viewLandscape: "Tazama mandhari",
    place: "MAHALI PA KUHISI", region: "KILIMANJARO · TANZANIA",
    pauseSlides: "Sitisha mabadiliko ya picha", playSlides: "Endeleza mabadiliko ya picha",
    heroDetailAlt: "Maji ya Materuni yakishuka kwenye miamba ya msitu.", heroCoffeeAlt: "Kahawa ya Materuni ikikaangwa juu ya moto.", heroHighlandsAlt: "Maua ya porini yakichanua mbele ya Kilimanjaro karibu na Materuni.", heroVillageAlt: "Nyumba na bustani za kijiji cha Materuni zikiwa katikati ya kijani.",
    heroIntro: <>Maporomoko juu ya mawingu.<br />Kijiji chenye ulimwengu wake.</>, discover: "Gundua Materuni",
    scroll: "SHUKA KUGUNDUA", waterfallCaption: "Maporomoko ya Materuni", foot: "CHINI YA KILIMANJARO",
    tickerWater: "MAJI YA KILIMANJARO", tickerCoffee: "KAHAWA YA MATERUNI", tickerVoices: "SAUTI ZA WENYEJI", tickerHighlands: "NYANDA ZA JUU",
    introTag: "MAHALI, SI MANDHARI TU", introTitle: <>Kuna sehemu<br />hubaki <em>nawe.</em></>,
    introLead: "Materuni huanza na maporomoko ya maji. Kisha unaanza kuiona sehemu nzima.",
    introBody: "Kwenye miteremko ya Kilimanjaro, Materuni ni mandhari ya nyanda za juu yenye kijani, ukungu na maji yanayotiririka. Huu ni mwanzo wa kuigundua sehemu hii kwa utulivu na udadisi.",
    explorePlace: "Gundua eneo", slow: "GUNDUA KWA UTULIVU. KUMBUKA DAIMA.", homeMade: "MAJI, MSITU NA NYUMBANI.",
    feeling: "HISIA YA MATERUNI", storyTitle: <>Sehemu moja.<br /><em>Mengi ya kuona na kufurahia.</em></>,
    storyNote: "Tazama mandhari ya Materuni. Simulizi zaidi zitaongezwa na watu wanaoifahamu sehemu hii vizuri.",
    choose: "CHAGUA PA KUANZIA", theFalls: "Maporomoko", theForest: "Msitu", theCoffee: "Kahawa", theHighlands: "Nyanda za juu", theVillage: "Kijiji",
    waterStone: "MAJI, MIAMBA NA UKUNGU", coffeeKicker: "KAHAWA YA MATERUNI", highlandsKicker: "KILIMANJARO KUTOKA MATERUNI", villageKicker: "MANDHARI YA KIJIJI",
    coffeeTitle: <>Kahawa,<br />kutoka moto hadi kikombe.</>, highlandsTitle: <>Kijani cha nyanda.<br />Mlima wa mbali.</>, villageTitle: <>Materuni<br />kutoka juu.</>,
    coffeeCopy: "Tazama kahawa ya eneo ikitayarishwa hatua kwa hatua.", highlandsCopy: "Mashamba ya kijani hufungua mwonekano wa Kilimanjaro na nyanda zake.", villageCopy: "Mwonekano wa angani unaonyesha nyumba na mandhari ya Materuni zikiwa katikati ya kijani.",
    mountainSlope: "KWENYE MITEREMKO YA KILIMANJARO", fallsStory: <>Ulimwengu unaofunguka<br />tone baada ya tone.</>,
    forestStory: <>Kijani kinachozunguka<br />maji ya maporomoko.</>,
    fallsCopy: "Msitu unapofunguka, maji hupata njia yake ya kushuka mlimani.",
    forestCopy: "Maporomoko yapo katikati ya mandhari ya kijani ya nyanda za juu za Kilimanjaro.",
    moreStories: "Simulizi zaidi", unfolds: "ENEO LINAFUNGUKA", mapEyebrow: "TAFUTA NJIA YA KUFIKA",
    mapTitle: <>Eneo dogo.<br /><em>Umaarufu mkubwa.</em></>,
    mapBody: "Materuni ipo nyanda za juu za Kilimanjaro, Uru Mashariki, Wilaya ya Moshi. Tazama ilipo kisha elekea kwenye maporomoko.",
    openMap: "Fungua ramani", africa: "AFRIKA", eastAfrica: "AFRIKA MASHARIKI · 03° KUSINI", regionLabel: "TANZANIA",
    soundWater: "FILAMU FUPI · MANDHARI HAI", stillHome: "JAMII, MAJI NA MILIMA.", thisIs: "MATERUNI KATIKA MWENDO",
    filmTitle: "Sikia mandhari. Ione Materuni.", filmCopy: "Picha halisi kutoka Materuni—kijiji, mashamba na mandhari ya Kilimanjaro.",
    journey: "MAHALI PA MATERUNI", planExploreReturn: "TAZAMA · ELEWA · GUNDUA",
    visitTitle: <>Materuni ni<br /><em>zaidi ya maji.</em></>,
    visitLead: "Materuni ipo Uru Mashariki, kwenye miteremko ya Kilimanjaro.",
    visitBody: "Tumia ramani kuona Materuni ilipo na mandhari inayoizunguka.",
    findMateruni: "Fungua ramani", regionFact: "MKOA", areaFact: "ENEO", kilimanjaroTanzania: "Kilimanjaro, Tanzania", uruMoshi: "Uru Mashariki · Moshi",
    moreToPlace: "KUNA ZAIDI YA HAPO", becoming: <>Materuni bado<br /><em>inaendelea kujifunua.</em></>,
    storiesBody: "Maporomoko ni mwanzo tu. Kuna mashamba, njia, watu na simulizi zinazofanya eneo hili kuwa nyumbani. Tunajenga mkusanyiko huu taratibu, kwa simulizi halisi.",
    storiesValues: "SAUTI ZA WAKAZI. MANDHARI HAI. SIMULIZI ZENYE MIZIZI.", journal: "JARIDA LA MATERUNI", moreSoon: "SIMULIZI ZAIDI, HIVI KARIBUNI",
    footerLine1: "Mahali pa kuhisi.", footerLine2: "Mahali pa kukumbuka.", footerWaterfall: "Maporomoko", footerExplore: "Gundua", footerPlan: "Mahali pa Materuni",
    copyright: "© 2026 MATERUNI · ENEO LINALOENDELEA KUJIFUNUA", footerTags: "MAPOROMOKO · MSITU · NYANDA ZA JUU",
    heroAlt: "Maporomoko ya Materuni yakitiririka katikati ya msitu wa kijani wa nyanda za juu.",
    fallsAlt: "Maporomoko ya Materuni yakitua kwenye kidimbwi cha asili kilichozungukwa na msitu wa kijani.",
    forestAlt: "Msitu na miamba yenye unyevunyevu karibu na Maporomoko ya Materuni.",
    coffeeAlt: "Kahawa ikikaangwa kwa moto wa makaa katika sufuria ya kienyeji.", highlandsAlt: "Maua ya porini yakichanua mbele ya Kilimanjaro karibu na Materuni.", villageAlt: "Nyumba na bustani za kijiji cha Materuni zikiwa katikati ya kijani.",
    filmAlt: "Video ya angani inayoonyesha kijiji cha Materuni, nyumba na mashamba ya kijani.", mapAlt: "Ramani shirikishi ya Materuni, Tanzania.",
  },
  en: {
    navLabel: "Main navigation", home: "Discover", waterfall: "Waterfall", explore: "Explore", stories: "Stories",
    plan: "Where is Materuni?", installApp: "Install app", installTitle: "Materuni on your device", installHelp: "On Android Chrome, open the ⋮ menu and choose ‘Install app’ or ‘Add to Home screen’. On iPhone, tap Share, then ‘Add to Home Screen’. On desktop, use the install icon beside the website address.", installClose: "Got it", closeMenu: "Close menu", openMenu: "Open menu", switchLanguage: "Switch language", viewLandscape: "View the landscape",
    place: "A PLACE TO FEEL", region: "KILIMANJARO · TANZANIA",
    pauseSlides: "Pause image changes", playSlides: "Resume image changes",
    heroDetailAlt: "Materuni water spilling over forest rocks.", heroCoffeeAlt: "Materuni coffee roasting over a fire.", heroHighlandsAlt: "Wildflowers growing in the foreground with Kilimanjaro beyond Materuni.", heroVillageAlt: "Homes and gardens in Materuni village, surrounded by greenery.",
    heroIntro: <>A waterfall in the clouds.<br />A village with a world of its own.</>, discover: "Discover Materuni",
    scroll: "SCROLL TO DISCOVER", waterfallCaption: "Materuni Waterfalls", foot: "AT THE FOOT OF KILIMANJARO",
    tickerWater: "KILIMANJARO WATER", tickerCoffee: "MATERUNI COFFEE", tickerVoices: "LOCAL VOICES", tickerHighlands: "THE HIGHLANDS",
    introTag: "A PLACE, NOT JUST A VIEW", introTitle: <>Some places<br />stay <em>with you.</em></>,
    introLead: "Materuni begins with a waterfall. Then the rest of the place comes into view.",
    introBody: "Set on the slopes of Kilimanjaro, Materuni is a highland landscape of green, mist, and moving water. This is your first glimpse—a way to discover the place with care, curiosity, and a little more wonder.",
    explorePlace: "Explore the place", slow: "DISCOVERED SLOWLY. REMEMBERED FOREVER.", homeMade: "MADE OF WATER, FOREST & HOME.",
    feeling: "THE MATERUNI FEELING", storyTitle: <>One place.<br /><em>So much to see and enjoy.</em></>,
    storyNote: "A first look at the landscapes that make Materuni. More stories will come from the people who know this place best.",
    choose: "CHOOSE YOUR WAY IN", theFalls: "The waterfall", theForest: "The forest", theCoffee: "Coffee", theHighlands: "Highlands", theVillage: "The village",
    waterStone: "WATER, STONE & MIST", coffeeKicker: "MATERUNI COFFEE", highlandsKicker: "KILIMANJARO FROM MATERUNI", villageKicker: "A VILLAGE VIEW",
    coffeeTitle: <>Coffee,<br />from the fire to the cup.</>, highlandsTitle: <>Highland green.<br />Mountain skies.</>, villageTitle: <>Materuni<br />from above.</>,
    coffeeCopy: "Watch locally grown coffee being prepared, one step at a time.", highlandsCopy: "Green farms open onto views of Kilimanjaro and the surrounding highlands.", villageCopy: "An aerial view brings Materuni’s homes and green landscape into focus.",
    mountainSlope: "ON KILIMANJARO’S SLOPES", fallsStory: <>A world revealed<br />one drop at a time.</>,
    forestStory: <>A green world<br />around the water.</>,
    fallsCopy: "Where the forest opens and the water finds its way down the mountain.",
    forestCopy: "The falls emerge through a steep, green highland landscape at the foot of Kilimanjaro.",
    moreStories: "More stories", unfolds: "THE PLACE UNFOLDS", mapEyebrow: "FIND YOUR WAY HERE",
    mapTitle: <>Small place.<br /><em>Big presence.</em></>,
    mapBody: "Materuni sits in the Kilimanjaro highlands, in Uru Mashariki, Moshi District. Get the wider view, then follow your own path to the falls.",
    openMap: "Open the map", africa: "AFRICA", eastAfrica: "EAST AFRICA · 03° S", regionLabel: "TANZANIA",
    soundWater: "A SHORT FILM · A LIVING LANDSCAPE", stillHome: "COMMUNITY, WATER & MOUNTAINS.", thisIs: "MATERUNI IN MOTION",
    filmTitle: "See the place. Feel its rhythm.", filmCopy: "Real footage from Materuni—its village, farms, and Kilimanjaro landscape.",
    journey: "WHERE MATERUNI IS", planExploreReturn: "SEE · UNDERSTAND · DISCOVER",
    visitTitle: <>Materuni is<br /><em>more than water.</em></>,
    visitLead: "Materuni lies in Uru Mashariki, on the slopes of Kilimanjaro.",
    visitBody: "Use the map to see where Materuni is and the landscape around it.",
    findMateruni: "Open the map", regionFact: "REGION", areaFact: "AREA", kilimanjaroTanzania: "Kilimanjaro, Tanzania", uruMoshi: "Uru Mashariki · Moshi",
    moreToPlace: "THERE IS MORE TO THE PLACE", becoming: <>Materuni is still<br /><em>becoming.</em></>,
    storiesBody: "Waterfalls are a beginning. Ahead are the farms, the paths, the people, and the stories that make this place a home. We are building this collection with care, one real story at a time.",
    storiesValues: "LOCAL VOICES. LIVING LANDSCAPES. STORIES WITH ROOTS.", journal: "THE MATERUNI JOURNAL", moreSoon: "MORE STORIES, SOON",
    footerLine1: "A place to feel.", footerLine2: "A place to remember.", footerWaterfall: "The waterfall", footerExplore: "Explore", footerPlan: "Where is Materuni?",
    copyright: "© 2026 MATERUNI · A PLACE, STILL UNFOLDING", footerTags: "WATERFALLS · FOREST · HIGHLANDS",
    heroAlt: "Materuni Waterfalls cascading through the green highland forest.",
    fallsAlt: "Materuni Waterfalls dropping into a natural pool, surrounded by green forest.",
    forestAlt: "Forest and moss-covered rock around Materuni Waterfalls.",
    coffeeAlt: "Coffee roasting over a charcoal fire in a local pot.", highlandsAlt: "Wildflowers growing in the foreground with Kilimanjaro beyond Materuni.", villageAlt: "Homes and gardens in Materuni village, surrounded by greenery.",
    filmAlt: "Aerial video showing Materuni village, homes, and green farms.", mapAlt: "Interactive map locating Materuni in Tanzania.",
  },
} satisfies Record<Language, Record<string, React.ReactNode>>;

const mapUrl = "https://www.openstreetmap.org/?mlat=-3.2504&mlon=37.3997#map=14/-3.2504/37.3997";

export default function Home() {
  const [language, setLanguage] = useState<Language>("sw");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [filmMuted, setFilmMuted] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const filmRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const t = translations[language];
  const twoDigits = (value: number) => String(value).padStart(2, "0");
  const heroSlides = [
    { image: "/materuni-falls.jpg", label: language === "sw" ? "Maporomoko ya Materuni" : "Materuni Waterfalls", alt: t.heroAlt as string },
    { image: "/materuni-waterfalls-beautiful.jpg", label: language === "sw" ? "Maji na miamba" : "Water and stone", alt: t.heroDetailAlt as string },
    { image: "/Img_2026_12_16_00_36_16.jpeg", label: language === "sw" ? "Kahawa ya Materuni" : "Materuni coffee", alt: t.heroCoffeeAlt as string },
    { image: "/Img_2026_12_16_00_38_04.jpeg", label: language === "sw" ? "Kilimanjaro kutoka Materuni" : "Kilimanjaro from Materuni", alt: t.heroHighlandsAlt as string },
    { image: "/Img_2026_12_16_00_35_45.jpeg", label: language === "sw" ? "Kijiji cha Materuni" : "Materuni village", alt: t.heroVillageAlt as string },
    { image: "/Img_2026_12_16_00_35_24.jpeg", label: language === "sw" ? "Watu na maporomoko" : "People at the falls", alt: language === "sw" ? "Wageni wakifurahia maporomoko ya Materuni." : "Visitors enjoying Materuni Waterfalls." },
    { image: "/Img_2026_12_16_00_38_22.jpeg", label: language === "sw" ? "Mashamba ya kahawa" : "Coffee farms", alt: language === "sw" ? "Mmea wa kahawa ukiwa kwenye shamba la kijani la Materuni." : "A coffee plant growing on a green Materuni farm." },
    { image: "/Img_2026_12_16_00_38_39.jpeg", label: language === "sw" ? "Nyumba za Materuni" : "Homes in Materuni", alt: language === "sw" ? "Nyumba ya kienyeji katika mandhari ya kijani ya Materuni." : "A traditional home in the green Materuni landscape." },
    { image: "/Img_2026_12_16_00_39_22.jpeg", label: language === "sw" ? "Kilimanjaro na watu wake" : "Kilimanjaro and its people", alt: language === "sw" ? "Mgeni akiangalia mandhari ya Kilimanjaro kutoka Materuni." : "A visitor looking out across Kilimanjaro from Materuni." },
    { image: "/Img_2026_12_16_00_39_28.jpeg", label: language === "sw" ? "Mandhari ya nyanda za juu" : "Highland views", alt: language === "sw" ? "Mtu akitazama milima na misitu ya kijani ya Kilimanjaro." : "A person looking out across the green slopes of Kilimanjaro." },
  ];
  const places: Array<{
    id: string; no: string; label: React.ReactNode; kicker: React.ReactNode; title: React.ReactNode;
    copy: React.ReactNode; alt: string; icon: typeof Droplets; image?: string; video?: string; poster?: string;
  }> = [
    { id: "falls", no: "01", label: t.theFalls, kicker: t.waterStone, title: t.fallsStory, copy: t.fallsCopy, image: "/materuni-falls-detail.jpg", alt: t.fallsAlt as string, icon: Droplets },
    { id: "forest", no: "02", label: t.theForest, kicker: t.mountainSlope, title: t.forestStory, copy: t.forestCopy, image: "/materuni-falls.jpg", alt: t.forestAlt as string, icon: Trees },
    { id: "coffee", no: "03", label: t.theCoffee, kicker: t.coffeeKicker, title: t.coffeeTitle, copy: t.coffeeCopy, image: "/Img_2026_12_16_00_36_16.jpeg", alt: t.coffeeAlt as string, icon: Coffee },
    { id: "highlands", no: "04", label: t.theHighlands, kicker: t.highlandsKicker, title: t.highlandsTitle, copy: t.highlandsCopy, image: "/Img_2026_12_16_00_38_04.jpeg", alt: t.highlandsAlt as string, icon: Mountain },
    { id: "village", no: "05", label: t.theVillage, kicker: t.villageKicker, title: t.villageTitle, copy: t.villageCopy, video: "/materuni-village-aerial.mp4", poster: "/Img_2026_12_16_00_35_45.jpeg", alt: t.villageAlt as string, icon: HomeIcon },
  ];
  const story = places[active];
  const nav = [
    [t.home, "#home"], [t.waterfall, "#waterfall"], [t.explore, "#map"], [t.stories, "#stories"],
  ];
  const heroLines = language === "sw"
    ? [["Karibu"], ["Materuni."]]
    : [["Feel"], ["Materuni."]];

  const heroWord = (word: string, index: number) => (
    <motion.span
      key={`${language}-${word}`}
      className="hero-word"
      initial={reduceMotion ? false : { y: "115%", opacity: 0, filter: "blur(8px)" }}
      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, delay: 0.24 + index * 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
      {word}
    </motion.span>
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("materuni-language");
    if (saved === "sw" || saved === "en") setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("materuni-language", language);
  }, [language]);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => undefined);
    }
    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    setIsInstalled(standalone);
    const onInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
      setInstallHelpOpen(false);
    };
    window.addEventListener("beforeinstallprompt", onInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const installMateruni = async () => {
    if (!installPrompt) {
      setInstallHelpOpen(true);
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setInstallPrompt(null);
    if (choice.outcome === "accepted") setIsInstalled(true);
    else setInstallHelpOpen(true);
  };

  useEffect(() => {
    if (reduceMotion || heroPaused || heroHovered) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 8200);
    return () => window.clearInterval(timer);
  }, [heroHovered, heroPaused, reduceMotion, heroSlides.length]);

  useEffect(() => {
    let previousY = window.scrollY;
    const updateHeader = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 72);
      if (currentY <= 72 || menuOpen) setHeaderHidden(false);
      else if (currentY > previousY + 5) setHeaderHidden(true);
      else if (currentY < previousY - 5) setHeaderHidden(false);
      previousY = currentY;
    };
    const frame = window.requestAnimationFrame(updateHeader);
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateHeader);
    };
  }, [menuOpen]);

  const setLocale = (next: Language) => {
    setLanguage(next);
    setMenuOpen(false);
  };

  const toggleFilmPlayback = () => {
    const video = filmRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setFilmPlaying(false));
    else video.pause();
  };

  const toggleFilmSound = () => {
    const nextMuted = !filmMuted;
    setFilmMuted(nextMuted);
    if (filmRef.current) filmRef.current.muted = nextMuted;
  };

  return (
    <main className="materuni-site" id="home">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${headerHidden && !menuOpen ? "is-hidden" : ""}`}>
        <a className="brand" href="#home" aria-label="Materuni home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-word">MATERUNI<span className="brand-dot">.</span><small>KILIMANJARO · TANZANIA</small></span>
        </a>
        <nav className="desktop-nav" aria-label={t.navLabel}>
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-tools">
          <div className="language-toggle" role="group" aria-label={t.switchLanguage}>
            {(["sw", "en"] as const).map((locale) => <button key={locale} type="button" aria-pressed={language === locale} onClick={() => setLocale(locale)}>{locale.toUpperCase()}</button>)}
          </div>
          {!isInstalled && <button className="header-install" type="button" onClick={() => void installMateruni()}><Download size={15} />{t.installApp}</button>}
          <a className="header-cta" href="#visit">{t.plan} <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-menu" initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} aria-label={t.navLabel}>
          {nav.map(([label, href], i) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} /></a>)}
          {!isInstalled && <button className="mobile-install" type="button" onClick={() => { setMenuOpen(false); void installMateruni(); }}><Download size={17} />{t.installApp}<ArrowUpRight size={17} /></button>}
          <a className="mobile-plan" href="#visit" onClick={() => setMenuOpen(false)}>{t.plan} <ArrowUpRight size={18} /></a>
        </motion.nav>}
      </AnimatePresence>

      <AnimatePresence>
        {installHelpOpen && <motion.div className="install-dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setInstallHelpOpen(false)}>
          <motion.section className="install-dialog" role="dialog" aria-modal="true" aria-labelledby="install-dialog-title" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
            <span className="install-dialog-mark"><Download size={19} /></span>
            <p className="eyebrow">MATERUNI · KILIMANJARO</p>
            <h2 id="install-dialog-title">{t.installTitle}</h2>
            <p>{t.installHelp}</p>
            <button className="button button-dark" type="button" onClick={() => setInstallHelpOpen(false)}>{t.installClose}</button>
          </motion.section>
        </motion.div>}
      </AnimatePresence>

      <section className="hero" aria-labelledby="hero-title" onPointerEnter={() => setHeroHovered(true)} onPointerLeave={() => setHeroHovered(false)}>
        <div className="hero-image-wrap">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div key={heroIndex} className="hero-image-layer" initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}>
              <Image src={heroSlides[heroIndex].image} alt={heroSlides[heroIndex].alt} fill priority={heroIndex === 0} sizes="100vw" className="hero-image" />
            </motion.div>
          </AnimatePresence>
          <div className="hero-grain" />
        </div>
        <div className="hero-shade" />
        <div className="hero-topline"><span><i /> {t.place}</span><span>03°15&apos; S&nbsp; 37°24&apos; E</span></div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> {t.region}</p>
          <h1 id="hero-title" aria-label={language === "sw" ? "Karibu Materuni." : "Feel Materuni."}>
            {heroLines.map((line, lineIndex) => (
              <span className="hero-title-line" key={`${language}-line-${lineIndex}`}>
                {line.map((word, wordIndex) => heroWord(word, lineIndex * 2 + wordIndex))}
              </span>
            ))}
          </h1>
          <p className="hero-intro">{t.heroIntro}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#waterfall">{t.discover} <ArrowRight size={17} /></a>
            <a className="hero-watch" href="#explore"><span><ArrowDown size={14} /></span><b>{t.viewLandscape}</b></a>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>{t.foot}</span><b>KILI</b><i>3° S · 37° E</i></div>
        <a className="scroll-cue" href="#waterfall"><span>{t.scroll}</span><ArrowDown size={15} /></a>
        <div className={`hero-pagination ${heroPaused ? "is-paused" : ""}`} role="group" aria-label={language === "sw" ? "Chagua picha ya mwanzo" : "Choose a hero image"}>
          {heroSlides.map((slide, index) => <button key={slide.image} type="button" onClick={() => setHeroIndex(index)} className={heroIndex === index ? "is-active" : ""} aria-label={`${twoDigits(index + 1)}. ${slide.label}`} aria-pressed={heroIndex === index}><span>{twoDigits(index + 1)}</span></button>)}
          <button type="button" className="hero-auto-toggle" onClick={() => setHeroPaused((paused) => !paused)} aria-label={heroPaused ? t.playSlides as string : t.pauseSlides as string} title={heroPaused ? t.playSlides as string : t.pauseSlides as string}>{heroPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}</button>
        </div>
        <span className="hero-index">{twoDigits(heroIndex + 1)} / {twoDigits(heroSlides.length)}</span>
        <div className="hero-caption"><span>{heroSlides[heroIndex].label}</span><span>{t.region}</span></div>
      </section>

      <div className="materuni-ribbon" aria-hidden="true">
        <div className="materuni-ribbon-track">
          {[0, 1].map((copy) => <span className="materuni-ribbon-set" key={copy}>
            <b>{t.tickerWater}</b><i>✳</i><b>{t.tickerCoffee}</b><i>✳</i><b>{t.tickerVoices}</b><i>✳</i><b>{t.tickerHighlands}</b><i>✳</i>
          </span>)}
        </div>
      </div>

      <section className="intro-section" id="waterfall">
        <div className="intro-meta"><span className="eyebrow">{t.introTag}</span><span className="section-number">01 — 04</span></div>
        <motion.div className="intro-grid" initial={reduceMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <h2>{t.introTitle}</h2>
          <div className="intro-body"><p className="intro-lede">{t.introLead}</p><p>{t.introBody}</p><a className="text-link" href="#explore">{t.explorePlace} <ArrowUpRight size={16} /></a></div>
        </motion.div>
        <div className="intro-foot"><span>{t.slow}</span><span>{t.homeMade}</span></div>
      </section>

      <section className="story-section" id="explore" aria-label={t.explore as string}>
        <motion.div className="story-head" initial={reduceMotion ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}><div><p className="eyebrow"><span /> {t.feeling}</p><h2>{t.storyTitle}</h2></div><p className="story-note">{t.storyNote}</p></motion.div>
        <motion.div className="story-experience" initial={reduceMotion ? false : { opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.84, ease: [0.22, 1, 0.36, 1] }}>
          <div className="story-image-frame">
            <AnimatePresence mode="wait">
              <motion.div key={`${story.id}-${language}`} className="story-image-layer" initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.015 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                {story.video ? <video src={story.video} poster={story.poster} className="story-image story-video" aria-label={story.alt} autoPlay muted loop playsInline preload="metadata" /> : <Image src={story.image!} alt={story.alt} fill sizes="(max-width: 900px) 100vw, 66vw" className="story-image" />}
              </motion.div>
            </AnimatePresence>
            <div className="story-image-shade" />
            <div className="story-image-top"><span>{story.kicker}</span><span>0{active + 1} / 0{places.length}</span></div>
            <div className="story-image-copy"><p>{story.label}</p><h3>{story.title}</h3></div>
            <span className="image-credit">MATERUNI · KILIMANJARO</span>
          </div>
          <div className="story-rail">
            <p className="eyebrow">{t.choose}</p>
            <div className="story-options" role="tablist" aria-label={t.stories as string}>
              {places.map((item, i) => {
                const Icon = item.icon;
                return <button key={item.id} type="button" role="tab" aria-selected={active === i} className={`story-option ${active === i ? "is-active" : ""}`} onClick={() => setActive(i)}><span className="story-option-no">{item.no}</span><span className="story-option-icon"><Icon size={18} strokeWidth={1.5} /></span><span className="story-option-label"><b>{item.label}</b><small>{item.kicker}</small></span><ArrowUpRight size={17} className="story-option-arrow" /></button>;
              })}
            </div>
            <p className="story-description">{story.copy}</p>
            <a className="text-link" href="#stories">{t.moreStories} <ArrowRight size={16} /></a>
            <div className="story-rail-foot"><span>01 — 0{places.length}</span><span>{t.unfolds}</span></div>
          </div>
        </motion.div>
      </section>

      <section className="map-section" id="map">
        <motion.div className="map-copy" initial={reduceMotion ? false : { opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}><p className="eyebrow"><span /> {t.mapEyebrow}</p><h2>{t.mapTitle}</h2><p>{t.mapBody}</p><a className="button button-dark" href={mapUrl} target="_blank" rel="noreferrer">{t.openMap} <MoveUpRight size={17} /></a><span className="map-coordinates">03°15&apos;01.4&quot; S&nbsp; / &nbsp;37°23&apos;58.9&quot; E</span></motion.div>
        <motion.div className="map-art" aria-label={t.mapAlt as string} initial={reduceMotion ? false : { opacity: 0, scale: 0.975 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <MateruniMap language={language} />
          <a className="map-expand" href={mapUrl} target="_blank" rel="noreferrer" aria-label={`${t.openMap}: Materuni`}><Compass size={19} /></a>
        </motion.div>
      </section>

      <section className="film-section" id="film" aria-labelledby="film-title">
        <video ref={filmRef} src="/materuni-village-aerial.mp4" poster="/Img_2026_12_16_00_35_45.jpeg" aria-label={t.filmAlt as string} muted={filmMuted} preload="metadata" playsInline className="film-video" onClick={toggleFilmPlayback} onPlay={() => setFilmPlaying(true)} onPause={() => setFilmPlaying(false)} />
        <div className="film-overlay" />
        <div className="film-mark"><span>{t.soundWater}</span><h2 id="film-title">{t.filmTitle}</h2><p>{t.filmCopy}</p><span className="film-note">{t.stillHome}</span></div>
        <div className="film-bottom"><span>{t.thisIs}</span><span>03°15&apos; S — 37°24&apos; E</span></div>
        <div className="film-controls" role="group" aria-label={language === "sw" ? "Vidhibiti vya filamu" : "Film controls"}>
          <button type="button" className="film-control film-play" onClick={toggleFilmPlayback} aria-label={filmPlaying ? (language === "sw" ? "Sitisha video" : "Pause video") : (language === "sw" ? "Cheza video" : "Play video")} title={filmPlaying ? (language === "sw" ? "Sitisha" : "Pause") : (language === "sw" ? "Cheza" : "Play")}>
            {filmPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
          </button>
          <button type="button" className="film-control" onClick={toggleFilmSound} aria-label={filmMuted ? (language === "sw" ? "Washa sauti" : "Unmute video") : (language === "sw" ? "Zima sauti" : "Mute video")} title={filmMuted ? (language === "sw" ? "Washa sauti" : "Sound on") : (language === "sw" ? "Zima sauti" : "Sound off")}>
            {filmMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-top"><p className="eyebrow">{t.journey}</p><span className="section-number">{t.planExploreReturn}</span></div>
        <motion.div className="visit-grid" initial={reduceMotion ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}><h2>{t.visitTitle}</h2><div className="visit-details"><p className="visit-lede">{t.visitLead}</p><p>{t.visitBody}</p><a className="button button-light" href={mapUrl} target="_blank" rel="noreferrer">{t.findMateruni} <ArrowUpRight size={17} /></a><div className="visit-facts"><div><MapPin size={17} /><span><small>{t.regionFact}</small>{t.kilimanjaroTanzania}</span></div><div><Globe2 size={17} /><span><small>{t.areaFact}</small>{t.uruMoshi}</span></div></div></div></motion.div>
      </section>

      <section className="stories-section" id="stories"><div><p className="eyebrow"><span /> {t.moreToPlace}</p><h2>{t.becoming}</h2></div><div className="stories-copy"><p>{t.storiesBody}</p><span className="stories-note">{t.storiesValues}</span></div><div className="stories-line"><span>{t.journal}</span><span>{t.moreSoon} <ArrowRight size={15} /></span></div></section>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span /><span /><span /></span><span className="brand-word">MATERUNI<span className="brand-dot">.</span><small>KILIMANJARO · TANZANIA</small></span></a><p>{t.footerLine1}<br />{t.footerLine2}</p><div className="footer-links"><a href="#waterfall">{t.footerWaterfall}</a><a href="#explore">{t.footerExplore}</a><a href="#visit">{t.footerPlan}</a></div><div className="footer-bottom"><span>{t.copyright}</span><span>{t.footerTags}</span></div></footer>
    </main>
  );
}
