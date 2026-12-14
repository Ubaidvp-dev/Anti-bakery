import React from 'react'
import cakeIcon from '../assets/feature-icon-cake.webp';
import bowlIcon from '../assets/feature-icon-bowl.webp';
import whiskIcon from '../assets/feature-icon-whisk.webp';
import scooterIcon from '../assets/feature-icon-scooter.webp';

const featureArray = [
    {id:1,
        heading:"Freshly Baked",
        paragraph:"Every day fresh from our oven to you",
        img:cakeIcon
    },
    {id:2,
        heading:"Premium incredients",
        paragraph:"We use the finest quality incredients",
        img:bowlIcon
    },
    {id:3,
        heading:"100% Handmade",
        paragraph:"Made with care by our bakers.",
        img:whiskIcon
    },
    {id:4,
        heading:"Fast Delivery",
        paragraph:"Quick & safe delivery at your doorstep.",
        img:scooterIcon
    }
]

const Feature = () => {
  return (
    <section className='p-20'>

    <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-20 bg-lavender rounded-md'>
        {featureArray.map((e)=>{
            return(
        <div key={e.id} className='flex flex-col items-center justify-center text-center'>
            <img src={e.img} className='w-[40px] ' />
            <h1 className='mt-5'>{e.heading}</h1>
            <p>{e.paragraph}</p>
        </div>
            )
        })}
    </section>
    </section>
  )
}

export default Feature
