import React from 'react'
import { PiFileCssBold } from "react-icons/pi";
import { TbFileTypeHtml } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { SiCsharp } from "react-icons/si";
import { AiOutlineDotNet } from "react-icons/ai";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Style/Knowledge.css'
import NavBar2 from './NavBar2';


const Knowledge = () => {
  return (
    <div>
        <NavBar2/>
        <div className='knowledge'>
            <div className='knowledgeCard'>
                <div className='innerCard'>
                    <PiFileCssBold className='icon' />
                    <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-bar progress-bar-striped progress-bar-animated" style={{"width": "85%"}}></div>
                    </div>
                </div>
            </div>
            <div className='knowledgeCard'>
                <div className='innerCard'>
                    <TbFileTypeHtml className='icon' />
                    <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-bar progress-bar-striped progress-bar-animated" style={{"width": "85%", "backgroundColor": "orangered"}}></div>
                    </div>
                </div>
            </div>
        </div>
        <div className='knowledge'>
            <div className='knowledgeCard'>
                <div className='innerCard'>
                    <IoLogoJavascript className='icon' />
                    <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-bar progress-bar-striped progress-bar-animated" style={{"width": "75%", "backgroundColor": "#EFD81D"}}></div>
                    </div>
                </div>
            </div>
            <div className='knowledgeCard'>
                <div className='innerCard'>
                    <FaReact className='icon' />
                    <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-bar progress-bar-striped progress-bar-animated" style={{"width": "90%", "backgroundColor": "rgb(19,153,196)"}}></div>
                    </div>
                </div>
            </div>
        </div>
        <div className='knowledge'>
            <div className='knowledgeCard'>
                <div className='innerCard'>
                    <SiCsharp className='icon' />
                    <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-bar progress-bar-striped progress-bar-animated" style={{"width": "90%", "backgroundColor": "#A47DDD"}}></div>
                    </div>
                </div>
            </div>
            <div className='knowledgeCard'>
                <div className='innerCard'>
                    <AiOutlineDotNet className='icon' />
                    <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-bar progress-bar-striped progress-bar-animated" style={{"width": "90%", "backgroundColor": "#5A2C8D"}}></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Knowledge