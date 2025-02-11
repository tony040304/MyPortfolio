import React from 'react'

const FreeLancerAccordion = () => {
  return (
    <div className="accordion accordion-flush" id="freeLanceAccordion">
      <div className="accordion-itemFront">
        <h2 className="accordion-header" id="freeLanceHeadingOne">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#freeLanceCollapseOne"
            aria-expanded="false"
            aria-controls="freeLanceCollapseOne"
          >
            Estudio MMep
          </button>
        </h2>
        <div
          id="freeLanceCollapseOne"
          className="accordion-collapse collapse"
          data-bs-parent="#freeLanceAccordion"
        >
          <div className="accordion-body">
          Estudio MMep is a windows executable created for a group of lawyers. The main function is to keep a record of clients and procedural states to speed up the work.
          <video className='Video' controls src="/EstudioMMepvideo.mp4">Tu navegador no soporta el elemento <code>video</code>.</video>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FreeLancerAccordion