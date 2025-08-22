import React from 'react'
import Navbar from './Navbar'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div>
      <div className='min-h-screen flex items-center w-full overflow-hidden bg-gradient-to-tr from-[#6e2592] to-[#210b2c]'>
        <Navbar />
        <div className='mx-auto flex gap-80 flex-col md:flex-row justify-center mt-20'>
          <div className=' flex flex-col items-start text-white' data-aos="fade-right">
            <h6 className='text-1xl mb-5 font-medium'>#1 African Dropshipping App</h6>
            <h1 className='text-4xl mb-5 font-black z-10'>The Fastest Way to <br /> Start a <span className='text-[#ffd166]'>Profitable</span> <br /> Dropshipping Business</h1>
            <div className="absolute mt-23 ml-29 z-1 w-50 h-9 rounded-[50%_/_50%] outline-5 outline-amber-400 skew-4 blur-xs"></div>
            <p className='text-1xl mb-5'>Boom is the most powerful automated dropshipping software <br /> designed to streamline your online store and discover <br /> trending products to sell from thousands of dropshipping <br /> suppliers worldwide.</p>
            
            <a href="#getstarted" className='cursor-pointer rounded-3xl px-3 py-3 bg-white text-[#6e2592] font-bold'>Start Droshipping</a>
          </div>
          <div className='bg-white rounded-2xl w-80 h-80' data-aos="fade-left">
            <img src={assets.man} alt="" className=''/>
          </div>
            <div className='bg-[#BC96E6] p-5 w-50 h-20 absolute rounded-2xl top-60 right-96' data-aos="fade-right"></div>
            <div className='bg-[#FFD166] p-5 w-50 h-10 absolute rounded-full top-86 right-96  flex items-center justify-center text-[#6E2592] font-semibold' data-aos="fade-right">Top Rated Retailer</div>
            <div className='bg-[#FFD166] p-5 w-50 absolute rounded-full top-96 right-6' data-aos="fade-left"></div>
            <div className='bg-[#6E2592] p-5 w-50 absolute rounded-full top-120 right-46' data-aos="fade-left"></div>
        </div>
        <div className='container mx-auto absolute -bottom-4 left-0 right-0 flex justify-evenly items-center h-20 bg-[#ffb200] text-white rounded-ss-4xl rounded-se-4xl' data-aos="fade-up">
        {/* <div className='container mx-auto absolute bottom-0 left-0 right-0 flex justify-center items-center h-30 bg-gradient-to-b from-[#ffb200] from-60% to-[#ffd166] to-40% text-white rounded-ss-4xl rounded-se-4xl'> */}
        <div className='align-items-center flex flex-col'>
          <h1 className='text-4xl font-black flex mx-auto'>10M+</h1>
          <p>Lorem ipsum dolor</p>
        </div>
        <div className='align-items-center flex flex-col'>
          <h1 className='text-4xl font-black flex mx-auto'>10M+</h1>
          <p>Lorem ipsum dolor</p>
        </div>
        <div className='align-items-center flex flex-col'>
          <h1 className='text-4xl font-black flex mx-auto'>10M+</h1>
          <p>Lorem ipsum dolo!</p>
        </div>
        </div>
      </div>

      {/* second part */}
      <div className='bg-gray-50 flex items-center flex-col p-14 md:p-20 lg:p-32 '>
        <h1 className='text-4xl font-black text-center text-[#6e2592]'>Your all in one dropshipping solution</h1>
        <p className='text-center text-gray-600 mt-4'>Launch your business with a built store, trusted suppliers <br /> and dropship automation tools. Focus on growing your sales while we <br /> handle the rest
        </p>
        <div className="py-10 px-6 flex flex-col gap-8 mx-auto">
        {/* First Section */}
        <div className="flex flex-col md:flex-row items-center justify-between bg-[#F0F0F0] rounded-2xl shadow p-6 gap-6">
        {/* Left Text */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold text-[#6e2592] mb-3">
            Fast dropshipping fulfillment
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Deliver orders quickly with our trusted dropshipping suppliers and
            fulfillment network. Fast shipping, satisfied customers, and fewer
            refunds—no hassles, no delays.
          </p>
          <button className="bg-[#6e2592] text-[#ffd166] px-5 py-2 rounded-full transition mt-20 font-semibold cursor-pointer">
            Learn More
          </button>
        </div>
        {/* Right Card */}
        <div className="md:w-1/2 flex justify-center">
          <img src={assets.group} alt="" />
        </div>
        </div>

        {/* <div className="w-7xl py-10 px-6 flex flex-col gap-8 mx-auto mt-10 rounded-2xl"> */}
        {/* Second Section */}
        <div className="flex flex-col md:flex-row items-center justify-between bg-[#F0F0F0] rounded-2xl shadow p-6 gap-6">
          {/* Left Card */}
          <div className="md:w-1/2 flex justify-center">
            <img src={assets.group} alt="" />
          </div>
          {/* Right Text */}
          <div className="md:w-1/2">
            <h2 className="text-2xl font-bold text-[#6e2592] mb-3">
              Top-notch assistance for your dropshipping business
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              After you scale, you'll have a dedicated account manager and 24/7
              real-time chat to get the help you need whenever you need it.
            </p>
            <button className="bg-[#6e2592] text-[#ffd166] px-5 py-2 rounded-full transition font-semibold cursor-pointer">
              Learn More
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* iframepart */}
      <div className='overflow-hidden relative py-10 bg-gray-50'>
        <img src={assets.loop} alt="" className='w-1xl skew-3 absolute -mt-10'/>
        <div className='py-20 bg-[#6e2592]'>
          <div className='container mx-auto flex flex-col md:flex-row items-center justify-center py-10 gap-20 '>
          <div><iframe className='' width="560" height="315" src="https://www.youtube.com/embed/AdcUinE5iYo?si=waqipc7NgCQL6Ev7" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          <div>
            <h1 className='text-4xl font-bold text-[#ffd166] mb-15'>Grow your business with <br /> Boom!</h1>
            <h5 className='text-white mt-5 font-semibold'>Over 10 Million winning products</h5>
            <h5 className='text-white mt-5 font-semibold'>Over 10 Million winning products</h5>
            <h5 className='text-white mt-5 font-semibold'>Over 10 Million winning products</h5>
          </div>
          </div>
        </div>
        <img src={assets.loop} alt="" className='w-1xl skew-x-3 absolute -mt-10'/>
      </div>


      {/* lastpart */}
      <div className='bg-gray-50 p-10 md:p-20 lg:p-32'>
        <div className='container mx-auto flex items-center flex-col'>
          <h4 className='text-1xl font-bold text-center text-black'>E-commerce made easy</h4>
          <h1 className='text-3xl font-bold text-center text-[#6e2592]'>The simplest path to start making money online</h1>
          <p className='text-center text-black mt-3'>Between built stores, trending products, and expert coaching, <br /> we provide you everything you need to start selling.</p>
        </div>
        <div className='container mx-auto flex flex-col md:flex-row items-center justify-center space-x-10 mt-10'>
          <div className='bg-[#6e2592] rounded-2xl text-center p-5 flex flex-col items-center size-65'>
            <h1 className='text-[#ffd166] font-bold mb-3'>Create an account</h1>
            <p className='text-white'>It takes just a few seconds to create a Boom account and get access to the wide variety of tools and resources we offer.</p>
          </div>
          <div className='bg-[#6e2592] rounded-2xl text-center p-5 flex flex-col items-center size-65'>
            <h1 className='text-[#ffd166] font-bold mb-3'>Connect an account</h1>
            <p className='text-white'>Once you've set up your business, take a moment to reach us and start loading it with dropshipping products.</p>
          </div>
          <div className='bg-[#6e2592] rounded-2xl text-center p-5 flex flex-col items-center size-65'>
            <h1 className='text-[#ffd166] font-bold mb-3'>Select products</h1>
            <p className='text-white'>With one-click imports, you may add products to your dropshipping business. Select from our inventory of more than a million products or from a list of best-selling items that is updated frequently.</p>
          </div>
          <div className='bg-[#6e2592] rounded-2xl text-center p-5 flex flex-col items-center size-65'>
            <h1 className='text-[#ffd166] font-bold mb-3'>Start shipping</h1>
            <p className='text-white'>We'll take care of the delivery after you start making sales, ensuring that items are consistently delivered to your clients' doorsteps on time and with reliability.</p>
          </div>
        </div>
        <a className='container mx-auto flex items-center justify-center mt-5 bg-[#6e2592] w-fit p-2 px-3 rounded-3xl text-white font-bold'>Try for Free</a>
      </div>
    </div>

  )
}

export default Hero
