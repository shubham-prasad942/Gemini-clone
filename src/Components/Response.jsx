import React from 'react'

const Response = ({text}) => {
  return (
    <div className='h-auto w-auto p-2 items-center rounded-xl pl-7'>
         <p className='text-lg text-gray-900'>{text}</p>
    </div>
  )
}

export default Response