import { MdOutlineShield } from "react-icons/md";
import { FiMail, FiLock, FiSun, FiMoon, FiUser, FiPhone} from "react-icons/fi";
import { FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Register =({isDark,setIsDark})=>{

    const navigate = useNavigate();

    return(
<div className="bg-white dark:bg-gray-950 min-h-screen flex items-center justify-center py-10">   
    <button
        onClick={() => setIsDark(!isDark)}
        className="absolute top-4 right-4 bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-full"
      >
        {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
      </button>
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg shadow-md w-96 p-10">
        <div className="flex items-center justify-center">
            <MdOutlineShield size={40} className="text-teal-500"/>
        </div>
        <h1 className="text-center text-gray-900 dark:text-white font-bold text-2xl mb-2">ElderShield</h1>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
          Register with ElderShield
        </p>

        <div className="flex items-center border border-teal-600 rounded-md mb-4 bg-white dark:bg-gray-800">
          <FiUser className="text-teal-600 ml-3" size={18} />
          <input
            type="text"
            placeholder="Full Name"
            className="p-2 w-full bg-transparent dark:text-white dark:placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex items-center border border-teal-600 rounded-md mb-4 bg-white dark:bg-gray-800">
          <FiMail className="text-teal-600 ml-3" size={18} />
          <input
            type="email"
            placeholder="Email"
            className="p-2 w-full bg-transparent dark:text-white dark:placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex items-center border border-teal-600 rounded-md mb-4 bg-white dark:bg-gray-800">
          <FiPhone className="text-teal-600 ml-3" size={18} />
          <input
            type="tel"
            placeholder="Phone Number"
            className="p-2 w-full bg-transparent dark:text-white dark:placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex items-center border border-teal-600 rounded-md mb-6 bg-white dark:bg-gray-800">
          <FiLock className="text-teal-600 ml-3" size={18} />
          <input
            type="password"
            placeholder="Password"
            className="p-2 w-full bg-transparent dark:text-white dark:placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex items-center border border-teal-600 rounded-md mb-6 bg-white dark:bg-gray-800">
          <FiLock className="text-teal-600 ml-3" size={18} />
          <input
            type="password"
            placeholder="Confirm Password"
            className="p-2 w-full bg-transparent dark:text-white dark:placeholder-gray-400 outline-none"
          />
        </div>

        <button className="bg-teal-600 hover:bg-teal-700 text-white rounded-md px-4 py-2 w-full font-bold">
          Register
        </button>

        <div className="flex items-center my-4">
  <hr className="flex-grow border-gray-300 dark:border-gray-700" />
  <span className="mx-3 text-gray-500 dark:text-gray-400 text-sm">or continue with</span>
  <hr className="flex-grow border-gray-300 dark:border-gray-700" />
</div>

        {/* Social Login Buttons */}
      <div className="flex gap-3">
        <button className="flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 rounded-md p-2 w-full hover:bg-gray-100 dark:hover:bg-gray-800">
        <img 
          src="https://www.svgrepo.com/show/475656/google-color.svg" 
          className="w-5 h-5" 
        />
        <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">Google</span>
      </button>
        <button className="flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 rounded-md p-2 w-full hover:bg-gray-100 dark:hover:bg-gray-800">
          <FaApple className="text-gray-800 dark:text-white" size={18} />
          <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">Apple</span>
        </button>
      </div>

    <div className="text-right mb-4">
          <button className="text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-500 font-medium mt-2" onClick={()=>{navigate("/login")}}>
            Already have an account? Login
          </button>
        </div>
      </div>

      
       </div>
    );
}
export default Register;