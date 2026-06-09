import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import Tableau from "./Tableau";
import TableauUser from "./TableauUser";
import { getusers } from "../JS/userSlice/userSlice";
import TableauCommande from "./TableauCommande";
import Addproduct from "./Addproduct";

function Dashboard({ ping, setping }) {
  const dispatch = useDispatch();

  const [section, setSection] = useState("users");

  const products = useSelector((state) => state.product.productlist);
  const user = useSelector((state) => state.user.userlist);
  const commande = useSelector((state) => state.commande.commandelist);
  const [text, settext] = useState("");

  useEffect(() => {
    dispatch(getusers());
  }, [dispatch]);

  const handleSection = (s) => {
    setSection(s);
    settext("");
  };

  return (
    <div className="dashboard">

      <div className="sidebar2">
        <div className="logo">
          <h2></h2>
        </div>

        <button
          className={section === "users" ? "active" : ""}
          onClick={() => handleSection("users")}
        >
          Utilisateurs
        </button>

        <button
          className={section === "products" ? "active" : ""}
          onClick={() => handleSection("products")}
        >
          Produits
        </button>

        <button
          className={section === "commandes" ? "active" : ""}
          onClick={() => handleSection("commandes")}
        >
          Commandes
        </button>
      </div>

      <div className="content">

        {section === "users" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <h1>Utilisateurs</h1>
              <input
                key="users"
                className="search-input"
                type="text"
                placeholder="Search users..."
                value={text}
                onChange={(e) => settext(e.target.value)}
              />
            </div>
            {user?.filter((el) => el?.name.toLowerCase().includes(text.toLowerCase())).map((el) => (
              <TableauUser key={el._id} el={el} ping={ping} setping={setping} />
            ))}
          </div>
        )}

        {section === "products" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <h1>Produits</h1>
              <Addproduct ping={ping} setping={setping} />
              <input
                key="products"
                className="search-input"
                type="text"
                placeholder="Search product..."
                value={text}
                onChange={(e) => settext(e.target.value)}
              />
            </div>
            {products?.filter((el) => el?.categorie.toLowerCase().includes(text.toLowerCase())).map((el) => (
              <Tableau key={el._id} el={el} ping={ping} setping={setping} />
            ))}
          </div>
        )}

        {section === "commandes" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <h1>Commandes</h1>
              <input
                key="commandes"
                className="search-input"
                type="text"
                placeholder="Search commande..."
                value={text}
                onChange={(e) => settext(e.target.value)}
              />
            </div>
            {commande?.filter((el) => el?.nom.toLowerCase().includes(text.toLowerCase())).map((el) => (
              <TableauCommande key={el._id} el={el} ping={ping} setping={setping} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;