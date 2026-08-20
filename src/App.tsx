
import Header from './components/Header'
import LoginPage from './features/authentication/login-page/LoginPage'
import Dashboard from './features/dashboard/components/Dashboard'

function App() {

  return (
    <div>
      <Header title = "FlowForge" 
      userName = 'Shubham'/>

      <Dashboard />
      <LoginPage />
    </div>
  )
}

export default App
