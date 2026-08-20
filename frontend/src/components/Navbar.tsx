import { useState } from 'react';
import reactLogo from '../assets/react.svg'
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="flex justify-between mt-2">
            <Link to="/" className="flex gap-4 items-center">
                <h1 className="text-2xl font-bold">YaarJob</h1>
                <img src={reactLogo} className="logo react" alt="React logo" />
            </Link>
            <button
            className="md:hidden inblock"
            onClick={() => setIsOpen(!isOpen)}
            >
            {isOpen ? "✕ " : "☰" }
            </button>
            {isOpen && (
                <>
                    <div
                    className="fixed inset-0 z-40 bg-black/40 md:hidden"
                    onClick={() => setIsOpen(false)}
                    />
                    <div className="fixed right-0 top-16 z-50 w-64 bg-white shadow-lg md:hidden">
                        <div className="flex flex-col gap-4 p-6">
                            <NavLink to="/jobs" className={({isActive}) => isActive? "font-bold text-blue-500" : "text-grey-500"}>Jobs</NavLink>
                            <NavLink to="/login" className={({isActive}) => isActive? "font-bold text-blue-500" : "text-grey-500"}>Login</NavLink>
                            <NavLink to="/dashboard" className={({isActive}) => isActive? "font-bold text-blue-500" : "text-grey-500"}>Dashboard</NavLink>
                        </div>
                    </div>
                </>
            )}
            <div className="hidden md:flex gap-4 ">
                <NavLink to="/jobs" className={({isActive}) => isActive? "font-bold text-blue-500" : "text-grey-500"}>Jobs</NavLink>
                <NavLink to="/login" className={({isActive}) => isActive? "font-bold text-blue-500" : "text-grey-500"}>Login</NavLink>
                <NavLink to="/dashboard" className={({isActive}) => isActive? "font-bold text-blue-500" : "text-grey-500"}>Dashboard</NavLink>
            </div>
        </div>
    )
}