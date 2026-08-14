import React, { useState } from 'react'
import SectionWrapper from './SectionWrapper'
import { WORKOUTS } from '../utils/swoldier'
import { SCHEMES } from '../utils/swoldier'
import { generateWorkout } from '../utils/swoldier'
import Button from './Button'

function Header(props){
    const {index, title, description} = props
    return (
        <div className='flex flex-col gap-4'>
            <div className='flex items-center justify-center gap-2'>
                <p className='text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-400'>{index}</p>
                <h4 className='text-xl sm:text-2xl md:text-3xl'>{title}</h4>
            </div>
            <p className='text-sm sm:text-base mx-auto'>{description}</p>
        </div>
    )
}

export default function Generator(props) {
    const { setWorkout } = props
    const [showModal, setShowModal] = useState(false)
    const [poison, setPoison] = useState('individual')
    const [muscles, setMuscles] = useState([])
    const [goal, setGoal] = useState('strength_power')

    function toggleModal(){
        setShowModal(!showModal)
    }

    function handleGenerateWorkout(){
        if (muscles.length === 0) return
        setWorkout(generateWorkout(poison, muscles, goal))
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.getElementById('workout')?.scrollIntoView({ behavior: 'smooth' })
            })
        })
    }

    function updateMuscles(muscleGroup){

        if(muscles.includes(muscleGroup)){
            setMuscles(muscles.filter(val => val !== muscleGroup))
            return
        }

        if(muscles.length > 2){
            return 
        }

        if (poison !== 'individual'){
            setMuscles([muscleGroup])
            setShowModal(false)
            return
        }



        setMuscles([...muscles, muscleGroup])
        if (muscles.length === 3){
            setShowModal(false)
        }
    }


    return (

    <SectionWrapper id={"generator"} header={"generate your workout"} title={['It\'s', 'that', 'easy']}>
        <Header index={"01"} title={"Choose your workout type"} description={"Select your workout Split."} />
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
            {Object.keys(WORKOUTS).map((type, typeIndex) => {
                return (
                    <button onClick={() => 
                        setPoison(type)
                    } className={'bg-slate-950 border duration-200 hover:border-blue-600 py-3 rounded-lg' + (poison === type ? ' border-blue-600' : ' border-blue-400')} key={typeIndex}>
                        <p className='capitalize'>{type.replaceAll('_', ' ')}</p>
                    </button>
                )
            })}
        </div>

        <Header index={"02"} title={"Choose your workout intensity"} description={"Select the Muscles to target"} />
        <div className='bg-slate-950 border border-solid border-blue-400 rounded-lg flex flex-col'>
            <button onClick={toggleModal} className='relative p-3 flex items-center justify-center'>
                <p className='capitalize'>{muscles.length === 0 ? 'Select muscles groups' : muscles.join(' ')}</p>
                <i className='fa-solid absolute right-3 top-1/2 -translate-y-1/2 fa-caret-down'></i>
            </button>
            {showModal && (
                <div className='flex flex-col p-3'>
                    {(poison === 'individual' ? WORKOUTS[poison] : Object.keys(WORKOUTS[poison])).map((muscleGroup, muscleGroupIndex) => {
                        return (
                            <button onClick={() => updateMuscles(muscleGroup)} key={muscleGroupIndex} className={'hover:text-blue-400 duration-200' +
                                (muscles.includes(muscleGroup) ? ' text-blue-400' : ' ')
                            }>
                                <p className='uppercase'>{muscleGroup.replaceAll('_', ' ')}</p>
                            </button>
                        )
                    })}

                </div>
            )}
        </div>       

        <Header index={"03"} title={"Choose your workout type"} description={"Select the type of workout you want to generate, such as strength training, cardio, or athlete"} />
        <div className='grid grid-cols-3 gap-4'>
            {Object.keys(SCHEMES).map((scheme, schemeIndex) => {
                return (
                    <button onClick={() => 
                        setGoal(scheme)
                    } className={'bg-slate-950 border duration-200 hover:border-blue-600 py-3 rounded-lg' + (scheme === goal ? ' border-blue-600' : ' border-blue-400')} key={schemeIndex}>
                        <p className='capitalize'>{scheme.replaceAll('_', ' ')}</p>
                    </button>
                )
            })}
        </div>
        <Button text={"generate workout"} onClick={handleGenerateWorkout} disabled={muscles.length === 0}></Button>
    </SectionWrapper>


    )
}
