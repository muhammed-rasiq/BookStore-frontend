import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { Button, ButtonGroup } from "flowbite-react";
import { Label, TextInput,Textarea } from "flowbite-react";
import { MdVerified } from "react-icons/md";
import EditProfile from "../components/EditProfile";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { Card } from "flowbite-react";
import BookStoreFooter from "../../components/BookStoreFooter";
import { addBookAPI } from "../../services/allAPIs";

function Profile() {
  const [token, setToken]=useState('')

  // to hold img url
  const [preview,setPreview]=useState('')
  // to hold img list array
  const [previewlist,setPreviewList]=useState([])
  const [bookDetails,setBookDetails]=useState({

    title:"",
    author:"",
    noOfPages:"",
    imageUrl:"",
    price:"",
    discountPrice:"",
    abstract:"",
    publisher:"",
    language:"",
    isbn:"",
    category:"",
    uploadImage:[]

  })
      const {title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category,uploadImage:[]} = bookDetails

      const handleUpload=(e)=>{
        console.log(e.target.files[0]);

       let imgArray=bookDetails.uploadImage
      imgArray.push(e.target.files[0])
      console.log(imgArray);
      setBookDetails({...bookDetails,uploadImage:imgArray})

      // convert image file to url
      const url = URL.createObjectURL(e.target.files[0])
      console.log(url);
      setPreview(url)

      // to hold 3 image details
      let imgList = previewlist
      imgList.push(url)
      console.log(imgList);

      setPreviewList(imgList)
      
              
        
      }

  const handleAddBook=async()=>{
  

  if(title==""||
    author==""||
    noOfPages==""||
    imageUrl==""||
    price==""||
    discountPrice==""||
    abstract==""||
    publisher==""||
    language==""||
    isbn==""||
    category==""){
      alert('please fill the form')

  }else{

    // api calling
    // define reqHeader
    // 1 to get token , and remove ""

     const updatedToken = token.replace(/"/g,"")
    


   const reqHeader = {
      Authorization: `Bearer ${updatedToken}`
    };

    //define reqBody - form Data
    const reqBody = new FormData()
   // reqBody.append("title",title)

   for(let key in bookDetails){
    if(key!=="uploadImage"){
      reqBody.append(key,bookDetails[key])
    }else{
      bookDetails.uploadImage.forEach(item=>{
        reqBody.append("uploadImage",item)
      })
    }

   }

   const response = await addBookAPI(reqBody,reqHeader)
    console.log(response);
    
    

    
  }
  
  }

  const handleReset = () => {
  setBookDetails({
    title: "",
    author: "",
    noOfPages: "",
    imageUrl: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    languages: "",
    isbn: "",
    category: "",
    uploadImage: []
  });
  setPreview("");
  setPreviewList([]);
  };

  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
  },[])
  return (
    <>
      <Header />

      <section>
        <div className="bg-black w-100% h-50"></div>
         <div className="-mt-[100px] ml-30">
          
           <img className="rounded-full w-50 h-50  " src="https://img.freepik.com/free-vector/user-blue-gradient_78370-4692.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
         </div>
         <div>
           <span className="flex items-center gap-3">
            <h3 className="text-2xl ml-15 ">User Name </h3><MdVerified color="blue" className="size-6" />
            </span>
           
           <span>
            <EditProfile/>
           </span>
          
           <p className="p-8 ml-5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, cupiditate expedita nihil exercitationem debitis atque sequi nobis enim voluptatem id repudiandae cumque unde delectus necessitatibus voluptas omnis dolorem voluptates ducimus?</p>
         </div>

      </section>

     


      <section className="p-7 mb-10" >
       
            <div className=' flex justify-center mt-18 p-5 px-30'>
             <Tabs aria-label="Full width tabs" variant="fullWidth">
        <TabItem  title="Sell Book" >
           <section >
        
          <form className='bg-gray-100 mt-12 m-32 p-5 rounded-3xl' action="">
            <h2 className='text-2xl text-center'>Book Details</h2>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-2 gap-4 mb-6">
              <div className="flex max-w-md flex-col gap-4 ml-16">
                <TextInput  required color="white" type="text" id="" placeholder="Title" value={bookDetails.title} onChange={e=>setBookDetails({...bookDetails,title:e.target.value})} />
                <TextInput required color="white" type="text" id="" placeholder="Author" value={bookDetails.author} onChange={e=>setBookDetails({...bookDetails,author:e.target.value})}/>
                <TextInput required color="white" type="text" id="" placeholder="No of Pages" value={bookDetails.noOfPages} onChange={e=>setBookDetails({...bookDetails,noOfPages:e.target.value})}/>
                <TextInput required color="white" type="text" id="" placeholder="Image url" value={bookDetails.imageUrl} onChange={e=>setBookDetails({...bookDetails,imageUrl:e.target.value})}/>
                <TextInput required color="white" type="text" id="" placeholder="Price" value={bookDetails.price} onChange={e=>setBookDetails({...bookDetails,price:e.target.value})} />
                <TextInput required color="white" type="text" id="" placeholder="Discount Price" value={bookDetails.discountPrice} onChange={e=>setBookDetails({...bookDetails,discountPrice:e.target.value})} />
                <Textarea color="white" id="comment" placeholder="Abstract" required rows={4} value={bookDetails.abstract} onChange={e=>setBookDetails({...bookDetails,abstract:e.target.value})}/>
              </div>
  
              <div className="flex max-w-md flex-col gap-4 ml-12">
                <TextInput required color="white" type="text" id="" placeholder="publisher" value={bookDetails.publisher}  onChange={e=>setBookDetails({...bookDetails,publisher:e.target.value})} />
                <TextInput required color="white" type="text" id="" placeholder="language" value={bookDetails.language}  onChange={e=>setBookDetails({...bookDetails,language:e.target.value})} />
                <TextInput required color="white" type="text" id="" placeholder="isbn" value={bookDetails.isbn} onChange={e=>setBookDetails({...bookDetails,isbn:e.target.value})} />
                <TextInput required color="white" type="text" id="" placeholder="category" value={bookDetails.category} onChange={e=>setBookDetails({...bookDetails,category:e.target.value})} />
                
  
  
  
                <div className="flex justify-end-safe">
                  <button type="button" class="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-0 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" onClick={handleReset}>Cancel</button>
  
                  <button type="button" class="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-0 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" onClick={handleAddBook}>Add Book</button>
                </div>
              </div>
            </div>
            <div className="ml-90 -mt-[130px]">
              <label htmlFor="imgfile">
                <input id="imgfile" type="file" hidden onChange={(e)=>handleUpload(e)} />
                            
              {
                previewlist?.length<3? preview && preview ? 
               <div> 
                <img src={preview} alt="" width={'100px'} />
                <img src="https://pngimg.com/d/plus_PNG121.png" alt="" width={'100px'} />
               </div>
                :
                <img src="https://cdn-icons-png.flaticon.com/256/10024/10024501.png" alt="" width={'100px'}  />
                :
                ""

              }
              {/* preview list array */}
              {
                preview && <div className="flex justify-evenly flex-wrap">
                  {
                    previewlist?.map(item=>(
                      <img src={item} alt="" width={'90px'} height={'90px'}/>
                    ))
                  }
                </div>
              }
                 

              </label>
  
            </div>
          </form>
        </section>
        </TabItem>
        <TabItem title="Book Status" >
          
     
        <Card href="#" className="w-full">
        <div className="flex justify-evenly">  
       <div>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aliquid adipisci praesentium facere quae quaerat laudantium iste dolorem quas illum? Nostrum explicabo, suscipit eius laboriosam obcaecati ex asperiores reprehenderit minima sit!</p>
       </div>
       <div>
        <img src="https://cdn2.wwnorton.com/wwnproducts/T&H/1/2/9780500252321/9780500252321_300.jpg" alt="" width={'200px'}/>
       </div>
       </div>
      </Card>
       
     
        </TabItem>
        <TabItem title="Purchase History" >
                
        <Card href="#" className="w-full">
        <div className="flex justify-evenly">  
       <div>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aliquid adipisci praesentium facere quae quaerat laudantium iste dolorem quas illum? Nostrum explicabo, suscipit eius laboriosam obcaecati ex asperiores reprehenderit minima sit!</p>
       </div>
       <div>
        <img src="https://cdn2.wwnorton.com/wwnproducts/T&H/1/2/9780500252321/9780500252321_300.jpg" alt="" width={'200px'}/>
       </div>
       </div>
      </Card>
       
        
        </TabItem>
      </Tabs>
        
        </div>

      </section>




      <BookStoreFooter/>



      
    </>
  );
}

export default Profile;
