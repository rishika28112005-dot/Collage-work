// export default function App(){
//   return(
//     <h1>Lorem ipsum dolor sit amet.</h1>
//   )
// }

// export default App

import React from 'react'
import Header from './Components/Header'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Products from './pages/Products'
import Contact from './pages/Contact'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Header/>
         <Routes>
            <Route path='/'  element={<Dashboard/>}/>
             <Route path='/about'  element={<About/>}/>
             <Route path='/product' element={<Products/>}/>
              <Route path='/contact' element={<Contact/>}/>
         </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App