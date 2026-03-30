import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faVideo, faGraduationCap } from '@fortawesome/free-solid-svg-icons';

const Services = () => {
  const data = [
    {
      icon: faEdit,
      title: "Script Writing",
      desc: "Research and write scripts for different topics that can then be directly recorded for video production"
    },
    {
      icon: faVideo,
      title: "Video Production",
      desc: "Record and shoot videos taking into consideration proper settings, followed by production & post-production work"
    },
    {
      icon: faGraduationCap,
      title: "Curriculum Development",
      desc: "Develop complete curriculums for various technical topics to produce digital transformative courses"
    }
  ];

  return (
    <div id='services' className='pt-56 sm:pt-24 flex flex-col gap-10 '>
      <h2 className='flex justify-center items-center text-3xl lg:text-5xl  text-blue-600 '>Services</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mx-auto  bg-amber-700 w-fit gap-8 p-8    '>
        {data.map((objItem) => {
          return (
            <div key={objItem.title} className='bg-white cursor-pointer p-4 h-80 max-w-80 flex flex-col items-center justify-center text-center gap-8 lg:hover:scale-105 duration-300 '>
              <div>
                <FontAwesomeIcon className='text-7xl text-blue-600' icon={objItem.icon}></FontAwesomeIcon>
              </div>
              <h3 className='text-blue-600'>{objItem.title}</h3>
              <p>{objItem.desc}</p>

            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Services;
