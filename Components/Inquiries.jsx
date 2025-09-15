import React from "react";
import { Link } from "react-router-dom";
import { IoIosNotifications } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdSchool } from "react-icons/io";
import { PiNote } from "react-icons/pi";
import { SiLibreofficewriter } from "react-icons/si";
function Inquiries() {

    return(
        <div>
            <div className="flex items-center justify-between border-solid border-2 border-gray-100">
                        <div className="flex items-center">
                             <img className="w-8" src="Images/images 1.png"/>
                             <p>Dehli Public School</p>
                        </div>
                          <div className="flex items-center gap-5">
                            <p>Free Trial-</p>
                            <p> 30 Days Trial</p>
                            <p>Buy Now</p>
                        <div className="flex items-center">
                            <img className="w-7 h-7 rounded-full object-cover" src="Images/download4.jpg"/>
                            <p>John Donremon</p>
                        </div>
                            <IoMdArrowDropdown />
                            <IoIosNotifications />
                        </div>
                        </div>
                    <div className="flex items-center gap-5">
                         <div>
                            <div className="flex items-center">
                        <div>
                        <div className="bg-[#31326F] w-50 h-35 py-5 px-2">
                        <div className="flex items-center justify-between ">
                        <h2 className="bg-yellow-500 rounded-md px-5 w-40">John Donremon</h2>
                         <LuMenu />
                         </div>
                         <div className="flex items-center gap-3 mt-7 text-white">
                          <MdRemoveRedEye />
                          <p> Go to Super Admin</p>
                        </div>
                        </div>
                          <Link to='/school'>
                        <div className="flex items-center gap-2 bg-yellow-500 ml-3 w-47 px-2 h-8">
                          <IoMdSchool />
                          <p>My School</p>
                        </div>  
                        </Link>
        </div>
        </div>
        <div className="bg-[#31326F] w-50 h-90 py-5 px-2">
            <div className="bg-yellow-500 rounded-md px-5  py-2 w-45">
              <div className="flex items-center">
                 <SiLibreofficewriter />
                 <p>Dashboard</p>
                </div>
                <div className="flex items-center mt-2">
                 <PiNote />
                 <p>Inquiries</p>
                </div>      
        </div>
        <div className="flex items-center text-white">
             <MdRemoveRedEye />
             <h1>School Management</h1>
             </div>
             
        </div>
                         </div>
        <div>
            <div className="flex items-center gap-6">
                <div className="flex items-center">
    <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-40 py-1 px-2 rounded">
   filter by date
  </button>
  </div>
  
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-40 py-1 px-2 rounded">
   Student Name
  </button>
  <div className="flex items-center justify-between">

    <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-40 py-1 px-2 rounded">
   Search by Inquiry
  </button>
  </div>
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-40 py-1 px-2 rounded">
   Filter
  </button>
             </div>
        </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white shadow-md rounded-lg px-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Class</h2>
      </div>
             </div> 
        </div>               
                        
        </div>
    )
}
export default Inquiries