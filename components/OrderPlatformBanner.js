import Image from "next/image";
import { ScrollReveal } from "@/components/Motion";
import styles from "./OrderPlatformBanner.module.css";

const platforms = [
  {
    name: "Zomato",
    logo: "/brand-logos/zomato-logo.svg",
    className: styles.zomato,
  },
  {
    name: "Swiggy",
    logo: "/brand-logos/swiggy-logo.webp",
    className: styles.swiggy,
  },
];

function DeliveryIllustration() {
  return (
    <svg
      className={styles.scooterArt}
      viewBox="0 0 620 430"
      role="img"
      aria-labelledby="delivery-illustration-title delivery-illustration-description"
    >
      <title id="delivery-illustration-title">Cashion Cloud Kitchen delivery scooter</title>
      <desc id="delivery-illustration-description">
        A cheerful helmeted courier rides a scooter with a Cashion Cloud Kitchen delivery bag.
      </desc>
      <defs>
        <linearGradient id="scooter-body" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#D6A83D" />
          <stop offset="1" stopColor="#b98220" />
        </linearGradient>
        <linearGradient id="helmet-shine" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#49433A" />
          <stop offset="1" stopColor="#252525" />
        </linearGradient>
      </defs>

      <g aria-hidden="true">
        <path className={styles.motionLine} d="M40 195h75M18 224h54M63 253h47" />
        <path className={styles.motionLine} d="M470 116h70M500 145h48" />
        <path d="M76 361h472" stroke="#D6A83D" strokeOpacity=".22" strokeWidth="2" />
        <ellipse cx="314" cy="358" fill="#111" fillOpacity=".42" rx="211" ry="24" />

        <g className={styles.wheel}>
          <circle cx="185" cy="329" r="52" fill="#252525" stroke="#D6A83D" strokeWidth="8" />
          <circle cx="185" cy="329" r="34" fill="#49433A" stroke="#fff" strokeOpacity=".45" strokeWidth="3" />
          <g className={styles.spokes} stroke="#D6A83D" strokeWidth="4">
            <path d="M185 297v64M153 329h64M162 306l46 46M208 306l-46 46" />
          </g>
          <circle cx="185" cy="329" r="8" fill="#fff" />
        </g>
        <g className={styles.wheel}>
          <circle cx="440" cy="329" r="52" fill="#252525" stroke="#D6A83D" strokeWidth="8" />
          <circle cx="440" cy="329" r="34" fill="#49433A" stroke="#fff" strokeOpacity=".45" strokeWidth="3" />
          <g className={styles.spokes} stroke="#D6A83D" strokeWidth="4">
            <path d="M440 297v64M408 329h64M417 306l46 46M463 306l-46 46" />
          </g>
          <circle cx="440" cy="329" r="8" fill="#fff" />
        </g>

        <path d="M184 294h141l67 20 48 15" fill="none" stroke="#D6A83D" strokeLinecap="round" strokeWidth="12" />
        <path d="m385 310 33-95 34 8 12 103" fill="none" stroke="#49433A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" />
        <path d="M410 219h40l8 13h-50z" fill="#fff" />
        <path d="M391 216h69" stroke="#252525" strokeLinecap="round" strokeWidth="8" />
        <path d="M404 199h54m-8 0 21-14m-21 14 18 2" fill="none" stroke="#D6A83D" strokeLinecap="round" strokeWidth="7" />
        <path d="M226 256h85c9 0 17 7 17 16v9h-93c-12 0-22-9-22-20 0-3 5-5 13-5z" fill="#252525" stroke="#D6A83D" strokeWidth="5" />
        <path d="M316 284h74l15 18H318z" fill="url(#scooter-body)" />
        <path d="M319 302h72" stroke="#fff" strokeLinecap="round" strokeOpacity=".8" strokeWidth="5" />
        <path d="M182 285c8-16 25-26 44-27l28 2-17 26h-55z" fill="#49433A" stroke="#D6A83D" strokeWidth="5" />
        <path d="M450 234c17 3 26 15 27 33l2 15h-31l-11-25z" fill="#D6A83D" />
        <path d="M448 239c10 2 15 8 16 17" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="4" />

        <path d="M186 211h116v78H186z" fill="#252525" stroke="#D6A83D" strokeLinejoin="round" strokeWidth="7" />
        <path d="M198 221h92v56h-92z" fill="#49433A" />
        <path d="M204 224h80v8h-80z" fill="#D6A83D" />
        <text x="244" y="249" fill="#fff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">CASHION</text>
        <text x="244" y="264" fill="#D6A83D" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700" letterSpacing="1" textAnchor="middle">CLOUD KITCHEN</text>

        <g className={styles.rider}>
          <path d="M283 232c2-29 17-49 45-60l30 8 20 39-18 50-52 2-29-17z" fill="#49433A" stroke="#D6A83D" strokeLinejoin="round" strokeWidth="6" />
          <path d="m305 251-17 35 41 17 26-40-10-19z" fill="#252525" stroke="#D6A83D" strokeLinejoin="round" strokeWidth="6" />
          <path d="m322 286 36 11 29-19 14 13-28 31-54-9-20-18z" fill="#252525" stroke="#D6A83D" strokeLinejoin="round" strokeWidth="6" />
          <path d="m331 195 58 13 24-19" fill="none" stroke="#D6A83D" strokeLinecap="round" strokeWidth="17" />
          <path d="m409 189 24 5" fill="none" stroke="#c98e52" strokeLinecap="round" strokeWidth="14" />
          <path d="m300 199-24 17" fill="none" stroke="#D6A83D" strokeLinecap="round" strokeWidth="17" />
          <path d="m276 216-13 3" fill="none" stroke="#c98e52" strokeLinecap="round" strokeWidth="14" />
          <path d="M320 163c-1-26 17-47 41-47 23 0 40 18 40 41v27l-44 13-36-14z" fill="#c98e52" />
          <path d="M310 153c2-36 24-58 58-58 27 0 48 16 53 42-19-4-31-12-39-22-15 17-39 29-72 38z" fill="url(#helmet-shine)" stroke="#D6A83D" strokeLinejoin="round" strokeWidth="6" />
          <path d="M350 152c12 7 26 8 41 4" fill="none" stroke="#252525" strokeLinecap="round" strokeWidth="5" />
          <circle cx="348" cy="160" r="3.5" fill="#252525" />
          <circle cx="378" cy="158" r="3.5" fill="#252525" />
          <path d="M352 176c7 7 16 7 23 0" fill="none" stroke="#252525" strokeLinecap="round" strokeWidth="3" />
          <path d="M367 97c-2-9-7-15-16-20" fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity=".45" strokeWidth="5" />
        </g>

        <path d="m461 186 5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z" fill="#D6A83D" />
      </g>
    </svg>
  );
}

export default function OrderPlatformBanner() {
  return (
    <ScrollReveal className={styles.banner}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>ORDER YOUR FAVOURITES</span>
        <h2>Craving something delicious?</h2>
        <h3>Order through your favourite apps.</h3>
        <p>Enjoy our food with the convenience of online ordering through Zomato and Swiggy.</p>

        <div className={styles.platforms}>
          {platforms.map((platform) => (
            <div className={styles.platform} key={platform.name}>
              <button
                type="button"
                className={`${styles.platformButton} ${platform.className}`}
                disabled
                title="Link to be configured"
                aria-describedby={`${platform.name.toLowerCase()}-link-status`}
              >
                <span className={styles.logoFrame}>
                  <Image src={platform.logo} alt="" aria-hidden="true" width={132} height={34} className={styles.logo} />
                </span>
                <span className={styles.buttonText}>Order on {platform.name}</span>
                <span className={styles.buttonArrow} aria-hidden="true">→</span>
              </button>
              <span className={styles.linkStatus} id={`${platform.name.toLowerCase()}-link-status`}>
                Link to be configured
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.illustrationStage}>
        <DeliveryIllustration />
      </div>
    </ScrollReveal>
  );
}
