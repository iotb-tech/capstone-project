import React from "react";
import { Link } from "react-router-dom";

function EditInfo(){

    return(
        <div>
            <div className="h-screen bg-[url(../Images/Images6.png)] bg-cover bg-center">
             <div class="absolute inset-0 bg-black opacity-50"></div>
            <div class=" relative z-10 max-w-4xl mx-auto bg-white rounded px-5">
  <h2 class="text-2xl font-semibold mb-2">Edit Student</h2>
  
    <form class="bg-white p-3 rounded-lg space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-15">
    {/* <!-- Name Fields --> */}
    <div className=" gap-4 border-1 px-5 py-2">
      <input type="text" placeholder="First Name" className="input" />
    </div>
    <div className="border-1 px-5 py-2">
        <input type="text" placeholder="Last Name" className="input" />
    </div>
    {/* <!-- Email & Gender --> */}
    <div className="border-1 px-5 py-2">
      <input type="email" placeholder="Email" class="input" />
    </div>
    <select className="input border-1 px-5 py-2">
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

    {/* <!-- Parents' Names --> */}
    <div className="border-1 px-2 py-2">
      <input type="text" placeholder="Father's Name" className="input" />
    </div>
    <div className="border-1 px-2 py-2">
        <input type="text" placeholder="Mother's Name" className="input" />
    </div>
    {/* <!-- Dates --> */}
    <div className=" border-1 px-2 py-2">
      <input type="Date of Birth" placeholder="Date of Birth" className="input" />  
    </div>
    
    {/* <!-- User Type & Department --> */}
    <div className=" border-1 px-2 py-2 gap-4">
      <select className="input">
        <option>Student</option>
        <option>Admin</option>
      </select>
      <input type="text" placeholder="User type" className="input" />
    </div>
    <div className="border-1 px-2 py-2">
      <input type="Joining Date" placeholder="Joining Date" className="input" />  
    </div>
    <div className="border-1 px-2 py-2">
      <input type="text" placeholder="Department" className="input" />  
    </div>
    {/* <!-- Address --> */}
    <textarea placeholder="Permanent Address" className="input h-20 border-1 px-2"></textarea>
    <input type="tel" placeholder="Phone Number" className="input border-1" />
    <div className="flex items-center space-x-2">
      <input type="checkbox" id="sameAddress" />
      <label for="sameAddress" className="text-sm">Same As Permanent Address</label>
    </div>
    <textarea placeholder="Correspondence Address" className="input h-20 border-1"></textarea>

    {/* <!-- Phone --> */}
    

    {/* <!-- Buttons --> */}
    <Link to='/inquiry'>
    <div className="flex items-center space-x-4">
      <button type="reset" className="btn border-1 border-yellow-400 w-30 rounded-full text-gray-800">RESET</button>
      <button type="submit" className="btn bg-yellow-400 rounded-full w-30 text-white">SAVE</button>
    </div>
    </Link>
    
    </div>
  </form>
  
     </div>
        </div>
        </div>
    )
}
export default EditInfo