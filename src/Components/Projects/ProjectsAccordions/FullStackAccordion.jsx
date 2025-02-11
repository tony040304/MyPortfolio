import React from "react";
import '../../../Style/Projects.css'

const FullStackAccordion = () => {
  return (
    <div className="accordion accordion-flush" id="fullStackAccordion">
      <div className="accordion-item">
        <h2 className="accordion-header" id="fullStackHeadingOne">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#fullStackCollapseOne"
            aria-expanded="false"
            aria-controls="fullStackCollapseOne"
          >
            FindYourClub BackEnd
          </button>
        </h2>
        <div
          id="fullStackCollapseOne"
          className="accordion-collapse collapse"
          data-bs-parent="#fullStackAccordion"
        >
          <div className="accordion-body">
          FindYourClub BackEnd is a web API developed with .NET that facilitates the registration of players and teams from regional leagues in Argentina.
          Its primary purpose is to help players find teams where they can play and to assist teams in discovering new players to join their roster.
          <a href="https://github.com/tony040304/FindYourClubBkEnd" rel="noreferrer" target='_blank' className="btn btn-info">Go to GitHub</a>
          </div>
        </div>
      </div>
      <div className="accordion accordion-flush" id="fullStackAccordion">
      <div className="accordion-item">
        <h2 className="accordion-header" id="fullStackHeadingTwo">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#fullStackCollapseTwo"
            aria-expanded="false"
            aria-controls="fullStackCollapseTwo"
          >
            FindYourClub FrontEnd
          </button>
        </h2>
        <div
          id="fullStackCollapseTwo"
          className="accordion-collapse collapse"
          data-bs-parent="#fullStackAccordion"
        >
          <div className="accordion-body">
          FindYourClub FrontEnd is a web application built with React, which communicates with the FindYourClub BackEnd to provide players and teams from regional leagues in Argentina the ability to register.
          Through this platform, players can find teams to play for, and teams can search for players to add to their squad.
          <a href="https://github.com/tony040304/FindYourClub"  rel="noreferrer" target='_blank' className="btn btn-info">Go to GitHub</a>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default FullStackAccordion;