import React from 'react'
import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
function AdminHeader() {
  return (
    <>
       <Navbar fluid className="bg-gray-800!">
          <NavbarBrand href="https://flowbite-react.com">
            <img src="../booklogo.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
            <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Flowbite React</span>
          </NavbarBrand>
          <div className="flex md:order-2">
            <Button  href="/login" color={'dark'}>Login</Button>
       
            <NavbarToggle />
          </div>

        </Navbar>
         <marquee behavior="" direction="" className='bg-black text-amber-50'>
            Welcome, Admin! You're all set to manage and monitor the system . Let's get to work!
          </marquee>
    
    </>
  )
}

export default AdminHeader