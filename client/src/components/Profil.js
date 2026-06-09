import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { edituser, logout } from "../JS/userSlice/userSlice";
import "./Profile.css";
function Profil({ping, setping}) {
  const user = useSelector((state) => state.user.user);
  console.log(user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

   const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [edited, setedited] = useState({
    name:user?.name,
     lastname:user?.lastname,
    email:user?.email,
    password:user?.password
  })
  return (
    <div>
    

  <div className="profile-page">
      <div className="profile-container">
        
        
        <div className="profile-left">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="profile"
            className="profile-img"
          />
          <h3>{user?.name} {user?.lastname}</h3>
          <button className="edit1-btn"  onClick={() => {
          dispatch(logout());
          navigate("/login");
        }}>Se déconnecter</button>
        </div>

        
        <div className="profile-right">
          <h2>Profile</h2>

          <form className="profile-form" onSubmit={(e) => e.preventDefault()} >
            <div className="input-group">
              <label>Name</label>
              <input type="text" placeholder={user?.name} onChange={(e)=>setedited
            ({...edited,name:e.target.value})}/>
            </div>

            <div className="input-group">
              <label>Lastname</label>
              <input type="text" placeholder={user?.lastname} onChange={(e)=>setedited
            ({...edited,lastname:e.target.value})}/>
            </div>

            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder={user?.email} onChange={(e)=>setedited
            ({...edited,email:e.target.value})}/>
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder={user?.password} onChange={(e)=>setedited
            ({...edited,password:e.target.value})}/>
            </div>

            <button className="save-btn" onClick={()=>{dispatch(edituser({id:user?._id, edited}));handleClose(); alert("votre profil est bien modifié");setping(!ping)}}>Modifier</button>
          </form>
        </div>

      </div>
    </div>






     
    </div>
  );
}

export default Profil;

//  <button  onClick={() => {
//             setTimeout(() => {localStorage.removeItem("token");

//               navigate("/logi");
//             }, 1000);}} >logout</button>
