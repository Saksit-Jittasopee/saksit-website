import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificatesView, { CertificateItem } from "@/components/CertificatesView";

import DataAnalyticsCer from "@/public/assets/Certificate/DataAnalyticsEssentialsCer.png";
import IntroDataScienceCer from "@/public/assets/Certificate/IntroductiontoDataScience.png";
import DataSciencePythonCer from "@/public/assets/Certificate/DataScienceEssentialswithPython.png";
import DataFundamentalCer from "@/public/assets/Certificate/IBM_Data_Fundamentals.png";
import ModernAICer from "@/public/assets/Certificate/Introduction_to_Modern_AI_cer.png";
import AIFundamental4 from "@/public/assets/Certificate/IBM_AI_Fundamentals.png";
import Cybersecurity from "@/public/assets/Certificate/cybersecurity.png";
import ZeroTrust from "@/public/assets/Certificate/Zero Trust Security.png";
import DigitalAwareness from "@/public/assets/Certificate/digital awareness.png";
import CCNACertificate from "@/public/assets/Certificate/CCNA-_Introduction_to_Networks.png";
import Intro2IoT from "@/public/assets/Certificate/Introduction_to_IoT.png";
import Cpp from "@/public/assets/Certificate/CPP_Essentials.png";
import GenAI from "@/public/assets/Certificate/GenAI.png";
import datascience101 from "@/public/assets/Certificate/DataScience101.png";
import databricksai from "@/public/assets/Certificate/DataBricks_GenAI_Certificate.png";
import databricksdataen from "@/public/assets/Certificate/Databricks_Data_Engineering_with_Databricks-1.png";
import databricksdevops from "@/public/assets/Certificate/Databricks_DevOps_Data_Engineering-1.png";
import awsfoundation from "@/public/assets/Certificate/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260910-20-7qwayq-1.png";
import awsdeveloping from "@/public/assets/Certificate/AWS_Academy_Graduate___Cloud_Developing___Training_Badge_Badge20261022-19-wz1rga-1.png";
import themall_hack from "@/public/assets/Certificate/Ma_Ao_Rai.png";

export const metadata = {
  title: "Certificates — Saksit Jittasopee",
  description:
    "Verified professional certifications, digital credentials, and academic badges earned by Saksit Jittasopee.",
};

