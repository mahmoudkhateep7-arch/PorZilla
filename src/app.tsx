import { Link, Route, Routes } from "react-router-dom";
import Home from "./Home";

export default function App() {
  return (
    <div className="bg-gray-700 min-h-screen select-none">
      <Routes>
        <Route path="/" element={<Home></Home>}>
        </Route>
















        <Route path="/*" element={
          <div className="flex justify-center items-center  min-h-screen">
            <Link to={'/'} className="bg-amber-600 cursor-pointer   p-4 text-3xl">Go to Home</Link>
          </div>}>
        </Route>

      </Routes>
    </div>
  )
}