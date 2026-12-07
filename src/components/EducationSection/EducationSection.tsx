import React from "react";
import Reveal from "../Reveal/Reveal";

import { education } from "../../api/resume";

const EducationSection: React.FC = () => {
  return (
    <section className="wpo-resume-section wpo-education-section" id="education">
      <div className="container">

        {/* TITLE */}
        <div className="wpo-section-title">
          <h2 className="poort-text poort-in-right">Học vấn</h2>
        </div>

        {/* TIMELINE */}
        <div className="resume-timeline">
          {education.map((edu) => (
            <Reveal key={edu.id}>
              <div className="timeline-item">
                <div className="timeline-head">
                  <h3>{edu.school}</h3>
                  <span className="timeline-date">{edu.duration}</span>
                </div>
                <h4>{edu.program}</h4>
                <p>{edu.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default EducationSection;
