import React from 'react'
import { PiFileCssBold } from "react-icons/pi";
import { TbFileTypeHtml } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { SiCsharp } from "react-icons/si";
import { AiOutlineDotNet } from "react-icons/ai";
import { SiMicrosoftsqlserver } from "react-icons/si";
import { SiMysql } from "react-icons/si";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Style/Knowledge.css'
import NavBar2 from './NavBar2';


const Knowledge = () => {
    return (
        <div>
          <NavBar2 />
          <div className='div'>
            <div className='knowledge'>
              <div className='knowledgePair'>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <PiFileCssBold className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated"></div>
                    </div>
                  </div>
                </div>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <TbFileTypeHtml className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "orangered" }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='knowledgePair'>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <IoLogoJavascript className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "#EFD81D" }}></div>
                    </div>
                  </div>
                </div>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <FaReact className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "rgb(19,153,196)" }}></div>
                    </div>
                  </div>
                </div>
              </div>
              </div>
              <div className='knowledge2'>
              <div className='knowledgePair'>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <SiCsharp className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "#A47DDD" }}></div>
                    </div>
                  </div>
                </div>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <AiOutlineDotNet className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "#5A2C8D" }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='knowledgePair'>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <SiMicrosoftsqlserver className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "#EFD81D" }}></div>
                    </div>
                  </div>
                </div>
                <div className='knowledgeCard'>
                  <div className='innerCard'>
                    <SiMysql className='icon' />
                    <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ "backgroundColor": "#086690" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
      
      
}

export default Knowledge