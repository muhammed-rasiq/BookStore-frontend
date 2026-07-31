import React, { useEffect, useState } from 'react'
import AdminSideBar from '../components/AdminSidebar'
import AdminHeader from '../components/AdminHeader'
import { HiPencil } from "react-icons/hi";
import { UpdateAdminAPI } from '../../services/allAPIs';

function AdminSettings() {
  const [preview,setPreview]=useState('');
  const [token,setToken]=useState('')
   const [adminDetails,setAdminDetails]=useState({
      username:"",
      password:"",
      cpassword:'',
      profile:"",
      
    })

    const uploadfile = async(e)=>{
      setAdminDetails({...adminDetails,profile:e.target.files[0]})
       console.log(adminDetails.profile);
       const url = URL.createObjectURL(e.target.files[0])
       console.log(url);
       setPreview(url)
       setAdminDetails({...adminDetails,profile:url})
       
      
    }

    const handleUpdate = async()=>{
      console.log(adminDetails);

      const updatedToken = token.replace(/"/g,"");
  const reqHeader = {
    Authorization: `Bearer ${updatedToken}`
  };

  const reqBody = new FormData();
  for (let key in adminDetails) {
    reqBody.append(key, adminDetails[key]);
  }

  try {
    const response = await UpdateAdminAPI(reqBody, reqHeader);
    console.log(response);
    if (response.status == 200) {
      alert(response.data.message);
    } else {
      alert(response.message);
    }
  } catch (err) {
    console.log(err);
  }
      
    }


     useEffect(()=>{
        setToken(sessionStorage.getItem("token"))
      },[token])

    

  return (
    <>
      <AdminHeader />
      <section className='flex'>
        <div className="w-64">
          <AdminSideBar />
        </div>
        <div className="w-11/12 md:w-4/5 mx-auto py-10">
     
      <h1 className="text-center text-3xl font-bold text-gray-800 mb-8">
        Settings
      </h1>

     
      <div className="grid md:grid-cols-2 gap-10">
      
        <div className="text-justify text-gray-700 leading-relaxed p-8">
          <p className="mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis id maxime quia
            asperiores in cupiditate voluptatem quisquam nemo vitae odio, facilis aperiam. Ipsum
            incidunt labore asperiores! Blanditiis soluta fuga aut?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed neque, facilis,
            consequuntur quos eveniet inventore ipsum beatae iure fugiat eligendi quae laborum
            incidunt eum quis, est blanditiis exercitationem velit excepturi?
          </p>
        </div>

        
        <div className="bg-blue-100 p-8 rounded-xl shadow-md relative flex flex-col items-center">
         
          <div className="relative mb-6">
            <label htmlFor="imgfile">
                <input id="imgfile" type="file" hidden  onChange={(e)=>uploadfile(e)} />
                {
                  preview?<img src={preview} alt="" width={'100px'}/>:<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8g1xgfONND3jpusoYg1XpV8o7gknHPTIMfA&s" alt="" width={'100px'}  />
                }
                 
                </label>
            <button id='imgfile' className="absolute bottom-0 right-0 bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-full shadow-md">
              <HiPencil size={18} />
            </button>
          </div>

         
          <form className="w-full space-y-4 ">
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
             value={adminDetails.username}
             onChange={e=>setAdminDetails({...adminDetails,username:e.target.value})}
            />
            <input
              type="password"
              placeholder="Current Password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
               value={adminDetails.password} onChange={e=>setAdminDetails({...adminDetails,password:e.target.value})}
            />
            <input
              type="password"
              placeholder="New Password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
               value={adminDetails.cpassword} onChange={e=>setAdminDetails({...adminDetails,cpassword:e.target.value})}
            />

            
            <div className="flex justify-between mt-4">
              <button
                type="reset"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md"
              >
                Reset
              </button>
              <button
                type="button"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md"
                onClick={handleUpdate}
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
      </section>
    </>
  )
}

export default AdminSettings