import React from 'react'
import Hero from '../components/Hero'
import Button from '../components/Button'
import PageLoader from "../components/PageLoader";
import about from '../assets/about.jpg'
import bg from '../assets/bg-god.jpg'
import marriage from '../assets/event-marriage.jpg'
import singles from '../assets/event-singles.jpeg'
import blogImg1 from '../assets/blogs/1.jpg'
import blogImg2 from '../assets/blogs/2.jpeg'
import blogImg3 from '../assets/blogs/3.jpg'
import { Link } from 'react-router-dom';


const blogs = [
  {
    id: 1,
    image: blogImg1,
    title: "23 Things To Do To Keep Your Husband Under The Control Of Your Love",
    url: "https://loveuniversityinternational.org/read/23-things-to-do-to-keep-your-husband-under-the-control-of-your-love/"
  },
  {
    id: 2,
    image: blogImg2,
    title: "True Love",
    url: "https://loveuniversityinternational.org/read/true-love/"
  },
  {
    id: 3,
    image: blogImg3,
    title: "Wrong Reasons for going into Relationship",
    url: "https://loveuniversityinternational.org/read/wrong-reasons-for-going-into-relationship/"
  }
]

const Home = () => {
  return (
    <div>
      <Hero />

      <section id="about" className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-24">
          <div className="flex flex-col lg:flex-row items-start gap-12">
            <div className="lg:w-1/2">
              <img src={about} alt="" />
            </div>
            <div className="lg:w-1/2">
              {/* <h2 className="text-3xl md:text-4xl text-gray-800 mb-6">About us</h2> */}
              <p className="text-gray-600 mb-4">
                Love University International came to existence when the founding members that are the five doctors have various marital issues and as such, they have no one to salvage their marital issues but rather turn to God and eventually, their marriages were sustained..
              </p>
              <p className="text-gray-600 mb-6">
                It was established by five doctors namely; Bishop DR. Henry A. Gabriel Prince Sr., Dr. Duarte Oliviera, Dr. Philip David, Dr. Sarah Baldwin and late Dr. Dave Dave.
              </p>              
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-24">
           <h2 className="text-3xl md:text-4xl text-gray-800 mb-6 text-center py-4">UPCOMING EVENTS</h2>
          <div className="flex flex-col lg:flex-row items-start gap-12">
            <div className="lg:w-1/2">
              <img src={marriage} alt="" />
              <p className='py-2'>All roads leads to Akwa Ibom come October. Be there.</p>
            </div>
            <div className="lg:w-1/2">
              <img src={singles} alt="" />
              <p className='py-2'>Program of event for the forthcoming conference and ordination. Keep the dates at heart and be there.</p>
            </div>
          </div>
        </div>
      </section>


      <div className={`py-12 lg:h-[350px] flex flex-col  justify-center items-center text-center relative px-12`} style={{backgroundImage: `url(${bg})`, backgroundPosition: 'top center'}}>
        <div className="absolute top-0 left-0 w-full h-full bg-gray-800 opacity-60"></div>
        <div className="text-white z-10 pb-6 font-semibold">What is LUI all about?</div>
        <div className="text-white text-5xl z-10 font-bold py-6">We Love God, We Believe In God</div>
        <div className="text-white z-10 italic">The main purpose of LUI is to Love. Love, Love and Love one another. God is Love.</div>
    </div>
      
      <section id="events" className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-24">
           <h2 className="text-3xl md:text-4xl text-gray-800 mb-6 text-center py-4">VIDEOS</h2>
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <div className="w-full lg:w-1/3">
              <iframe width="100%" height="315" allow="autoplay" src="https://www.youtube.com/embed/Kv-wWYFX2W0?autoplay=0&amp;mute=1" frameborder="0" allowfullscreen=""></iframe>
            </div>
            <div className="w-full lg:w-1/3">
              <iframe width="100%" height="315" allow="autoplay" src="https://www.youtube.com/embed/Or3KxuoDw9o?autoplay=0&amp;mute=1" frameborder="0" allowfullscreen=""></iframe>
            </div>
            <div className="w-full lg:w-1/3">
              <iframe width="100%" height="315" allow="autoplay" src="https://www.youtube.com/embed/CY4hIlzmprs?autoplay=0&amp;mute=1" frameborder="0" allowfullscreen=""></iframe>
            </div>
          </div>

          <div className="flex justify-center mt-9">
          <Button label='More Videos' path="https://www.youtube.com/channel/UCicSHglwJNBcG3xi-WKqsiA/videos" target="_blank" />

          </div>

        </div>
      </section>
      
      
      <section id="events" className="min-h-[95vh] py-16 bg-gray-200">
        <div className="container mx-auto px-9 md:px-20 lg:px-24">
           <h2 className="text-3xl md:text-4xl text-gray-800 mb-6 text-center py-4 uppercase">Latest Blog</h2>
          <div className="flex flex-col lg:flex-row items-start gap-12">
            {
              blogs.map(blog => <Link to={blog.url} target='_blank' className="w-full lg:w-1/3 " key={blog.id}>
              <div className="bg-white h-[420px]">
                <div className="w-full h-[220px]">
                  <img src={blog.image} alt="" className='w-full h-full object-cover'/>
                </div>
                <div className="p-5 text-lg text-gray-600">
                  {blog.title}
                </div>
                <div className="p-5">
                   <div className='text-primary'>Read More</div>
                </div>
              </div>
              
            </Link>)
            }
            
          </div>

          <div className="flex justify-center mt-9">
          <Button label='More Posts' path="https://loveuniversityinternational.org/read/blog/" target="_blank" />

          </div>

        </div>
      </section>
      <PageLoader />
    </div>
  )
}

export default Home