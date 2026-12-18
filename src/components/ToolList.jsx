import "./ToolList.css";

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
