import React, { FC } from "react";
import { RouterProvider } from "react-router-dom";
import routerSetup from "./routes/RouterSetup";
import { GlobalStyle } from "./styles/GlobalStyle";

const App: FC = () => {
  return (
    <>
      <GlobalStyle />
      <RouterProvider router={routerSetup} />
    </>
  );
};

export default App;
