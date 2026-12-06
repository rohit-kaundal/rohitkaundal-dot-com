import React from 'react'
import HomeHero from '../components/home/HomeHero'
import Worlds from '../components/home/Worlds'
import NowBuilding from '../components/home/NowBuilding'
import BuildersLog from '../components/home/BuildersLog'
import About from '../components/home/About'
import Contact from '../components/Contact'

const Home = () => (
  <>
    <HomeHero />
    <Worlds />
    <NowBuilding />
    <BuildersLog />
    <About />
    <Contact />
  </>
)

export default Home
