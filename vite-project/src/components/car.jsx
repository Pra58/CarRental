import React  from "react";
import Nav from "../nav";
import Title from "./Title"
import { assets, dummyCarData } from "../assets/assets";
import { useState } from "react";
import CarFuture from "./CarFuture"; 
 function  Car(){
    const[input,setInput]=useState("")
    return (
<div className="flex  flex-col bg-gray-200 justify-center items-center">        
        <Nav /> 
        <div >
            <Title  title="Available Cars" subtitle="Browse our selection of premium vehicles available for your next adventure

"/>
        </div >
        <div className=" flex flex-1 outline-0 bg-white  w-full md:w-2/3  lg:w-1/2 rounded-2xl items-center gap-3 px-4 py-3">
           <img src={assets.search_icon} alt=""  className="h-8"/>
           <input type="text" placeholder="Search by make,model, or future"  onChange={(e)=>{setInput(e.target.value)}} value={input} className="flex-1 outline-none" />
          <img src={assets.filter_icon} alt=""  className="h-8  "/>
           
           </div>
           <div className=" text-4xl  flex gap-3  mt-10 mb-10"> <span className="gap-2">Aviables</span> <p> {dummyCarData.length }</p> 
             <span className="gap-3">Car</span>
           </div>
           <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
            {dummyCarData.map((car,index)=>(
                <div key={index}> <CarFuture  car={car}/></div>
            ))}

           </div>

        </div>
        

    )
 }

 export default Car