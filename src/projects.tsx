import work1 from './imgs/images/work1.jpg'
import work2 from './imgs/images/work2.jpg'
import work3 from './imgs/images/work3.jpg'
import work4 from './imgs/images/work4.jpg'
import work5 from './imgs/images/work6.jpg'
import work6 from './imgs/images/work5.jpg'

export default function Projects() {
  const portfolioData = [
    {
      id: 1,
      imgUrl: work1,
      category: "Script Writing & Video Production",
      title: "DEV BOOKS",
      actionText: "MORE DETAILS"
    },
    {
      id: 2,
      imgUrl: work2,
      category: "Script Writing & Video Production",
      title: "365 DAYS W/FB",
      actionText: "MORE DETAILS"
    },
    {
      id: 3,
      imgUrl: work3,
      category: "Script Writing & Video Production",
      title: "FREECODECAMP",
      actionText: "MORE DETAILS"
    },
    {
      id: 4,
      imgUrl: work4,
      category: "Script Writing & Video Production",
      title: "CONTENT STRATEGY",
      actionText: "MORE DETAILS"
    },
    {
      id: 5,
      imgUrl: work5,
      category: "Script Writing & Video Production",
      title: "POST PRODUCTION",
      actionText: "MORE DETAILS"
    },
    {
      id: 6,
      imgUrl: work6,
      category: "Script Writing & Video Production",
      title: "CHANNEL GROWTH",
      actionText: "MORE DETAILS"
    }
  ];
  return (
    <div id='projects' className='pt-56 sm:pt-24 sm:px-12 p-3'>
      <h2 className='flex justify-center items-center text-3xl lg:text-5xl   text-blue-600 '>Projects</h2>
      <div className='grid w-fit bg-ambder-400 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto py-12'>
        {portfolioData.map((objItem) => {
          return (
            <div key={objItem.id} className='bg-white cursor-pointer   overflow-hidden flex flex-col  lg:hover:scale-105 duration-300 '>
              <img className='flex' src={objItem.imgUrl} alt="" />
              <p className='p-4'>{objItem.category}</p>
              <div className='p-4 flex justify-between  '>
                <span>{objItem.title}</span>
                <span>{objItem.actionText}</span>

              </div>
            </div>
          )
        })}
      </div>

    </div>

  )
}