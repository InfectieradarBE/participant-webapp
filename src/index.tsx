// App entry point (owned by this repo, never touched by copier update).
// Shared boot logic: @influenzanet/participant-webapp-kit renderParticipantApp().
import { renderParticipantApp } from "@influenzanet/participant-webapp-kit";
import { nl, fr, de } from "date-fns/locale";

import "./index.scss";

import * as appConfig from "./configs/appConfig.json";
import * as footerConfig from "./configs/footer.json";
import * as headerConfig from "./configs/header.json";
import * as navbarConfig from "./configs/navbar.json";
import * as pagesConfig from "./configs/pages.json";

renderParticipantApp({
  appConfig,
  footerConfig,
  headerConfig,
  navbarConfig,
  pagesConfig,
  dateLocales: [
    { code: "nl-be", locale: nl, format: "dd/MM/yyyy" },
    { code: "fr-be", locale: fr, format: "dd/MM/yyyy" },
    { code: "de-be", locale: de, format: "dd/MM/yyyy" },
  ],
});
