import React from 'react'

export default function page() {
    return (

        <div  >

            <img src="pic.jpg"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
            ></img>

            <div style={{ bottom: "830px", position: "absolute", left: "20px", }} >
                <a href='http://localhost:3000/'><span className='arrow'>&#8592;</span></a>

            </div>

            <div style={{ top: "100px", position: "absolute", left: "750px", fontFamily: "sans-serif", fontSize: "2rem", }}>
                <h2 >About me</h2>


            </div>
            <div style={{ top: "200px", position: "absolute", left: "750px", fontFamily: "sans-serif", fontSize: "2rem", }}>
                <p>Hej mit namn är Lukas jag är 18 år och jag studerar på optima på 3an och jag har kodat i 3 år. I den här portfolion så får ni se några av mina projekt som jag har gjort. Mina projekt som jag har gjort finns alla på github och det är några projekt som jag har gjort genom åren i skolan.</p>


            </div>
            <div style={{ top: "500px", position: "absolute", left: "750px", fontFamily: "sans-serif", fontSize: "2rem", }}>



                <li>Namn: Lukas</li>
                <li>Ålder: 18</li>
                <li>Gmail: ....</li>
                <li>Github: .....</li>
            </div>

            <div style={{
                top: "100px", left: "50px", position: "absolute", flexDirection: "column", alignItems: "center", display: "flex", justifyContent: "flex-start", margin: "0"
            }}>
                <img src="img.jpg" style={{ height: "600px", width: "630px", }}></img>
            </div>

        </div >
    )
}
