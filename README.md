# Real-Time Whiteboard App (React + ZEGOCLOUD)

This is a real-time collaborative whiteboard built using ReactJS and ZEGOCLOUD WebRTC SDK.

Multiple users can join the same room and draw together live.

It works similar to Google Jamboard or Miro.


WHAT THIS APP CAN DO

* Draw using Pen tool
* Add Text
* Draw Lines, Rectangles, and Ellipses
* Erase drawings
* Undo / Redo
* Zoom support
* Real-time multi-user drawing sync


TECHNOLOGIES USED

* ReactJS
* Vite
* TailwindCSS
* ZEGOCLOUD Express Engine (WebRTC)
* ZEGOCLOUD SuperBoard SDK


WHAT YOU CAN LEARN FROM THIS PROJECT

* How real-time applications work
* How multiple users sync data live
* WebRTC basics
* SDK integration in React
* State management
* Token-based authentication
* Clean component structure


INSTALLATION GUIDE

1. Clone the repository

git clone [https://github.com/teena2102/live-whiteboard-react.git]
cd live-whiteboard-react

2. Install dependencies

npm install

3. Add your ZEGOCLOUD credentials

Open App.jsx and update:

const appID = YOUR_APP_ID;
const token = "YOUR_GENERATED_TOKEN";
const roomID = "1234";

You can generate your AppID and token from the ZEGOCLOUD Console.

4. Start the development server

npm run dev

Open the URL shown in the terminal.


HOW TO TEST MULTI-USER MODE

1. Open the app in two different browsers
2. Use the same roomID
3. Start drawing
4. You will see drawings sync instantly



WHY THIS PROJECT MATTERS

This project demonstrates real-time collaboration, WebRTC integration, and scalable frontend architecture beyond basic CRUD applications.


If you found this helpful, consider starring the repository.


