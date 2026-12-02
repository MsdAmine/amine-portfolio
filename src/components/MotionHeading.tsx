type MotionHeadingProps = { children: string; className?: string };

export default function MotionHeading({ children, className = "heading-section" }: MotionHeadingProps) {
  return (
    <h2 className={className} data-motion-heading>
      {children.split(" ").map((word, index, words) => (
        <span key={index}><span className="section-heading-mask"><span className="section-heading-word">{word}</span></span>{index < words.length - 1 ? " " : null}</span>
      ))}
    </h2>
  );
}
