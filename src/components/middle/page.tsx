import React from 'react'



export default function Middle() {
    return (
        <div>
            <img src="pic.jpg"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
            ></img>

            <h1 className='h1'>Lukas portfolio</h1>
            <p className='p'>Här kan du läsa mer om mig 😊</p>


            <a href="http://localhost:3000/about"><button className='btn'>


                <span>Läs mer</span>

            </button></a>



        </div >
    )
}