export default function Certificate() {
  const certificates: CertificateItem[] = [
    {
      title: "MUICT X The Mall Hackathon 2026",
      description:
        "I participated in MUICT X The Mall Hackathon 2026 organized by MUICT and The Mall. It’s about building tech solutions for real retail challenges integrating ESG and Net Zero goals.",
      imageSrc: themall_hack,
      link: "",
      imageFile: "/assets/Certificate/Ma_Ao_Rai.pdf",
      category: "Data & AI",
    },
    {
      title: "AWS Academy Graduate: Cloud Developing",
      description:
        "This course provides a focus on writing code against AWS SDKs, setting up permissions, and working with serverless and storage services. It's a part of 'Cloud Computing Systems and Applications' course from ICT Mahidol.",
      imageSrc: awsdeveloping,
      link: "https://www.credly.com/badges/19941aa0-e92f-401d-9eef-17b5579ed946/public_url",
      imageFile:
        "/assets/Certificate/AWS_Academy_Graduate___Cloud_Developing___Training_Badge_Badge20261022-19-wz1rga.pdf",
      category: "AWS & Cloud",
    },
    {
      title: "AWS Academy Graduate: Cloud Foundations",
      description:
        "This course provides a comprehensive introduction to cloud computing concepts, services, and best practices. You will learn about the fundamentals of AWS, including compute, storage, networking, and security services. It's a part of 'Cloud Computing Systems and Applications' course from ICT Mahidol.",
      imageSrc: awsfoundation,
      link: "https://www.credly.com/badges/1833807d-86f6-4d6a-bf0d-03b317823606",
      imageFile:
        "/assets/Certificate/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260910-20-7qwayq.pdf",
      category: "AWS & Cloud",
    },
    {
      title: "DevOps Essentials for Data Engineering",
      description:
        "This course apply modularity principles in PySpark to create reusable components and structure code efficiently. Hands-on experience includes designing and implementing unit tests for PySpark functions using the pytest framework, followed by integration testing for Databricks data pipelines with Spark Declarative Pipeline and Jobs to ensure reliability and covers essential Git operations within Databricks, including using Databricks Git Folders to integrate continuous integration practices.",
      imageSrc: databricksdevops,
      link: "https://credentials.databricks.com/3dcf15c1-a6ab-4ecd-b9d6-5d4f476c1de2#acc.6fhODaqB",
      imageFile: "/assets/Certificate/Databricks_DevOps_Data_Engineering.pdf",
      category: "Databricks",
    },
    {
      title: "Get Started with Databricks for Data Engineering",
      description:
        "This course will have you follow a basic data engineering workflow to perform tasks such as creating and working with tables, ingesting data into Delta Lake, transforming data through the medallion architecture, and using Databricks Workflows to orchestrate data engineering tasks. You’ll also learn how Databricks supports data warehousing needs through the use of Databricks SQL, Lakeflow Spark Declarative Pipelines, and Unity Catalog.",
      imageSrc: databricksdataen,
      link: "https://credentials.databricks.com/afc04fce-aec3-4175-8628-cf9f15646ab0#acc.5hPuryTG",
      imageFile:
        "/assets/Certificate/Databricks_Data_Engineering_with_Databricks.pdf",
      category: "Databricks",
    },
    {
      title: "Generative AI Fundamentals",
      description:
        "This course introduces you to the core concepts of Generative AI. You will learn about the fundamentals of generative AI, including LLMs, AI, and prompt engineering. The individual has a conceptual understanding of how generative AI is applied in various industries and use cases.",
      imageSrc: databricksai,
      link: "https://credentials.databricks.com/f36d665b-a3ca-472a-ba77-d4d358ef0e1d#acc.5y3vJLUu",
      imageFile: "/assets/Certificate/DataBricks_GenAI_Certificate.pdf",
      category: "Databricks",
    },
    {
      title: "GenAI: เสริมทักษะนักวิจัยยุคดิจิทัล",
      description:
        "This course introduces you to the core concepts of Generative AI. You will learn about the fundamentals of generative AI, including machine learning, neural networks, and prompt engineering. The individual has a conceptual understanding of how generative AI is applied in various industries and use cases.",
      imageSrc: GenAI,
      link: "",
      imageFile: "/assets/Certificate/GenAI.pdf",
      category: "Data & AI",
    },
    {
      title: "Digital Awareness",
      description:
        "This course introduces you to the core concepts of Digital Awareness. You will learn about digital literacy, cybersecurity, and responsible digital citizenship. The individual has a conceptual understanding of how digital awareness is applied in various industries and use cases.",
      imageSrc: DigitalAwareness,
      link: "",
      imageFile: "/assets/Certificate/digital_awareness.pdf",
      category: "Security & Core",
    },
    {
      title: "Zero Trust Security",
      description:
        "This course introduces you to the core concepts of Zero Trust Security. You will learn about Zero Trust architecture, principles, and implementation strategies. The individual has a conceptual understanding of how Zero Trust Security is applied in various industries and use cases.",
      imageSrc: ZeroTrust,
      link: "",
      imageFile: "/assets/Certificate/Zero_Trust_Security.pdf",
      category: "Security & Core",
    },
    {
      title: "Cybersecurity Fundamentals",
      description:
        "This course introduces you to the core concepts of cybersecurity. You will learn about network security, threat detection, and risk management. The individual has a conceptual understanding of how cybersecurity is applied in various industries, use cases and it audits.",
      imageSrc: Cybersecurity,
      link: "",
      imageFile: "/assets/Certificate/cybersecurity.pdf",
      category: "Security & Core",
    },
    {
      title: "C++ Essentials 1",
      description:
        "Earners will know the syntax and semantics of the C++ language, including: data types, flow control, arrays and pointers, memory management and structure concepts, the fundamental programming techniques characteristic of the C++ language, and the use of the most basic standard library functions.",
      imageSrc: Cpp,
      link: "https://www.credly.com/badges/013a96b1-e24c-4a34-a119-a3e787281e93",
      imageFile: "/assets/Certificate/C--_Essentials_1_certificate.pdf",
      category: "Security & Core",
    },
    {
      title: "Introduction to IoT",
      description:
        "The holder of this student-level credential has introductory knowledge of IoT and has an understanding how it enables the Digital Transformation along with emerging technologies such as data analytics, AI/ML and the increased attention on cybersecurity. They understand the importance of Intent Based Networking to be able to connect and secure tens of billions of new devices with ease.",
      imageSrc: Intro2IoT,
      link: "https://www.credly.com/badges/26a17b1c-4272-4842-bd8f-163d66e643e1",
      imageFile: "/assets/Certificate/Introduction_to_IoT_certificate.pdf",
      category: "Security & Core",
    },
    {
      title: "AI Fundamentals",
      description:
        "This course introduces you to the core concepts of modern artificial intelligence (AI). You will learn about machine learning, deep learning, natural language processing, and computer vision. The individual has a conceptual understanding of how AI is applied in various industries and use cases.",
      imageSrc: AIFundamental4,
      link: "https://www.credly.com/badges/e9e43c65-8c14-4ea8-843a-1a8c44ed1002",
      imageFile: "/assets/Certificate/IBMDesign-AI.pdf",
      category: "Data & AI",
    },
    {
      title: "Data Science 101",
      description:
        "This course introduces you to the basics of data science. You will learn what data science is, the different types of data, and broad understanding in basic concepts of Data Analytics, Data Engineering, Data Science and AI/ML related job functions.",
      imageSrc: datascience101,
      link: "https://www.credly.com/badges/9e618b24-5cdb-4999-9ca1-12ef88d1dcaf",
      imageFile: "/assets/Certificate/DataScience101.pdf",
      category: "Data & AI",
    },
    {
      title: "Introduction to Modern AI",
      description:
        "This course introduces you to the core concepts of modern artificial intelligence (AI). You will learn about machine learning, deep learning, natural language processing, and computer vision. The individual has a conceptual understanding of how AI is applied in various industries and use cases.",
      imageSrc: ModernAICer,
      link: "https://www.credly.com/badges/c0d60c22-c3e0-4ac4-bfa2-dc37e7ab4d36",
      imageFile: "/assets/Certificate/Introduction_to_Modern_AI_certificate.pdf",
      category: "Data & AI",
    },
    {
      title: "Data Fundamentals",
      description:
        "This course introduces you to the foundational concepts of data. You will learn about data types, data structures, and data management techniques. The individual has a conceptual understanding of how to clean, refine, and visualize data using IBM Watson Studio.",
      imageSrc: DataFundamentalCer,
      link: "https://www.credly.com/badges/a13c435a-1106-4015-9bff-18d7702b5d89",
      imageFile: "/assets/Certificate/IBMDesign-Data.pdf",
      category: "Data & AI",
    },
    {
      title: "Data Science Essentials With Python",
      description:
        "This course teaches you the foundational data science skills needed to begin a career in data science. You will learn how to work with data, perform data analysis, and create data visualizations using Python.",
      imageSrc: DataSciencePythonCer,
      link: "https://www.credly.com/badges/085c5d2f-107f-467c-b76d-4986637e4a81",
      imageFile: "/assets/Certificate/DataScienceEssentialswithPython.pdf",
      category: "Data & AI",
    },
    {
      title: "Introduction to Data Science",
      description:
        "This course introduces the basics of data science. You will learn what data science is, the different types of data, and broad understanding in basic concepts of Data Analytics, Data Engineering, Data Science and AI/ML related job functions.",
      imageSrc: IntroDataScienceCer,
      link: "https://www.credly.com/badges/635db776-1c4a-4a16-9832-46edb22453c3",
      imageFile: "/assets/Certificate/Introduction_to_Data_Science_certificate.pdf",
      category: "Data & AI",
    },
    {
      title: "Data Analytics Essentials",
      description:
        "This course teaches you the fundamental tools of a data analyst. You will learn to transform, organize, and visualize data with spreadsheet tools such as Excel, SQL, and Tableau.",
      imageSrc: DataAnalyticsCer,
      link: "https://www.credly.com/badges/7f404bd4-6060-4068-bea8-4b0b54b097f5",
      imageFile: "/assets/Certificate/DataAnalyticsEssentials.pdf",
      category: "Data & AI",
    },
    {
      title: "CCNA: Introduction to Networks",
      description:
        "The first in a three-course series to build your networking skills and get ready for CCNA certification and associate-level jobs. Earner has knowledge of networking including IP addressing, how physical, data link protocols support Ethernet, can configure connectivity between switches, routers and end devices to provide access to local and remote resources.",
      imageSrc: CCNACertificate,
      link: "https://www.credly.com/badges/15a5588a-98df-45aa-986b-7a12a01a8d61",
      imageFile: "/assets/Certificate/CCNA-_Introduction_to_Networks.pdf",
      category: "Security & Core",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] dark:bg-[#09090B] text-[#111111] dark:text-[#F4F4F5]">
      <Navbar />

      {/* Editorial Page Header */}
      <section className="relative pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-zinc-300/70 dark:border-zinc-800/80 bg-studio-grid">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F4F3EF] dark:from-[#09090B] to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-2">
                03 // Credentials
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] dark:text-white">
                Certificates<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Verified credentials, digital badges, and course accreditations across AWS, Databricks, IBM, Cisco, and Mahidol University.
              </p>
            </div>
            <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
              TOTAL // <span className="text-[#111111] dark:text-white font-semibold">{certificates.length} BADGES</span>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-grow py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <CertificatesView certificates={certificates} />
      </main>

      <Footer />
    </div>
  );
}
