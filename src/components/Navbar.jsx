import { NavLink } from "react-router-dom";

// basit bir navbar, aktif sayfa alt cizgi ile belli olsun istedim
function Navbar() {
  // NavLink'in verdigi isActive'e gore class degistiriyoruz
  const linkStili = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-amber-800 text-white"
        : "text-stone-600 hover:bg-amber-100"
    }`;

  return (
    <nav className="bg-white/70 backdrop-blur border-b border-amber-100 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">☕</span>
          <span className="font-baslik text-xl text-stone-800">BrewLog</span>
        </div>
        <div className="flex gap-2">
          <NavLink to="/" end className={linkStili}>
            Defterim
          </NavLink>
          <NavLink to="/yeni-kayit" className={linkStili}>
            Yeni Kayıt
          </NavLink>
          <NavLink to="/istatistik" className={linkStili}>
            İstatistikler
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
