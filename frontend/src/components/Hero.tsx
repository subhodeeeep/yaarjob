import { Link } from "react-router";

export default function Hero() {
    return (
        <>
         <h1>Find the right talent. Find the right opportunity.</h1>
         <div className="flex gap-4 mt-4">
            <button className="bg-blue-500 text-white px-4 py-2 rounded"> <Link to="/jobs">Find Jobs</Link></button>
            <button className="bg-green-500 text-white px-4 py-2 rounded">Hire Employees</button>
         </div>
        </>
    )
}