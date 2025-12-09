import "./App.css";
import heroImg from "../photo/Mattress hero.png";
import dreamImg from "../photo/DREAMCLOUD.png";
import nectarImg from "../photo/NECTAR.png";
import saatvaImg from "../photo/SAATVA.png";
import helixImg from "../photo/HELIX.png";
import brooklynImg from "../photo/BROOKLYN.png";

const mattresses = [
  {
    rank: 1,
    name: "DREAMCLOUD",
    tagline: "Hybrid memory with long lasting support",
    badge: "overall",
    rating: 9.9,
    offer: "FLASH Sale | Up To 50% OFF + Gifts!",
    reasons: [
      "Luxury hybrid construction",
      "365-Night Sleep trial & free Shipping",
      "Lifetime warranty",
      "As low as 0% financing with affirm",
    ],
    priceCta: "CHECK PRICE »",
    img: dreamImg,
    logo: null,
  },
  {
    rank: 2,
    name: "NECTAR",
    tagline: "Award-winning comfort",
    badge: "value",
    rating: 9.7,
    offer: "Spring Savings! Up To 50% Off",
    reasons: [
      "Best Value Mattress, SleepFoundation.org 2022",
      "6 layers of comfort (incl. cooling cover)",
      "365-night trial (with free returns)",
      "Forever lifetime warranty",
    ],
    priceCta: "CHECK PRICE",
    img: nectarImg,
  },
  {
    rank: 3,
    name: "SAATVA",
    tagline: "Hybrid luxury mattress with lasting support",
    badge: "luxury",
    rating: 9.5,
    offer: "Limited Sale! Up To $300 Off",
    reasons: [
      "Excels at back, side, and stomach sleeping",
      "5-zone support system",
      "Breathable organic cotton cover",
    ],
    priceCta: "CHECK PRICE",
    img: saatvaImg,
  },
  {
    rank: 4,
    name: "HELIX",
    tagline: "Pressure-relieving feel with cooling technology",
    badge: null,
    rating: 9.5,
    offer: "Presidents Day Sale 20% Off + 2 Free Pillows",
    reasons: [
      "Engineered to support spinal alignment",
      "Premium foam and individually wrapped coils",
      "Trusted by 1M+ sleepers",
    ],
    priceCta: "CHECK PRICE",
    img: helixImg,
  },
  {
    rank: 5,
    name: "BROOKLYN",
    tagline: "Affordable luxury with motion-isolating coils",
    badge: null,
    rating: 9.4,
    offer: "Presidents Day Sale Up To 30% Off",
    reasons: [
      "Hundreds of individually encased coils for superior support",
      "Memory foam top for pressure relief & cooling",
      "Fast, free shipping",
    ],
    priceCta: "CHECK PRICE",
    img: brooklynImg,
  },
];

const stars = [1, 2, 3, 4, 5];

const Ribbon = ({ label }) => (
  <div className="ribbon">
    {label}
  </div>
);

const Score = ({ rating }) => (
  <div className="score-circle">
    <div className="text-sm font-semibold text-gray-900">{rating}</div>
    <div className="text-[11px] text-gray-600 leading-3">Outstanding</div>
    <div className="flex items-center gap-0.5 mt-1">
      {stars.map((s) => (
        <svg key={s} xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.035a1 1 0 0 0-.364 1.118l1.07 3.292c.3.922-.755 1.688-1.54 1.118l-2.802-2.034a1 1 0 0 0-1.175 0l-2.802 2.034c-.785.57-1.84-.196-1.54-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
        </svg>
      ))}
    </div>
  </div>
);

const MattressCard = ({ item }) => (
  <div className="relative bg-white rounded-2xl border border-[#d9b360] shadow-sm overflow-hidden flex flex-col md:flex-row">
    {item.badge === "overall" && <Ribbon label="Best Overall" />}

    <div className="flex items-center justify-center w-16 border-r border-amber-100 bg-white/60">
      <span className="text-3xl font-semibold text-amber-600">{item.rank}</span>
    </div>

    <div className="flex items-center gap-4 px-5 py-4 min-w-[220px] border-r border-amber-100">
      <div className="flex-1 text-center">
        <div className="text-sm font-semibold text-slate-800">{item.name}</div>
        {item.logo && (
          <div className="mt-1 flex justify-center">
            <img src={item.logo} alt={`${item.name} logo`} className="h-6 object-contain" />
          </div>
        )}
        <div className="mt-3">
          <img src={item.img} alt={item.name} className="mx-auto h-24 w-28 object-cover rounded-lg border border-slate-200" />
        </div>
      </div>
    </div>

    <div className="flex-1 px-5 py-4 border-r border-amber-100">
      <div className="flex items-center gap-2 text-[15px] font-bold text-rose-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M5.5 3A1.5 1.5 0 0 0 4 4.5v11A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 14.5 3h-9Zm4.75 3.75a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75Zm-3 2.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Zm0 2.5a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z" />
        </svg>
        <span>{item.offer}</span>
      </div>
      <p className="text-[15px] text-slate-900 leading-5 mt-1">{item.tagline}</p>
      <ul className="mt-3 space-y-2 text-[13px] text-slate-700">
        {item.reasons.map((reason, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.25 7.25a1 1 0 0 1-1.414 0l-3.25-3.25a1 1 0 0 1 1.414-1.414l2.543 2.543 6.543-6.543a1 1 0 0 1 1.414 0Z"
                clipRule="evenodd"
              />
            </svg>
            <span>{reason}</span>
          </li>
        ))}
      </ul>
      <a className="inline-flex items-center text-sm font-semibold text-blue-700 mt-3 hover:underline" href="#">
        Full Review »
      </a>
    </div>

    <div className="flex flex-col items-center justify-center gap-3 px-5 py-4 min-w-[190px]">
      <Score rating={item.rating} />
      <button className="w-full rounded-md bg-[#1d5ba7] px-4 py-2.5 text-white font-semibold shadow-md hover:bg-[#164c8c] transition">
        {item.priceCta}
      </button>
    </div>
  </div>
);

const Header = () => (
  <div className="bg-[#f6f0e8] border-b border-slate-200">
    <div className="w-full h-3 bg-[#2d4b68]" />
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 grid md:grid-cols-[1.2fr,1fr] gap-6 items-center">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 text-sm text-slate-700 font-semibold">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-sky-600" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.707-9.293a1 1 0 0 0-1.414-1.414L9 10.586 7.707 9.293a1 1 0 0 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4Z"
              clipRule="evenodd"
            />
          </svg>
          <span>Updated March 2025</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
          Top <span className="text-amber-500">10</span> Best Mattresses
        </h1>
        <p className="text-slate-700 leading-relaxed max-w-2xl">
          You will spend a third of your life on a mattress. MattressVerdict is here to help you make a better choice about your next mattress. We provide detailed reviews of the best mattresses in 2025.
        </p>
        <p className="text-xs text-slate-500">
          Disclosure: We receive referral fees from the brands listed below. <a className="underline" href="#">More</a>
        </p>
      </div>
      <div className="hidden md:block">
        <img
          src={heroImg}
          alt="Mattress hero"
          className="w-full rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  </div>
);

function App() {
  return (
    <div className="app min-h-screen">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-4">
        {mattresses.map((item) => (
          <MattressCard key={item.rank} item={item} />
        ))}
      </main>
    </div>
  );
}

export default App;

