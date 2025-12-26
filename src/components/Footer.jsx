import logo from '../assets/logo.png'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
     <footer className="bg-gray-900 text-white py-9">
          <div className="text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Love University International.</p>
          </div>
      </footer>
  )
}

export default Footer