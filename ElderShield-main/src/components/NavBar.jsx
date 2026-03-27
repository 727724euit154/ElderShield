import { FiHome, FiActivity, FiBell, FiMessageSquare, FiUser, FiLogOut, FiSun, FiMoon } from 'react-icons/fi'
import { MdOutlineShield } from 'react-icons/md'
import { Link } from 'react-router-dom'

const Navbar = ({ isDark, setIsDark }) => {
  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <MdOutlineShield size={28} className="text-teal-600" />
        <span className="text-gray-900 dark:text-white font-bold text-xl">ElderShield</span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-6">
        <Link to="/dashboard" className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400">
          <FiHome size={18} /> <span>Home</span>
        </Link>
        <Link to="/health" className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400">
          <FiActivity size={18} /> <span>Health</span>
        </Link>
        <Link to="/alerts" className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400">
          <FiBell size={18} /> <span>Alerts</span>
        </Link>
        <Link to="/communication" className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400">
          <FiMessageSquare size={18} /> <span>Messages</span>
        </Link>
        <Link to="/profile" className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400">
          <FiUser size={18} /> <span>Profile</span>
        </Link>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsDark(!isDark)}
          className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-full"
        >
          {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>
        <button className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-red-500">
          <FiLogOut size={18} /> <span>Logout</span>
        </button>
      </div>

    </nav>
  )
}

export default Navbar