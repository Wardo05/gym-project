import React from 'react'

export default function Button(props) {
    const { text, onClick, disabled } = props
  return (
        <button onClick={onClick} disabled={disabled} className='mx-auto bg-blue-500 text-white px-6 py-3 rounded-lg uppercase font-semibold hover:bg-blue-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed'>
            <p>{text}</p>

        </button>
        )
}
