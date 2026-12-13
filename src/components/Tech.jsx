import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

function Tech() {
  return <div className="flex flex-wrap justify-center gap-6" aria-label="Development tools">
    {technologies.map(({name,icon}) => (
      <figure key={name} className="flex flex-col items-center gap-3 w-24">
        <img loading="lazy" src={icon} alt="" className="w-16 h-16 rounded-full bg-tertiary p-3 transition-transform hover:scale-110"/>
        <figcaption className="text-secondary text-sm">{name}</figcaption>
      </figure>
    ))}
  </div>
}
export default SectionWrapper(Tech, "tools");
