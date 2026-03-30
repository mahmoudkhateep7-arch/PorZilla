import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTwitter,
  faLinkedin,
  faYoutube,
  faInstagram
} from '@fortawesome/free-brands-svg-icons';
export const Helper1 = () => {
  return (<div className="bg-ambedr-300 pt-8 flex gap-1 bg-dwhite">
    <a className="" href="https://twitter.com" target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon className="	text-[#1DA1F2] text-3xl" icon={faTwitter} />
    </a>

    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon className="	text-[#0A66C2] text-3xl" icon={faLinkedin} />
    </a>

    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon className="	text-[#FF0000] text-3xl" icon={faYoutube} />
    </a>

    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon className="text-[#E4405F] text-3xl" icon={faInstagram} />
    </a>

  </div>)
}
export default function About() {
  return (
    <section className={`  bg-fixed  bg-[url('./imgs/images/background.jpeg')] bg-no-repeat bg-cover bg-center`}>
      <div className="bg-yellow-5d00  pt-40 sm:pt-0 text-white  min-h-screen  justify-center items-center sm:w-1/2 flex   ">
        <div className="flex flex-col  bg-admber-950  gap-3">
          <h1 className="bg-amberx-700 text-2xl font-medium ">Hello, I'm Mahmoud </h1>
          <h2 className="text-[#4e9eff] text-3xl md:text-5xl">Web developer</h2>
          <h3 className="text-2xl lg:text-4xl pb-8 first-letter:text-6xl first-letter:text-orange-400 ">I make web applications</h3>
          <Link className="flex  bg-[#054089] w-fit py-1 px-3 rounded-2xl text-2xl hover:bg-[#0d71ec] hover:scale-110 transition-all duration-300" to={'/projects'}>View my work</Link>
          <Helper1></Helper1>
        </div>
      </div>
    </section>
  )
}