import "./ToolList.css";

// The tools of a project, of a job or of a school: red for graphics, cyan for coding.
function ToolList({ graphicTools, codingTools }) {
  return (
    <ul className="toolList">
      {graphicTools.map((tool) => (
        <li key={tool} className="toolChip toolChip--graphic">
          {tool}
        </li>
      ))}
      {codingTools.map((tool) => (
        <li key={tool} className="toolChip toolChip--coding">
          {tool}
        </li>
      ))}
    </ul>
  );
}

export default ToolList;
