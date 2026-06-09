import React, { useState } from "react";
import "./Nosproduit.css";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

function Nosproduit({ping, setping }) {
  const products = useSelector((state) => state.product.productlist);

  const [categorie, setcategorie] = useState("all");

  return (
    <div className="products-page">

      <div className="sidebar">
        <h2>CATÉGORIES</h2>

        <ul>
          <li
            className={categorie == "all" ? "active" : ""}
            onClick={() => setcategorie("all")}
          >
            Tous
          </li>

          <li
            className={categorie == "Robe Soirée" ? "active" : ""}
            onClick={() => setcategorie("Robe Soirée")}
          >
            Robe Soirée
          </li>

          <li
            className={categorie == "Robe Traditionnelle" ? "active" : ""}
            onClick={() => setcategorie("Robe Traditionnelle")}
          >
            Robe Traditionnelle
          </li>

            <li
            className={categorie == "Robe de Marriée" ? "active" : ""}
            onClick={() => setcategorie("Robe de Marriée")}
          >
            Robe de Marriée
          </li>


          <li
            className={categorie == "Abaya" ? "active" : ""}
            onClick={() => setcategorie("Abaya")}
          >
            Abaya
          </li>

         
        </ul>
      </div>

      <div className="products-list">
        {(categorie == "all"
          ? products
          : products?.filter((el) => el.categorie == categorie)
        )?.map((el) => (
          <ProductCard el={el} ping={ping} setping={setping} />
        ))}
      </div>

    </div>
  );
}

export default Nosproduit;