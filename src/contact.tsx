import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

export default function Contact() {
  const data = [
    {
      icon: faPhone,
      title: "Phone",
      desc: '012020303'
    },
    {
      icon: faEnvelope,
      title: "Email",
      desc: 'mahmoud@gmail.com'
    }
  ];
  return (
    <div id='contact' className='pt-56 sm:pt-24 flex flex-col gap-10 pb-12 '>
      <h2 className='flex justify-center items-center text-3xl lg:text-5xl  text-blue-600 '>Contact</h2>
      <div className=' flex justify-center items-center flex-wrap gap-8 p-4'>
        {data.map((oItem) => {
          return (
            <div key={oItem.title} className='bg-white w-56 flex flex-col justify-center items-center p-3 gap-2 lg:hover:scale-105 duration-300 lg:cursor-pointer'>
              <FontAwesomeIcon className='text-7xl text-blue-600' icon={oItem.icon}></FontAwesomeIcon>
              <h4 className='pt-5 text-2xl'>{oItem.title}</h4>
              <p>{oItem.desc}</p>
            </div>
          )
        })}
      </div>

    </div>
  )
}