import React from "react";
import { FaPenClip } from "react-icons/fa6";
import { CiText } from "react-icons/ci";
import { FaSlash } from "react-icons/fa";
import { RiRectangleLine } from "react-icons/ri";
import { IoEllipseOutline } from "react-icons/io5";
import { PiSelectionLight, PiCursorClickBold } from "react-icons/pi";
import { GiLaserBurst } from "react-icons/gi";
import { BsEraser } from "react-icons/bs";

function Tools({ currentTool, onClick }) {
  const tools = [
    { name: "Pen", tool: FaPenClip, type: 1 },
    { name: "Text", tool: CiText, type: 2 },
    { name: "Line", tool: FaSlash, type: 4 },
    { name: "Rectangle", tool: RiRectangleLine, type: 8 },
    { name: "Ellipse", tool: IoEllipseOutline, type: 16 },
    { name: "Select", tool: PiSelectionLight, type: 32 },
    { name: "Eraser", tool: BsEraser, type: 64 },
    { name: "Laser", tool: GiLaserBurst, type: 128 },
    { name: "Click", tool: PiCursorClickBold, type: 256 },
  ];

  return (
    <div className="w-[80px] h-[90vh] bg-white rounded-3xl shadow-xl absolute top-5 left-5 flex flex-col items-center py-6 gap-4 z-[100]">
      {tools.map((tool) => {
        const isSelected = currentTool === tool.type;
        const Icon = tool.tool;

        return (
          <div
            key={tool.type}
            onClick={() => onClick(tool)}
            className={`p-3 rounded-xl cursor-pointer transition-all duration-200 ease-in-out ${
              isSelected ? "bg-blue-100" : "hover:bg-gray-100"
            }`}
          >
            <Icon
              className={`w-6 h-6 transition-colors duration-200 ${
                isSelected
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}

export default Tools;