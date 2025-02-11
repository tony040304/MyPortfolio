import React, {useState} from 'react'
import NavBar2 from '../NavBar2'

const FreeProjects = () => {
const [freeLancer, setFreeLancer] = useState(false)

const handleFreeLancer = () => {
  setFreeLancer(!freeLancer)
}

  return (
    <>
      <NavBar2/>
      <div className='FreeProjects'>
        <div className='FreeLanceContainer'>
          <h6>Estudio MMep is a Windows executable created for a group of lawyers. Its main function is to keep a record of clients. The clients go through three stages.</h6>
          <h6>The first stage is when the person is not yet a client. Lawyers have some information about them and need to talk to them to convert them into clients.</h6>
          <h6>Then, we have the "Clients" tab, where the person has officially become a client. Here, lawyers can track important dates and information. This is also where they start the court file.</h6>
          <h6>The last tab is "Sisfe." Here, lawyers manage the procedural status of clients. In this tab, they can upload files to speed up certain processes.</h6>
          <h6>Additionally, the admin can create lawyer profiles, keep a record of bills, and access a tab to view clients who are in the collection stage.</h6>
          <h6>(This video uses a fake database because it handles sensitive information.)</h6>
          <button className='FreeLanceButton' onClick={handleFreeLancer}>See video</button>
          {freeLancer &&
          <video className='Video' controls src="/EstudioVideo.mp4">Your browser can't display the <code>video</code>.</video>}
        </div>
      </div>
    </>
  )
}

export default FreeProjects