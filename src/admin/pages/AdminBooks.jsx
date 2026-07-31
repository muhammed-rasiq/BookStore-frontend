import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Card, TabItem, Tabs } from "flowbite-react";
import { GetBookAdminAPI ,GetUserAPI} from '../../services/allAPIs';


function AdminBooks() {
  const [adminBook,setAdminBook] = useState([])
  const [adminUser,setAdminUser] = useState([])
  const [token, setToken]=useState('')
  
  const getAllBookAdmin = async(token)=>{
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };
    try {
      const response = await GetBookAdminAPI(reqHeader)
      console.log(response);
        setAdminBook(response.data)
      console.log(setAdminBook);

      
    } catch (error) {
      console.log("error"+error);
      
    }
  }

  const getAllUserAdmin = async(token)=>{
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };
    try {
      const response = await GetUserAPI(reqHeader)
      console.log(response);
        setAdminUser(response.data)
      console.log(setAdminUser);

      
    } catch (error) {
      console.log("error"+error);
      
    }
  }

 
  
  useEffect(()=>{
     
    setToken(sessionStorage.getItem("token"));
     if(token){
      getAllBookAdmin(token),
      getAllUserAdmin(token)
      
     }
    
   
   
  },[token])

  return (
    <div>
      <AdminHeader/>
     <section >
      <div className="flex">
         <div className="w-64 ...">
              <AdminSidebar/>
            </div>

          <section className='text-center p-5'>
        <h3 className='text-3xl fond-bold mb-4'>New Arrivals</h3>


         <Tabs aria-label="Pills" variant="pills" className='flex justify-center'>
      <TabItem active title="Book List">
       <div className='flex gap-6   flex-wrap justify-center mt-10 px-5 '>
          {/* card 1 */}
          {
              adminBook.length>0?
              adminBook.map(item=>(
                <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">

            <a href="#">
              <img className="p-8 rounded-t-lg" src={item.imageUrl} alt="product image" />
            </a>
            <div className="px-5 pb-5">
              <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{item.title}</h5>
              </a>
              <div className="flex items-center mt-2.5 mb-5">
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                  </svg>
                  <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                  </svg>
                  <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                  </svg>
                  <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                  </svg>
                  <svg className="w-4 h-4 text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                  </svg>
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-sm dark:bg-blue-200 dark:text-blue-800 ms-3">5.0</span>
              </div>
             
            </div>
          </div>
              ))
              :"no books found"
            }

          
          </div>
      </TabItem>
      <TabItem title="Users">
        <p className="text-sm text-gray-500 dark:text-gray-400"></p>


        {
          adminUser.length>0?
          adminUser.map(item=>(
             <Card href="#" className="max-w-sm bg-gray-300! mb-3">  {/* w-92 h-32 */}
                    <p className="text-2xl font-bold  text-red-600">
                    
                    </p>
                    <div className='flex justify-between'>
                      <img src={item.profile} alt="" className='rounded-full w-16 h-16' />
                      <div className='mr-15'>
                        <h4>{item.username}</h4>
                        <p>{item.email}</p>
                      </div>
                    </div>
                  </Card>
          )):"no user found"


        }

           
        
        
             
          

       
      </TabItem>
      
    </Tabs>


          
        

      </section>

      </div>
     </section>
    </div>
  )
}

export default AdminBooks