import Hero from "./componets/Hero";
import Navbar from "./componets/navbar";
import Step from "./componets/ui/Step";
import house from "./assets/house.jpg";
import check from "./assets/check.jpg";
import request from "./assets/request.jpg";
import report from "./assets/report.jfif";
import decision from "./assets/decision.jpg";
import prePurchase from "./assets/pre_purcase.jpg";
import preinspection from "./assets/pre_inspection.jpg";
import offplan from "./assets/offplan.jpg";
import commecial from "./assets/commecial.jpg";
import maintenance from "./assets/maintainance.jpg";
import ServiceCard from "./componets/ui/ServiceCard";
import Contact from "./componets/Contact";
import Footer from "./componets/Footer";

function App() {
  return (
    <div className="space-y-7">
      <Navbar />
      <Hero />
      <div id="about" className="space-y-3 pt-16 md:pt-24 scroll-mt-24">
        <h1 className="text-center text-3xl md:text-4xl font-bold px-4">
          Peace of Mind in Four Simple Steps
        </h1>
        <h4 className="text-center text-sm md:text-md font-medium text-neutral-600 px-6">
          Our streamlined process ensures you get the insights you need quickly
          and efficiently.
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 px-6 md:px-10">
        <Step
          image={check}
          title="Request a Quote"
          description="Get your no-obligation quote and detailed scope of work"
          imageAlt="Step 1"
          step="1"
        />
        <Step
          image={request}
          title="Book Your Inspection"
          description="Schedule your inspection 7 days a week at your convenience."
          imageAlt="Step 1"
          step="2"
        />
        <Step
          image={report}
          title="Receive Your Report"
          description="Get a detailed home inspection report within 24 hours."
          imageAlt="Step 1"
          step="3"
        />
        <Step
          image={decision}
          title="Make an Informed Decision"
          description="Proceed with confidence, armed with all the facts."
          imageAlt="Step 1"
          step="4"
        />
      </div>
      <div id="services" className="space-y-3 pt-16 md:pt-24 scroll-mt-24">
        <h1 className="text-center text-3xl md:text-4xl font-bold">
          Our Services
        </h1>

        <h4 className="text-center text-sm md:text-md font-medium text-neutral-600 px-6">
          Comprehensive inspection services tailored to your needs.
        </h4>
      </div>
      <div className="px-6 md:px-0">
        <ServiceCard
          image={offplan}
          title="Off-plan Snagging Inspection"
          description={[
            "A thorough examination of off-plan properties highlighting material defects",
            " cosmetic imperfections",
            "poor workmanship",
            " faulty installations to be rectified by the develope",
          ]}
          imageAlt=""
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 md:px-0">
        <ServiceCard
          image={preinspection}
          title="Pre-listing Inspection"
          description={[
            "Assist sellers to fully understand the condition of their home prior to listing",
            "The report can be used for repairs or as the mandatory disclosure report required by law.",
          ]}
          imageAlt=""
        />
        <ServiceCard
          image={prePurchase}
          title="Pre-purchase Inspection"
          description={[
            "A comprehensive visual examination providing buyers with an objective and unbiased opinion on the current integrity.",
            "condition and patent defects prior to making an offer",
          ]}
          imageAlt=""
          reverse={true}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 md:px-0">
        <ServiceCard
          image={commecial}
          title="Commercial Inspections"
          description={[
            "A thorough examination and evaluation of commercial properties to assess condition",
            "safety",
            "compliance with relevant regulations and standards.",
          ]}
          imageAlt=""
        />
        <ServiceCard
          image={maintenance}
          title="Maintenance Inspections"
          description={[
            "A comprehensive list of all preventative maintenance required with predictive timelines",
            "Estimated costs of repair for your current home or commercial property",
          ]}
          imageAlt=""
        />
      </div>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
