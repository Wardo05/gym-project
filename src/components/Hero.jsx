import React from 'react'
import Button from './Button'
export default function Hero() {
    function scrollToGenerator(){
        document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' })
    }

  return (
    <div className='min-h-screen flex flex-col gap-18 items-center justify-center text-center max-w-[800px] w-full mx-auto'>
        <div className='flex flex-col gap-4 p-4'>
            <p>
                ITS TIME TO GET
            </p>
            <h1 className='uppercase font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl'>
                HUGE
            </h1>
        </div>
        <p className='text-sm md:text-base font-light'>
            I herby acknowledge my commitment to fitness and health. I accept all risk of becoming the local fitness champio which might lead to sever body dismorphia.
        </p>
        <Button text={"get started"} onClick={scrollToGenerator}></Button>
    </div>
  )
}
