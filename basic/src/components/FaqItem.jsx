import { useId, useState } from "react";

export function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <div className={`faq-item ${isOpen ? "is-open" : ""}`.trim()}>
      <button
        className="faq-item__button"
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span>{question}</span>
        <span className="faq-item__icon" aria-hidden="true" />
      </button>
      <div
        id={contentId}
        className="faq-item__content"
        role="region"
        aria-hidden={!isOpen}
      >
        <p>{answer}</p>
      </div>
    </div>
  );
}
