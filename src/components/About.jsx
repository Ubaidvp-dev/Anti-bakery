import React from 'react'
import { Handshake, Heart ,Award,} from 'lucide-react'

const aboutArray = [
    {id:1,
        title:"Quality",
        description:"We never compromise on quality.",
        icon:Award,
    },
    {id:2,
        title:"Passion",
        description:"Baking is not just our business, it's our passion.",
        icon:Heart,
    },
    {id:3,
        title:"Trust",
        description:"Thousands trust us for their sweet celebrations",
        icon:Handshake,
    }
]

const About = () => {
  return (
    <section className='grid grid-col-1 md:grid-col-3'>
      <div>
        <h1>About Us</h1>
        <h2>The Heart Behind<br/>Every Bake</h2>
        <p>
            At Anti, we believe that the best
            moments in life are sweet. Our mission
            is to create baked goodies that bring 
            people together and make every moment 
            special.
        </p>
        <button>Learn More About Us</button>
      </div>

      <div>
    <img/>
      </div>

      <div>
        {aboutArray.map((e)=>(
             <div key={e.id}>
                <div className="p-3 rounded-full bg-lavender text-primary shrink-0">
                <e.icon className="w-6 h-6"/>
              </div>
            <div>
                <h1>{e.title}</h1>
                <p>{e.description}</p>
            </div>
        </div>
        ))}
      </div>
    </section>
  )
}

export default About
