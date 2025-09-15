import React from "react";
import { Link } from "react-router-dom";

function ChoosePlan() {

    return(
        <div>
            <div className="mt-2 mx-7">
                <div className=" text-blue-900 text-[30px] font-bold"><h1>Setup your Account</h1></div>
                <div className="flex space-x-13 mt-5 mx-3">  
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">1
          <div class="w-70 h-1 bg-yellow-500 mt-[-10px]"></div>  
        </div>
        <div className="w-9 h-9 rounded-full bg-yellow-400 text-center pt-1 text-white font-bold">2</div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">3</div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">4</div>
        </div> 
        <div className="flex items-center gap-4 text-[11px] font-bold mt-3 mx-[-7px] text-blue-900">
        <p>Basic Information</p>
        <p>Choose Plan</p>
        <p>Select Payment</p>
        <p>Finish</p>
      </div>
      <div className="flex items-center justify-end gap-4 mt-3 mr-30 ">
     {/* yearly button  */}
  <button className="bg-white bg-yellow-400  text-blue-900 font-semibold py-1 px-11 rounded-full">
    <span>Yearly</span>
  </button>
  {/* Monthly Button  */}
  <button className="border-2 border-yellow-400 text-blue-900 font-semibold py-1 px-7 rounded-full">
    <span>Monthly</span>
  </button>
  </div>

  <div>
    <div class="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
  {/* <!-- Plan Card -- */}
  <div className="border rounded-lg p-6 text-center shadow hover:shadow-lg transition">
    <h3 className="text-xl font-semibold mb-2">Free</h3>
     <ul className="mt-4 space-y-2 text-left">
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 1</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 3</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><span class="w-5 h-5 rounded-full bg-blue-900">✔</span> Information Feature 2</li>
    </ul>
    <div className="flex items-center gap-3 mt-3"><p className="text-gray-500 line-through">₹1000</p>
    <p className="text-3xl font-bold text-blue-900">₹1000</p></div>
  </div>

  {/* <!-- Basic Plan -- */}
  <div className="border rounded-lg p-6 text-center shadow hover:shadow-lg transition">
    <h3 className="text-xl font-semibold mb-2">Basic</h3>
     <ul className="mt-4 space-y-2 text-left">
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 1</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 3</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/images 4.jpg"/> Information Feature 2</li>
    </ul>
    <div className="flex items-center gap-3 mt-3"><p className="text-gray-500 line-through">₹1000</p>
    <p className="text-3xl font-bold text-blue-900">₹4000</p></div>
  </div>

  {/* <!-- Standard Plan (Highlighted)  */}
  <div className="border-4 border-yellow-400 rounded-lg p-6 text-center shadow-lg">
    <h3 className="text-xl font-semibold mb-2">Standard</h3>
    <ul className="mt-4 space-y-2 text-left">
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 1</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 3</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/images 4.jpg"/> Information Feature 2</li>
    </ul>
    <div className="flex items-center gap-3 mt-3"><p className="text-gray-500 line-through">₹1000</p>
    <p className="text-3xl font-bold text-blue-900">₹6000</p></div>
  </div>

  {/* <!-- Premium Plan  */}
  <div className="border rounded-lg p-6 text-center shadow hover:shadow-lg transition">
    <h3 className="text-xl font-semibold mb-2">Premium</h3>
    <ul className="mt-4 space-y-2 text-left">
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/> Information Feature 1</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/> Information Feature 3</li>
      <li className="flex items-center"><img className="w-5" src="/Images/download3.png"/>  Information Feature 2</li>
      <li className="flex items-center"><img className="w-5" src="/Images/images 4.jpg"/>  Information Feature 2</li>
    </ul>
    <div className="flex items-center gap-3 mt-3"><p className="text-gray-500 line-through">₹1000</p>
    <p className="text-3xl font-bold text-blue-900">8000</p></div>
  </div>
</div>
  </div>
  <div className="flex items-center justify-end gap-4 mt-2 mr-20">
    {/* skip button  */}
  <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold py-2 px-10 rounded-full">
    <span>SKIP</span>
    <span>➔</span>
    </button>

  <Link to={"/Pay"}> 
  {/* NEXT Button  */}
  <button className="bg-yellow-400 text-blue-900 font-semibold py-2 px-8 rounded-full flex items-center space-x-2 w-35">
    <span>NEXT</span>
    <span>➔</span>
  </button>
  </Link>

            </div>
        </div>
        </div>
    );
}
export default ChoosePlan