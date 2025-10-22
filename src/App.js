import logo from './logo.svg';
import './App.css';
import Accueil from './pages/accueil';
import Services from './pages/services';
import Contact from './pages/contact';
import {Routes,Route} from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Welcome from './components/welcome';
import Users from './components/users';
import { useState } from 'react';
import Button from './components/button';


function App() {
      const [count, setCount] = useState(0);

  return (
    <div className="  bg-cyan-200  rounded-full  p-5 m-5 ">
      <Header/>
      <main>   
      <Routes>
        <Route path='/accueil' element={<Accueil/>}/>
        <Route path='/sercices' element={<Services/>}/>
        <Route path='/contact' element={<Contact/>}/>
         

      </Routes>
      
        </main>
<Footer/>
      <Welcome name="Elhadji"/>
       <Welcome name="fanta"/>
  <Users name=" Mariama ramadane" age={2}/>
  <div className='flex justify-center gap-5'>
      <h1>Ma constante : {count}</h1>
  <button onClick={() =>  setCount(count +1)} className='flex  hover:bg-amber-200  rounded-full font-semibold border border-black' >Incementer</button>  
    <button onClick={() =>  setCount(count -1)} className='hover:bg-teal-400 rounded-full font-semibold border border-black '> decrementer</button> 
</div>
           <div>  
            <Button label=" clique ici"/>
           </div>
     </div>
     
  );
}

export default App;
