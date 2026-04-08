import { Link } from 'react-router-dom'
import { Button } from '.././Button'
import PageTitle from '.././PageTitle'
import { FaRegCircleUser } from "react-icons/fa6";

export const WelcomePage = () => {
  return (
    <>
    <div className="helper_to_navigate_profile">
      <Link to="/profile_page">
        <Button btn_class='helper_icon' btn_text={<FaRegCircleUser className='helper_IKN' />} />
      </Link>
    </div>
    
    <div className='home_container'>

      <div className="left_part">
       <PageTitle 
       headLine_1="Welcome to PopX" 
       paraLine_1="Lorem ipsum dolor sit amet" paraLine_2="Consectetur adipiscing elit." 
       />
      </div>

      <div className="right_part">
        <Link to="/signup_page">
        <Button btn_class='left_btn' btn_text='Create Account' 
        />
        </Link>
        <Link to="/login_page">
        <Button btn_class='right_btn' btn_text='Already Registered? Login' 
        />
        </Link>
      </div>

    </div>
    </>
  )
}