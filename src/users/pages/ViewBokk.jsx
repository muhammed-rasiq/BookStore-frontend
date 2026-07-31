import React, { useEffect } from "react";
import Header from "../components/Header";
import { IoEyeSharp } from "react-icons/io5";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { BsCamera } from "react-icons/bs";
import { Link, useParams } from "react-router-dom";
import { getABookAPI, MakePaymentAPI } from "../../services/allAPIs";
import {loadStripe} from '@stripe/stripe-js';


function ViewBokk() {

  const [bookDta,setBookData]=useState({})

  // const params = useParams 

  const [token,setToken]=useState('')
  const {id}=useParams()
  console.log(id);

  const getABook=async(id)=>{
    const updatedToken = token.replace(/"/g,"")

    const reqHeader={
      Authorization : `Bearer ${updatedToken}`
    }
    console.log(reqHeader);

    try {
      const result = await getABookAPI(id,reqHeader)
      console.log(result);
      setBookData(result.data)
      const sessionID =result.data.sessionID
      const res = Stripe.redirectTocheckout({
        sessionID
      })
      if(res.error){
        console.log('error in payment');
        
      }
      
    } catch (error) {
      console.log("Error"+error);
      
    }
    
  }

  const makePayment = async()=>{
    console.log(bookDta);
    const stripe = await loadStripe('pk_test_51Sd7d5CGFgjmWknSzoDjp2MtvnsTBEKxwYdDu7M688Pq61QGz3Zwh93NDYMIKr3QZAgAph6RXaGVcghhFHuxMfaq00Tmm34SfT');
    console.log(stripe);

     const updatedToken = token.replace(/"/g,"")
   const reqHeader = {
      Authorization: `Bearer ${updatedToken}`
    };

    //define reqBody - form Data
    const reqBody = {
      bookDetails:bookDta
    }
    
    const response = await MakePaymentAPI(reqBody,reqHeader)
    console.log(response);
    
  }



  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
    if(token){
      getABook(id)
    }
    
  },[token])
  

  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <Header />

      <section>
        <div className="min-h-screen bg-gray-100 py-10 px-5">
          <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-6 md:flex gap-6">
            <div className="flex justify-center md:w-1/3">
              <img
                src={bookDta.imageUrl}
                alt="Becoming Book"
                className="rounded-lg shadow-md w-80 h-auto object-cover"
              />
            </div>

            <div className="md:w-2/3 mt-6 md:mt-0">
              <IoEyeSharp
                onClick={() => setOpenModal(true)}
                className="float-right"
              />

              <Modal show={openModal} onClose={() => setOpenModal(false)}>
                <ModalHeader>Books Photos
                  <a
                    href=""
                    className="text-blue-600 text-xl flex items-center gap-2 mt-5"
                  >
                    <BsCamera />
                    Camera click of the book in the hand of seller
                  </a>
                </ModalHeader>
                

                <ModalBody>
                  

                  <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                    <img
                      className="w-70 "
                      src="https://m.media-amazon.com/images/I/71+PXaPjXEL.jpg"
                      alt=""
                    />

                    <img
                      className="w-40 "
                      src="https://m.media-amazon.com/images/I/713vpmqygCL.jpg"
                      alt=""
                    />
                  </div>
                </ModalBody>

                <ModalFooter></ModalFooter>
              </Modal>

              
              <p className="text-blue-600 text-center md:text-left mb-4">
                {bookDta.author}
              </p>

              <div className="text-gray-700 text-sm space-y-1">
                <p>
                  <span className="font-medium">Publisher :</span> 
                  {bookDta.publisher}
                </p>
                <p>
                  <span className="font-medium">Language :</span> {bookDta.language}
                </p>
                <p>
                  <span className="font-medium">No. of pages :</span> {bookDta.noOfPages}
                </p>
                <p>
                  <span className="font-medium">Seller Mail :</span>{bookDta.userMail}
                  neel@gmail.com
                </p>
                <p>
                  <span className="font-medium">Real Price :</span> ${bookDta.price}
                </p>
                <p>
                  <span className="font-medium">ISBN :</span> {bookDta.isbn}
                </p>
              </div>

              <p className="mt-4 text-gray-700 leading-relaxed text-justify">
                {bookDta.abstract}
              </p>

              <div className="mt-6 flex justify-center md:justify-start gap-3">
                <Link to={'/allbooks'}>
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition">
                     Back
                  </button>
                </Link>
                <button onClick={makePayment} className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 transition">
                  Buy ${bookDta.discountPrice}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ViewBokk;
