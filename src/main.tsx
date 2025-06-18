import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store";
import { RadixThemeProvider } from "./styles/radixTheme";
import "@radix-ui/themes/styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RadixThemeProvider>
        <App />
      </RadixThemeProvider>
    </Provider>
  </React.StrictMode>
);
