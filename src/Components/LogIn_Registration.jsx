import React, { useState } from 'react'
import "./Css/LogInReg.css"
function LogIn_Registration() {
    const[stateVarAction,setstateVarAction]=useState("LogIn")
  return (
 
    <div class="box_Container">
      <div className="navbar">
      <h3 className='text' >{stateVarAction}</h3>  
      <div class="und_" style={{}}></div>
      </div>
      <div className="input_Form">
         {stateVarAction==="LogIn"?<div></div>:<div className="Input_name">
            <img src="/Static/Images/person.png" alt="" />
            <input type="text" placeholder='Name'/>
        </div>}
       
        <div className="Input_email">
            <img src="/Static/Images/email.png" alt="" />
            <input type="text" placeholder='Email Id'/>
        </div>
        <div className="Input_password">
            <img src="/Static/Images/password.png" alt="" />
            <input type="text" placeholder='Password'/>
        </div>
       </div>
      
        <div className="forget_Pass">ForgetPassword?<span>Click Here!</span>
        </div>
        <div className="button">
          <div className={stateVarAction==="LogIn"?"click jetBlack":"click"}>Registration</div> 
           <div className={stateVarAction==="Registration"?"click jetBlack":"click" } onClick={()=>{setstateVarAction("LogIn")}}>logIn</div> 
        </div>
    </div>
   

  )
}

export default LogIn_Registration
