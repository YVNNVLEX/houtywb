import './App.css'
import './components/navbar'
import houty_intro from './assets/video/houty_intro.mp4'
import image from './assets/images/hero.png'
import { Navbar } from './components/navbar'

function App() {

  return (
    <>
      <div className='static h-screen w-screen'>
          <video src={houty_intro} autoPlay muted
            className='absolute top-0 left-0 h-screen w-screen object-cover'
          ></video>
          <div className='relative z-2 flex flex-col items-center h-screen text-white text-center'>
            <Navbar />
            <div className='self-center'>
              <img src={image} alt="Hero" className='w-30' />
              <h1 className='text-center'>
                LA <span>CREATIVITE</span> AU SERVICE <br />
                DE LA <span>SOLIDARITE</span>
              </h1>
            </div>
          </div>
      </div>
      
    </>
      
  )
}

export default App
