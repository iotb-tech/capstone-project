import React from "react";
import { Link } from "react-router-dom";

function Payment() {
     
    return(
    <div>
        <div className="mx-10 my-10">
            <div className=" text-blue-900 text-[30px] font-bold"><h1>Setup your Account</h1></div>
                 <div className="flex space-x-13 mt-5">    
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">1
              <div class="w-70 h-1 bg-yellow-500 mt-[-10px]"></div>

        </div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">2</div>
        <div className="w-9 h-9 rounded-full bg-yellow-400 text-center pt-1 text-white font-bold">3</div>
        <div className="w-9 h-9 rounded-full bg-blue-900 text-center pt-1 text-white font-bold">4</div>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-bold mt-3 mx-[-20px] text-blue-900">
        <p>Basic Information</p>
        <p>Choose Plan</p>
        <p>Select Payment</p>
        <p>Finish</p>
      </div>
      <div>
        <div className="flex items-center justify-between">
            <div class="max-w-md p-6">
  <h2 class="text-xl font-semibold mb-4 text-blue-900">Choose Payment Method</h2>
  <div>
    {/* <!-- G Pay -- */}
    <label className="flex items-center p-3 cursor-pointer">
      <input type="radio" name="payment" value="gpay" className="form-radio text-blue-600" />
      <img src="/Images/download 1.png" alt="G Pay" className="w-6 h-6 ml-4" />
      <span className="text-[20px]">Pay</span>
    </label>
  </div>
    
    <div>
        <label className="flex items-center p-3 cursor-pointer ">
      <input type="radio" name="payment" value="paytm" className="form-radio text-blue-600" />
      <img src="Images/download 2.png" alt="Paytm" className="w-10 h-8 ml-4" />
    </label>
    </div>
    {/* <!-- Paytm --> */}
    
    <div>
        <label className="flex items-center p-3 cursor-pointer">
      <input type="radio" name="payment" value="visa" className="form-radio text-blue-600" />
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="VISA" className="w-7 h-5 ml-4" />
    </label>
    </div>
    {/* <!-- VISA -- */}
    
</div>
      <div>
   <form className="max-w-2xl p-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
    {/* <!-- First Name  */}
    <div>
      <label for="firstName" className="block text-sm font-medium text-gray-700 mb-1"></label>
      <input type="text" id="firstName" name="firstName" className="placeholder w-full border border-gray-300 rounded-md px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="fisrt Name" />
    </div>

    {/* <!-- Last Name  */}
    <div>
      <label for="lastName" className="block text-sm font-medium text-gray-700 mb-1"></label>
      <input type="text" id="lastName" name="lastName" className="placeholder w-full border border-gray-300 rounded-md px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Last Name" />
    </div>

    {/* <!-- Address  */}
    <div>
      <label for="text" className="block text-sm font-medium text-gray-700 mt-[-5px]"></label>
      <input type="text" id="address" name="address" className="placeholder w-full border border-gray-300 rounded-sm px-1 py-7 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Address"/>
    </div>

    {/* <!-- country  */}
    <div>
      <label for="country" className="block text-sm font-medium text-gray-700 mt-[-5px]"></label>
      <input type="country" id="country" name="country" className="placeholder w-full border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Country" />
    </div>

    {/* <!-- card number  */}
    <div>
      <label for="number" className="block text-sm font-medium text-gray-700 mt-[-5px]"></label>
     <input type="card number" id="card number" name="card number" className="placeholder w-full border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Card Number" />
    </div>

     {/* city */}
    <div>
      <label for="city" className="block text-sm font-medium text-gray-700 mt-[-50px]"></label>
      <input type="City" id="city" name="city" class="placeholder w-full border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="City" />
    </div>

    {/* card number */}
    <div>
      <label for="number" className="block text-sm font-medium text-gray-700 mt-[-5px]"></label>
      <input type="cardnumber" id="cardnumber" name="cardnumber" className="placeholder w-full border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Card Number" />
    </div>
    {/* cvv */}
    <div>
      <label for="number" className="block text-sm font-medium text-gray-700 mt-[-50px]"></label>
      <input type="cvv" id="cvv" name="cvv" className="placeholder w-full border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="CVV" />
    </div>
    {/* expiry date*/}
    <div className=""> 
      <label for="expity date" className="block text-sm font-medium text-gray-700 mt-[-5px]"></label>
      <input type="date" id="expiry date" name="expiry date" className="placeholder w-full border border-gray-300 rounded-sm px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Expiry Date" />
    </div>

  </div>

</form>
  </div>
</div>
        </div>
        <div className="flex items-center justify-end gap-4 mt5 mr-20 ">
             {/* skip button  */}
          <button className="bg-white border-2 border-yellow-400 text-blue-900 font-semibold py-2 px-10 rounded-full">
            <span>SKIP</span>
            <span>➔</span>
          </button>
          <Link to="/method">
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
export default Payment