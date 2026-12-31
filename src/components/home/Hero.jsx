import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useLanguage } from "../../hooks/useLanguage";
import SloganEyebrow from "../common/SloganEyebrow";
import RevealText from "../animations/RevealText";
import { templeData } from "../../data/templeData";
export default function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const r = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const img = templeData.heroImage
    ? `linear-gradient(rgba(60,8,2,.36),rgba(60,8,2,.58)),url(${templeData.heroImage})`
    : undefined;
  return (
    <section className="hero" ref={ref}>
      <motion.div
        className="hero-bg"
        style={{ y: r ? 0 : y, backgroundImage: img }}
        initial={r ? false : { opacity: 0, scale: 1.12 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8 }}
      />
      <div className="hero-frame">
        <SloganEyebrow className="hero-slogan" />
        <RevealText text={t("common.templeName")} className="hero-title" />
        <p className="hero-loc">{t("common.location")}</p>
        <p className="hero-text">{t("home.heroText")}</p>
        <div className="hero-cta">
          <Link className="btn btn-silver" to="/history">
            {t("common.explore")}
          </Link>
          <Link className="btn btn-ghost" to="/festivals">
            {t("common.viewFestivals")}
          </Link>
        </div>
      </div>
      <a className="scroll-cue" href="#intro">
        {/* <span>{t("home.scroll")}</span> */}
        {/* <i aria-hidden="true" /> */}
      </a>
    </section>
  );
}
