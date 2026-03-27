import { useState } from "react";
import { FiActivity } from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { FaPills } from 'react-icons/fa'

const activityData = [
  { day: 'Mon', steps: 4200 },
  { day: 'Tue', steps: 3800 },
  { day: 'Wed', steps: 5100 },
  { day: 'Thu', steps: 2900 },
  { day: 'Fri', steps: 4500 },
  { day: 'Sat', steps: 6200 },
  { day: 'Sun', steps: 3600 },
]

const heartData = [
  { day: 'Mon', avg: 72, min: 58, max: 90 },
  { day: 'Tue', avg: 75, min: 60, max: 95 },
  { day: 'Wed', avg: 70, min: 55, max: 88 },
  { day: 'Thu', avg: 78, min: 62, max: 98 },
  { day: 'Fri', avg: 71, min: 57, max: 89 },
  { day: 'Sat', avg: 68, min: 54, max: 85 },
  { day: 'Sun', avg: 73, min: 59, max: 92 },
]

const medicationData = [
  { name: 'Aspirin 75mg', time: '8:00 AM', status: 'taken' },
  { name: 'Metformin 500mg', time: '1:00 PM', status: 'taken' },
  { name: 'Amlodipine 5mg', time: '8:00 PM', status: 'missed' },
]

const sleepData = [
  { day: 'Mon', hours: 7, deep: 2, light: 5 },
  { day: 'Tue', hours: 6, deep: 1.5, light: 4.5 },
  { day: 'Wed', hours: 8, deep: 3, light: 5 },
  { day: 'Thu', hours: 5, deep: 1, light: 4 },
  { day: 'Fri', hours: 7, deep: 2.5, light: 4.5 },
  { day: 'Sat', hours: 9, deep: 3, light: 6 },
  { day: 'Sun', hours: 6, deep: 2, light: 4 },
]

const HealthDetails = () => {
  const [activeTab, setActiveTab] = useState('sleep')

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-2 gap-2">
          <FiActivity size={28} className="text-teal-600" />
          <h1 className="text-gray-900 dark:text-white font-bold text-3xl">Health Insights</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Monitor health of your loved ones</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {['sleep', 'activity', 'heart', 'medication'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`${activeTab === tab ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'} rounded-md px-4 py-2 font-bold capitalize`}
          >
            {tab === 'heart' ? 'Heart Rate' : tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>

        {/* ===== SLEEP TAB ===== */}
        {activeTab === 'sleep' && (
          <div>
            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Avg Sleep', value: '7.0 hrs' },
                { label: 'Deep Sleep', value: '2.1 hrs' },
                { label: 'Light Sleep', value: '4.9 hrs' },
              ].map((stat, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-100 dark:border-gray-800">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-gray-900 dark:text-white text-xl font-bold mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-4">Sleep This Week</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={sleepData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                  <Line type="monotone" dataKey="hours" stroke="#0D9488" strokeWidth={2} dot={false} name="Sleep (hrs)" />
                  <Line type="monotone" dataKey="deep" stroke="#024943" strokeWidth={2} dot={false} name="Deep Sleep" />
                  <Line type="monotone" dataKey="light" stroke="#9df4ed" strokeWidth={2} dot={false} name="Light Sleep" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ===== ACTIVITY TAB ===== */}
        {activeTab === 'activity' && (
          <div>
            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Avg Steps', value: '4,250' },
                { label: 'Active Mins', value: '45 mins' },
                { label: 'Distance', value: '2.8 km' },
              ].map((stat, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-100 dark:border-gray-800">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-gray-900 dark:text-white text-xl font-bold mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-4">Activity This Week</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                  <Line type="monotone" dataKey="steps" stroke="#0D9488" strokeWidth={2} dot={false} name="Steps" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ===== HEART RATE TAB ===== */}
        {activeTab === 'heart' && (
          <div>
            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Average', value: '72 bpm' },
                { label: 'Minimum', value: '58 bpm' },
                { label: 'Maximum', value: '95 bpm' },
              ].map((stat, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-100 dark:border-gray-800">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-gray-900 dark:text-white text-xl font-bold mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-4">Heart Rate This Week</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={heartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                  <Line type="monotone" dataKey="avg" stroke="#0D9488" strokeWidth={2} dot={false} name="Avg BPM" />
                  <Line type="monotone" dataKey="max" stroke="#EF4444" strokeWidth={2} dot={false} name="Max BPM" />
                  <Line type="monotone" dataKey="min" stroke="#3B82F6" strokeWidth={2} dot={false} name="Min BPM" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ===== MEDICATION TAB ===== */}
        {activeTab === 'medication' && (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
            <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-4">Medication Schedule</h2>
            <div className="flex flex-col gap-4">
              {medicationData.map((med, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <FaPills className="text-teal-600" size={20} />
                    <div>
                      <p className="text-gray-900 dark:text-white font-medium">{med.name}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">{med.time}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${med.status === 'taken' ? 'bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300' : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'}`}>
                    {med.status === 'taken' ? '✅ Taken' : '❌ Missed'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default HealthDetails;