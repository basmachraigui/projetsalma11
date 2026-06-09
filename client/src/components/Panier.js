import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deletecommande } from '../JS/commandeSlice';
import "./Panier.css";
import Swal from 'sweetalert2';

function Panier({ping, setping}) {
    const commandes = useSelector((state) => state.commande.commandelist);
    console.log(commandes)
    const user = useSelector((state) => state.user.user);
    const dispatch = useDispatch();

  return (
    <div className="panier-page">
      <table className="panier-table">
        <tr>
            <td>Image</td>
            <td>Nom</td>
             <td>taille</td>
            <td>qte</td>
            <td>Prix Total</td>
            
            <td></td>
        </tr>

        {commandes?.filter((el)=>el?.nom===user?.name && el?.prenom===user?.lastname).map((el)=>
        <tr>
            <td>
              <img src={el?.imageproduit} className="panier-img" />
            </td>

            <td>{el?.nomproduit}</td>
            <td>{el?.taille}</td>


            <td>{el?.quantite}</td>

            <td className="price">{el?.total}</td>

            <td>
              <button
  className="delete-btn"
  onClick={() => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#8b6b4f",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deletecommande(el?._id));
        setping(!ping);
        Swal.fire({
          title: "Deleted!",
          text: "Your order has been deleted.",
          icon: "success"
        });
      }
    });
  }}
>
  x
</button>
            </td>
        </tr>
        )}

      </table>
    </div>
  )
}

export default Panier