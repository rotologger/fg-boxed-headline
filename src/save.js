import { useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes, setAttributes }) {
  const { text, level, textColor, bgColor } = attributes;

  const content = (
    <span style={{ color: textColor, backgroundColor: bgColor }}>{text}</span>
  );

  switch (level) {
    case "h1":
      return <h1 {...useBlockProps.save()}>{content}</h1>;

    case "h2":
      return <h2 {...useBlockProps.save()}>{content}</h2>;

    case "h3":
      return <h3 {...useBlockProps.save()}>{content}</h3>;

    case "h4":
      return <h4 {...useBlockProps.save()}>{content}</h4>;

    case "h5":
      return <h5 {...useBlockProps.save()}>{content}</h5>;

    case "h6":
      return <h6 {...useBlockProps.save()}>{content}</h6>;
  }
}
