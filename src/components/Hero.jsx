import React from 'react'
import {HeartDoodle} from './icons';

const Hero = () => {
  return (
    <section className='hero-section'>
    <div className='hero-content relative'>
      <h1>Baked with</h1>
      <HeartDoodle className='absolute w-24 top-16 left-60 text-pink'/>
      <span>Love,</span>
      <h1>Made for</h1>
      <span>You!</span>
      <p className='text-muted'>
        Every bite is a perfect blend of fresh<br/>
        ingredients and pure happiness.
      </p>
      <div className='flex gap-2 mt-5'>
        <button className='btn-primary px-8 py-3 rounded-full'>Order Now</button>
        <button className='btn outline px-8 py-3 hover:text-primary'>▶︎ Our Menu</button>
      </div>
    </div>

    <div>
      <img src='https://antibakery.vercel.app/_next/image?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FShijastk%2Fant-bakary%40main%2Fpublic%2Fimages%2Fhero-cake.jpg&w=1080&q=75' />
    </div>
    </section>
  )
}

export default Hero
