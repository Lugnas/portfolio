"use client"
import React from 'react'

export default function Navbar() {
    return (
        <div>


            <ul className='Navbar'
            >

                <a href="http://localhost:3000/projekt" target="_blank"><button className='btn2'>Mina projekt</button></a>


                <a href="https://github.com/Lugnas/Lugnas.github.io" target="_blank"><button className='btn1'><img className='git' src="github.png"></img></button></a>
            </ul>

            <hr></hr>
        </div>
    )
}
