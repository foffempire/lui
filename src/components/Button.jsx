import React from 'react'
import { Link } from 'react-router-dom'

const Button = ({label, path, target=''}) => {
  return (
    <Link to={path} className="inline-block bg-primary hover:bg-primary text-white py-2 px-6 rounded transition duration-300" target={target}>
        {label}
    </Link>
  )
}

export default Button