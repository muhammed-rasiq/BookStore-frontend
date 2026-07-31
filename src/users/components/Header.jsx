import React, { useEffect, useState } from "react";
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
import { Link } from "react-router-dom";
function Header() {
  const [userData,setUserData]=useState({})
  let userDetails = JSON.parse(sessionStorage.getItem('userDetails'))
  console.log(userDetails);
 
  useEffect(()=>{
    setUserData(userDetails)
  },[])
  return (
    <>
      <Navbar fluid className="bg-gray-800!">
      <NavbarBrand href="https://flowbite-react.com">
        <img src="../booklogo.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">BookStore</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        {
          userData ?  <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img={userData.profile} rounded />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">{userDetails?.username}</span>
            <span className="block truncate text-sm font-medium">{userDetails?.email}</span>
          </DropdownHeader>
          <Link to={'/profile'}><DropdownItem>Profile</DropdownItem></Link>
          <DropdownDivider />
          <DropdownItem>Logo out</DropdownItem>
        </Dropdown>:  <Button  href="/login" color={'dark'}>Login</Button>
        }
       
      
      
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="/" active>Home</NavbarLink>
        <NavbarLink href="/allbooks">BOOKS</NavbarLink>
        <NavbarLink href="/careers">CAREERS</NavbarLink>
        <NavbarLink href="/contact">CONTACT</NavbarLink>
      </NavbarCollapse>
    </Navbar>
    </>
  );
}

export default Header;
