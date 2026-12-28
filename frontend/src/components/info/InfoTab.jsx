import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiMessageCircle,
  FiGithub,
  FiMail,
  FiPlay,
} from "react-icons/fi";
import {
  SiJavascript,
  SiPython,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiPhp,
  SiLaravel,
  SiReact,
  SiDjango,
  SiFlutter,
} from "react-icons/si";
import { FEATURED_PROJECTS, RESUME_URL, skills } from "../../data/data";
import PhotoLightbox from "./PhotoLightbox";
import useCertificates from "../../hooks/useCertificates";
import usePosts from "../../hooks/usePosts";
import useProjects from "../../hooks/useProjects";
import BlogRow from "../blog/BlogRow";
import CertificateRow from "../certificates/CertificateRow";
import Modal from "../work/Modal";
import ProjectThumb from "../work/ProjectThumb";
import PrototypeCard from "../prototypes/PrototypeCard";
import { PROTOTYPES } from "../../prototypes";
import Clock from "../layout/Clock";
import Section from "../layout/Section";
import { pickFeatured } from "../../utils/pickFeatured";
import FeaturedProjects from "./FeaturedProjects";
import WorklogReviews from "./WorklogReviews";
import profileCutout from "../../assets/profile-cutout.png";
import profilePhoto from "../../assets/profile.jpeg";
import useSeo from "../../hooks/useSeo";

// Drop more photos into src/assets/about/ and they show up in About.
const ABOUT_PHOTOS = Object.entries(
  import.meta.glob("../../assets/about/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const SKILL_ICONS = {
  Javascript: SiJavascript,
  Python: SiPython,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Docker: SiDocker,
  Php: SiPhp,
  Laravel: SiLaravel,
  "React Native": SiReact,
  React: SiReact,
  Django: SiDjango,
  Flutter: SiFlutter,
};

// How the stack strip groups the skills from data.js. Any skill not
// listed here falls into the last group.
const STACK_GROUPS = [
  { label: "Languages", items: ["Python", "Javascript", "Php"] },
  {
    label: "Frameworks",
    items: ["Django", "Laravel", "React Native", "Flutter"],
  },
  { label: "Data & tools", items: ["PostgreSQL", "MySQL", "Docker"] },
];

const SKILL_NAMES = { Javascript: "JavaScript", Php: "PHP" };

const stackGroups = (() => {
  const known = new Set(STACK_GROUPS.flatMap((g) => g.items));
  const groups = STACK_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((s) => skills.includes(s)),
  }));
  groups[groups.length - 1].items.push(...skills.filter((s) => !known.has(s)));
  return groups.filter((g) => g.items.length);
})();

const EXPERIENCE = [
  {
    role: "ICTC Staff & Faculty",
    org: "St. Michael's College of Iligan",
    meta: "Full-time · On-site",
    date: "Jul 2025 - Nov 2026",
  },
  {
    role: "Mobile Application Developer",
    org: "Global Emergency Medical Registry",
    meta: "Contract · Remote",
    date: "Jul 2025 - Mar 2026",
  },
  {
    role: "Web Developer Intern",
    org: "Iligan Light and Power Inc.",
    meta: "Internship · On-site",
    date: "Feb - Apr 2025",
  },
  {
    role: "BS Computer Science",
    org: "St. Michael's College",
    meta: "Iligan City",
    date: "Graduated 2024",
  },
];

function WorkMedia({ project, onPlay }) {
  const hasDemo = Boolean(project.youtubeId);
  const inner = (
    <>
      <ProjectThumb
        sources={project.thumbs}
        alt={project.title}
        loading="lazy"
        fallback={
          <span className="ocard-placeholder">{project.title.charAt(0)}</span>
        }
      />
      {hasDemo && (
        <span className="pcard-play" aria-hidden="true">
          <FiPlay size={18} />
        </span>
      )}
    </>
  );
  if (hasDemo) {
    return (
      <button
        type="button"
        className="pcard-media"
        onClick={() => onPlay(project)}
        aria-label={`Watch ${project.title} demo`}
      >
        {inner}
      </button>
    );
  }
  return project.site ? (
    <a
      className="pcard-media"
      href={project.site}
      target="_blank"
      rel="noreferrer"
    >
      {inner}
    </a>
  ) : (
    <div className="pcard-media">{inner}</div>
  );
}

