import FitParentTitle from "@/components/FitParentTitle";
import Header from "@/layouts/Header";
import ShristiLayout from "@/layouts/ShristiLayout";
import Works from "@/components/Works";

const page = () => {
  return (
    <ShristiLayout>
      <div className="section-dark no-bottom no-top" id="content">
        <div id="top" />
        <section className="no-top">
          <div className="text-fit-wrapper">
            <FitParentTitle title="My Works" innitialFontSize={363} />
            <Header activePage="4" />
          </div>
        </section>
        <Works />
      </div>
    </ShristiLayout>
  );
};
export default page;
