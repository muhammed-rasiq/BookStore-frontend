import React from 'react'
import { Link } from 'react-router-dom'

function AdminSidebar() {
  return (
   <>

   <div className='bg-blue-300 h-screen '>
    <img className='ms-10 pt-4' src="https://cdn-icons-png.freepik.com/512/7079/7079591.png" alt=""  width={'100px'} />

    <h1 className='text-gray-800 text-3xl text-center my-9'>Admin</h1>

     <ul className="ml-10 mt-2 space-y-2 text-gray-800">
              <li className="flex items-center gap-3">
               <Link to='/admin-home'>
                  <input type="radio" name="home" id="pari" />
                  <label htmlFor="pari">Home</label>
               </Link>
              </li>
              <li className="flex items-center gap-3">
                <Link to='/admin-books'>
                  <input type="radio" name="all-book" id="razi" />
                  <label htmlFor="razi">All Books</label>
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Link to='/admin-career'>
                  <input type="radio" name="careers" id="junaid" />
                  <label htmlFor="junaid">Careers</label>
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Link to='/admin-settings'>
                  <input type="radio" name="settings" id="junaid" />
                  <label htmlFor="junaid">Settings</label>
                </Link>
              </li>
              </ul>


   </div>
   
   </>
  )
}

export default AdminSidebar