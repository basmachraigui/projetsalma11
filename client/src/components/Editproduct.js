import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useDispatch } from 'react-redux';
import { editproduct } from '../JS/productslice';
import './Editproduct.css';

function Editproduct({ el, ping, setping }) {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [edited, setEdited] = useState({
    imageproduit: el?.imageproduit,
    nomproduit: el?.nomproduit,
    description: el?.description,
    prix: el?.prix,
    taille: el?.taille,
    categorie: el?.categorie,
    quantité: el?.quantité,
  });

  const handleSave = () => {
    dispatch(editproduct({ id: el?._id, edited }));
    setShow(false);
    alert('Votre produit est bien modifié');
    setping(!ping);
  };

  return (
    <>
      <button className="edit5-btn" onClick={() => setShow(true)}>
        Modifier
      </button>

      {show && createPortal(
        <div className="overlay5" onClick={() => setShow(false)}>
          <div className="dialog5" onClick={(e) => e.stopPropagation()}>
            <div className="dialog5-header">
              <h3>Modifier Produit</h3>
              <button className="close5-btn" onClick={() => setShow(false)}>✕</button>
            </div>

            <div className="dialog5-body">
              <label>Image URL</label>
              <input
                type="text"
                value={edited.imageproduit || ''}
                onChange={(e) => setEdited({ ...edited, imageproduit: e.target.value })}
              />

              <label>Nom produit</label>
              <input
                type="text"
                value={edited.nomproduit || ''}
                onChange={(e) => setEdited({ ...edited, nomproduit: e.target.value })}
              />

              <label>Description</label>
              <input
                type="text"
                value={edited.description || ''}
                onChange={(e) => setEdited({ ...edited, description: e.target.value })}
              />

              <label>Prix</label>
              <input
                type="text"
                value={edited.prix || ''}
                onChange={(e) => setEdited({ ...edited, prix: e.target.value })}
              />

              <label>Taille</label>
               <select
                value={edited.taille || ''}
                onChange={(e) => setEdited({ ...edited, taille: e.target.value })}
              >
                <option value="">-- Catégorie --</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
              </select>


              <label>Catégorie</label>
              <select
                value={edited.categorie || ''}
                onChange={(e) => setEdited({ ...edited, categorie: e.target.value })}
              >
                <option value="">-- Catégorie --</option>
                <option value="Robe Soirée">Robe Soirée</option>
                <option value="Robe Traditionnelle">Robe Traditionnelle</option>
                  <option value="Robe de Marriée">Robe de Marriée</option>
                <option value="Abaya">Abaya</option>
              </select>

              <label>Quantité</label>
              <input
                type="text"
                value={edited.quantité || ''}
                onChange={(e) => setEdited({ ...edited, quantité: e.target.value })}
              />
            </div>

            <div className="dialog5-footer">
              <button className="cancel5-btn" onClick={() => setShow(false)}>Annuler</button>
              <button className="save5-btn" onClick={handleSave}>Enregistrer</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

export default Editproduct;