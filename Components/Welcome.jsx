import React from "react";
import { Link } from "react-router-dom";

function Welcome() {

    return(
        <div>
            <div className="h-screen bg-[url(../Images/main.jpg)] bg-cover bg-center">

            <div className="flex items-center justify-center mx-5">
<div className="mt-5">
        <img className="w-150 h-130 object-fit" src="Images/main.jpg"/>
        
        </div>
        <div className="flex flex-col items-center px-8 py-12 bg-white mt-5 h-130">
        
      {/* <!-- Tabs -- */}
      <div>
        <div className="flex space-x-4 mb-6">
        <button className="bg-yellow-400 text-blue-900 font-semibold py-2 px-8 rounded-full flex items-center space-x-2 w-30">Login</button>
       <Link to='/reg'><button className="text-gray-500 hover:text-yellow-500">Register</button></Link> 
      </div>

      {/* <!-- Welcome Message -- */}
      <h2 className="text-5xl font-bold mb-4 text-gray-700">Welcome</h2>
      <p className="text-[14px] mt-[-15px] mx-3"> Please login to your account</p>
      {/* <!-- Form -- */}
      <form className="w-full max-w-sm space-y-4">
        <input type="text" placeholder="Username or Email" class="w-full px-4 py-2 mt-5 focus:outline-none focus:ring-2 focus:ring-yellow-500" />
        <input type="password" placeholder="Password" class="w-full px-4 py-2 mt-5 focus:outline-none focus:ring-2 focus:ring-yellow-500" />

        <div class="flex items-center justify-between">
          <a href="#" className="text-sm text-blue-900 hover:underline">Forgot Password?</a>
          <Link to='/page'>
          <button className="bg-yellow-400 text-blue-900 font-semibold rounded-full mx-5 py-2 px-8 flex items-center space-x-2 w-30">
    <span>OK</span>
    <span>➔</span>
  </button></Link>
        </div>
         {/* <!-- Extra Links -- */}
      <div className="mt-6 text-sm text-gray-600">
        <button className="flex items-center justify-center rounded-full bg-gray-200 w-60">
          <a href="#" className="hover:underline text-yellow-500">Register your School in Our Apps</a>
        </button>
        
      </div>

      <div className="mt-2 text-xs text-gray-400">
        Terms and Conditions & Privacy Policy
      </div>
        </form>
        </div>
      </div>
      </div>
     
        </div>
     </div>
    )
}
export default Welcome