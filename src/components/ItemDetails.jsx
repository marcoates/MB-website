import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Paragraphs from "./Paragraphs";
import ToolList from "./ToolList";
import "./ItemDetails.css";

function Fact({ icon: Icon, children }) {
  return (
    <li className="itemFact">
      <Icon className="itemFactIcon" />
      <p>{children}</p>
    </li>
  );
}

function ItemDetails({ item }) {
  const hasTools = item.graphicTools.length > 0 || item.codingTools.length > 0;

  return (
    <ul className="itemDetails">
      <Fact icon={CalendarMonthIcon}>{item.date}</Fact>
      <Fact icon={LocationOnIcon}>{item.location}</Fact>
      {item.institute && <Fact icon={LocationCityIcon}>{item.institute}</Fact>}
      {hasTools && (
        <li className="itemTools">
          <AutoFixHighIcon fontSize="none" className="itemToolsIcon" />
          <ToolList graphicTools={item.graphicTools} codingTools={item.codingTools} />
        </li>
      )}
      <li className="itemDescription">
        <p className="itemDescriptionTitle">Description:</p>
        <Paragraphs texts={item.description} />
      </li>
    </ul>
  );
}

export default ItemDetails;
