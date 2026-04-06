import React from 'react'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Section from './components/Section'
import Aside from './components/Aside'
import Footer from './components/Footer'
import "./App.css"

const App = () => {
  return (
    <div className="container">
      <Navbar />

      <main className="main-layout">
        <div className="content">
          <Main />
          <Section />
        </div>

        <Aside />
      </main>

      <Footer />
    </div>
  )
}

export default App