const EMAIL = "jcua.dev@gmail.com";

// how many of the newest projects the home page shows
const HOME_PROJECTS = 4;

// how many prototypes the home page previews; the rest live on /prototypes
const HOME_PROTOTYPES = 2;

const HOME_POSTS = 4;
const HOME_CERTIFICATES = 4;

function InfoTab() {
  useSeo({ path: "/" });
  const [copied, setCopied] = useState(false);
  const [viewing, setViewing] = useState(null); // index of the open photo
  const [demo, setDemo] = useState(null); // project whose video is open
  // the API returns projects newest first
  const { projects } = useProjects();
  const { posts } = usePosts();
  const { certificates } = useCertificates();
  const latestProjects = projects.slice(0, HOME_PROJECTS);
  const featured = pickFeatured(projects, FEATURED_PROJECTS);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <div className="tab-content home frame">
      {/* ─── HERO ─── */}
      <Section className="hero">
        <div className="hero-copy">
          <h1 className="hero-title">
            <em>Justine Cua</em>
          </h1>

          <p className="hero-text">
            I am a developer from Cagayan de Oro, Philippines. I build web systems
            and mobile apps.
          </p>

          <div className="hero-actions">
            <button
              className="btn-dark"
              onClick={() => window.dispatchEvent(new Event("toggle-chat"))}
            >
              <FiMessageCircle size={15} /> Send a message
            </button>
            <a href={RESUME_URL} download className="btn-outline">
              <FiDownload size={15} /> Download resume
            </a>
          </div>
        </div>

        <div className="hero-photo" aria-hidden="true">
          <img src={profileCutout} alt="" />
        </div>
      </Section>

      {/* ─── FEATURED PROJECTS ─── */}
      <FeaturedProjects projects={featured} onPlay={setDemo} />

      {/* ─── STACK STRIP ─── */}
      <div className="stack-strip">
        {stackGroups.map((g) => (
          <div key={g.label} className="stack-group">
            <p className="stack-label">{g.label}</p>
            <div className="stack-items">
              {g.items.map((s) => {
                const Icon = SKILL_ICONS[s];
                return (
                  <span key={s} className="stack-item">
                    <span className="stack-icon">
                      {Icon && <Icon size={15} />}
                    </span>
                    {SKILL_NAMES[s] || s}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ─── WORK ─── */}
      <Section>
        <h2 className="sec-title">
          A few things <em>I’ve built</em>
        </h2>

        <div className="pcards">
          {latestProjects.map((p, i) => (
            <article key={p.id} className="pcard" style={{ "--i": i }}>
              <div className="pcard-head">
                <div>
                  {p.tag && <p className="pcard-top">{p.tag}</p>}
                  <h3 className="pcard-title">{p.title}</h3>
                </div>
                {p.logo && (
                  <img
                    src={p.logo}
                    alt=""
                    className="pcard-logo"
                    loading="lazy"
                  />
                )}
              </div>
              <WorkMedia project={p} onPlay={setDemo} />
            </article>
          ))}
        </div>

        <div className="center-row">
          <Link to="/projects" className="btn-outline">
            All projects <FiArrowUpRight size={15} />
          </Link>
        </div>
      </Section>

      {/* ─── REVIEWS ─── */}
      <WorklogReviews />

      {/* ─── PROTOTYPES ─── */}
      {PROTOTYPES.length > 0 && (
        <Section>
          <h2 className="sec-title">
            Website concepts <em>for local businesses</em>
          </h2>

          <div className="proto-grid">
            {PROTOTYPES.slice(0, HOME_PROTOTYPES).map((p) => (
              <PrototypeCard key={p.slug} prototype={p} />
            ))}
          </div>

          <div className="center-row">
            <Link to="/prototypes" className="btn-outline">
              {PROTOTYPES.length > HOME_PROTOTYPES
                ? `All ${PROTOTYPES.length} prototypes`
                : "All prototypes"}{" "}
              <FiArrowUpRight size={15} />
            </Link>
          </div>
        </Section>
      )}

      {/* ─── STORY ─── */}
      <Section className="story">
        <h2 className="sec-title">About</h2>

        <div className="story-text">
          <p>
            I worked at the{" "}
            <strong>ICTC Department at St. Michael’s College of Iligan</strong>,
            where I also taught{" "}
            <strong>
              Programming subjects like Object Oriented Programming and
              Fundamentals of Databases
            </strong>{" "}
            to 2nd and 3rd year students.
          </p>
        </div>

        <div className="photos">
          {ABOUT_PHOTOS.map((src, i) => (
            <button
              key={src}
              type="button"
              className="photo"
              onClick={() => setViewing(i)}
              aria-label={`View photo ${i + 1} of ${ABOUT_PHOTOS.length}`}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>

        {viewing !== null && (
          <PhotoLightbox
            photos={ABOUT_PHOTOS}
            index={viewing}
            onChange={setViewing}
            onClose={() => setViewing(null)}
          />
        )}

        <div className="story-text">
          <p>
            I graduated with a BS in Computer Science in 2024 and have two years
            of experience in software development. On the side I made{" "}
            <strong>Worklog</strong>, an OJT hours tracker with 1k+ installs.
          </p>
        </div>

        <ul className="exp-list">
          {EXPERIENCE.map((e) => (
            <li key={e.role + e.org} className="exp-item">
              <div>
                <p className="exp-role">{e.role}</p>
                <p className="exp-org">
                  {e.org} <span>· {e.meta}</span>
                </p>
              </div>
              <span className="exp-date">{e.date}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ─── BLOG ─── */}
      {posts.length > 0 && (
        <Section>
          <h2 className="sec-title">
            Latest <em>from the blog</em>
          </h2>

          <ul className="blog-list home-list">
            {posts.slice(0, HOME_POSTS).map((post) => (
              <BlogRow key={post.id} post={post} heading="h3" />
            ))}
          </ul>

          <div className="center-row">
            <Link to="/blog" className="btn-outline">
              All posts <FiArrowUpRight size={15} />
            </Link>
          </div>
        </Section>
      )}

      {/* ─── CERTIFICATES ─── */}
      {certificates.length > 0 && (
        <Section>
          <h2 className="sec-title">
            Certificates <em>and training</em>
          </h2>

          <ul className="blog-list home-list">
            {certificates.slice(0, HOME_CERTIFICATES).map((certificate) => (
              <CertificateRow key={certificate.id} certificate={certificate} />
            ))}
          </ul>

          <div className="center-row">
            <Link to="/certificates" className="btn-outline">
              All certificates <FiArrowUpRight size={15} />
            </Link>
          </div>
        </Section>
      )}

      {/* ─── CTA ─── */}
      <Section className="cta">
        <div className="cta-card">
          <div className="cta-who">
            <span className="cta-avatar">
              <img src={profilePhoto} alt="" />
            </span>
            <div>
              <p className="cta-name">Justine Cua</p>
              <div className="cta-meta">
                <span>Cagayan de Oro, PH</span>
                <Clock />
              </div>
            </div>
          </div>

          <h2 className="cta-title">Have a project in mind?</h2>

          <div className="cta-actions">
            <button
              className="btn-dark btn-lg"
              onClick={() => window.dispatchEvent(new Event("toggle-chat"))}
            >
              <FiMessageCircle size={16} /> Send a message
            </button>
            <button className="cta-copy" onClick={copyEmail}>
              <FiMail size={15} />
              <span>{EMAIL}</span>
              <span className="cta-copy-icon" aria-hidden="true">
                {copied ? <FiCheck size={15} /> : <FiCopy size={15} />}
              </span>
              <span className="sr-only">
                {copied ? "Copied" : "Copy email address"}
              </span>
            </button>
          </div>
        </div>
      </Section>
      <Modal project={demo} onClose={() => setDemo(null)} />
    </div>
  );
}

export default InfoTab;
