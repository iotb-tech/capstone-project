import React from 'react';
import './App.css'
import { Routes, Route } from 'react-router-dom';
import LoginPage from '../Components/LoginPage';
import SetUp from '../Components/SetUp';
import ChoosePlan from '../Components/ChoosePlan';
import Payment from '../Components/Payment';
import PayMethod from '../Components/PayMethod';
import AlmostDone from '../Components/AlmostDone';
import Welcome from '../Components/Welcome';
import Register from '../Components/Register';
import LandingPage from '../Components/LandingPage';
import Sessions from '../Components/Sessions';
import Dashboard from '../Components/Dashboard';
import MySchool from '../Components/MySchool';
import StudentInfo from '../Components/StudentInfo';
import EditInfo from '../Components/EditInfo';
import Inquiries from '../Components/Inquiries';



function App() {
  

  return (
    <>
      <Routes>
        <Route index element={<LoginPage/>}/>
        <Route path='/login' element={<SetUp/>}/>
        <Route path='/Plan' element={<ChoosePlan/>}/> 
        <Route path='/Pay' element={<Payment/>}/>
        <Route path='/method' element={<PayMethod/>}/>
        <Route path='/done' element={<AlmostDone/>}/>
        <Route path='/new' element={<Welcome/>}/>
        <Route path='/reg' element={<Register/>}/>
        <Route path='/page' element={<LandingPage/>}/>
        <Route path='/level' element={<Sessions/>}/>
        <Route path='/board' element={<Dashboard/>}/>
        <Route path='/school' element={<MySchool/>}/>
        <Route path='/info' element={<StudentInfo/>}/>
        <Route path='/edit' element={<EditInfo/>}/>
        <Route path='/inquiry' element={<Inquiries/>}/>
      </Routes>

     
      
    </>
  );
}

export default App
