import React from "react";
import { Link } from "react-router-dom";

function SetUp() {

    return (
        <div className="flex flex-col mt-10 mx-20">
            <div className="">
                <div className=" text-blue-900 text-[30px] font-bold"><h1>Setup your Account</h1></div>
                 <div className="flex space-x-13 mt-5 mx-3">    
        <div className="w-9 h-9 rounded-full bg-yellow-400 text-center pt-1 text-white font-bold">1
          <div class="w-70 h-1 bg-yellow-500 mt-[-10px] z-0"></div>
        </div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">2</div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">3</div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">4</div>
        
      </div>
      <div className="flex items-center gap-4 text-[11px] font-bold mt-3 mx-[-7px] text-blue-900">
        <p>Basic Information</p>
        <p>Choose Plan</p>
        <p>Select Payment</p>
        <p>Finish</p>
      </div>
        <form className="max-w-2xl p-6 bg-white rounded-lg ">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {/* <!-- First Name  */}
    <div>
      <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
      <input type="text" id="firstName" name="firstName" className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>

    {/* <!-- Last Name  */}
    <div>
      <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
      <input type="text" id="lastName" name="lastName" className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>

    {/* <!-- Email Address  */}
    <div>
      <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
      <input type="email" id="email" name="email" className="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>

    {/* <!-- Phone Number  */}
    <div>
      <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
      <input type="tel" id="phone" name="phone" class="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>

    {/* <!-- Your Role  */}
    <div>
      <label for="role" class="block text-sm font-medium text-gray-700 mb-1">Your Role</label>
     <input type="text" id="text" name="your role" class="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>

     {/* Password  */}
    <div>
      <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
      <input type="password" id="password" name="password" class="w-full border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
  </div>

</form>
<div className="flex items-center justify-end gap-4 mt-10 mr-20 ">
     {/* skip button  */}
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold py-2 px-10 rounded-full">
    <span>SKIP</span>
    <span>➔</span>
  </button>
  <Link to="/Plan">
  {/* NEXT Button  */}
  <button className="bg-yellow-400 text-blue-900 font-semibold py-2 px-8 rounded-full flex items-center space-x-2 w-35">
    <span>NEXT</span>
    <span>➔</span>
  </button></Link>
  </div>
            </div>
        </div>

    )
}
export default SetUp;