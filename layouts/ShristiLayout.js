"use client";
import EmbedPopup from "@/components/popup/EmbedPopup";
import ImageView from "@/components/popup/ImageView";
import ScrollToTop from "@/components/ScrollToTop";
import { shristiUtility } from "@/utility";
import { Fragment, useEffect } from "react";
import Footer from "./Footer";
const ShristiLayout = ({
  children,
  bodyClass = "dark-scheme",
  rootElements = {
    "--primary-color": "#ffffff",
    "--primary-color-rgb": "255, 255, 255",
    "--secondary-color": "#ffffff",
    "--secondary-color-rgb": "255, 255, 255",
  },
  darkMode = true,
  footerShape = false,
  noFooter = false,
  noScroll = false,
}) => {
  useEffect(() => {
    shristiUtility.scrollAnimation();
    shristiUtility.shuffleText();
    shristiUtility.jarallax();
    shristiUtility.fitText();
    shristiUtility.progressBar();
  }, []);
  useEffect(() => {
    document.querySelector("body").className = bodyClass;
  }, []);

  return (
    <Fragment>
      <EmbedPopup />
      <ImageView />
      <div id="wrapper" style={rootElements}>
        {!noScroll && <ScrollToTop darkMode={darkMode} />}
        {children}
        {!noFooter && <Footer footerShape={footerShape} />}
      </div>
    </Fragment>
  );
};
export default ShristiLayout;

