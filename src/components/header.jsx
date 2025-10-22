import {Link, } from "react-router-dom";

function Header() {
    
    return (
        <div>
        <h1>mon entete</h1>
        <nav className="flex items-center justify-between gap-3" >

            <Link to="/accueil">Accueil</Link>
            <Link to="/services">Service</Link>
            <Link to="/contact">Contact</Link>
                
        </nav>
 
 
         </div>
       
    );

}
export default Header;





