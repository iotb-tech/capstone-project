import React from "react";
import { Link } from "react-router-dom";
import { IoIosNotifications } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdSchool } from "react-icons/io";
import { SiLibreofficewriter } from "react-icons/si";
import { PiNote } from "react-icons/pi";


function LandingPage() {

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
                <div className="bg-[#31326F] w-50 h-44 py-5 px-2">
            <div className="flex items-center justify-between ">
                <h2 className="bg-yellow-500 rounded-md px-5 w-40">John Donremon</h2>
                <LuMenu />
            </div>
                  <div className="flex items-center gap-3 mt-7 text-white">
                    <MdRemoveRedEye />
                    <p> Go to Super Admin</p>
                    </div>
                    <div className="flex items-center gap-3 mt-7 text-white">
                        <IoMdSchool />
                        <p>My School</p>
                    </div>  
                    </div>
                    <div className="flex items-center gap-2 ml-3 bg-yellow-500 w-47 h-8">
                      <MdRemoveRedEye />
                      <h1>School Management</h1>
                    </div>
                    <div className="bg-[#31326F] w-50 h-85 py-5 px-2">
                        <div className="bg-yellow-500 rounded-md px-5 w-45">
                            <Link to='/board'>
                            <div className="flex items-center gap-3 pt-3">
                                <SiLibreofficewriter />
                                <p>Dashboard</p>
                            </div>
                            </Link>
                        <Link to="/page">
                        <div className="flex items-center gap-3 bg-[#31326F] rounded-full mt-2 w-32 text-white">
                            <PiNote />
                            <p>Add Branch</p>
                        </div>
                        </Link>
                        <div className="flex items-center gap-3 pt-2">
                            <SiLibreofficewriter />
                            <p>Class</p>
                        </div>
                        <Link to="/level">
                         <div className="flex items-center gap-3 py-2">
                          <SiLibreofficewriter />
                          <p>Sessions</p>  
                        </div></Link>
                       
                    </div>
                    </div>
           </div>
              
        <div>
                        <form class="bg-white p-6 rounded-lg shadow-md space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
       <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Billing Name</label>
    <input type="text" class="border rounded-md px-2 py-1 w-full"/>
  </div>

         <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Address</label>
    <input type="text" class="border rounded-md px- py-5 w-full" />
  </div>

        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Organisation Website</label>
    <input type="website" class="border rounded-md px-2 py-1 w-full"/>
  </div>
   <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">State</label>
    <input type="State" class="border rounded-md px-2 py-1 w-full"/>
  </div>

        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Time-zone</label>
          <select class="mt-1 w-full border rounded-md px-2 py-1">
            <option>Africa/Lagos</option>
            <option>Asia/Kolkata</option>
            <option>UTC</option>
          </select>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Distinct</label>
    <input type="distinct" class="border rounded-md px-2 py-1 w-full"/>
  </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Email</label>
          <input type="email" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Country</label>
          <input type="country" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Contact Number</label>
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
    <label class="text-sm font-medium text-gray-700">Pincode</label>
          <input type="code" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Registration Number</label>
          <input type="number" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Organisation Code</label>
          <input type="code" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">GST Info</label>
          <input type="code" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
                <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
    <label class="text-sm font-medium text-gray-700">Registration Number</label>
          <input type="number" class="mt-1 w-full border rounded-md px-2 py-1" />
        </div>
        </div>
        </form>
      {/* <!-- File Upload --> */}
      <div className="flex items-center gap-2 mt-5 ml-5">
        <a className="underline" href="#">Upload file</a>
       <button className="bg-gray-300 rounded-full w-30 py-2">Choose Files</button>
      </div>
      <Link to="/level">
      {/* <!-- Save Button --> */}
      <div class="text-right mx-4">
        <button type="submit" class="bg-yellow-400 text-white px-6 py-2 rounded-full hover:bg-yellow-400">Save</button>
      </div>
      </Link>
      
        </div>
      
                </div>      
        </div>
        
    )
    
}
export default LandingPage