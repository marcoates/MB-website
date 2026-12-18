// A link to another website: it opens in a new tab.
function ExternalLink({ to, children, ...attributes }) {
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" {...attributes}>
      {children}
    </a>
  );
}

export default ExternalLink;
