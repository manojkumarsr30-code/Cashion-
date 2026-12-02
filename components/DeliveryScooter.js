export default function DeliveryScooter() {
  return (
    <div className="header-delivery-track" aria-hidden="true">
      <div className="header-delivery-rider">
        <svg className="delivery-scooter-art" viewBox="0 0 190 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="scooter-body" x1="75" y1="46" x2="146" y2="73" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F4F0E8" />
              <stop offset="1" stopColor="#B9C1C3" />
            </linearGradient>
            <linearGradient id="delivery-box" x1="31" y1="22" x2="68" y2="53" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F5F0E5" />
              <stop offset="1" stopColor="#D6C8AE" />
            </linearGradient>
            <linearGradient id="rider-jacket" x1="79" y1="27" x2="110" y2="57" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D6A83D" />
              <stop offset="1" stopColor="#986E22" />
            </linearGradient>
          </defs>
          <ellipse cx="96" cy="88" rx="72" ry="4" fill="#080909" fillOpacity=".35" />
          <g className="delivery-wheel delivery-wheel--rear">
            <circle cx="49" cy="72" r="17" fill="#17191B" stroke="#788084" strokeWidth="2" />
            <circle cx="49" cy="72" r="10.5" fill="#AEB5B7" stroke="#E4E6E4" strokeWidth="1.5" />
            <path d="M49 63v18M40 72h18M42.6 65.6l12.8 12.8m0-12.8L42.6 78.4" stroke="#61696D" strokeWidth="1.4" />
            <circle cx="49" cy="72" r="3" fill="#363B3D" />
          </g>
          <g className="delivery-wheel delivery-wheel--front">
            <circle cx="145" cy="72" r="17" fill="#17191B" stroke="#788084" strokeWidth="2" />
            <circle cx="145" cy="72" r="10.5" fill="#AEB5B7" stroke="#E4E6E4" strokeWidth="1.5" />
            <path d="M145 63v18m-9-9h18m-15.4-6.4 12.8 12.8m0-12.8-12.8 12.8" stroke="#61696D" strokeWidth="1.4" />
            <circle cx="145" cy="72" r="3" fill="#363B3D" />
          </g>
          <path d="M56 67 72 51l20 2 15 14 23 1 7 4H94l-9-10-15 10H57" fill="url(#scooter-body)" stroke="#737B7E" strokeWidth="2" strokeLinejoin="round" />
          <path d="m130 68 10-20 8 2-2 23m-58-19 6-7h20l8 6" stroke="#AAB1B2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M139 47h13m-4-4 5 4-5 4" stroke="#D8DEDD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 53h18l8 3H78" fill="#34383A" />
          <path d="m104 69 7 3h12" stroke="#E6E7E4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M35 21h31a3 3 0 0 1 3 3v28H32V24a3 3 0 0 1 3-3Z" fill="url(#delivery-box)" stroke="#8C795B" strokeWidth="1.6" />
          <path d="M32 29h37" stroke="#B29A70" strokeWidth="1.5" />
          <path d="M35 25h31" stroke="#FFFDF8" strokeOpacity=".8" strokeWidth="1.5" />
          <rect x="36" y="33" width="29" height="12" rx="2" fill="#34302A" />
          <text x="50.5" y="38.2" fill="#F1C765" fontFamily="Arial, sans-serif" fontSize="4.3" fontWeight="700" letterSpacing=".35" textAnchor="middle">MANOJ</text>
          <text x="50.5" y="43.2" fill="#FFFDF8" fontFamily="Arial, sans-serif" fontSize="3.6" fontWeight="700" letterSpacing=".3" textAnchor="middle">KITCHEN</text>
          <g className="delivery-rider-bob">
            <path d="M73 49 83 32l15-4 10 8-7 18-14 3Z" fill="url(#rider-jacket)" stroke="#634A22" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="m91 34 8-2 13 13 13 2-1 4-17-2-12-10" fill="#C5A675" stroke="#705B3B" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="m81 51 9 2 8 11 12 3-2 4-16-2-11-11" fill="#282C2E" stroke="#17191B" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="m91 65 9 3 8 1 1 4H92l-8-7" fill="#D9D5CA" stroke="#7D817F" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M88 31c-1-8 3-15 10-16 7-1 12 4 12 11l-5 7-13 2Z" fill="#C99669" stroke="#795A41" strokeWidth="1.5" />
            <path d="M84 23c1-10 8-15 17-13 7 1 11 7 10 14l-5-3-7-5-8 6-7 1Z" fill="#25292B" stroke="#111416" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M105 22h7c2 0 3 1 3 2s-1 3-3 3h-7" fill="#273237" stroke="#111416" strokeWidth="1.4" />
            <path d="M112 24h2" stroke="#D6A83D" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
