import { Link } from 'react-router'
import PageLoader from "../components/PageLoader";

const NotFoundPage = () => {
  return (
    <>
      <div className='py-12'>
          <div className='flex flex-col justify-center items-center h-[70vh]'>
              <h1 className='text-8xl text-primary font-bold'>OOPS</h1>
              <h4 className='text-xl text-primary'>Page not found</h4>
              <Link to='/' className="bg-transparent text-primary border border-primary rounded-4xl px-6 py-3 font-medium hover:bg-primary hover:text-white transition duration-300 mt-6">Go Home</Link>
          </div>
          <PageLoader />
      </div>
    </>
  )
}

export default NotFoundPage