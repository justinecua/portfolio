import { splitTitle } from "../../utils/splitTitle";

function FeaturedLabel({ project }) {
  const { name, about } = splitTitle(project.title);
  return (
    <>
      <img src={project.logo} alt="" />
      <span>
        <span className="featured-name">{name}</span>
        <span className="featured-about">{about}</span>
      </span>
    </>
  );
}

function FeaturedProjects({ projects, onPlay }) {
  return (
    <div className="featured">
      {projects.map((project, i) =>
        project.site ? (
          <a
            key={project.id}
            href={project.site}
            target="_blank"
            rel="noreferrer"
            className="featured-item"
            style={{ "--i": i }}
          >
            <FeaturedLabel project={project} />
          </a>
        ) : (
          <button
            key={project.id}
            type="button"
            onClick={() => onPlay(project)}
            className="featured-item"
            style={{ "--i": i }}
          >
            <FeaturedLabel project={project} />
          </button>
        ),
      )}
    </div>
  );
}

export default FeaturedProjects;
