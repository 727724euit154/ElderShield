import { useState } from 'react'
import { FiUser, FiMail, FiPhone, FiEdit, FiPlus } from 'react-icons/fi'
import { MdOutlineShield } from 'react-icons/md'

const Profile = () => {
  const [activeTab, setActiveTab] = useState('family')

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <FiUser size={28} className="text-teal-600" />
          <h1 className="text-gray-900 dark:text-white font-bold text-3xl">Profile</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your profile and elder person details
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {['family', 'elder'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`${activeTab === tab ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'} rounded-md px-4 py-2 font-bold capitalize`}
          >
            {tab === 'family' ? '👤 My Profile' : '👴 Elder Profile'}
          </button>
        ))}
      </div>

      {/* Family Profile Tab */}
      {activeTab === 'family' && (
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">
          
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-3xl">
              R
            </div>
            <div>
              <h2 className="text-gray-900 dark:text-white font-bold text-2xl">Rithish Nivash</h2>
              <p className="text-teal-600 font-medium">Family Member</p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              { icon: <FiUser size={18} />, label: 'Full Name', value: 'Rithish Nivash M' },
              { icon: <FiMail size={18} />, label: 'Email', value: 'rithish@example.com' },
              { icon: <FiPhone size={18} />, label: 'Phone', value: '+91 82200 02293' },
            ].map((item, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2 text-teal-600 mb-2">
                  {item.icon}
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{item.label}</span>
                </div>
                <p className="text-gray-900 dark:text-white font-medium">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Edit Button */}
          <button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg font-medium">
            <FiEdit size={18} />
            Edit Profile
          </button>

        </div>
      )}

      {/* Elder Profile Tab */}
      {activeTab === 'elder' && (
        <div>
          {/* Elder Card */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6 mb-6">
            
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-3xl">
                M
              </div>
              <div>
                <h2 className="text-gray-900 dark:text-white font-bold text-2xl">Mary (Grandma)</h2>
                <p className="text-teal-600 font-medium">Elder Person</p>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                { icon: <FiUser size={18} />, label: 'Full Name', value: 'Mary Johnson' },
                { icon: <FiPhone size={18} />, label: 'Phone', value: '+91 98765 43210' },
                { icon: <FiUser size={18} />, label: 'Age', value: '72 years' },
              ].map((item, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2 text-teal-600 mb-2">
                    {item.icon}
                    <span className="text-gray-500 dark:text-gray-400 text-sm">{item.label}</span>
                  </div>
                  <p className="text-gray-900 dark:text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Medical Conditions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-100 dark:border-gray-700 mb-6">
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">Medical Conditions</p>
              <div className="flex gap-2 flex-wrap">
                {['Diabetes', 'Hypertension', 'Arthritis'].map((condition, index) => (
                  <span key={index} className="bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full text-sm font-medium">
                    {condition}
                  </span>
                ))}
              </div>
            </div>

            {/* Edit Button */}
            <button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg font-medium">
              <FiEdit size={18} />
              Edit Elder Profile
            </button>

          </div>

          {/* Add Elder Button */}
          <button className="flex items-center gap-2 border-2 border-dashed border-teal-600 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900 px-6 py-4 rounded-xl w-full justify-center font-medium">
            <FiPlus size={20} />
            Add Another Elder Person
          </button>

        </div>
      )}

    </div>
  )
}

export default Profile