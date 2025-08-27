import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div>
      <section className='container-fluid' style={{ width: '100%', height: "450px", backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_3Dn5wMtN3H7iBDp9PnEKLPtBEEy3lz80N9_6bEtPF1wI9MplRBkO6DEGmqm2RzJKav4&usqp=CAU")', backgroundAttachment: "fixed", backgroundPosition: 'top', backgroundSize: "cover" }} id='part1'>

        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 shadow border py-5 rounded my-5 text-center " style={{ backgroundColor: "rgb(255,255,255,0.3)" }} >
            <h3>Designed to get hired .</h3>
            <h4>Your skills , your story your next job - all in one .</h4>
            <Link to={'/resume'}>
              <button className='btn btn-primary'>Make your Resume</button>
            </Link>

          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>
      {/* tools */}
      <section className='tools p-5'>
        <h1 className='text-center'>Tools</h1>
        <div className='row'>
          <div className="tool-content col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new rsumes and easily edit them afterwards</p>
            <h4>Cover Letter</h4>
            <p>Easily write professional cover letter. </p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job posting </p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job application in an organized manner </p>
          </div>
          <div className="tool-image col-12 col-md-6 p-5">
            <img className='img-fluid' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlQEPmdEO0Y3FwoImOUD-6NrQtq6WsmJuAt5NSTobIBQNI94eJ8b7AjuQU7s7IHPJ8JDU&usqp=CAU " style={{ width: '100%', height: "450px" }} alt="tools" />
          </div>
        </div>

      </section>
      {/*  */}
      <section className='container-fluid' style={{ width: '100%', height: "450px", backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_3Dn5wMtN3H7iBDp9PnEKLPtBEEy3lz80N9_6bEtPF1wI9MplRBkO6DEGmqm2RzJKav4&usqp=CAU")', backgroundAttachment: "fixed", backgroundPosition: 'top', backgroundSize: "cover" }} id='part2'>

      </section>
      {/* testimony  */}
      <section className='tools p-5'>
        <h1 className='text-center my-3' >Testimonials</h1>
        <div className="row align-items center p-5">
          <div className="tool-content col-12 col-md-6 p-5">
            <h4>Trusted by professional worldwide</h4>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque, nulla tempora architecto minus aliquam excepturi quod laborum voluptates ducimus ratione assumenda quis voluptatum mollitia. Rerum obcaecati earum consequatur architecto pariatur!
            </p>
          </div>
          <div className="tool-image col-12 col-md-6">
            <div className="row">
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              {/*  */}
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>

              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              {/*  */}
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" alt="" />
              </div>

            </div>

          </div>
        </div>


      </section>

      {/*  */}

      


    </div>
  )
}

export default LandingPage