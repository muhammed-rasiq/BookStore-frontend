import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './users/pages/Home'
import Auth from './pages/Auth'
import AllBooks from './users/pages/AllBooks'
import ViewBokk from './users/pages/ViewBokk'
import Careers from './users/pages/Careers'
import Contact from './users/pages/Contact'
import Profile from './users/pages/Profile'
import PageNoteFound from './pages/PageNoteFound'
import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Paymentsuccess from './users/pages/Paymentsuccess'
import Paymenterror from './users/pages/Paymenterror'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
function App() {
  const [isloading,setIsloading]=useState(false)

  useEffect(()=>{
    setTimeout(()=>{
      setIsloading(true)
    },2000)
  },[])
  return (
    <>

    <Routes>

      <Route path='' element={isloading?<Home/>:<Preloader/>}/>
      <Route path='login' element={<Auth/>}/>
      <Route path='register' element={<Auth register/>}/>
      <Route path='allbooks' element={<AllBooks/>}/>
      <Route path='viewbook/:id' element={<ViewBokk/>}/>
      <Route path='careers' element={<Careers/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path='profile' element={<Profile/>}/>
      <Route path='/payment-success' element={<Paymentsuccess/>} />
      <Route path='/payment-error' element={<Paymenterror/>} />
      {/* admin Route */}
      <Route path='/admin-home' element={<AdminHome/>} />
      <Route path='/admin-books' element={<AdminBooks />} />
      <Route path='/admin-career' element={<AdminCareers />} />
      <Route path='/admin-settings' element={<AdminSettings />} />

      <Route path='*' element={<PageNoteFound/>}/>



    </Routes>

    </>
  )
}

export default App
