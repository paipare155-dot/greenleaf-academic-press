import React from "react";
import {
  FileText,
  ClipboardCheck,
  FilePenLine,
  Barcode,
  BookOpen,
  Globe2,
  ArrowRight,
} from "lucide-react";

import "./PublicationProcess.css";

const process = [
  {
    icon: <FileText size={48} strokeWidth={1.5} />,
    title: "Manuscript",
    sub: "Submission",
  },
  {
    icon: <ClipboardCheck size={48} strokeWidth={1.5} />,
    title: "Review &",
    sub: "Evaluation",
  },
  {
    icon: <FilePenLine size={48} strokeWidth={1.5} />,
    title: "Editing &",
    sub: "Formatting",
  },
  {
    icon: <Barcode size={48} strokeWidth={1.5} />,
    title: "ISBN",
    sub: "Allocation",
  },
  {
    icon: <BookOpen size={48} strokeWidth={1.5} />,
    title: "Printing &",
    sub: "Publication",
  },
  {
    icon: <Globe2 size={48} strokeWidth={1.5} />,
    title: "Global",
    sub: "Distribution",
  },
];

function PublicationProcess() {
  return (
    <section className="publication">
      <div className="container">

        <div className="section-title">
          <div className="line"></div>

          <h2>Publication Process – Simple and Transparent</h2>

          <div className="line"></div>
        </div>

        <div className="process-row">

          {process.map((item, index) => (
            <React.Fragment key={index}>

              <div className="process-item">

                <div className="process-icon">
                  {item.icon}
                </div>

                <h4>{item.title}</h4>

                <p>{item.sub}</p>

              </div>

              {index !== process.length - 1 && (
                <ArrowRight
                  size={26}
                  className="arrow"
                />
              )}

            </React.Fragment>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PublicationProcess;