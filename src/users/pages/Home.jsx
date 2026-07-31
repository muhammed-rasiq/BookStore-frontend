import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import { Button, Card } from "flowbite-react";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import BookStoreFooter from "../../components/BookStoreFooter";
import { Link, useNavigate} from "react-router-dom";
import { HomeBookAPI } from "../../services/allAPIs";
import  { searchContext } from '../../contextShareAPI/ContextShare'

function Home() {
  
  const [homeBook,setHomeBook]=useState([])

   const {searchKey,setSearchKey}=useContext(searchContext)
    console.log(searchKey);

    const navigate = useNavigate()

    // to hold token from the localstorage 
    const [token,setToken]=useState('')


// 1) create a function  for api call
  const getHomeBooks = async()=>{
    try {
      const response = await HomeBookAPI()
      console.log(response.data);
      setHomeBook(response.data)
      
    } catch (error) {
      console.log("error"+error);
      
    }
  }
  console.log(setHomeBook);

  const handleSearch=()=>{
    if(searchKey==""){
      alert("Please fill the form")
    }else if(!token){
      alert("Please login")
      navigate('/login')
    }else if(token && searchKey ){
      navigate('/allbooks')
    }else{
      alert("Invalid")
    }
  }
  

  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
        getHomeBooks()

  },[])
  return (
    <>
      <Header />

      <section className="bg-center bg-[url('https://cdn.pixabay.com/photo/2018/01/23/10/38/book-3101151_1280.jpg')] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
            Wonderful Gifts
          </h2>
          <p className="text-lg md:text-xl text-white mb-8">
            Give your family and friends a book
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input value={searchKey}
                type="text"
                placeholder="Search Books"
                className="w-full px-6 py-4 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                 onChange={(e)=> setSearchKey(e.target.value)}
              />
             <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-800 hover:text-gray-700 " onClick={handleSearch}>
             <IoIosSearch />
            </button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="p-9 ">
          <div className="text-center mt-10 mb-6">
            <h5 className="text-2xl md:text-3xl lg:text-2xl">NEW ARRIVALS</h5>
            <h1 className="text-lg md:text-xl">
              Explore Our Latest Collection
            </h1>
          </div>

          {/* cards */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
           

            {
              homeBook.length>0?
              homeBook.map(item=>(
                 <Card
              className="max-w-sm w-70  "
              imgAlt="Meaningful alt text for an image that is not purely decorative"
              imgSrc={item.imageUrl}
              
              >
              <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
               {item.title}
              </h5>
              <p className="font-normal text-gray-700 dark:text-gray-400">
              {item.price}
              </p>
            </Card>
              ))
              :"No Books Found...."
            }

           
          </div>

         <Link to={'allbooks'}>
          <div className="text-center mt-10">
            <button className="bg-blue-900 text-white px-8 py-3 rounded hover:bg-blue-800 transition-colors">
              Explore More
            </button>
          </div>
         </Link>
        </div>
      </section>

      <section>
        <div className="text-center mt-10">
          <h3 className="text-2xl md:text-3xl lg:text-2xl">FEATURED AUTHORS</h3>
          <h2 className="text-lg md:text-xl">Captivates with every word</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-10 p-10">
          <div className="p-12  ">
            <p>
              Albert Camus was born on 7 November 1913 in a working-class
              neighbourhood in Mondovi (present-day Dréan), in French Algeria.
              His mother, Catherine Hélène Camus (née Sintès), was French with
              Balearic Spanish ancestry. She was deaf and illiterate.[4] He
              never knew his father, Lucien Camus, a poor French agricultural
              worker killed in action while serving with a Zouave regiment in
              October 1914, during World War I. Camus, his mother, and other
              relatives lived without many basic material possessions during his
              childhood in the Belcourt section of Algiers. Camus was a
              second-generation French inhabitant of Algeria, which was a French
              territory from 1830 until 1962. His paternal grandfather, along
              with many others of his generation, had moved to Algeria for a
              better life during the first decades of the 19th century.
            </p>
          </div>

          <div className="p-8">
            <img
              src="https://media.newyorker.com/photos/5909675d019dfc3494ea0dd0/master/pass/120409_r22060_g2048.jpg"
              alt=""
            />
          </div>
        </div>
      </section>

      <section>
        <div className="text-center  mt-10 ">
          <h4 className="text-2xl md:text-3xl lg:text-2xl">TESTMONIALS</h4>
          <h2 className="text-lg md:text-xl">See What Others Are saying</h2>
        </div>

        <div className="text-center flex flex-col items-center mt-7">
          <img
            className="rounded-full w-50 h-50"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvzLmltqNeURHX2kx73T0g6Nq3M04X4ltcSwuXpi7xzNVcTHUv"
            alt=""
          />
          <p>Franz Kafka</p>

          <p className="p-10">
            Franz Kafka's words are a collection of famous quotes and aphorisms
            often characterized by themes of absurdity, bureaucracy, alienation,
            and existential dread, though also including profound observations
            on life and art. Key examples include, "A book must be the ax for
            the frozen sea within us," "You are free, and that is why you are
            lost," and "I have the true feeling of myself only when I am
            unbearably unhappy".{" "}
          </p>
        </div>
      </section>

    <BookStoreFooter/>
    </>
  );
}

export default Home;
