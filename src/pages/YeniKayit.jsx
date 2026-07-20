import { useNavigate } from "react-router-dom";
import KahveEkleFormu from "../components/KahveEkleFormu";

function YeniKayit({ onEkle }) {
  const navigate = useNavigate();

  function kaydiEkleVeYonlendir(yeniKayit) {
    onEkle(yeniKayit);
    // ekledikten sonra direkt anasayfaya atiyorum, kullanici eklediğini hemen gorsun diye
    navigate("/");
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <KahveEkleFormu onEkle={kaydiEkleVeYonlendir} />
    </div>
  );
}

export default YeniKayit;
