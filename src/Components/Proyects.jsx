import React from 'react'
import NavBar2 from './NavBar2'
import FindYourClub from './Img/FindYourClub.png'
import Canchitasgol from './Img/Canchitasgol.png'
import '../Style/Proyects.css'

const Proyects = () => {
  return (
    <div>
        <NavBar2/>
        <div className='containerDad'>
            <div className='container'>
                <div className='card-container'>
                    <div className="card" >
                        <img src={FindYourClub} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <h5 className="card-title">FindYourClub BackEnd</h5>
                            <p className="card-text">FindYourClub BackEnd is a web API developed with .NET that facilitates the registration of players and teams from regional leagues in Argentina.
                                 Its primary purpose is to help players find teams where they can play and to assist teams in discovering new players to join their roster.</p>
                            <a href="https://github.com/tony040304/FindYourClubBkEnd" rel="noreferrer" target='_blank' className="btn btn-info">Ir a GitHub</a>
                        </div>
                    </div>
                </div>
                <div className='card-container'>
                    <div className="card">
                        <img src={FindYourClub} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <h5 className="card-title">FindYourClub FrontEnd</h5>
                            <p className="card-text">FindYourClub FrontEnd is a web application built with React, which communicates with the FindYourClub BackEnd to provide players and teams from regional leagues in Argentina the ability to register.
                                 Through this platform, players can find teams to play for, and teams can search for players to add to their squad.</p>
                            <a href="https://github.com/tony040304/FindYourClub"  rel="noreferrer" target='_blank' className="btn btn-info">Ir a GitHub</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='container'>
                <div className='card-container'>
                    <div className="card2">
                        <img src={Canchitasgol} className="card-img-top" alt="..."/>
                        <div className="card-body2">
                            <h5 className="card-title">CanchitasGol BackEnd</h5>
                            <p className="card-text">CanchitasGol BackEnd is a web API developed with .NET that facilitates the registration of soccer fields and users.
                            Its purpose is to help users find available soccer fields to book and enjoy matches with friends.
                            </p>
                            <a href="https://github.com/tony040304/ProyectoCanchitaPIII" rel="noreferrer" target='_blank' className="btn btn-info">Ir a GitHub</a>
                        </div>
                    </div>
                </div>
                <div className='card-container'>
                    <div className="card2">
                        <img src={Canchitasgol} className="card-img-top" alt="..."/>
                        <div className="card-body2">
                            <h5 className="card-title">CanchitasGol FrontEnd</h5>
                            <p className="card-text">CanchitasGol FrontEnd is a web application built with React that interacts with a fake API to retrieve and send data.
                                 Its main function is to help users find available soccer fields to book and enjoy matches with friends.
                            </p>
                            <a href="https://github.com/salinasariel/TUP-LC3TT-G13" rel="noreferrer" target='_blank' className="btn btn-info">Ir a GitHub</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Proyects