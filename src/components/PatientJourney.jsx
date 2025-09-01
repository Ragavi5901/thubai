import React from "react";
import PatientJourneyDesktop from "./PatientJourneyDesktop";
import PatientJourneyMobile from "./PatientJourneyMobile";
import "./patientJourney.css";

const PatientJourney = () => {
  return (
    <>
  <div className="hidden lg:block ">
  <PatientJourneyDesktop />
</div>
<div className="block sm:block">
  <PatientJourneyMobile />
</div>



    </>
  );
};

export default PatientJourney;
