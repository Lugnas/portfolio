import React from 'react'

function page() {
    return (



        <div>

            <img src="pic.jpg"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
            ></img>
            <a href='http://localhost:3000/'><span className='arrow'>&#8592;</span></a>
            <hr></hr>

            <h1 className='rubrik'>Här är några av mina projekt från github</h1>

            <div className='img' style={{ margin: "0", gap: "80px", alignItems: "center", display: "flex", justifyContent: "center" }}>

                <img className='img' style={{ width: '380px', height: '250px', marginTop: "100px", }} src="code.jpg"></img>
                <img className='img' style={{ width: '400px', height: '250px', marginTop: "100px", }} src="code3.jpg"></img>
                <div>
                    <img className='img' style={{ width: '400px', height: '250px', marginTop: "100px", }} src="code2.jpg"></img>
                </div>
            </div>


            <div className='container' >
                <a href="https://github.com/s5msepi0l/x-clone"><button className="button2">Twitter clone</button></a>
                <a href="https://github.com/Lugnas/gamejs">       <button className="button1">Gissa talet spel</button></a>
                <a href="https://github.com/Lugnas/F-rsta-lila-projekt"> <button className="button">Litet projekt</button></a>

            </div>



        </div >
    )
}

export default page