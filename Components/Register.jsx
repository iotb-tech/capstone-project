import React from "react";
import { Link } from "react-router-dom";

function Register(){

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
            <Link to='/new'><button className="text-gray-500 hover:text-yellow-500">Login</button></Link>
        <button className="bg-yellow-400 text-blue-900 font-semibold py-2 px-8 rounded-full flex items-center space-x-2 w-30">Register</button>
       
      </div>

      {/* <!-- Welcome Message -- */}
      <h2 className="text-5xl font-bold mb-4 text-gray-700">Welcome</h2>
      <p className="text-[14px] mt-[-15px] mx-3"> Please Register to your account</p>
      {/* <!-- Form -- */}
      <form className="w-full max-w-sm space-y-4">
        <input type="text" placeholder="Enter Your Email Address" class="w-full px-4 py-2 mt-5 focus:outline-none focus:ring-2 focus:ring-yellow-500" />
        <input type="password" placeholder="Enter Your Organisation Name" class="w-full px-4 py-2 mt-5 focus:outline-none focus:ring-2 focus:ring-yellow-500" />
        <input type="password" placeholder="Enter Your School Name" class="w-full px-4 py-2 mt-5 focus:outline-none focus:ring-2 focus:ring-yellow-500" />

   <Link to="/page">
        <div class="flex items-center justify-end">
          <button className="bg-yellow-400 text-blue-900 font-semibold rounded-full mx-5 py-2 px-8 flex items-center space-x-2 w-30">
    <p>Register</p>
  </button>
        </div>
   </Link>

        </form>
        </div>
      </div>
      </div>
     
        </div>
        </div>
    )
}
export default Register