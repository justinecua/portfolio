import { SiAppstore, SiGoogleplay } from "react-icons/si";
import {
  REVIEWS,
  WORKLOG_APP_STORE_URL,
  WORKLOG_PLAY_URL,
} from "../../data/data";
import Section from "../layout/Section";
import CommentRow from "./CommentRow";

const [LEAD, ...OTHERS] = REVIEWS.slice(0, 3);
const COMMENTS = REVIEWS.slice(3);
const HALF = Math.ceil(COMMENTS.length / 2);

function Review({ review, className }) {
  return (
    <figure className={className}>
      <blockquote>{review.text}</blockquote>
      <figcaption>
        {review.name}
        {review.source && <span>{review.source}</span>}
      </figcaption>
    </figure>
  );
}

function WorklogReviews() {
  return (
    <Section className="wl">
      <div className="wl-top">
        <div className="wl-phones">
          <img
            src="/blog-images/worklog-screen-card.jpg"
            alt="Worklog time card screen"
            loading="lazy"
          />
          <img
            src="/blog-images/worklog-screen-home.jpg"
            alt="Worklog home screen with a calendar of logged days"
            loading="lazy"
          />
        </div>

        <div>
          <h2 className="sec-title">
            What people say <em>about Worklog</em>
          </h2>
          <p className="wl-from">From OJT students, friends, and family.</p>

          <Review review={LEAD} className="wl-review wl-lead" />
          <div className="wl-pair">
            {OTHERS.map((review) => (
              <Review
                key={review.text}
                review={review}
                className="wl-review"
              />
            ))}
          </div>

          <p className="wl-available">Available on iOS and Android</p>
          <div className="wl-stores">
            <a
              href={WORKLOG_APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <SiAppstore size={15} /> App Store
            </a>
            <a
              href={WORKLOG_PLAY_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <SiGoogleplay size={14} /> Google Play
            </a>
          </div>
        </div>
      </div>

      <div className="wl-rows">
        <CommentRow comments={COMMENTS.slice(0, HALF)} />
        <CommentRow comments={COMMENTS.slice(HALF)} reverse />
      </div>
    </Section>
  );
}

export default WorklogReviews;
