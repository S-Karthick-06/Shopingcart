import React from 'react'
import { Header } from './components'
import AllRoutes from './routes/AllRoutes'
import "./App.css"

const App = () => {
  return (
    <div className="App">
      <Header />
      <AllRoutes />
    </div>
  )
}

export default App
