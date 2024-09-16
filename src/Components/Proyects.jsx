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
                            <p className="card-text">FindYourClub BackEnd es una API web desarrollada con .NET que facilita el registro de jugadores y equipos de ligas regionales en Argentina.
                                Su principal función es ayudar a los jugadores a encontrar equipos en los que puedan jugar,
                                y a los equipos a descubrir nuevos jugadores para sumar a su plantel.</p>
                            <a href="https://github.com/tony040304/FindYourClubBkEnd" rel="noreferrer" target='_blank' className="btn btn-info">Ir a GitHub</a>
                        </div>
                    </div>
                </div>
                <div className='card-container'>
                    <div className="card">
                        <img src={FindYourClub} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <h5 className="card-title">FindYourClub FrontEnd</h5>
                            <p className="card-text">FindYourClub FrontEnd es una aplicación web creada con React, que se comunica con el BackEnd de FindYourClub para ofrecer a los jugadores y
                                equipos de ligas regionales de Argentina la posibilidad de registrarse.
                                A través de esta plataforma, los jugadores pueden encontrar equipos en los que jugar, y los equipos pueden buscar jugadores para incorporar.</p>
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
                            <p className="card-text">CanchitasGol BackEnd es una Api web desarrollada con .NET que facilita el registro de canchas de futbol y usuarios.
                                Su función es que los usuarios encuentren canchas disponibles para poder reservarlas y disfrutar de partido con amigos.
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
                            <p className="card-text">CanchitasGol FrontEnd es una aplicación web creada con React, que se comunica con una fake Api para recuperar y enviar los datos.
                            Su función principal es que los usuarios encuentren canchas disponibles para poder reservarlas y disfrutar de partido con amigos. 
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