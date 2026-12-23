import React from 'react'
import Journey from '../components/journey/Journey'
import BuildersLog from '../components/home/BuildersLog'
import About from '../components/home/About'
import Contact from '../components/Contact'

// The journey through both worlds, then the sections people come back for.
const Home = () => (
  <>
    <Journey />
    <BuildersLog />
    <About />
    <Contact />
  </>
)

export default Home
