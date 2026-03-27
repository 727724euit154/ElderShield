import { FiActivity, FiBell, FiHeart, FiMoon } from 'react-icons/fi'
import { FaPills } from 'react-icons/fa'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useState, useEffect } from 'react'
import { ref, onValue } from 'firebase/database'
import { db } from '../../firebase'
// Dummy health trend data
const healthData = [
  { day: 'Mon', sleep: 7, activity: 60 },
  { day: 'Tue', sleep: 6, activity: 45 },
  { day: 'Wed', sleep: 8, activity: 70 },
  { day: 'Thu', sleep: 5, activity: 30 },
  { day: 'Fri', sleep: 7, activity: 55 },
  { day: 'Sat', sleep: 9, activity: 80 },
  { day: 'Sun', sleep: 6, activity: 50 },
]

// Dummy alerts
const recentAlerts = [
  { id: 1, type: 'warning', message: 'No activity detected for 3 hours', time: '2 hrs ago' },
  { id: 2, type: 'success', message: 'Medication taken on time', time: '4 hrs ago' },
  { id: 3, type: 'warning', message: 'Irregular sleep pattern detected', time: 'Yesterday' },
  { id: 4, type: 'success', message: 'Daily step goal achieved', time: 'Yesterday' },
]



const Dashboard = () => {
  const [liveSteps, setLiveSteps] = useState(0);
  const [isLoading , setIsLoading] = useState(true);
  useEffect(() => {
  const today = new Date().toISOString().split('T')[0];
  const userId="test-elder-001";
  const stepRef = ref(db, `users/${userId}/daily/${today}/steps`);

  const unsubscribe = onValue(stepRef, (sanpshot) => {
    const steps = sanpshot.val()||0;
    setLiveSteps(steps);
    
  });

  const timeoutId = setTimeout(() => {
    setIsLoading(false);
  }, 5000); // 5 seconds timeout

  return () => {
    unsubscribe();
    clearTimeout(timeoutId);
  };
},[]);
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Good Morning, Rithish! 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Monitoring: <span className="text-teal-600 font-medium">Mary (Grandma)</span>
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <FiHeart size={24} />, label: 'Heart Rate', value: '72 bpm', status: 'Normal', color: 'text-red-500' },
          { icon: <FiActivity size={24} />, label: 'Activity', value: `${ liveSteps }`, status: 'Low', color: 'text-teal-500' },
          { icon: <FiMoon size={24} />, label: 'Sleep', value: '7.2 hrs', status: 'Good', color: 'text-blue-500' },
          { icon: <FaPills size={24} />, label: 'Medication', value: '2/3 taken', status: 'Pending', color: 'text-yellow-500' },
        ].map((stat, index) => (
          <div key={index} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
            <div className={`${stat.color} mb-3`}>{stat.icon}</div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
            <p className="text-gray-900 dark:text-white text-2xl font-bold mt-1">{stat.value}</p>
            <span className="text-xs text-teal-600 font-medium">{stat.status}</span>
          </div>
        ))}
      </div>

      {/* Chart + Alerts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Health Trend Chart */}
        <div className="lg:col-span-2 bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
          <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-6">
            Health Trends This Week
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={healthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sleep" stroke="#0D9488" strokeWidth={2} dot={false} name="Sleep (hrs)" />
              <Line type="monotone" dataKey="activity" stroke="#3B82F6" strokeWidth={2} dot={false} name="Activity (mins)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Alerts */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
          <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-6 flex items-center gap-2">
            <FiBell size={20} className="text-teal-600" />
            Recent Alerts
          </h2>
          <div className="flex flex-col gap-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3">
                <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${alert.type === 'warning' ? 'bg-yellow-500' : 'bg-teal-500'}`} />
                <div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{alert.message}</p>
                  <p className="text-gray-400 text-xs mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard