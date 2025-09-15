import React from "react";
import { Link } from "react-router-dom";

function LoginPage() {




return (
    <>
      <div>
        <div className="flex flex-wrap items-center justify-center mt-10">
            <div><img src="/Images/images 1.png"/></div>
            </div>
            <div className="text-center">
               <h1 className="text-[40px] font-medium font-serif font-bold text-blue-900">Easy School Management</h1>
            
            
        </div>
        
          <div className="flex flex-col items-center space-y-6 p-6 rounded-md w-fit mx-auto">
      {/* Progress Circles */}
      <div className="flex space-x-4">
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-blue-900"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-blue-900"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
      </div>
      </div>

      <div className="flex items-center justify-center gap-3 text-blue-900 font-medium">
        <div className="w-3 h-3"><img src="Images/images 4.jpg"/></div>
        <p>Accept Terms & Conditions</p>
      </div>
     <div className="flex space-x-4 items-center justify-center mt-10">
   {/* Already Have an Account Button  */}
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold py-2 px-4 rounded-full">
    Already Have an Account
  </button>

   {/* NEXT Button  */}
  <Link to="/login">
  <button className="bg-yellow-400 text-blue-900 font-semibold py-2 px-4 rounded-full flex items-center space-x-2 w-30">
    <span>NEXT</span>
    <span>➔</span>
  </button>
  </Link>
</div>
         
      </div>
    </>
);
}

export default LoginPage;