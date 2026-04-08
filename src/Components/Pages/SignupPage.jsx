import PageTitle from '../PageTitle'
import { FaRegCircleUser } from "react-icons/fa6";

const SignupPage = () => {
  return (
    <div className="signup_container">
      
      <div className="signup_left_part">
       <PageTitle 
       headLine_1="Create your" 
       headLine_2="PopX account"
       />
      </div>

      <div className="signup_right_part">
        <form action="">
          <div className='input_feild'>
          <label htmlFor="name">Full Name</label>
           <input id='name' type="text" placeholder="Aman" />
          </div>

          <div className="input_feild">
           <label htmlFor="phoneNumber">phone number</label>
           <input id='phoneNumber' type="text" placeholder="******1879" />
          </div>

          <div className='input_feild'>
          <label htmlFor="email">Email Address</label>
           <input id='email' type="email" placeholder="Enter Email address" />
          </div>

          <div className="input_feild">
           <label htmlFor="password">Password</label>
           <input id='password' type="password" placeholder="PopX_Pass@99" />
          </div>

          <div className="input_feild">
           <label htmlFor="comapnyName">Company name</label>
           <input id='comapnyName' type="text" placeholder="PopX..." />
          </div>

          <button type="submit">Create Account</button>
          </form>
      </div>
    </div>
  )

}

export default SignupPage