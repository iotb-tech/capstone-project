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
import { MdOutlineSearch } from "react-icons/md";
import { TfiWrite } from "react-icons/tfi";
import { MdDelete } from "react-icons/md";

function MySchool() {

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
                 <div className="mt-4">
                    <div className="flex items-center justify-between gap-20 px-5">
                     <div className="flex items-center">
                        <input type="text" placeholder="Search Students" class="border rounded-md px-3 py-2 w-100" />
                        <MdOutlineSearch />
                     </div>
                     <div className="flex items-center gap-3">
  <Link to='/info'>
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-30 py-1 px-2 rounded">
   + ADD 
  </button>
  </Link>
  <div className="flex items-center">
    <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-30 py-1 px-2 rounded">
   SHIFT
  </button>
  </div>
  
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-30 py-1 px-2 rounded">
   DOWNLOAD
  </button>
  <div className="flex items-center justify-between">

    <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold w-30 py-1 px-2 rounded">
   IMPORT
  </button>
  </div>
                     </div>
                   
                 </div>
                 <div className="mt-5">
                  <div class="bg-white shadow-md rounded-lg">
                      <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                          <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sl No.</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll Number</th>
                            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase"></th>
                          </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                          {/* <!-- Repeat session --> */}
                          <tr>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center">
                                    <img className="w-7 h-7 rounded-full object-cover" src="Images/images5.jpg"/></div>
                              <div>
                                <div class="font-medium">John Tripathi</div>
                              <div class="text-xs text-gray-500">ID: 050000321</div>
                              </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">XI</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">27</td>
                  
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                             <div className="flex items-center gap-7 text-yellow-400">
                                <LuMenu />
                              <TfiWrite />
                              <MdDelete />
                              </div> 
                            </td>
                          </tr>
                          <tr>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                              <div className="flex items-center gap-4">
                                    <div className="flex items-center">
                                    <img className="w-7 h-7 rounded-full object-cover" src="Images/download 3.jpg"/></div>
                              <div>
                                <div class="font-medium">John Tripathi</div>
                              <div class="text-xs text-gray-500">ID: 050000321</div>
                              </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">XII</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">27</td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <div className="flex items-center gap-7 text-yellow-400">
                                <LuMenu />
                              <TfiWrite />
                              <MdDelete />
                              </div> 
                            </td>
                          </tr>
                          <tr>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                              <div className="flex items-center gap-4">
                                    <div className="flex items-center">
                                    <img className="w-7 h-7 rounded-full object-cover" src="Images/download 4.jpg"/></div>
                              <div>
                                <div class="font-medium">John Tripathi</div>
                              <div class="text-xs text-gray-500">ID: 050000321</div>
                              </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">XII</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">27</td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <div className="flex items-center gap-7 text-yellow-400">
                                <LuMenu />
                              <TfiWrite />
                              <MdDelete />
                              </div> 
                            </td>
                          </tr>
                          <tr>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                              <div className="flex items-center gap-4">
                                    <div className="flex items-center">
                                    <img className="w-7 h-7 rounded-full object-cover" src="Images/images5.jpg"/></div>
                              <div>
                                <div class="font-medium">John Tripathi</div>
                              <div class="text-xs text-gray-500">ID: 050000321</div>
                              </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">XII</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">27</td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <div className="flex items-center gap-7 text-yellow-400">
                                <LuMenu />
                              <TfiWrite />
                              <MdDelete />
                              </div> 
                            </td>
                          </tr>
                          <tr>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                              <div className="flex items-center gap-4">
                                    <div className="flex items-center">
                                    <img className="w-7 h-7 rounded-full object-cover" src="Images/download 3.jpg"/></div>
                              <div>
                                <div class="font-medium">John Tripathi</div>
                              <div class="text-xs text-gray-500">ID: 050000321</div>
                              </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">XII</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">27</td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <div className="flex items-center gap-7 text-yellow-400">
                                <LuMenu />
                              <TfiWrite />
                              <MdDelete />
                              </div> 
                            </td>
                          </tr>
                          <tr>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">I</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                              <div className="flex items-center gap-4">
                                    <div className="flex items-center">
                                    <img className="w-7 h-7 rounded-full object-cover" src="Images/download 4.jpg"/></div>
                              <div>
                                <div class="font-medium">John Tripathi</div>
                              <div class="text-xs text-gray-500">ID: 050000321</div>
                              </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">XI</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">27</td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <div className="flex items-center gap-7 text-yellow-400">
                                <LuMenu />
                              <TfiWrite />
                              <MdDelete />
                              </div> 
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      </div>  
                 </div>
                 </div>
                 
                </div>
        </div>
    ) 
}
export default MySchool