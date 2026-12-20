"use client";
import { useState } from "react";
import Pour from "./Pour";
import Story from "./Story";
import Vineyard from "./Vineyard";
import Process from "./Process";
import Taste from "./Taste";
import Cellar from "./Cellar";
import Gifts from "./Gifts";
import Tours from "./Tours";
import Guests from "./Guests";
import Visit from "./Visit";
import Booking from "./Booking";
import Footer from "./Footer";

// כל מה שאחרי הסרט. לכל סקשן data-wine עם מפלס היין שלו (ההצפה קוראת אותו).
export default function AfterFilm({ reduced = false }: { reduced?: boolean }) {
  const [pkg, setPkg] = useState("");
  return (
    <div>
      {!reduced && <Pour />}
      <Story />
      <Vineyard />
      <Process />
      <Taste />
      <Cellar />
      <Gifts />
      <Tours onPick={setPkg} />
      <Guests />
      <Visit />
      <Booking pkg={pkg} setPkg={setPkg} />
      <Footer />
    </div>
  );
}
