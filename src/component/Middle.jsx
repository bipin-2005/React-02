import React from 'react'

const Middle = () => {
  return (
    <div>
      <div className='flex flex-wrap mt-15'>
        <div className=" w-2/5 p-12">
          <h1 className=" text-6xl font-bold">Prospective Customer Segmentation</h1>
          <div className='font-semibold mt-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis cum reiciendis amet exercitationem aliquam velit, officiis iste accusantium accusamus in ut, eum facere, deserunt corporis.</div>
        </div>
        <div className="flex flex-wrap justify-center items-center text-center w-3/5 gap-5 ">
          <div className=' relative w-50 h-120 rounded-2xl '>
            <img src="\public\img1.jpg" alt="Photo-1" className='w-full h-full object-cover rounded-2xl' />
            <div className='flex justify-center items-center absolute inset-0 rounded-full bg-white w-10 h-10 m-2'>1</div>
            <div className="text-white mt-70 absolute inset-0 flex flex-wrap font-semibold text-left p-2" >Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore facilis nam animi consequatur voluptatem a dignissimos!</div>
            <div className='m-5 bg-purple-300 rounded-3xl p-2 h-10 mt-109 inset-0 absolute'>Know More</div>
          </div>
          <div className=' relative w-50 h-120 rounded-2xl'>
            <img src="\public\img2.jpg" alt="Photo2" className='w-full h-full object-cover rounded-2xl' />
            <div className='flex justify-center items-center absolute inset-0 rounded-full bg-white w-10 h-10 m-2'>2</div>
            <div className="text-white mt-70 absolute inset-0 flex flex-wrap font-semibold text-left p-2" >Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore facilis nam animi consequatur voluptatem a dignissimos?</div>
            <div className='m-5 bg-pink-300 rounded-3xl p-2 h-10 mt-109 inset-0 absolute'>Know More</div>
          </div>
          <div className=' relative w-50 h-120 rounded-2xl'>
            <img src="\public\img3.jpg" alt="photo3" className='w-full h-full object-cover rounded-2xl' />
            <div className='flex justify-center items-center absolute inset-0 rounded-full bg-white w-10 h-10 m-2'>3</div>
            <div className="text-white mt-70 absolute inset-0 flex flex-wrap font-semibold text-left p-2" >Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore facilis nam animi consequatur voluptatem a dignissimos! </div>
            <div className='m-5 bg-red-300 rounded-3xl p-2 h-10 mt-109 inset-0 absolute'>Know More</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Middle
