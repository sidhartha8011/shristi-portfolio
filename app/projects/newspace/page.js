import FitParentTitle from "@/components/FitParentTitle";
import Header from "@/layouts/Header";
import ShristiLayout from "@/layouts/ShristiLayout";
import Link from "next/link";

const page = () => {
    const highlights = [
        {
            icon: "🌍",
            title: "Global Impact",
            desc: "Mission-Critical Systems Used Worldwide",
        },
        {
            icon: "🔒",
            title: "Security First",
            desc: "Defense-Grade Security Standards",
        },
        {
            icon: "⚡",
            title: "High Performance",
            desc: "Real-Time Data Processing",
        },
        {
            icon: "👥",
            title: "User-Centric",
            desc: "Designed For Operators And Engineers",
        },
    ];

    const contributions = [
        {
            title: "End-To-End Redesign",
            desc: "Led a comprehensive website redesign that improved usability and boosted engagement by 30%.",
        },
        {
            title: "Mission Dashboards",
            desc: "Designed interactive data visualization dashboards, helping teams interpret complex information quickly and accurately.",
        },
        {
            title: "Scalable Design Systems",
            desc: "Built component-based design systems, ensuring consistency and reducing design-to-development time by 15%.",
        },
        {
            title: "Dark-Mode UI",
            desc: "Created accessible dark-mode patterns optimized for long operational hours and mission environments.",
        },
        {
            title: "Cross-Functional Collaboration",
            desc: "Partnered with engineers, product managers, and domain experts to align designs with real-world requirements.",
        },
    ];

    const processSteps = [
        "Conducted stakeholder interviews and user research to understand workflows",
        "Created wireframes and prototypes to test usability before implementation",
        "Designed data-driven dashboards that emphasized speed and clarity",
        "Developed scalable design systems to support multiple platforms and use cases",
        "Collaborated closely with engineers and domain experts to ensure feasibility and alignment with real-world operations",
    ];

    const solutions = [
        {
            title: "UI Redesign",
            desc: "Improved usability, leading to a 30% increase in user engagement",
        },
        {
            title: "Mission Dashboards",
            desc: "Designed interactive visualizations for real-time decision-making",
        },
        {
            title: "Dark-Mode UI",
            desc: "Crafted accessible dark-mode layouts optimized for long operational shifts",
        },
        {
            title: "Design Systems",
            desc: "Introduced component libraries that reduced design-to-development time by 15%",
        },
    ];

    const impacts = [
        {
            value: "20%",
            label: "Operational Efficiency Increase",
            desc: "Through Streamlined Workflows And Intuitive Layouts",
        },
        {
            value: "30%",
            label: "User Engagement Boost",
            desc: "Delivered User-Centered Design Solutions",
        },
        {
            value: "15%",
            label: "Faster Development",
            desc: "Scalable Systems And Design Principles",
        },
    ];

    return (
        <ShristiLayout>
            <div className="section-dark no-bottom no-top" id="content">
                <div id="top" />

                {/* Hero Section */}
                <section className="no-top">
                    <div className="text-fit-wrapper">
                        <FitParentTitle title={"NEWSPACE"} innitialFontSize={240} />
                        <Header activePage="works" />
                    </div>
                </section>

                {/* Back Link */}
                <section className="no-top no-bottom">
                    <div className="container">
                        <Link href="/works" className="btn-line mb-4">
                            ← Back To Projects
                        </Link>
                    </div>
                </section>

                {/* Project Overview */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-2">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
                                    Project Overview
                                </div>
                            </div>
                            <div className="col-lg-10">
                                <h2 className="wow fadeInUp" data-wow-delay=".4s">
                                    Newspace Research & Technologies
                                </h2>
                                <div className="alert alert-secondary bg-dark-2 border-0 wow fadeInUp" data-wow-delay=".5s">
                                    <i className="icofont-lock me-2"></i>
                                    Due to NDA restrictions, I cannot share detailed visuals of this work. Here's an overview of my role and contributions.
                                </div>
                                <p className="lead wow fadeInUp" data-wow-delay=".6s">
                                    At Newspace Research & Technologies, I designed mission-critical interfaces for aerospace and defence applications.
                                    In these high-stakes environments, design had to be more than aesthetic — it had to deliver clarity, speed, and reliability.
                                    My focus was on creating systems that empowered users to make confident decisions in complex operational contexts.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Highlights */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            {highlights.map((item, index) => (
                                <div key={index} className="col-md-3 col-sm-6">
                                    <div
                                        className="bg-dark-2 p-4 rounded-1 text-center h-100 wow fadeInUp"
                                        data-wow-delay={`.${index + 3}s`}
                                    >
                                        <div className="fs-48 mb-3">{item.icon}</div>
                                        <h4 className="color">{item.title}</h4>
                                        <p className="mb-0">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* The Challenge */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-2">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
                                    The Challenge
                                </div>
                            </div>
                            <div className="col-lg-10">
                                <h2 className="lh-1 wow fadeInUp" data-wow-delay=".4s">
                                    Designing for aerospace and defence meant working in mission-critical environments where interfaces needed to be clear, reliable, and efficient.
                                </h2>
                                <p className="wow fadeInUp" data-wow-delay=".5s">
                                    The challenge was to simplify complex data systems while ensuring accuracy, usability, and trust for operators and engineers.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* My Contributions */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-2">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
                                    My Contributions
                                </div>
                            </div>
                            <div className="col-lg-10">
                                <div className="row g-4">
                                    {contributions.map((item, index) => (
                                        <div
                                            key={index}
                                            className="col-lg-6 wow fadeInUp"
                                            data-wow-delay={`.${index + 4}s`}
                                        >
                                            <h4 className="color">{item.title}</h4>
                                            <p>{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-2">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
                                    Process
                                </div>
                            </div>
                            <div className="col-lg-10">
                                <ul className="ul-style-2 wow fadeInUp" data-wow-delay=".4s">
                                    {processSteps.map((step, index) => (
                                        <li key={index} className="mb-3">{step}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Solutions */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-2">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
                                    Solutions
                                </div>
                            </div>
                            <div className="col-lg-10">
                                <div className="row g-4">
                                    {solutions.map((item, index) => (
                                        <div
                                            key={index}
                                            className="col-md-6 wow fadeInUp"
                                            data-wow-delay={`.${index + 4}s`}
                                        >
                                            <div className="bg-dark-2 p-4 rounded-1 h-100">
                                                <h4>{item.title}</h4>
                                                <p className="mb-0">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Impact & Results */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-2">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
                                    Impact & Results
                                </div>
                            </div>
                            <div className="col-lg-10">
                                <div className="row g-4">
                                    {impacts.map((item, index) => (
                                        <div
                                            key={index}
                                            className="col-md-4 wow fadeInUp"
                                            data-wow-delay={`.${index + 4}s`}
                                        >
                                            <div className="de_count text-center">
                                                <h3 className="fs-60 mb-2 color">{item.value}</h3>
                                                <h5>{item.label}</h5>
                                                <p className="mb-0">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Project Details */}
                <section className="no-top">
                    <div className="container">
                        <div className="row g-4 gx-5 wow fadeInUp" data-wow-delay=".5s">
                            <div className="col-lg-3 col-sm-6">
                                <h6>Category</h6>
                                Aerospace & Defense UI/UX
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <h6>Role</h6>
                                Design Engineer 1
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <h6>Company</h6>
                                Newspace Research & Technology
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <h6>Duration</h6>
                                Oct 2023 - Present
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </ShristiLayout>
    );
};

export default page;
