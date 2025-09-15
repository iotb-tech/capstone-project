import React from "react";
import { Link } from "react-router-dom";
import { IoIosNotifications } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdSchool } from "react-icons/io";
import { SiLibreofficewriter } from "react-icons/si";
import { PiNote } from "react-icons/pi";
import { TfiWrite } from "react-icons/tfi";
import { MdDelete } from "react-icons/md";

function Sessions() {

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
                    <Link to='/school'>
                         <div className="flex items-center gap-3 mt-7 text-white">
                          <IoMdSchool />
                           <p>My School</p>
                           </div>  
                    </Link>
                     </div>
                     <div className="flex items-center gap-2 bg-yellow-500 w-50 px-2 h-8">
                         <MdRemoveRedEye />
                         <h1>School Management</h1>
                    </div>
                     <div className="bg-[#31326F] w-50 h-85 py-5 px-2">
                    <div className="bg-yellow-500 rounded-md px-5  py-2 w-45">
                    <Link to='/board'>
                    <div className="flex items-center gap-3 pt-3">
                      <SiLibreofficewriter />
                     <p>Dashboard</p>
                </div>
                    </Link>
                    <Link to='/page'>
                    <div className="flex items-center gap-3 mt-1">
                    <SiLibreofficewriter />
                   <p>Add Branch</p>
                        </div>
                    </Link>
                    <div className="flex items-center gap-3 mt-1">
                    <SiLibreofficewriter />
                     <p>Class</p>
                </div>
                    <Link to="/level">
                    <div className="flex items-center gap-3 py-1 bg-[#31326F] rounded-full my-2 w-30 pl-1 text-white">
                       <PiNote /> 
                        <p>Sessions</p>  
                    </div>
                    </Link>
                    </div>
                    </div>
                       </div>
                     <div className="px-7">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
    <select class="border rounded-md px-3 py-2 w-100">
      <option>All Sessions</option>
      <option>2024-2025</option>
      <option>2025-2026</option>
    </select>

    <input type="text" placeholder="Search Sessions" class="border rounded-md px-3 py-2 w-100" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
    <input type="text" placeholder="Session Level" class="border rounded-md px-3 py-2 w-60" />
    <input type="date" class="border rounded-md px-2 py-1 w-60" />
    <input type="date" class="border rounded-md px-2 py-1 w-60" />
    <div className="flex items-center">
        <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-50 py-1 px-2 rounded-full">
   + ADD NEW SESSIONS
  </button>
    </div>
    </div>
    <div class="bg-white shadow-md rounded-lg">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sl No.</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
          <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase"></th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        {/* <!-- Repeat this row for each session --> */}
        <tr>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div class="font-medium">John Tripathi</div>
            <div class="text-xs text-gray-500">ID: 050000321</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>

          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
           <div className="flex items-center gap-7">
            <TfiWrite />
            <MdDelete />
            </div> 
          </td>
        </tr>
        <tr>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div class="font-medium">John Tripathi</div>
            <div class="text-xs text-gray-500">ID: 050000321</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
            <div className="flex items-center gap-7">
            <TfiWrite />
            <MdDelete />
            </div> 
          </td>
        </tr>
        <tr>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div class="font-medium">John Tripathi</div>
            <div class="text-xs text-gray-500">ID: 050000321</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
            <div className="flex items-center gap-7">
            <TfiWrite />
            <MdDelete />
            </div> 
          </td>
        </tr>
        <tr>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div class="font-medium">John Tripathi</div>
            <div class="text-xs text-gray-500">ID: 050000321</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
            <div className="flex items-center gap-7">
            <TfiWrite />
            <MdDelete />
            </div> 
          </td>
        </tr>
        <tr>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div class="font-medium">John Tripathi</div>
            <div class="text-xs text-gray-500">ID: 050000321</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Administration</td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
            <div className="flex items-center gap-7">
            <TfiWrite />
            <MdDelete />
            </div> 
          </td>
        </tr>
        {/* <!-- Add more rows as needed --> */}
      </tbody>
    </table>
    </div>


      </div>
        </div>
        </div>
    )
}
export default Sessions