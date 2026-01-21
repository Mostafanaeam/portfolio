import React from 'react';
import './Skills.css';

const Skills: React.FC = () => {
  const skills: string[] = ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Git'];

  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
