import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import hero_banner from '../../assets/hero_banner.jpeg'
import herotitle from '../../assets/herotitle.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitileCards/TitleCards'
import  Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className='home'>

      <Navbar />

      <div className="hero">
        <img src={hero_banner} alt="" className='banner-img' />
        <div className="hero-caption">
          <img src={herotitle} alt="" className='caption-img' />
          <p>Two former friends become enemies in a kingdom torn by power struggles. Betrayal, bloodshed and a shaky alliance decide the fate of the realm in 
            this gripping tale of loyalty and treachery.</p>
          <div className="hero-btns">
            <button className='btn'><img src={play_icon} alt="" />Play</button>
            <button className='btn dark-btn'><img src={info_icon} alt="" />More Info</button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
          <TitleCards title={"Blockbuster Movies"} category={"top_rated"}/>
          <TitleCards title={"Only on Netflix"} category={"popular"}/>
          <TitleCards title={"Upcoming"} category={"upcoming"}/>
          <TitleCards title={"Top Pics for You"} category={"now_playing"}/>

      </div>
      < Footer/>
    </div>
  )
}

export default Home
