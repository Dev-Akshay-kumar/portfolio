import Container from "./Container";

export default function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`py-24 scroll-mt-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
