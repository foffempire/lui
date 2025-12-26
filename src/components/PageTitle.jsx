import React from 'react'
import bgImg from '../assets/bg-god.jpg'

const PageTitle = ({label}) => {
  return (
    <div className={`h-[350px] flex justify-center items-center relative`} style={{backgroundImage: `url(${bgImg})`, backgroundPosition: 'top center'}}>
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-60"></div>
        <div className="text-white text-3xl z-10 rock-salt-font text-center">{label}</div>
    </div>
  )
}

export default PageTitle