import About from "@/components/About";
import AvailableForWork from "@/components/AvailableForWork";
import Blog from "@/components/Blog";
import FitParentTitle from "@/components/FitParentTitle";
import MarqueeShristi from "@/components/MarqueeShristi";
import Services from "@/components/Services";
import Works from "@/components/Works";
import Header from "@/layouts/Header";
import ShristiLayout from "@/layouts/ShristiLayout";
import { menus, rootElements } from "@/utility/data";

const page = () => {
  return (
    <ShristiLayout
      bodyClass="light-scheme"
      rootElements={rootElements.home2}
      darkMode={false}
    >
      <div className="section-dark no-bottom no-top" id="content">
        <div id="top" />
        <section className="no-top">
          <div className="text-fit-wrapper">
            <FitParentTitle title={"SHRISTI"} />
            <Header menus={menus.home2} activePage="1" />
          </div>
          <div className="spacer-double" />
          <AvailableForWork />
        </section>
        <About />
        <Services />
        <Works textColor="dark-text" />
        <MarqueeShristi textColor="dark" />
        <Blog tagClass="id-color" />
      </div>
    </ShristiLayout>
  );
};
export default page;
