import React from 'react'
import '../../../Style/Projects.css'

const FrontEndAccordion = () => {
  return (
    <div className="accordion accordion-flush" id="frontEndAccordion">
      <div className="accordion-itemFront">
        <h2 className="accordion-header" id="frontEndHeadingOne">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#frontEndCollapseOne"
            aria-expanded="false"
            aria-controls="frontEndCollapseOne"
          >
            CanchitasGol FrontEnd
          </button>
        </h2>
        <div
          id="frontEndCollapseOne"
          className="accordion-collapse collapse"
          data-bs-parent="#frontEndAccordion"
        >
          <div className="accordion-body">
          CanchitasGol FrontEnd is a web application built with React that interacts with a fake API to retrieve and send data.
                                 Its main function is to help users find available soccer fields to book and enjoy matches with friends.
          <a href="https://github.com/salinasariel/TUP-LC3TT-G13" rel="noreferrer" target='_blank' className="btn btn-info">Go to GitHub</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FrontEndAccordion