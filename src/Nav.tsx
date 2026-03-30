import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <header className="fixed gap-2.5 h-52  sm:h-20  sm:gap-0 py-2.5 flex   flex-col sm:flex-row top-0 bg-[#f0f0f0] w-full right-0 left-0 z-50 ">
      <div className="   uppercase font-bold  text-[28px] sm:w-1/2 flex  items-center justify-center text-[#3a6cf4]">
        <Link className=" hover:text-[#601cfc] duration-300" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }} to={'/'}>Mahmoud </Link>

      </div>
      <nav className="text-[#3a6cf4] sm:flex-row flex-col py-4  sm:w-1/2 flex justify-center gap-3 md:gap-10 items-center">
        <a className="text-xl font-medium hover:text-[#601cfc] duration-300" href={'#services'}>Services</a>
        <a className="text-xl font-medium hover:text-[#601cfc] duration-300" href={'#projects'}>Projects</a>
        <a className="text-xl font-medium hover:text-[#601cfc] duration-300" href={'#contact'}>Contact</a>

      </nav>
    </header>
  )
}