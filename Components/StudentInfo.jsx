import React from "react";
import { Link } from "react-router-dom";
import { IoIosNotifications } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdSchool } from "react-icons/io";
import { PiNote } from "react-icons/pi";
import { LuClock1 } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import { LuSnail } from "react-icons/lu";
import { GiRobotHelmet } from "react-icons/gi";
import { IoSettings } from "react-icons/io5";
import { RiBillLine } from "react-icons/ri";
import { FaUserAlt } from "react-icons/fa";
import { FaHouseUser } from "react-icons/fa6";

function StudentInfo() {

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
                         <div className="bg-[#31326F] w-50 h-90 py-5 px-2">
                             <div className="flex items-center gap-2 text-white">
                             <LuClock1 />
                             <h1>Management Board</h1>
                           </div>
                         <div>
                         <div className="flex items-center gap-3 mt-2 text-white">
                           <FaUser />
                            <p>Users Arrangement</p>
                        </div>
                        <div className="flex items-center gap-3 mt-2 text-white">
                            <LuSnail />
                             <p>Supports</p>
                         </div>
                            <div className="flex items-center gap-3 mt-2 text-white">
                               <GiRobotHelmet />
                                <p>Organization</p>
                            </div>
                            
                            <div className="flex items-center gap-3 mt-2 text-white">
                               <IoSettings />
                                <p>Settings</p>  
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-white">
                               <RiBillLine />
                                <p>Billings</p>  
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-white">
                               <FaUserAlt />
                                <p>Profile</p>  
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-white">
                               <FaHouseUser />
                                <p>Organisation profile</p>  
                            </div>
                             </div>
                            </div>
                             </div>
                             <div className="flex items-center gap-6 mx-5">
                                <div>
                                    <div className="mt-3">
                                    <img className="w-15 h-15 rounded-full object-cover" src="Images/download 3.jpg"/>
                                </div>
                                <div className="flex items-center gap-4 mt-5">
        <p>Upload Photo</p>
       <button className="bg-gray-300 rounded-full w-30">Choose Media</button>
      </div>
      <div className="">
      <form className="bg-white p-6 rounded-lg  space-y-4">
      
        
       <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label className="text-sm font-medium text-gray-700">Student Name</label>
    <input type="name" class="border rounded-md px-2 py-1 w-full"/>
  </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label className="text-sm font-medium text-gray-700">Father's Name</label>
    <input type="name" class="border rounded-md px-2 py-1 w-full"/>
  </div>
   <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label className="text-sm font-medium text-gray-700">Mother's Name</label>
    <input type="name" class="border rounded-md px-2 py-1 w-full"/>
  </div>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label className="text-sm font-medium text-gray-700">Address</label>
    <input type="Address" class="border rounded-md px-2 py-5 w-full"/>
  </div>
  <div className="flex items-center gap-3">
    <div>
    <label className="flex items-center p-3 cursor-pointer">
      <input type="radio" name="Male" value="male" className="form-radio text-blue-600" />
    Male</label>
  </div>
    
    <div>
        <label className="flex items-center p-3 cursor-pointer ">
      <input type="radio" name="female" value="female" className="form-radio text-blue-600" />
   Female </label>
    </div>    
    <div>
        <label className="flex items-center p-3 cursor-pointer">
      <input type="radio" name="others" value="others" className="form-radio text-blue-600" />
   Others </label>
    </div>
  </div>
    
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Pincode</label>
          <input type="code" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">State</label>
          <input type="state" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        </form>
         </div>
         </div>                  
        <div>
            <form className="bg-white rounded-lg  space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Time-zone</label>
          <select class="mt-1 w-full border rounded-md px-2 py-1">
            <option>Africa/Lagos</option>
            <option>Asia/Kolkata</option>
            <option>UTC</option>
          </select>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Phone Number</label>
          <div class="flex">
            <select class="border rounded-l-md px-2 py-1">
              <option>+234</option>
              <option>+91</option>
              <option>+1</option>
              </select>
            <input type="tel" class="w-full border-t border-b border-r rounded-r-md px-2 py-1" />
          </div>
        </div>
        
                <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Tax Number</label>
          <input type="number" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Registration No</label>
          <input type="number" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Email Address</label>
          <input type="email" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Date of Birth</label>
          <input type="date" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
           <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Blood group</label>
          <div class="flex">
            <select class="border rounded-l-md px-2 py-1">
              <option>A</option>
              <option>B</option>
              <option>AB</option>
              <option>O</option>
              </select>
            <input type="text" class="w-full border-t border-b border-r rounded-r-md px-2 py-1" />
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Any Abilities</label>
          <input type="text" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>    
            </form>
            <Link to='/edit'>
            <div class="text-right mx-4">
        <button type="submit" class="bg-yellow-400 text-white mt-8 px-6 py-2 rounded-full hover:bg-yellow-400">Save</button>
      </div>
            </Link>
        </div>
        
        </div>
        </div>
        </div>
    )
}
export default StudentInfo