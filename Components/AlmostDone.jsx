import React from "react";
import { Link } from "react-router-dom";

function AlmostDone() {

    return(
        <div>
              <div className="mx-10 mt-5"> 
<div className=" text-blue-900 text-[30px] font-bold"><h1>Setup your Account</h1></div>
                 <div className="flex space-x-13 mt-5">    
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">1
              <div class="w-70 h-1 bg-yellow-500 mt-[-10px]"></div>

        </div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">2</div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">3</div>
        <div className="w-9 h-9 rounded-full bg-yellow-400 text-center pt-1 text-white font-bold">4</div>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-bold mt-3 mx-[-20px] text-blue-900">
        <p>Basic Information</p>
        <p>Choose Plan</p>
        <p>Select Payment</p>
        <p>Finish</p>
      </div>
      <div className="mt-5">
        <h1 className="text-[25px] font-bold text-blue-900">Almost Done</h1>
        {/* license form */}
        <div>
            <label for="number" className="block text-sm font-medium text-gray-700 mt-7"></label>
     <input type="license number" id="license number" name="license number" className="placeholder w-80 border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter Your License Number" />
        </div>
      </div>
      <div>
        {/* activate button */}
        <button className="border-2 border-yellow-400 text-yellow-400 font-semibold py-1 px-7 rounded-full mt-10">
    <span>ACTIVATE</span>
  </button>
  <div className="mt-10 text-gray-500 text-[11px]">
    <p>Check Your Mail and paste code. dont forget to check the spam folder.</p>
  </div>
      </div>
      <div className="flex items-center justify-end gap-4 mt-10 mr-20 ">
     {/* skip button  */}
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold py-2 px-10 rounded-full">
    <span>SKIP</span>
    <span>➔</span>
  </button>
  <Link to="/new">
  {/* NEXT Button  */}
  <button className="bg-yellow-400 text-blue-900 font-semibold py-2 px-8 rounded-full flex items-center space-x-2 w-35">
    <span>NEXT</span>
    <span>➔</span>
  </button>
  </Link>
  
  </div>
      </div>
        </div>
    )
}
export default AlmostDone