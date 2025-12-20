import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appTitle: "Anagrammer",
      importTitle: "Import wordbase",
      importDescription: "Fetches the wordbase and stores it in the database.",
      importButton: "Import",
      importSuccess: "Import finished",
      imported: "Imported",
      skipped: "Skipped",
      duration: "Duration (ms)",

      anagramTitle: "Find anagrams",
      wordLabel: "Word",
      excludeLabel: "Exclude the input word from results",
      searchButton: "Search",
      resultsTitle: "Results",
      count: "Count",
      errorGeneric: "Something went wrong",
    },
  },
  et: {
    translation: {
      appTitle: "Anagrammer",
      importTitle: "Impordi sõnabaas",
      importDescription: "Laeb sõnabaasi ja salvestab selle andmebaasi.",
      importButton: "Impordi",
      importSuccess: "Import on tehtud",
      imported: "Imporditud",
      skipped: "Vahele jäetud",
      duration: "Kestus (ms)",

      anagramTitle: "Leia anagrammid",
      wordLabel: "Sõna",
      excludeLabel: "Jäta sisestatud sõna tulemustest välja",
      searchButton: "Otsi",
      resultsTitle: "Tulemused",
      count: "Kogus",
      errorGeneric: "Midagi läks valesti",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
