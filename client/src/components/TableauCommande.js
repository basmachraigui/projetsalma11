import React from 'react'
import { useDispatch } from 'react-redux';
import Swal from 'sweetalert2';
import "./Tableau.css";
import Editcommande from './Editcommande';
import { deletecommande } from '../JS/commandeSlice';
import Button from "react-bootstrap/esm/Button";

function TableauCommande({el, ping, setping}) {
     const dispatch=useDispatch();
  return (
    <div className="tableau">
      

      <table>
     <thead>
          <tr className="tt">
            <td>Nom</td>
            <td>Prenom</td> 
             <td>Nom produit</td>
            <td>Image produit</td>
             <td>Taille</td>
            <td>Quantité</td>
            <td>Prix</td>
            <td>Total</td>
            <td>Date commande</td>
            <td>Statut</td>
            <td>Adresse</td>
            <td>Tel</td>
            <td>Mode de paiement</td>
             <td>Actions</td>
          </tr>
        </thead>

          <tbody>
            <tr>
              
              <td>{el.nom}</td>
              <td>{el.prenom}</td>
              <td>{el.nomproduit} </td>
              <td>
                <img src={el.imageproduit} alt="produit" />
              </td>
               <td>{el.taille}</td>
              <td>{el.quantite}</td>
              <td>{el.prix}</td>
              <td>{el.total}</td>
              <td>{el.datecommande}</td>
              <td>{el.statut}</td>
              <td>{el.adresseLivraison}</td>
              <td>{el.telephone}</td>
                <td>{el.modePaiement}</td>


<td className="butt">
              <Editcommande el={el} ping={ping} setping={setping} /> 
             <Button variant="primary" onClick={()=>{dispatch(deletecommande(el?._id));setping(!ping);Swal.fire({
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
});}}>Supp</Button> 
              
              
              
              
              
              </td>
            </tr>
          
       </tbody> 
      </table>
    </div>
  );
}


export default TableauCommande
