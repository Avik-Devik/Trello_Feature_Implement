import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import BoardProvider from "./contexts/Board";
import { RouterProvider } from "react-router-dom";
import { ourRouter } from "./router/router";
import ListProvider from "./contexts/List";
import TaskProvider from "./contexts/Task";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <BoardProvider>
      <ListProvider>
        <TaskProvider>
          <RouterProvider router={ourRouter} />
        </TaskProvider>
      </ListProvider>
    </BoardProvider>
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
