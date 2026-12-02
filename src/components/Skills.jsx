import SkillCard from './SkillCard'

function Skills({ skills }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="skills-heading">
        <p className="skills-subtitle">Mes technologies</p>
        <h2>Mes compétences</h2>
        <p>Les langages et technologies que j'utilise dans mon parcours.</p>
      </div>

      <div className="skills-horizontal">
        {skills.map((skill) => (
          <SkillCard key={skill} name={skill} />
        ))}
      </div>
    </section>
  )
}

export default Skills