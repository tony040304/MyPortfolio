import React from 'react'

const BackEndAccordion = () => {
  return (
    <div className="accordion accordion-flush" id="backEndAccordion">
      <div className="accordion-itemBack">
        <h2 className="accordion-header" id="backEndHeadingOne">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#backEndCollapseOne"
            aria-expanded="false"
            aria-controls="backEndCollapseOne"
          >
            CanchitasGol BackEnd
          </button>
        </h2>
        <div
          id="backEndCollapseOne"
          className="accordion-collapse collapse"
          data-bs-parent="#backEndAccordion"
        >
          <div className="accordion-body">
          CanchitasGol BackEnd is a web API developed with .NET that facilitates the registration of soccer fields and users.
                            Its purpose is to help users find available soccer fields to book and enjoy matches with friends.
        <a href="https://github.com/tony040304/ProyectoCanchitaPIII" rel="noreferrer" target='_blank' className="btn btn-info">Go to GitHub</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BackEndAccordion