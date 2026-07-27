import {
  BadgeCheck,
  Globe,
  UserRound,
  Clock3,
  Network,
} from "lucide-react";

import "./WhyChoose.css";

const features = [
  {
    icon: <BadgeCheck size={42} />,
    title: "Quality Content",
    subtitle: "& Peer Reviewed",
  },
  {
    icon: <Globe size={42} />,
    title: "Global Standards",
    subtitle: "& ISBN",
  },
  {
    icon: <UserRound size={42} />,
    title: "Experienced",
    subtitle: "Editorial Team",
  },
  {
    icon: <Clock3 size={42} />,
    title: "Timely Publication",
    subtitle: "& Support",
  },
  {
    icon: <Network size={42} />,
    title: "Wide Distribution",
    subtitle: "Network",
  },
];

function WhyChoose() {
  return (
    <section className="why">
      <div className="container">

        <div className="section-title">
          <div className="line"></div>
          <h2>Why Choose GreenLeaf Academic Press?</h2>
          <div className="line"></div>
        </div>

        <div className="why-row">

          {features.map((item, index) => (

            <div className="why-item" key={index}>

              <div className="why-icon">
                {item.icon}
              </div>

              <h4>{item.title}</h4>

              <p>{item.subtitle}</p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;