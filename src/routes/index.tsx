import { createFileRoute, Link } from "@tanstack/react-router";
import { Terminal } from "lucide-react"
import { skills } from "#/data/skills";
import SkillCard from "#/components/SkillCard";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div id="home">
      <section className="hero">
        <div className="copy">
          <h1>The Registry For <br />
              <span className="text-gradient">Agentic Intelligence</span>
          </h1>
          <p>
            A High Performance, Open-Source Registry for Agentic Intelligence. Discover, Share, and Collaborate on Cutting-Edge AI Agents. Join the Future of AI Development Today!
          </p>
        </div>
        <div className="actions">
          <Link to="/skills" className="btn-primary">
            <Terminal size={18} />
            <span>Browse Registry</span>
          </Link>
          <Link to="/skills/new" className="btn-secondary">
            Publish Skill
          </Link>
        </div>
      </section>
      <section className="latest">
        <div className="space-y-2">
          <h2>Recently Created <span className="text-gradient">Skills</span></h2>
          <p>Latest Skills loaded from firestore in descending order.</p>          
        </div>
        <div>
          {skills.length > 0 ? (
            <div className="skills-grid">
              {skills.map((skill) => (
                <SkillCard key={skill.id} {...skill} />
              ))}
            </div>
          ) : (
            <p>No skills found.</p>
          )}
        </div>
        </section>
    </div>
  );
}
