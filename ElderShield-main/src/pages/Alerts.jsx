import { FiBell } from "react-icons/fi";
import { useState } from "react";

  const alertsData = [
  { id: 1, type: 'warning', category: 'Activity', message: 'No activity detected for 3 hours', time: '2 hrs ago' },
  { id: 2, type: 'success', category: 'Medication', message: 'Morning medication taken on time', time: '4 hrs ago' },
  { id: 3, type: 'emergency', category: 'Emergency', message: 'Fall detected! Automatic call triggered', time: '6 hrs ago' },
  { id: 4, type: 'warning', category: 'Sleep', message: 'Irregular sleep pattern detected', time: 'Yesterday' },
  { id: 5, type: 'success', category: 'Activity', message: 'Daily step goal achieved!', time: 'Yesterday' },
  { id: 6, type: 'warning', category: 'Medication', message: 'Evening medication not taken', time: 'Yesterday' },
  { id: 7, type: 'emergency', category: 'Emergency', message: 'Elder unresponsive for 30 minutes', time: '2 days ago' },
  { id: 8, type: 'success', category: 'Sleep', message: 'Good sleep quality detected', time: '2 days ago' },
]
const Alerts = () => {


  const [activeTab, setActiveTab] = useState('All')

  const filteredAlerts = activeTab === 'All' 
  ? alertsData 
  : alertsData.filter(alert => 
      alert.type === activeTab.toLowerCase()
    )
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8 ">
      <div className="flex gap-2  items-center">
      <FiBell size={28} className="text-teal-600 " />
      <h1 className="text-gray-900 dark:text-white font-bold text-3xl mb-2">Alerts</h1>
      </div>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Stay informed about your loved ones' health status</p>

        

      <div className="flex gap-2 mb-6">
        {['All', 'Warning', 'Success', 'Emergency'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`${activeTab === tab ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'} rounded-md px-4 py-2 font-bold capitalize`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>
        {filteredAlerts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center mt-10">No alerts to display</p>
        ) : (
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div key={alert.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`inline-block w-3 h-3 rounded-full mr-2 ${alert.type === 'warning' ? 'bg-yellow-500' : alert.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{alert.category}</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</span>
                </div>
                <p className="mt-2 text-gray-800 dark:text-gray-200">{alert.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>





    </div>
  )
}

export default Alerts;