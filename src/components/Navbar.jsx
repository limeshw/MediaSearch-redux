import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
        <div className="bg-(--c2) py-4 px-10 flex justify-between items-center">
        <Link to={"/"} className="text-2xl font-medium">Media Search</Link>

        <div className="flex gap-5 items-center">
          <Link
            className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-3 py-1 "
            to={"/"}
          >
            Search
          </Link>
          <Link
            className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-3 py-1 "
            to={"/collection"}
          >
            Collection
          </Link>
        </div>
      </div>
  )
}

export default Navbar