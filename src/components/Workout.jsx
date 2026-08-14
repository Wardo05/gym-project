import React from 'react'
import SectionWrapper from './SectionWrapper'

export default function Workout(props) {
  const { workout } = props

  if (!workout || workout.length === 0) {
    return null
  }

  return (
    <SectionWrapper id={"workout"} header={"your workout"} title={['Let\'s', 'get', 'swole']}>
      <div className='flex flex-col gap-6'>
        {workout.map((exercise, index) => (
          <div key={index} className='bg-slate-950 border border-blue-400 rounded-lg p-4 flex flex-col gap-2'>
            <div className='flex items-center justify-between'>
              <h3 className='capitalize text-lg sm:text-xl font-semibold'>{exercise.name}</h3>
              <span className='uppercase text-xs text-blue-400'>{exercise.muscle}</span>
            </div>
            {exercise.variant && (
              <p className='capitalize text-sm text-slate-400'>Variant: {exercise.variant}</p>
            )}
            <p className='text-sm sm:text-base'>{exercise.variantDescription || exercise.description}</p>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm mt-2'>
              <p><span className='text-slate-400'>Sets:</span> {exercise.sets}</p>
              <p><span className='text-slate-400'>Reps:</span> {exercise.reps}</p>
              <p><span className='text-slate-400'>Rest:</span> {exercise.rest}s</p>
              <p><span className='text-slate-400'>Tempo:</span> {exercise.tempo}</p>
            </div>
            {exercise.substitutes && exercise.substitutes.length > 0 && (
              <p className='text-xs text-slate-400 capitalize'>Substitutes: {exercise.substitutes.join(', ')}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
