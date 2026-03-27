import { useNavigate } from 'react-router-dom'
import { MdOutlineShield } from 'react-icons/md'
import { FiActivity, FiBell, FiMessageSquare, FiPhone, FiMoon, FiSun, FiCheck } from 'react-icons/fi'

const Landing = ({ isDark, setIsDark }) => {
  const navigate = useNavigate()

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">

      {/* ===== NAVBAR ===== */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <MdOutlineShield size={32} className="text-teal-600" />
          <span className="text-gray-900 dark:text-white font-bold text-2xl">ElderShield</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-full"
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button
            onClick={() => navigate('/login')}
            className="border border-teal-600 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900 px-5 py-2 rounded-lg font-medium"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/register')}
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg font-medium"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="flex flex-col items-center text-center px-6 py-24 bg-gradient-to-b from-teal-50 to-white dark:from-gray-900 dark:to-gray-950">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white max-w-3xl leading-tight mb-6">
          Proactive Health Monitoring for
          <span className="text-teal-600"> Elderly Living Alone</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mb-10">
          ElderShield keeps your loved ones safe with intelligent health monitoring, real-time alerts, and automatic emergency response — all without any wearable devices.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/register')}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-bold text-lg"
          >
            Get Started Free
          </button>
          <button
            onClick={() => navigate('/login')}
            className="border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-8 py-3 rounded-lg font-bold text-lg"
          >
            Login
          </button>
        </div>

        {/* Hero Image */}
        <div className="mt-16 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1200"
            alt="Elderly care"
            className="w-full h-80 object-cover"
          />
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="px-10 py-20 bg-white dark:bg-gray-950">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
          Everything You Need
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-12">
          Powerful features designed to keep your elderly loved ones safe
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { icon: <FiActivity size={28} />, title: "Health Monitoring", desc: "Passive sleep & activity tracking using built-in phone sensors. No wearables needed." },
            { icon: <FiBell size={28} />, title: "Smart Alerts", desc: "Real-time anomaly detection with instant notifications to family members." },
            { icon: <FiMessageSquare size={28} />, title: "Family Messaging", desc: "Stay connected with your elderly loved ones through in-app messaging." },
            { icon: <FiPhone size={28} />, title: "Auto Emergency Call", desc: "Automatic SMS and phone calls to caretakers when elder is unresponsive." },
          ].map((feature, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-teal-500 transition-all">
              <div className="text-teal-600 mb-4">{feature.icon}</div>
              <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="px-10 py-20 bg-teal-50 dark:bg-gray-900">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
          How It Works
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-12">
          Simple, powerful and completely automatic
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl mx-auto">
          {[
            { step: "01", title: "Install the App", desc: "Elderly person installs the React Native app on their phone. No extra hardware needed." },
            { step: "02", title: "Monitor Passively", desc: "App silently monitors sleep, activity and medication patterns using phone sensors." },
            { step: "03", title: "Stay Informed", desc: "Family gets real-time updates, alerts and AI-powered health insights on the dashboard." },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center max-w-xs">
              <div className="bg-teal-600 text-white text-2xl font-bold w-16 h-16 rounded-full flex items-center justify-center mb-4">
                {item.step}
              </div>
              <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="px-10 py-20 bg-white dark:bg-gray-950">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
          What Families Say
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-12">
          Real stories from families using ElderShield
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { name: "Priya S.", role: "Daughter", review: "ElderShield gives me peace of mind knowing my mother is safe even when I'm at work. The alerts are instant and accurate!" },
            { name: "Rahul M.", role: "Son", review: "My father lives alone and this app has been a lifesaver. The automatic emergency call feature is absolutely brilliant." },
            { name: "Anitha K.", role: "Granddaughter", review: "The health dashboard is so easy to use. I can see my grandmother's sleep and activity patterns at a glance!" },
          ].map((t, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-teal-500">★</span>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">"{t.review}"</p>
              <div>
                <p className="text-gray-900 dark:text-white font-bold">{t.name}</p>
                <p className="text-teal-600 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 px-10 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MdOutlineShield size={24} className="text-teal-600" />
          <span className="text-white font-bold">ElderShield</span>
        </div>
        <p className="text-sm">© 2026 ElderShield. All rights reserved.</p>
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-teal-500">Privacy</a>
          <a href="#" className="hover:text-teal-500">Terms</a>
          <a href="#" className="hover:text-teal-500">Contact</a>
        </div>
      </footer>

    </div>
  )
}

export default Landing