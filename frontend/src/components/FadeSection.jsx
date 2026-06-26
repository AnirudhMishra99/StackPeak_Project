import { useEffect, useRef } from "react";

function FadeSection({ children }) {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current.classList.add("show");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(ref.current);
  }, []);

  return (
    <div ref={ref} className="fade-in">
      {children}
    </div>
  );
}

export default FadeSection;