import { useState } from 'react'
import { FiMessageSquare, FiPhone, FiSend } from 'react-icons/fi'

const callLogData = [
  { id: 1, type: 'automatic', reason: 'Elder unresponsive for 30 minutes', time: '2 hrs ago', status: 'answered' },
  { id: 2, type: 'automatic', reason: 'Fall detected by phone sensor', time: 'Yesterday', status: 'missed' },
  { id: 3, type: 'automatic', reason: 'No activity detected for 4 hours', time: '2 days ago', status: 'answered' },
  { id: 4, type: 'automatic', reason: 'Elder unresponsive for 1 hour', time: '3 days ago', status: 'missed' },
]

const Communication = () => {
  const [activeTab, setActiveTab] = useState('messages')

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8">
      
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <FiMessageSquare size={28} className="text-teal-600" />
          <h1 className="text-gray-900 dark:text-white font-bold text-3xl">Messages and Call Log</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Message your loved one and view emergency call history
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {['messages', 'emergency'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`${activeTab === tab ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'} rounded-md px-4 py-2 font-bold capitalize`}
          >
            {tab === 'messages' ? '💬 Messages' : '📞 Emergency Log'}
          </button>
        ))}
      </div>

      {/* Messages Tab */}
{activeTab === 'messages' && (
  <div className="bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 flex flex-col h-[600px]">
    
    {/* Chat Header */}
    <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
        M
      </div>
      <div>
        <p className="text-gray-900 dark:text-white font-bold">Mary (Grandma)</p>
        <p className="text-teal-500 text-sm">● Online</p>
      </div>
    </div>

    {/* Messages Area */}
    <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto">
      
      {/* Received Message */}
      <div className="flex justify-start">
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg px-4 py-2 max-w-xs">
          <p className="text-gray-800 dark:text-gray-200 text-sm">Good morning dear! I just had my breakfast 😊</p>
          <p className="text-gray-400 text-xs mt-1">9:00 AM</p>
        </div>
      </div>

      {/* Sent Message */}
      <div className="flex justify-end">
        <div className="bg-teal-600 rounded-lg px-4 py-2 max-w-xs">
          <p className="text-white text-sm">Good morning! Did you take your medication?</p>
          <p className="text-teal-200 text-xs mt-1">9:05 AM</p>
        </div>
      </div>

      {/* Received Message */}
      <div className="flex justify-start">
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg px-4 py-2 max-w-xs">
          <p className="text-gray-800 dark:text-gray-200 text-sm">Yes I did! All 3 medicines taken ✅</p>
          <p className="text-gray-400 text-xs mt-1">9:07 AM</p>
        </div>
      </div>

      {/* Sent Message */}
      <div className="flex justify-end">
        <div className="bg-teal-600 rounded-lg px-4 py-2 max-w-xs">
          <p className="text-white text-sm">That's great! I'll check in later 💙</p>
          <p className="text-teal-200 text-xs mt-1">9:08 AM</p>
        </div>
      </div>

    </div>

    {/* Message Input */}
    <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex gap-3">
      <input
        type="text"
        placeholder="Type a message..."
        className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-teal-600"
      />
      <button className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-lg">
        <FiSend size={20} />
      </button>
    </div>

  </div>
)}

      {/* Emergency Call Log Tab */}
      {activeTab==='emergency' && (
        <div className='w-full'>
          <div className='flex items-center gap-2 mb-2'>
          <FiPhone size={28} className='text-teal-600'/>
          <h1 className='text-gray-900 dark:text-white font-bold text-2xl mb-2'>Emergency Call History</h1>
          </div>
          
          {callLogData.map((call)=>(
            <div key={call.id} className='bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg p-4 mb-3'>
              <div >
              <span className="text-gray-400 text-xs  flex justify-end">{call.time}</span>
              </div>
              <div>
                <p className='text-gray-900 dark:text-white font-bold mb-2'>{call.reason}</p>
              </div>
              <div>
              <span className={`text-sm font-medium px-2 py-1 rounded-full ${call.status === 'answered' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'}`}>
                {call.status === 'answered' ? '✅ Answered' : '❌ Missed'}
              </span>
              </div>
              

            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default Communication;