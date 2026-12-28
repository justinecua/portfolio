import useInView from "../../hooks/useInView";

function Section({ className = "", children, ...props }) {
  const { ref, inView } = useInView();
  const classes = ["fsec", "reveal", inView && "is-in", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section ref={ref} className={classes} {...props}>
      {children}
    </section>
  );
}

export default Section;
