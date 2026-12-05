import { UsersRound } from "lucide-react";
import { audiences } from "../../data/offerings";
import { OfferingIcon, Reveal } from "./OfferingPrimitives";
import "./audience-ecosystem.css";

const groups = [
  { title: "Education", icon: "school", members: [0, 1] },
  { title: "Research & mentorship", icon: "flask", members: [2, 3] },
  { title: "Industry & institutions", icon: "network", members: [4, 5] },
];

// A readable ecosystem diagram: all audiences remain visible without hover,
// tabs or a canvas. The connected columns become stacked groups on phones.
export default function AudienceEcosystem({ motionEnabled }) {
  return (
    <div className="audience-ecosystem">
      <Reveal className="audience-hub" motionEnabled={motionEnabled}>
        <UsersRound size={27} aria-hidden="true" />
        <div><span className="audience-hub-brand">NavQriti</span><span className="audience-hub-caption">One connected ecosystem.</span></div>
      </Reveal>
      <div className="audience-clusters">
        {groups.map(({ title, icon, members }, index) => (
          <Reveal as="section" className="audience-cluster" motionEnabled={motionEnabled} order={index} key={title}>
            <div className="audience-cluster-heading"><OfferingIcon name={icon} size={23} /><h3>{title}</h3></div>
            <ul className="audience-members">
              {members.map(member => {
                const [name, description] = audiences[member];
                return <li key={name}><h4>{name}</h4><p>{description}</p></li>;
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
