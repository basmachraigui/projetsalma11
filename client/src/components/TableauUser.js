
import React from "react";
import "./Tableau.css";
import { useDispatch } from "react-redux";
import Edituser from "./Edituser";

function TableauUser({el, ping, setping}) {
     const dispatch=useDispatch();
  return (
    <div className="tableau">
      

   <div className="tableau">
      <table>

        <thead>
    
          <tr className="tt">
            <td>Nom</td>
            <td>Prénom</td>
            <td>Email</td>
            <td>Catégorie</td>
              <th>Actions</th>
              
          </tr>
        </thead>
        

         <tbody>
            <tr>
              
              <td>{el.name}</td>
              <td>{el.lastname}</td>
              <td>{el.email} </td>
              <td>{el.category}</td>
                   <td className="butt">
              <Edituser el={el} ping={ping} setping={setping} />
              </td>
            </tr>
       </tbody>   
        
      </table>
     </div> 
    </div>
  );
}

export default TableauUser
