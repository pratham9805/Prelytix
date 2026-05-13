
function SkillBadge(props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "5px",
        borderRadius: "8px",
        width: "150px",
      }}
    >
      <h3>
        {props.name} {props.level >= 90 ? "🔥" : ""}
      </h3>

      <p>Level: {props.level}</p>
    </div>
  );
}


export default function SkillList(props) {
  return (
    <div>
      <h2>My Skills</h2>
        <div style={{display: "flex", flexWrap: "wrap"}}>
      {props.skills.map((skill, index) => (
        <SkillBadge
          key={index}
          name={skill.name}
          level={skill.level}
        />
      ))}
      </div>
    </div>
  );
}
