import React from 'react'
import cupCake from '../assets/bestseller-cupcake.webp'
import cheeseCake from '../assets/bestseller-cheesecake.webp'
import chocolateBrownie from '../assets/bestseller-brownie.webp'
import classicDoughnut from '../assets/bestseller-doughnut.webp'
import {cakes} from '../lib/cakes'

const bestsellerArray = [
    {id:1,
        img:cupCake,
        name:"Chocolate Cupcake",
        price:"$2.50"
    },
    {id:2,
        img:cheeseCake,
        name:"Berry Cheesecake",
        price:"$3.75"
    },
    {id:3,
        img:chocolateBrownie,
        name:"Chocolate Brownie",
        price:"$2.99"
    },
    {id:4,
        img:classicDoughnut,
        name:"Classic Doughnut",
        price:"$1.99"
    }

];

const Bestseller = () => {
  return (
    <section>
        <div className='flex justify-between px-25'>
            <h1 className='text-4xl'>Our Bestsellers</h1>
            <button className='btn-primary px-7 py-3 rounded-full text-sm font-semibold'>View All</button>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-4 p-25 gap-5'>

        {bestsellerArray.map((e)=>(
           
        <div key={e.id} className='border border-muted flex flex-col gap-3 rounded-md'>
            <img src={e.img}/>
            <div className='flex justify-between p-2 items-center'>

            <div>
                 <h1>{e.name}</h1>
                 <p>{e.price}</p>
            </div>
            <span className="material-symbols-outlined bg-primary text-white p-3 rounded-full text-center">
                shopping_cart
            </span>
            </div>
        </div>
        ))}
        </div>
    </section>
  )
}

export default Bestseller
