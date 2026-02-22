import React, { useEffect, useState, useRef } from "react";
import { ZegoSuperBoardManager } from "zego-superboard-web";
import { ZegoExpressEngine } from "zego-express-engine-webrtc";
import Tools from "./Tools";

const App = () => {
  const appID = 978801452;
  const roomID = "4321";
  const userName = "tina";
  const userID = "tina";
  const token = "04AAAAAGmcNZAADDHLj625wKJmhJMG4ACu6NZy1+Lqc0N2fTueIunAUxUKczJtGR3kTHrMKJgVGHuwbZphlYjeqb16WlItdSxmBf5lCqGydNeGxFaON/LV5qV+Sum3X4MIwoWp3db4zOOdd4zdvPAJ7s69vN/iYVyOr63UU3Ix8neo29+LXX95UcjrI1uPdP6MFhHX/GWx6JKLu8ClmdjSZIC6BNMa7sBRmS3XocsQEQjGM4sQyvsOF44lsEpmuDbOd3jwtAzyAQ==";
  const server =
    "wss://webliveroom978801452-api.coolzcloud.com/ws";

  const [currentTool, setCurrentTool] = useState(null);

  const zgRef = useRef(null);
  const superBoardRef = useRef(null);

  useEffect(() => {
    const initBoard = async () => {
      // Create engine only once
      zgRef.current = new ZegoExpressEngine(appID, server);
      superBoardRef.current = ZegoSuperBoardManager.getInstance();

      await superBoardRef.current.init(zgRef.current, {
        parentDomID: "parentDomID",
        appID,
        userID,
        token,
      });

      await zgRef.current.loginRoom(
        roomID,
        token,
        { userID, userName },
        { userUpdate: true }
      );

      setCurrentTool(superBoardRef.current.getToolType());

      await superBoardRef.current.createWhiteboardView({
        name: "Virtual Board",
        perPageWidth: 1600,
        perPageHeight: 900,
        pageCount: 1,
      });
    };

    initBoard();

    // Cleanup when component unmounts
    return () => {
      if (zgRef.current) {
        zgRef.current.logoutRoom(roomID);
        zgRef.current.destroyEngine();
      }
    };
  }, []);

  return (
    <div className="h-[100vh] bg-black w-full">
      <div id="parentDomID" className="w-full h-full"></div>

      <Tools
        currentTool={currentTool}
        onClick={(tool) => {
          if (superBoardRef.current) {
            superBoardRef.current.setToolType(tool.type);
            setCurrentTool(tool.type);
          }
        }}
      />
    </div>
  );
};

export default App;