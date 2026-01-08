import FitParentTitle from "@/components/FitParentTitle";
import Header from "@/layouts/Header";
import ShristiLayout from "@/layouts/ShristiLayout";
import Services from "@/components/Services";

const page = () => {
  return (
    <ShristiLayout>
      <div className="section-dark no-bottom no-top" id="content">
        <div id="top" />
        <section className="no-top">
          <div className="text-fit-wrapper">
            <FitParentTitle title="What I Do" innitialFontSize={393.1} />
            <Header activePage="3" />
          </div>
        </section>
        <Services />
      </div>
    </ShristiLayout>
  );
};
export default page;
