import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Profil from "./components/Profil";
import Register from "./components/Register";
import { userCurrent } from "./JS/userSlice/userSlice";
import PrivateRoute from "./Routes/PrivateRouter";
import Login from "./components/Login";
import Home from "./components/Home";
import Navbarr from "./components/Navbarr";
import 'bootstrap/dist/css/bootstrap.min.css';
import Nosproduit from './components/Nosproduit';
import Footer from './components/Footer';
import { getproducts } from "./JS/productslice";
import Details from "./components/Details";
import { getcommandes } from "./JS/commandeSlice";
import Panier from "./components/Panier";
import Dashboard from "./components/Dashboard";
import 'bootstrap/dist/css/bootstrap.min.css'; 
function App() {
  const isAuth = localStorage.getItem("token");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(userCurrent());
  });

  
  const [ping, setping] = useState(false);
  useEffect(() => {
    dispatch(getproducts());
    dispatch(getcommandes());
  }, [ping])
  
  return (
    <div className="App">
<Navbarr/>
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
       <Route path="/profil" element={<Profil ping={ping} setping={setping} />} />
 <Route path="/Nosproduit" element={<Nosproduit />} />
        <Route path="/details/:id" element={<Details ping={ping} setping={setping} />} />
             <Route path="/panier" element={<Panier ping={ping} setping={setping} />} />
                   <Route path="/dashboard" element={<Dashboard ping={ping} setping={setping} />} />
      </Routes>
  
      <Footer/>
    </div>
  );
}

export default App;
