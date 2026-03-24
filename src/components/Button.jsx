import React from 'react'

export default function Button(props) {
    const { text } = props
  return (
        <button className=' mx-auto bg-blue-500 text-white px-6 py-3 rounded-lg uppercase font-semibold hover:bg-blue-600 transition-colors duration-300'>
            <p>{text}</p>

        </button>  
        )
}
