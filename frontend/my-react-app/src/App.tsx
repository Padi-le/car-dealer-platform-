import './App.css'
import Home from './home/home'
import Cars from './cars/cars'
import Parts from './parts/parts'
import Profile from './profile/profile'

function App() {
  if (window.location.pathname === '/cars') {
    return <Cars />
  }
  if(window.location.pathname === '/parts'){
    return <Parts />
  }

  if (window.location.pathname === '/') {
    return <Home />
  }
  if (window.location.pathname === '/profile') {
  return <Profile />
  }
  return (
    <main className="home">
      <h1>Page not found</h1>
      <a href="/">Return Home</a>
    </main>
  )
}

export default App