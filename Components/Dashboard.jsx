import React from "react";
import { Link } from "react-router-dom";
import { IoIosNotifications } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdSchool } from "react-icons/io";
import { SiLibreofficewriter } from "react-icons/si";
import { PiNote } from "react-icons/pi";

function Dashboard() {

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
                <div className="bg-[#31326F] w-50 h-44 py-5 px-2">
            <div className="flex items-center justify-between ">
                <h2 className="bg-yellow-500 rounded-md px-5 w-40">John Donremon</h2>
                <LuMenu />
            </div>
                  <div className="flex items-center gap-3 mt-5 text-white">
                    <MdRemoveRedEye />
                    <p> Go To Super Admin</p>
                    </div>
                    <Link to='/school'>
                       <div className="flex items-center gap-3 mt-7 text-white">
                         <IoMdSchool />
                          <p>My School</p>
                        </div>  
                   </Link>
                    <div className="flex items-center gap-3 mt-3 text-white">
                    <MdRemoveRedEye />
                    <p> School Arrangements</p>
                    </div>  
                    </div>
                    <div className="flex items-center gap-2 ml-3 bg-yellow-500 w-47 h-8">
                      <MdRemoveRedEye />
                      <h1>Arrangements</h1>
                    </div>
                    <div className="bg-[#31326F] w-50 h-85 py-3 px-2">
                        <div className="bg-yellow-500 rounded-md pt-1 px-5 w-45">
                            <Link to='/board'>
                            <div className="flex items-center gap-3 bg-[#31326F] rounded-full mt-2 w-32 text-white">
                                <PiNote />
                                <p>Dashboard</p>
                            </div>
                            </Link>

                        <div className="flex items-center gap-3">
                            <SiLibreofficewriter />
                            <p>Class</p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <SiLibreofficewriter />
                            <p>Sections</p>
                        </div>
                         <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Subject</p>  
                        </div>
                       <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Time Table</p>  
                        </div>
                        <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Attendance</p>  
                        </div>
                        <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Student Leave</p>  
                        </div>
                        <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Study Materials</p>  
                        </div><div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>home Work</p>  
                        </div>
                        <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Notice Board</p>  
                        </div>
                        <div className="flex items-center gap-3">
                          <SiLibreofficewriter />
                          <p>Events</p>  
                        </div>
                        <div className="flex items-center w-42">
                          <SiLibreofficewriter />
                          <p>Live Classes</p> 
                          <a href="#"> (Go-Pro)</a> 
                        </div>
                    </div>
                    </div>
           </div>
           <div className="px-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

           <div className="bg-white shadow-md rounded-lg px-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Class</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 text-gray-700 w-30 px-2 py-1 rounded-full hover:bg-gray-100">+ Add New</button>
      </div>
      </div>
      <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Sections</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 text-gray-700 px-2 py-1 w-30 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>

      <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Subjects</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 text-gray-700 w-30 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Time Table</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 w-30 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Attendance</h2>
      <div class="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 w-30 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Student Leaves</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 text-gray-700 w-30 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Study Material</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 text-gray-700 w-30 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Home Work</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 text-gray-700 w-30 px-2 py-1 rounded hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Notice Board</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 w-30 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Events</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 w-30 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-100"> + Add New</button>
      </div>
    </div>
<div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Live Classes (Go-Pro)</h2>
      <div className="flex space-x-2">
        <button className="bg-yellow-400 text-white px-4 py-1 w-30 rounded-full hover:bg-yellow-500">View</button>
        <button className="bg-white border border-gray-300 w-30 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-100">+ Add New</button>
      </div>
   </div>
   </div>
           </div>
           
              </div>
        </div>
    )
}
export default Dashboard 