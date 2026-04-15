
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Route, Routes, Link} from 'react-router-dom'
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproduct from './components/Getproduct';
import Addproduct from './components/Addproduct';
import Makepayment from './components/Makepayment';



function App() {
  return (
    <BrowserRouter>
      <div className="App">
      <header className="App-header">
        <h1>Sokogarden-Buy & Sell Online</h1>
      </header>                          

      <nav className='m-4'>
        <Link to='/' className='btn btn-dark mx-2'>Home</Link>
        <Link to='/Addproduct' className='btn btn-dark mx-2'>Addproduct</Link>
        <Link to='/Signup' className='btn btn-dark mx-2'>Sign Up</Link>
        <Link to='/Signin' className='btn btn-dark mx-2'>Sign In</Link>
      </nav>


      <Routes>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/Signin' element={<Signin/>}/>
        <Route path='/Addproduct' element={<Addproduct/>}/>
        <Route path='/makepayment' element={<Makepayment/>}/>
        {/* This is the home page-the default page */}
        <Route path='/' element={<Getproduct/>}/>
      </Routes>

      



    </div>
    </BrowserRouter>
  );
}

export default App;
