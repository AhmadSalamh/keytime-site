import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.scss";
import i18nInstance from "./react-i18/i18n.js";
import { I18nextProvider } from "react-i18next";
import { router } from "./Router.jsx";
import { RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min";
import "react-quill/dist/quill.snow.css";
import MenuContext from "./context/MenuContext.jsx";
import WindowContext from "./context/WindowContext.jsx";
import { QueryClient, QueryClientProvider } from "react-query";
import { LanguageProvider } from "./context/LanguageContext .jsx";
import { startTransition } from "react";
import RealUser from "./context/RealUser.jsx";
export const query = new QueryClient();



startTransition(() => {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <LanguageProvider>
        <QueryClientProvider client={query}>
          <WindowContext>
            <MenuContext>
              <RealUser>
                <RouterProvider router={router}>
                  <I18nextProvider i18n={i18nInstance}>
                    <App />
                  </I18nextProvider>
                </RouterProvider>
              </RealUser>
            </MenuContext>
          </WindowContext>
        </QueryClientProvider>
      </LanguageProvider>
    </React.StrictMode>
  );
});