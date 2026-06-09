import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addcommande } from "../JS/commandeSlice";
import "./Details.css";

function Details({ ping, setping }) {
  const user = useSelector((state) => state.user.user);
  const products = useSelector((state) => state.product.productlist);

  const [qte, setqte] = useState(1);
  const [telephone, settelephone] = useState("");
  const [adresse, setadresse] = useState("");
  const [taille, settaille] = useState("S");

  const params = useParams();
  const dispatch = useDispatch();

  const product = products?.find((el) => el?._id === params.id);

  const handleCommande = () => {
    const newcommande = {
      nom: user?.name,
      prenom: user?.lastname,
      nomproduit: product?.nomproduit,
      imageproduit: product?.imageproduit,
      quantite: qte,
      prix: product?.prix,
      taille: taille,
      total: product?.prix * qte,
      datecommande: new Date(),
      adresseLivraison: adresse,
      telephone: telephone,
    };

    dispatch(addcommande(newcommande));
    setping(!ping);
    alert("Votre commande est enregistrée !");
  };

  return (
    <div className="details">
      <div className="left1">
        <img src={product?.imageproduit} alt="product" />
      </div>

      <div className="right1">
        <h1>{product?.nomproduit}</h1>

        <p>{product?.description}</p>

        <h3>Choisir Taille</h3>

        <select
          value={taille}
          onChange={(e) => settaille(e.target.value)}
          className="taille-select"
        >
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
        </select>

        <div className="quantity-row">
          <button onClick={() => setqte(qte + 1)}>+</button>

          <input type="text" value={qte} readOnly />

          <button onClick={() => setqte(qte > 1 ? qte - 1 : 1)}>
            -
          </button>
        </div>

        <h5>Prix Total: {product?.prix * qte} TND</h5>

        <h3>Entrer Votre Numéro Téléphone</h3>

        <input
          type="text"
          value={telephone}
          onChange={(e) => settelephone(e.target.value)}
        />

        <h3>Entrer Votre Addresse</h3>

        <input
          type="text"
          value={adresse}
          onChange={(e) => setadresse(e.target.value)}
        />

        <button onClick={handleCommande}>
          Commander
        </button>
      </div>
    </div>
  );
}

export default Details;