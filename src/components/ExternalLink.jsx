function ExternalLink({ to, children, ...attributes }) {
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" {...attributes}>
      {children}
    </a>
  );
}

export default ExternalLink;
