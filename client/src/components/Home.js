import React, { useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const creators = [
  {
    id: 1,
    name: "Salma Hfaied",
    role: "Designer de mode",
    bio: "Créateur de styles modernes pour une identité unique et audacieuse.",
    avatar: "https://i.pravatar.cc/120?img=47",
    images: [
      "https://fatmabouchiba.com/wp-content/uploads/2025/06/Chams2.jpg",
   
      "https://fatmabouchiba.com/wp-content/uploads/2022/11/Eventaille3-1-768x1152.jpg",
      "https://fatmabouchiba.com/wp-content/uploads/2026/01/APHRODITE-1-768x1052.jpg",
      "https://fatmabouchiba.com/wp-content/uploads/2022/11/Eventaille1-1-2048x1365.jpg",
      "https://fatmabouchiba.com/wp-content/uploads/2026/02/Untitled-Project-2026-01-30T122428.673.jpg",
      
    ],
  },
 
  {
    id: 3,
    name: "Mohamed Ali Chaabane",
    role: "Modéliste",
    bio: "Des créations originales alliant modernité, style et personnalité.",
    avatar: "https://i.pravatar.cc/120?img=56",
    images: [
      "https://www.pronovias.com/media/catalog/product/g/r/gracilla_b.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=747&width=560&canvas=560:747",
      "https://www.pronovias.com/media/catalog/product/g/e/gelsa_d.jpg",
      "https://www.pronovias.com/media/catalog/product/l/a/lapista_b.jpg",
      "https://www.pronovias.com/media/catalog/product/m/a/maola_b.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:",
      "https://www.pronovias.com/media/catalog/product/l/a/lapista_c.jpg",
      
    ],
  },
];

function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + creators.length) % creators.length);
  const next = () => setCurrent((c) => (c + 1) % creators.length);

  const creator = creators[current];

  return (
    <div>

      {/* BANNER */}
      <section className="banner">
        <h2 className="banner-title">
          Livraison <em>gratuite</em> pour toute commande supérieure à 300 DT
        </h2>
        <a
          href="#"
          className="btn-light"
          onClick={() => navigate("/Nosproduit")}
          style={{ cursor: "pointer" }}
        >
          Commander maintenant
        </a>
      </section>

    
      <section className="cc-section">
        <div className="cc-header">
          <h2 className="cc-title">LE COIN DE CRÉATEUR</h2>
          <p className="cc-subtitle">Des créations authentiques, des artisans passionnés.</p>
        </div>

        <div className="cc-body" key={creator.id}>

        
          <div className="cc-profile">
            <div className="cc-avatar-wrap">
              <img src={creator.avatar} alt={creator.name} className="cc-avatar" />
            </div>
            <h3 className="cc-name">{creator.name}</h3>
            <p className="cc-role">{creator.role}</p>
            <p className="cc-bio">{creator.bio}</p>
            <button className="cc-btn"  onClick={() => navigate("/Nosproduit")}
          style={{ cursor: "pointer" }}>VOIR NOS PRODUITS</button>
            <div className="cc-nav">
              <button className="cc-arrow" onClick={prev}>‹</button>
              <button className="cc-arrow" onClick={next}>›</button>
            </div>
          </div>

          {/* Photo Grid */}
          <div className="cc-grid">
            {creator.images.map((src, i) => (
              <div className={`cc-img-wrap cc-img-${i}`} key={i}>
                <img src={src} alt={`création ${i + 1}`} />
              </div>
            ))}
          </div>

        </div>
      </section>

<div className="hero-section77">
<img 
  src="https://fatmabouchiba.com/wp-content/uploads/2024/07/Photos-du-Bolg-30.png"
  alt="Fatma Bouchiba"
/>

</div>

      {/* SERVICES */}
      <section id="services">
        <div className="section-header">
          <p className="section-tag">Ce que nous offrons</p>
          <h2 className="section-title">Nos Services</h2>
          <div className="section-line"></div>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🚚</div>
            <h3 className="service-title">Livraison Rapide</h3>
            <p className="service-desc">Livraison gratuite dès 300 DT. Expédition sous 24h partout en Tunisie.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔄</div>
            <h3 className="service-title">Retours Faciles</h3>
            <p className="service-desc">Retour gratuit sous 14 jours. Satisfait ou remboursé, sans conditions.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💎</div>
            <h3 className="service-title">Qualité Garantie</h3>
            <p className="service-desc">Chaque produit est sélectionné avec soin pour garantir excellence et durabilité.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🎁</div>
            <h3 className="service-title">Emballage Cadeau</h3>
            <p className="service-desc">Packaging premium offert pour chaque commande. Parfait pour offrir.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;