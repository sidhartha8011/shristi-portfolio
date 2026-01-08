import ContactForm from "@/components/ContactForm";
import FitParentTitle from "@/components/FitParentTitle";
import Header from "@/layouts/Header";
import ShristiLayout from "@/layouts/ShristiLayout";
const page = () => {
  return (
    <ShristiLayout>
      <div className="section-dark no-bottom no-top" id="content">
        <div id="top" />
        <section className="no-top">
          <div className="text-fit-wrapper">
            <FitParentTitle title="Hire Me" innitialFontSize={513.2} />
            <Header activePage="6" />
          </div>
        </section>
        <ContactForm />
      </div>
    </ShristiLayout>
  );
};
export default page;
