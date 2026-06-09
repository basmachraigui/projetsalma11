import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useDispatch } from 'react-redux';
import { editcommande } from '../JS/commandeSlice';
import './Editproduct.css';

function Editcommande({ el, ping, setping }) {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [edited, setEdited] = useState({
    statut: el?.statut,
  });

  const handleSave = () => {
    dispatch(editcommande({ id: el?._id, edited }));
    setShow(false);
    alert('Votre commande est bien modifié');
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
              <h3>Modifier commande</h3>
              <button className="close5-btn" onClick={() => setShow(false)}>✕</button>
            </div>

            <div className="dialog5-body">
              <label>Statut</label>
              <select
                value={edited.statut || ''}
                onChange={(e) => setEdited({ ...edited, statut: e.target.value })}
              >
                <option value="">-- statut --</option>
                <option value="En attente">En attente</option>
                <option value="Livré">Livré</option>
                <option value="confirmé">Confirmé</option>
              </select>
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

export default Editcommande;