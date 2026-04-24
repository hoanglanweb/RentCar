import React from 'react'
import { Link } from 'react-router-dom'


function Logo() {
    return (
        <span className="text-xl font-semibold text-red-500">
            <Link to="/">RentalCar</Link>
        </span>
    )
}

export default Logo