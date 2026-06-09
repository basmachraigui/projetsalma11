import React from "react";
import "./Tableau.css";
import { useDispatch } from "react-redux";
import Editproduct from "./Editproduct";
import Swal from 'sweetalert2';
import { deleteproduct } from "../JS/productslice";
import Button from "react-bootstrap/esm/Button";

function Tableau({ el, ping, setping }) {
  const dispatch = useDispatch();

  return (
    <div className="tableau">
      <table>

        <thead>
          <tr className="tt">
            <th>Image</th>
            <th>Nom</th>
            <th>Description</th>
            <th>Prix</th>
              <th>taille</th>
            <th>Catégorie</th>
            <th>Quantité</th>
            <th>Actions</th>
          </tr>
        </thead>

        
        <tbody>
          <tr>
            <td>
              <img src={el?.imageproduit} alt="produit" />
            </td>
            <td>{el?.nomproduit}</td>
            <td>{el?.description}</td>
            <td>{el?.prix} DT</td>
             <td>{el?.taille}</td>
            <td>{el?.categorie}</td>
            <td>{el?.quantité}</td>
           
            <td className="butt">
              <Editproduct el={el} ping={ping} setping={setping} />
               <Button variant="primary" onClick={()=>{dispatch(deleteproduct(el?._id));setping(!ping);Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });
});}}>Supprimer</Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Tableau;