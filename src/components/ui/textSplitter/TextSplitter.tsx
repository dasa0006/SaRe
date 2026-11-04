import clsx from "clsx";

type ITextSplitter = {
  text: string;
  className?: string;
  wordDisplayStyle?: "inline-block" | "block" | "none";
  charDisplayStyle?: "inline-block" | "block" | "none";
};

export function TextSplitter({
  text,
  className,
  wordDisplayStyle = "inline-block",
  charDisplayStyle = "inline-block",
}: ITextSplitter) {
  if (!text) return null;

  const words = text.split(" ");

  return words.map((word, wordIndex) => {
    const splitText = word.split("");
    return (
      <span
        className={clsx("split-word", className)}
        style={{ display: wordDisplayStyle, whiteSpace: "pre" }}
        key={`${wordIndex}-${word}`}
      >
        {splitText.map((char, charIndex) => (
          <span
            key={charIndex}
            className={`split-char split-char--${wordIndex}-${charIndex}`}
            style={{ display: charDisplayStyle }}
          >
            {char}
          </span>
        ))}
        {wordIndex < words.length - 1 ? (
          <span className="split-char" style={{ display: charDisplayStyle }}>
            {" "}
          </span>
        ) : (
          ""
        )}
      </span>
    );
  });
}
