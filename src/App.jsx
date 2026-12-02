import { API_URL } from './api'
import { useState, useEffect } from 'react'
import ApplicationForm from './components/ApplicationForm'
import ApplicationTable from './components/ApplicationTable'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

function App() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('token') !== null)
  const [applications, setApplications] = useState([])

  const triggerRefresh = () => setRefreshKey(key => key + 1)

  useEffect(() => {
    if (!isLoggedIn) return
    let cancelled = false // ignore responses that arrive after a newer request

    const fetchApplications = async () => {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/applications`, {
        headers: { "Authorization": `Bearer ${token}` }
      })
      if (cancelled) return
      if (response.status === 401) {
        // Token expired or invalid: go back to the login screen
        localStorage.removeItem('token')
        setIsLoggedIn(false)
        return
      }
      const data = await response.json()
      if (!cancelled) setApplications(data)
    }

    fetchApplications()
    return () => { cancelled = true }
  }, [isLoggedIn, refreshKey])

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Job Tracker</h1>
      {isLoggedIn ? (
        
        <>
          <Dashboard applications={applications} />
          <ApplicationForm onSubmitSuccess={triggerRefresh} />
          <ApplicationTable applications={applications} triggerRefresh={triggerRefresh}/> 
          <button  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => {
            localStorage.clear()
            setIsLoggedIn(false)
          }}>Logout</button>       
        </>
      ) : (
        <Login onLoginSuccess={() => setIsLoggedIn(true)} />
      )}
    </div>
  )
}

export default App

