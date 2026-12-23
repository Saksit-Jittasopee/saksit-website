"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CV from "@/components/CV";
import ProjectCard from "@/components/ProjectCard";
import CertificateCard from "@/components/CertificateCard";
import ActivityCard from "@/components/ActivityCard";
import ContactMapLoader from "@/components/ContactMapLoader";
import SkillIcon from "@/components/SkillIcon";

// Assets
import profileImg from "@/public/assets/Home/image.jpg";

// Certificates
import CCNACertificate from "@/public/assets/Certificate/CCNA-_Introduction_to_Networks.png";
import DataAnalyticsCer from "@/public/assets/Certificate/DataAnalyticsEssentialsCer.png";
import IntroDataScienceCer from "@/public/assets/Certificate/IntroductiontoDataScience.png";
import DataSciencePythonCer from "@/public/assets/Certificate/DataScienceEssentialswithPython.png";
import DataFundamentalCer from "@/public/assets/Certificate/IBM_Data_Fundamentals.png";
import ModernAICer from "@/public/assets/Certificate/Introduction_to_Modern_AI_cer.png";
import AIFundamental4 from "@/public/assets/Certificate/IBM_AI_Fundamentals.png";
import Cybersecurity from "@/public/assets/Certificate/cybersecurity.png";
import ZeroTrust from "@/public/assets/Certificate/Zero Trust Security.png";
import DigitalAwareness from "@/public/assets/Certificate/digital awareness.png";
import Intro2IoT from "@/public/assets/Certificate/Introduction_to_IoT.png";
import Cpp from "@/public/assets/Certificate/CPP_Essentials.png";
import GenAI from "@/public/assets/Certificate/GenAI.png";
import datascience101 from "@/public/assets/Certificate/DataScience101.png";
import databricksai from "@/public/assets/Certificate/DataBricks_GenAI_Certificate.png";
import databricksdataen from "@/public/assets/Certificate/Databricks_Data_Engineering_with_Databricks-1.png";
import databricksdevops from "@/public/assets/Certificate/Databricks_DevOps_Data_Engineering-1.png";
import awsfoundation from "@/public/assets/Certificate/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260910-20-7qwayq-1.png";
import awsdeveloping from "@/public/assets/Certificate/AWS_Academy_Graduate___Cloud_Developing___Training_Badge_Badge20261022-19-wz1rga-1.png";
import themall_hack_cer from "@/public/assets/Certificate/Ma_Ao_Rai.png";

// Projects
import currentchamp1 from "@/public/assets/Projects/Current_Wrestling_Champions_1.png";
import teasmoker from "@/public/assets/Projects/Tea_Smoker_Chart.png";
import webapp1 from "@/public/assets/Projects/Ayema5kon1.png";
import bar from "@/public/assets/Projects/bar.png";
import monday from "@/public/assets/Projects/monday.png";
import chanasorntravel from "@/public/assets/Projects/chanasorn_travel_2025_3.png";
import gender from "@/public/assets/Projects/gender.png";
import age from "@/public/assets/Projects/age_predict.png";
import healthcare from "@/public/assets/Projects/healthcare_fraud.png";
import nlp_email from "@/public/assets/Projects/nlp_email_predict.png";
import shirt_size from "@/public/assets/Projects/shirt_size_recommendation.png";
import ikillair from "@/public/assets/Projects/ikillair.png";
import iot_project from "@/public/assets/Projects/iot_project.png";

// Activities
import themall from "@/public/assets/Activity/themall.png";
import synergy from "@/public/assets/Activity/synergy.png";
import mfeg from "@/public/assets/Activity/mfeg.png";
import people_innovation from "@/public/assets/Activity/people_innovation.png";
import ai_day from "@/public/assets/Activity/Saksit_AI_Days_2.jpg";
import event_1moby from "@/public/assets/Activity/1moby.png";
import skill_to_the_top from "@/public/assets/Activity/skill_to_the_top.png";
import it_audit from "@/public/assets/Activity/it_audit.png";
import soft_en from "@/public/assets/Activity/soft_en.png";
import data_science from "@/public/assets/Activity/data_science.png";
import scg_jwd from "@/public/assets/Activity/scg_jwd.png";
import sec_data_en from "@/public/assets/Activity/sec_data_en.png";
import bank from "@/public/assets/Activity/bank_of_thailand.png";
import itax from "@/public/assets/Activity/itax.png";
import tcc from "@/public/assets/Activity/tcc.png";
import pricewatercooper from "@/public/assets/Activity/pricewater.png";
import asce from "@/public/assets/Activity/hackathon.jpg";
import themall_hack from "@/public/assets/Activity/themall_hackathon.jpg";
import true_decoding from "@/public/assets/Activity/True-Decoding-Digital-Transformation-Business-Value.jpg";

// Icons
import {
  FaGithub,
  FaLinkedin,
  FaDatabase,
  FaPython,
  FaJava,
  FaHtml5,
  FaReact,
  FaNodeJs,
  FaAws,
} from "react-icons/fa";
import { FaGolang } from "react-icons/fa6";
import {
  SiCplusplus,
  SiC,
  SiTypescript,
  SiR,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiPytorch,
  SiTensorflow,
  SiKeras,
  SiOpencv,
  SiExpress,
  SiSpringboot,
  SiAxios,
  SiTailwindcss,
  SiGoogledatastudio,
  SiTableau,
  SiGooglesheets,
  SiPostman,
  SiDatabricks,
  SiApachespark,
  SiApacheairflow,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { RiNextjsFill, RiFileExcel2Fill } from "react-icons/ri";
import { DiVisualstudio } from "react-icons/di";
import { IoLogoJavascript, IoLogoCss3 } from "react-icons/io5";
import { ArrowUpRight, Mail, MapPin, Briefcase } from "lucide-react";

const MicrosoftFabricIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M5.4 17.6c-.9.3-1.6 1.1-1.6 2.1 0 1.2 1 2.1 2.2 2.1.4 0 .8-.1 1.2-.3l9.2-3.7c1.4-.6 2.3-1.9 2.3-3.4v-.5l-13.3 3.7z" opacity="0.55" />
    <path d="M4.3 12.2c-.8.4-1.3 1.2-1.3 2.1v4.4c0-.9.6-1.7 1.5-2l12.4-3.5c1.7-.5 2.9-2 2.9-3.8V8.2L4.3 12.2z" opacity="0.8" />
    <path d="M7.6 3.2C5.2 3.8 3.5 6 3.5 8.5v5.1c0-.9.6-1.7 1.5-2l13.2-3.7c1.4-.4 2.3-1.7 2.3-3.1 0-1.6-1.5-2.7-3.1-2.3L7.6 3.2z" />
  </svg>
);

export default function Home() {
  const projects = [
    {
      title: "Current Wrestling Champions",
      description:
        "I'm a wrestling fan. I love watching professional wrestling so I made this website to show the current champions in major promotions like (WWE, NXT, AEW, etc.) by using React & Vite and use GitHub to deploy.",
      imageSrc: currentchamp1,
      link: "https://saksit-jittasopee.github.io/current-champions/",
      imageFile: "/assets/Projects/Current_Wrestling_Champions.pdf",
      tags: ["React", "JavaScript", "HTML / CSS", "Vite"],
    },
    {
      title: "R-Assignments-Project",
      description:
        "This is an in-class lab assignment for 'Applied Statistics for Computing' by using R with the group of 2. Making histogram, scatterplot, qqplot, boxplot using R to read data from CSV.",
      imageSrc: teasmoker,
      link: "https://github.com/Saksit-Jittasopee/R-Programming-Lab-Lesson",
      imageFile: "/assets/Projects/R-Project.pdf",
      tags: ["R", "Data Science", "ggplot2", "tidyverse"],
    },
    {
      title: "CD Keys Website",
      description:
        "CD-Keys Website using React, Vite, and JavaScript to develop frontend, and Node.js & MySQL for backend authentication with JWT and Steam API player counts.",
      imageSrc: webapp1,
      link: "https://github.com/Saksit-Jittasopee/Ayema5kon-project",
      imageFile: "/assets/Projects/Ayema5kon.pdf",
      tags: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MySQL"],
    },
    {
      title: "Python-Charts",
      description:
        "Python data visualization project using Pandas & Matplotlib to create Bar Charts, Scatter Plots, Pie Charts, Line Charts, and Histograms from movies.csv dataset.",
      imageSrc: bar,
      link: "https://github.com/Saksit-Jittasopee/python-charts",
      imageFile: "/assets/Projects/Python-Chart.pdf",
      tags: ["Python", "Pandas", "Matplotlib"],
    },
    {
      title: "chanasorn-travel-2025",
      description:
        "Data analysis and prediction project tracking travel trends using Python, Pandas, NumPy, Matplotlib, and Scikit-Learn with Linear Regression modeling.",
      imageSrc: chanasorntravel,
      link: "https://github.com/Saksit-Jittasopee/chanasorn-travel-2025",
      imageFile: "/assets/Projects/chanasorn-travel-2025.pdf",
      tags: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-Learn"],
    },
    {
      title: "class-discord-bot",
      description:
        "Discord reminder bot written in Go that sends notifications for university classes every weekday at 7 AM. Deployed and active.",
      imageSrc: monday,
      link: "https://github.com/Saksit-Jittasopee/class-discord-bot",
      imageFile: "/assets/Projects/class-discord-bot.pdf",
      tags: ["Go", "Bot", "Discord Bot"],
    },
    {
      title: "gender-classification-deep-learning",
      description:
        "Deep learning system classifying gender using OpenCV DNN and MobileNet_v2 PyTorch model with webcam live feed and Streamlit UI.",
      imageSrc: gender,
      link: "https://github.com/Saksit-Jittasopee/gender-classification-deep-learning",
      imageFile: "/assets/Projects/gender-classification-deep-learning.pdf",
      tags: ["Python", "OpenCV", "PyTorch", "Streamlit", "Deep Learning"],
    },
    {
      title: "age-prediction-deep-learning",
      description:
        "CNN model predicting ages from facial imagery using PyTorch and OpenCV CascadeClassifier, deployed with Streamlit.",
      imageSrc: age,
      link: "https://github.com/Saksit-Jittasopee/age-prediction-deep-learning",
      imageFile: "/assets/Projects/age_prediction.pdf",
      tags: ["Python", "OpenCV", "PyTorch", "Streamlit", "CNN"],
    },
    {
      title: "Weather App Mobile Application",
      description:
        "Mobile weather application built with Flutter & Dart, backed by Node.js, PostgreSQL, Prisma, and Oracle Cloud infrastructure.",
      imageSrc: ikillair,
      link: "https://github.com/Saksit-Jittasopee/ITDS283-IKillAir-6787015-6787077",
      imageFile: "/assets/Projects/ITDS283_Sec2_Group08_Presentation.pdf",
      tags: ["Flutter", "Dart", "Node.Js", "PostgreSQL", "Oracle Cloud"],
    },
    {
      title: "Full-Stacks-IoT-Project",
      description:
        "IoT smart device system integrating ESP32 Arduino, Node-RED, Netpie, Thingsboard, and Dockerized InfluxDB with Telegram alerts.",
      imageSrc: iot_project,
      link: "",
      imageFile: "/assets/Projects/iot_project.pdf",
      tags: ["Arduino", "Node-RED", "Netpie", "Thingsboard", "InfluxDB"],
    },
    {
      title: "healthcare-insurance-fraud-detection",
      description:
        "Deep learning classification model analyzing insurance fraud records with data preprocessing, TensorFlow/Keras, and Scikit-Learn.",
      imageSrc: healthcare,
      link: "https://github.com/Saksit-Jittasopee/healthcare-insurance-fraud-detection",
      imageFile: "/assets/Projects/healthcare_fraud_detection.pdf",
      tags: ["Python", "Tensorflow", "Keras", "Deep Learning"],
    },
    {
      title: "nlp-spam-email-detection",
      description:
        "NLP transformer pipeline using AutoModelForSequenceClassification to detect spam emails with high classification accuracy.",
      imageSrc: nlp_email,
      link: "https://github.com/Saksit-Jittasopee/nlp-spam-email-detection",
      imageFile: "/assets/Projects/nlp_email.pdf",
      tags: ["Python", "Transformers", "NLP", "Scikit-Learn"],
    },
    {
      title: "shirt-size-recommendation",
      description:
        "Deep learning model predicting appropriate shirt sizing based on body measurements using TensorFlow, Keras, and Streamlit.",
      imageSrc: shirt_size,
      link: "https://github.com/Saksit-Jittasopee/shirt-size-recommendation",
      imageFile: "/assets/Projects/shirt_size_recommendation.pdf",
      tags: ["Python", "Tensorflow", "Streamlit", "Deep Learning"],
    },
  ];

  const certificates = [
    {
      title: "CCNA: Introduction to Networks",
      description:
        "Networking fundamentals, IP addressing, Ethernet protocols, and switch/router configuration.",
      imageSrc: CCNACertificate,
      link: "https://www.credly.com/badges/15a5588a-98df-45aa-986b-7a12a01a8d61",
      imageFile: "/assets/Certificate/CCNA-_Introduction_to_Networks.pdf",
    },
    {
      title: "Data Analytics Essentials",
      description:
        "Data transformation, organization, and visualization using Excel, SQL, and Tableau.",
      imageSrc: DataAnalyticsCer,
      link: "https://www.credly.com/badges/7f404bd4-6060-4068-bea8-4b0b54b097f5",
      imageFile: "/assets/Certificate/DataAnalyticsEssentials.pdf",
    },
    {
      title: "Introduction to Data Science",
      description:
        "Core data science principles, data engineering concepts, and AI/ML job functions.",
      imageSrc: IntroDataScienceCer,
      link: "https://www.credly.com/badges/635db776-1c4a-4a16-9832-46edb22453c3",
      imageFile: "/assets/Certificate/Introduction_to_Data_Science_certificate.pdf",
    },
    {
      title: "Data Science Essentials With Python",
      description:
        "Foundational Python skills for data analysis, cleaning, and statistical visualizations.",
      imageSrc: DataSciencePythonCer,
      link: "https://www.credly.com/badges/085c5d2f-107f-467c-b76d-4986637e4a81",
      imageFile: "/assets/Certificate/DataScienceEssentialswithPython.pdf",
    },
    {
      title: "Data Fundamentals",
      description:
        "Data management techniques and data refining using IBM Watson Studio.",
      imageSrc: DataFundamentalCer,
      link: "https://www.credly.com/badges/a13c435a-1106-4015-9bff-18d7702b5d89",
      imageFile: "/assets/Certificate/IBMDesign-Data.pdf",
    },
    {
      title: "Introduction to Modern AI",
      description:
        "Machine learning, computer vision, natural language processing, and deep neural networks.",
      imageSrc: ModernAICer,
      link: "https://www.credly.com/badges/c0d60c22-c3e0-4ac4-bfa2-dc37e7ab4d36",
      imageFile: "/assets/Certificate/Introduction_to_Modern_AI_certificate.pdf",
    },
    {
      title: "Data Science 101",
      description:
        "Foundations of data science, predictive modeling, and analytics pipelines.",
      imageSrc: datascience101,
      link: "https://www.credly.com/badges/9e618b24-5cdb-4999-9ca1-12ef88d1dcaf",
      imageFile: "/assets/Certificate/DataScience101.pdf",
    },
    {
      title: "AI Fundamentals",
      description:
        "Core concepts of artificial intelligence and machine learning applications across industries.",
      imageSrc: AIFundamental4,
      link: "https://www.credly.com/badges/e9e43c65-8c14-4ea8-843a-1a8c44ed1002",
      imageFile: "/assets/Certificate/IBMDesign-AI.pdf",
    },
    {
      title: "Introduction to IoT",
      description:
        "Connecting smart devices, intent-based networking, and edge sensor telemetry.",
      imageSrc: Intro2IoT,
      link: "https://www.credly.com/badges/26a17b1c-4272-4842-bd8f-163d66e643e1",
      imageFile: "/assets/Certificate/Introduction_to_IoT_certificate.pdf",
    },
    {
      title: "C++ Essentials 1",
      description:
        "C++ syntax, memory pointers, control structures, and standard library components.",
      imageSrc: Cpp,
      link: "https://www.credly.com/badges/013a96b1-e24c-4a34-a119-a3e787281e93",
      imageFile: "/assets/Certificate/C--_Essentials_1_certificate.pdf",
    },
    {
      title: "Cybersecurity Fundamentals",
      description:
        "Network defenses, encryption, risk assessments, and ISO/IEC 27001 IT auditing.",
      imageSrc: Cybersecurity,
      link: "",
      imageFile: "/assets/Certificate/cybersecurity.pdf",
    },
    {
      title: "Zero Trust Security",
      description:
        "Zero trust architecture, identity verification, and perimeterless defense.",
      imageSrc: ZeroTrust,
      link: "",
      imageFile: "/assets/Certificate/Zero_Trust_Security.pdf",
    },
    {
      title: "Digital Awareness",
      description:
        "Digital literacy, responsible digital citizenship, and information protection.",
      imageSrc: DigitalAwareness,
      link: "",
      imageFile: "/assets/Certificate/digital_awareness.pdf",
    },
    {
      title: "GenAI: เสริมทักษะนักวิจัยยุคดิจิทัล",
      description:
        "Generative AI models, prompt engineering, and digital research techniques.",
      imageSrc: GenAI,
      link: "",
      imageFile: "/assets/Certificate/GenAI.pdf",
    },
    {
      title: "Generative AI Fundamentals",
      description:
        "Databricks generative AI credentials covering LLMs and retrieval pipelines.",
      imageSrc: databricksai,
      link: "https://credentials.databricks.com/f36d665b-a3ca-472a-ba77-d4d358ef0e1d#acc.5y3vJLUu",
      imageFile: "/assets/Certificate/DataBricks_GenAI_Certificate.pdf",
    },
    {
      title: "Get Started with Databricks for Data Engineering",
      description:
        "Lakehouse medallion architecture, Delta Lake tables, and Databricks workflows.",
      imageSrc: databricksdataen,
      link: "https://credentials.databricks.com/afc04fce-aec3-4175-8628-cf9f15646ab0#acc.5hPuryTG",
      imageFile:
        "/assets/Certificate/Databricks_Data_Engineering_with_Databricks.pdf",
    },
    {
      title: "DevOps Essentials for Data Engineering",
      description:
        "PySpark modularity, automated unit testing with pytest, and Databricks Git pipelines.",
      imageSrc: databricksdevops,
      link: "https://credentials.databricks.com/3dcf15c1-a6ab-4ecd-b9d6-5d4f476c1de2#acc.6fhODaqB",
      imageFile: "/assets/Certificate/Databricks_DevOps_Data_Engineering.pdf",
    },
    {
      title: "AWS Academy Graduate: Cloud Foundations",
      description:
        "Comprehensive introduction to cloud computing concepts, AWS compute, storage, networking, and security services. Part of 'Cloud Computing Systems and Applications' at ICT Mahidol.",
      imageSrc: awsfoundation,
      link: "https://www.credly.com/badges/1833807d-86f6-4d6a-bf0d-03b317823606",
      imageFile:
        "/assets/Certificate/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260910-20-7qwayq.pdf",
    },
    {
      title: "AWS Academy Graduate: Cloud Developing",
      description:
        "Writing code against AWS SDKs, configuring IAM permissions, and building serverless and storage services. Part of 'Cloud Computing Systems and Applications' at ICT Mahidol.",
      imageSrc: awsdeveloping,
      link: "https://www.credly.com/badges/19941aa0-e92f-401d-9eef-17b5579ed946/public_url",
      imageFile:
        "/assets/Certificate/AWS_Academy_Graduate___Cloud_Developing___Training_Badge_Badge20261022-19-wz1rga.pdf",
    },
    {
      title: "MUICT X The Mall Hackathon 2026",
      description:
        "Participated in MUICT X The Mall Hackathon 2026 organized by MUICT and The Mall — building tech solutions for real retail challenges integrating ESG and Net Zero goals.",
      imageSrc: themall_hack_cer,
      link: "",
      imageFile: "/assets/Certificate/Ma_Ao_Rai.pdf",
    },
  ];

  const activities = [
    {
      title: "The Mall Group x Mahidol University",
      description:
        "Attended seminar on 'Future-Proof Marketing: Loyalty / AI / Sustainability' organized by The Mall Group and Faculty of ICT.",
      imageSrc: themall,
    },
    {
      title: "Study Visit at Synergy Group",
      description:
        "Educational study tour to Synergy Technology Co., Ltd. learning about IoT devices and smart industrial technologies.",
      imageSrc: synergy,
    },
    {
      title: "MFEG Company Lecture",
      description:
        "Special keynote lecture on 'The Endless Journey: Lifelong Learning in the Era of AI' by Mr. Damrongsak Reetanon.",
      imageSrc: mfeg,
    },
    {
      title: "PEOPLE INNOVATE Co. Lecture",
      description:
        "Lecture on 'Strategic Thinking in Real Life' by Ms. Theresa Mathawaphan, CEO & Co-founder of PEOPLE INNOVATE Co.",
      imageSrc: people_innovation,
    },
    {
      title: "Mahidol AI Day",
      description:
        "MOU signing and summit featuring talks by SCB InnovestX, Central Retail, and enterprise AI pioneers.",
      imageSrc: ai_day,
    },
    {
      title: "ICT Mahidol x 1 Moby: Resume Design",
      description:
        "Resume optimization and HR perspective workshop with 1Moby and Faculty of ICT.",
      imageSrc: event_1moby,
    },
    {
      title: "Skill for the Top: Project Management",
      description:
        "Academic seminar addressing project execution strategies and operational hurdles by ICT alumni.",
      imageSrc: skill_to_the_top,
    },
    {
      title: "IT Audit ISO/IEC 27001",
      description:
        "Cybersecurity audit seminar exploring ISO/IEC 27001 compliance standards with hands-on problem solving.",
      imageSrc: it_audit,
    },
    {
      title: "Software Engineering Keynote",
      description:
        "Industry lecture by Mr. Anuchit on essential mindsets and engineering practices for modern software developers.",
      imageSrc: soft_en,
    },
    {
      title: "Data Science Special Talk",
      description:
        "Lecture by Mr. Kan Ouivirach from ODD-E on data pipelines, exploratory analysis, and product management.",
      imageSrc: data_science,
    },
    {
      title: "Study Visit at SCGJWD Logistics",
      description:
        "Industry visit to SCGJWD Logistics analyzing supply-chain digital tracking and logistics management.",
      imageSrc: scg_jwd,
    },
    {
      title: "SEC Lecture on Data Architecture",
      description:
        "Keynote on data engineering, analytics, and architecture at the Securities and Exchange Commission (SEC).",
      imageSrc: sec_data_en,
    },
    {
      title: "Study Visit at Bank of Thailand",
      description:
        "Behind-the-scenes exploration of banking technologies, financial infrastructure, and monetary policy systems.",
      imageSrc: bank,
    },
    {
      title: "iTAX Product Development Talk",
      description:
        "Product design and startup journey lecture with Asst. Prof. Dr. Mickey Yutthana Srisavat, CEO of iTAX.",
      imageSrc: itax,
    },
    {
      title: "TCC Group: Smart Factory",
      description:
        "Industrial IoT automation, connected sensors, and digital manufacturing workflows with TCC Technology.",
      imageSrc: tcc,
    },
    {
      title: "PwC: Cybersecurity Consultant Career",
      description:
        "Consulting career insights, governance, and threat posture advisory by Ms. Thanika Chiengthong from PwC.",
      imageSrc: pricewatercooper,
    },
    {
      title: "ASCE Hackathon 2026",
      description:
        "Siriraj Hospital x ICT Mahidol hackathon developing deep learning models for Coronary Artery Calcium (CAC) scoring. Finished 9th.",
      imageSrc: asce,
    },
    {
      title: "True Decoding Digital Platform",
      description:
        "Attended special lecture 'Decoding Digital Transformation & Business Value' held by True LAB and True Digital Academy with ICT Mahidol.",
      imageSrc: true_decoding,
    },
    {
      title: "MUICT X The Mall Hackathon 2026",
      description:
        "Participated in MUICT X The Mall Hackathon 2026 organized by MUICT and The Mall — building tech solutions for retail ESG and Net Zero goals.",
      imageSrc: themall_hack,
    },
  ];

  // Showcase the 6 newest/strongest works on the Home page
  const featuredProjects = [...projects].reverse().slice(0, 6);
  const featuredCertificates = [...certificates].reverse().slice(0, 6);
  const featuredActivities = [...activities].reverse().slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] dark:bg-[#09090B] text-[#111111] dark:text-[#F4F4F5] overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 border-b border-zinc-300/70 dark:border-zinc-800/80 bg-studio-grid">
        {/* Soft vignette fade at bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F4F3EF] dark:from-[#09090B] to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Status Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-7 px-3 py-1.5 rounded-md border border-zinc-300/80 dark:border-zinc-800 bg-white/80 dark:bg-[#111114]/90 backdrop-blur-xs"
          >
            <span className="flex items-center gap-1.5 text-[#111111] dark:text-zinc-200 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              DATA &amp; SOFTWARE
            </span>
            <span className="text-zinc-400 dark:text-zinc-600">/</span>
            <span>B.SC DST · MUICT MAHIDOL</span>
            <span className="hidden sm:inline text-zinc-400 dark:text-zinc-600">/</span>
            <span className="hidden sm:inline">EX-INTERN @ BERYL8</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Block */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="lg:col-span-7"
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.035em] leading-[0.98] text-[#111111] dark:text-white mb-6">
                SAKSIT
                <br />
                JITTASOPEE<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
              </h1>

              <p className="font-display text-lg sm:text-xl font-medium text-zinc-700 dark:text-zinc-300 mb-4 max-w-2xl">
                3rd Year Digital Science &amp; Technology Student at Mahidol University — building ML pipelines, analytics workflows, and full-stack software.
              </p>

              <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                Former Data Analyst Intern at <span className="text-[#111111] dark:text-zinc-200 font-medium">Beryl8</span> (Jun – Jul 2026). Focused on turning messy datasets into reliable models and shipping clean, practical applications from prototype to cloud.
              </p>

              <CV />

              {/* Direct Quick Links */}
              <div className="flex flex-wrap items-center gap-5 mt-8 pt-6 border-t border-zinc-300/70 dark:border-zinc-800/80 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <a
                  href="https://github.com/Saksit-Jittasopee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0055FF] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <FaGithub size={14} />
                  <span>GITHUB</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://www.linkedin.com/in/saksit-jittasopee-743981382/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0055FF] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <FaLinkedin size={14} />
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href="mailto:saksit.jit@student.mahidol.ac.th"
                  className="inline-flex items-center gap-1.5 hover:text-[#0055FF] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <Mail size={14} />
                  <span>EMAIL</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </motion.div>

            {/* Right Framed Portrait Dossier */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[360px] rounded-xl border border-zinc-300/90 dark:border-zinc-800 bg-white dark:bg-[#111114] p-3 shadow-xl shadow-black/5 dark:shadow-black/40">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-1 pb-2.5">
                  <span>PORTRAIT // 2026</span>
                  <span className="text-[#0055FF] dark:text-[#4F8BFF]">MUICT.TH</span>
                </div>

                <div className="relative aspect-[4/4.3] w-full rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group">
                  <Image
                    src={profileImg}
                    alt="Saksit Jittasopee"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 360px"
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="grid grid-cols-3 divide-x divide-zinc-200 dark:divide-zinc-800 mt-3 pt-2.5 border-t border-zinc-200/80 dark:border-zinc-800/80 text-center">
                  <div className="px-1">
                    <span className="block font-display font-bold text-base text-[#111111] dark:text-white">
                      {projects.length}
                    </span>
                    <span className="font-mono text-[10px] uppercase text-zinc-500">
                      Projects
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="block font-display font-bold text-base text-[#111111] dark:text-white">
                      {certificates.length}
                    </span>
                    <span className="font-mono text-[10px] uppercase text-zinc-500">
                      Certs
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="block font-display font-bold text-base text-[#0055FF] dark:text-[#4F8BFF]">
                      3.63
                    </span>
                    <span className="font-mono text-[10px] uppercase text-zinc-500">
                      GPAX
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 01 // ABOUT & EXPERIENCE BENTO */}
      <motion.section
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="flex items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              01 // Profile
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Background &amp; Focus
            </h2>
          </div>
          <span className="hidden sm:block font-mono text-xs text-zinc-500">
            SALAYA, THAILAND
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Bio Card */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block mb-4">
                // ABOUT ME
              </span>
              <p className="text-[15px] sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                I&apos;m a 3rd Year undergraduate in the{" "}
                <strong className="font-semibold text-[#111111] dark:text-white">
                  Bachelor of Science in Digital Science &amp; Technology (DST)
                </strong>{" "}
                program at the Faculty of ICT, Mahidol University.
              </p>
              <p className="text-[14.5px] sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                My toolkit spans Python, TypeScript, Java, C/C++, C#, R, SQL, and Go — alongside deep learning &amp; analytics libraries like PyTorch, TensorFlow, Scikit-Learn, Pandas, NumPy, and OpenCV. Beyond code, I work extensively with Power BI, Tableau, Google Data Studio, Databricks, and AWS to ship end-to-end data products.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80">
              {["Data Science", "Machine Learning", "Data Engineering", "Full-Stack Web", "Cloud & IoT"].map(
                (focus) => (
                  <span
                    key={focus}
                    className="font-mono text-[11px] px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 bg-[#F7F6F2] dark:bg-[#17171B] text-zinc-700 dark:text-zinc-300"
                  >
                    {focus}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right Stacked Bento */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Internship Highlight */}
            <div className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#0055FF] dark:text-[#4F8BFF]">
                  <Briefcase size={13} />
                  <span>EXPERIENCE</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  JUN – JUL 2026
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#111111] dark:text-white">
                  Data Analyst Intern
                </h3>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mt-0.5">
                  Beryl8 Plus Public Company Limited
                </p>
                <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2.5">
                  Hands-on enterprise analytics, dashboard reporting, data cleaning, and business insight delivery in a real consulting environment.
                </p>
              </div>
            </div>

            {/* Numbers Strip */}
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/activity"
                className="group rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-zinc-500 dark:hover:border-zinc-600 p-5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    FIELD LOG
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] transition-colors"
                  />
                </div>
                <span className="font-display text-3xl font-bold text-[#111111] dark:text-white">
                  {activities.length}
                </span>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Hackathons &amp; Seminars
                </p>
              </Link>

              <Link
                href="/certificate"
                className="group rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-zinc-500 dark:hover:border-zinc-600 p-5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    VERIFIED
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] transition-colors"
                  />
                </div>
                <span className="font-display text-3xl font-bold text-[#111111] dark:text-white">
                  {certificates.length}
                </span>
                <p className="text-xs text-zinc-500 mt-0.5">
                  AWS · Databricks · IBM
                </p>
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 02 // TECHNICAL SKILLSET */}
      <motion.section
        className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8 gap-2">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              02 // Tech Stack
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Technical Skillset
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            HOVER ANY ICON TO VIEW LABEL
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {/* Languages */}
          <div className="lg:col-span-2 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <h3 className="font-display text-base font-bold text-[#111111] dark:text-white">
                Languages
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">01/12</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <SkillIcon name="Python" href="https://www.python.org/" colorClass="hover:text-blue-500" icon={<FaPython size={22} />} />
              <SkillIcon name="Java" href="https://www.java.com/" colorClass="hover:text-red-500" icon={<FaJava size={22} />} />
              <SkillIcon name="HTML5" href="https://developer.mozilla.org/en-US/docs/Web/HTML" colorClass="hover:text-orange-500" icon={<FaHtml5 size={22} />} />
              <SkillIcon name="CSS3" href="https://developer.mozilla.org/en-US/docs/Web/CSS" colorClass="hover:text-blue-500" icon={<IoLogoCss3 size={22} />} />
              <SkillIcon name="JavaScript" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" colorClass="hover:text-amber-500" icon={<IoLogoJavascript size={22} />} />
              <SkillIcon name="TypeScript" href="https://www.typescriptlang.org/" colorClass="hover:text-blue-500" icon={<SiTypescript size={20} />} />
              <SkillIcon name="C" href="https://learn.microsoft.com/en-us/cpp/c-language/" colorClass="hover:text-blue-600" icon={<SiC size={20} />} />
              <SkillIcon name="C++" href="https://cplusplus.com/" colorClass="hover:text-blue-500" icon={<SiCplusplus size={20} />} />
              <SkillIcon name="C#" href="https://learn.microsoft.com/en-us/dotnet/csharp/" colorClass="hover:text-purple-500" icon={<TbBrandCSharp size={22} />} />
              <SkillIcon name="R" href="https://www.r-project.org/" colorClass="hover:text-blue-600" icon={<SiR size={20} />} />
              <SkillIcon name="SQL / MySQL" href="https://www.mysql.com/" colorClass="hover:text-cyan-500" icon={<FaDatabase size={20} />} />
              <SkillIcon name="Go" href="https://golang.org/" colorClass="hover:text-cyan-400" icon={<FaGolang size={22} />} />
            </div>
          </div>

          {/* AI / ML */}
          <div className="lg:col-span-2 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <h3 className="font-display text-base font-bold text-[#111111] dark:text-white">
                AI &amp; Data Science
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">02/07</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <SkillIcon name="NumPy" href="https://numpy.org/" colorClass="hover:text-blue-500" icon={<SiNumpy size={20} />} />
              <SkillIcon name="Pandas" href="https://pandas.pydata.org/" colorClass="hover:text-indigo-500" icon={<SiPandas size={20} />} />
              <SkillIcon name="Scikit-Learn" href="https://scikit-learn.org/" colorClass="hover:text-amber-500" icon={<SiScikitlearn size={20} />} />
              <SkillIcon name="PyTorch" href="https://pytorch.org/" colorClass="hover:text-rose-500" icon={<SiPytorch size={20} />} />
              <SkillIcon name="TensorFlow" href="https://www.tensorflow.org/" colorClass="hover:text-orange-500" icon={<SiTensorflow size={20} />} />
              <SkillIcon name="Keras" href="https://keras.io/" colorClass="hover:text-red-600" icon={<SiKeras size={20} />} />
              <SkillIcon name="OpenCV" href="https://opencv.org/" colorClass="hover:text-emerald-500" icon={<SiOpencv size={20} />} />
            </div>
          </div>

          {/* Web & Backend */}
          <div className="lg:col-span-2 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <h3 className="font-display text-base font-bold text-[#111111] dark:text-white">
                Web &amp; Backend
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">03/07</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <SkillIcon name="React" href="https://react.dev/" colorClass="hover:text-cyan-400" icon={<FaReact size={22} />} />
              <SkillIcon name="Next.js" href="https://nextjs.org/" colorClass="hover:text-black dark:hover:text-white" icon={<RiNextjsFill size={22} />} />
              <SkillIcon name="Node.js" href="https://nodejs.org/" colorClass="hover:text-emerald-500" icon={<FaNodeJs size={22} />} />
              <SkillIcon name="Express" href="https://expressjs.com/" colorClass="hover:text-black dark:hover:text-white" icon={<SiExpress size={20} />} />
              <SkillIcon name="Spring Boot" href="https://spring.io/projects/spring-boot" colorClass="hover:text-emerald-500" icon={<SiSpringboot size={20} />} />
              <SkillIcon name="Axios" href="https://axios-http.com/" colorClass="hover:text-purple-500" icon={<SiAxios size={20} />} />
              <SkillIcon name="Tailwind CSS" href="https://tailwindcss.com/" colorClass="hover:text-cyan-500" icon={<SiTailwindcss size={20} />} />
            </div>
          </div>

          {/* Cloud, Data Eng & DevOps */}
          <div className="lg:col-span-3 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <h3 className="font-display text-base font-bold text-[#111111] dark:text-white">
                Cloud, Data Eng &amp; DevOps
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">04/07</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <SkillIcon name="AWS" href="https://aws.amazon.com/" colorClass="hover:text-amber-500" icon={<FaAws size={23} />} />
              <SkillIcon name="Microsoft Fabric" href="https://www.microsoft.com/en-us/microsoft-fabric" colorClass="hover:text-teal-500" icon={<MicrosoftFabricIcon size={20} />} />
              <SkillIcon name="Databricks" href="https://www.databricks.com/" colorClass="hover:text-red-500" icon={<SiDatabricks size={20} />} />
              <SkillIcon name="PySpark" href="https://spark.apache.org/docs/latest/api/python/" colorClass="hover:text-orange-500" icon={<SiApachespark size={20} />} />
              <SkillIcon name="Apache Airflow" href="https://airflow.apache.org/" colorClass="hover:text-sky-500" icon={<SiApacheairflow size={20} />} />
              <SkillIcon name="Docker" href="https://www.docker.com/" colorClass="hover:text-blue-500" icon={<SiDocker size={22} />} />
              <SkillIcon name="Kubernetes" href="https://kubernetes.io/" colorClass="hover:text-blue-600" icon={<SiKubernetes size={20} />} />
            </div>
          </div>

          {/* Tools & BI */}
          <div className="md:col-span-2 lg:col-span-3 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <h3 className="font-display text-base font-bold text-[#111111] dark:text-white">
                Tools &amp; BI
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">05/07</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <SkillIcon name="GitHub" href="https://github.com/Saksit-Jittasopee" colorClass="hover:text-black dark:hover:text-white" icon={<FaGithub size={20} />} />
              <SkillIcon name="VS Code" href="https://visualstudio.microsoft.com/" colorClass="hover:text-blue-500" icon={<DiVisualstudio size={22} />} />
              <SkillIcon name="Excel" href="https://www.microsoft.com/en-us/microsoft-365/excel" colorClass="hover:text-emerald-500" icon={<RiFileExcel2Fill size={20} />} />
              <SkillIcon name="Data Studio" href="https://lookerstudio.google.com/" colorClass="hover:text-blue-500" icon={<SiGoogledatastudio size={20} />} />
              <SkillIcon name="Google Sheets" href="https://sheets.google.com/" colorClass="hover:text-emerald-500" icon={<SiGooglesheets size={20} />} />
              <SkillIcon name="Tableau" href="https://www.tableau.com/" colorClass="hover:text-blue-500" icon={<SiTableau size={20} />} />
              <SkillIcon name="Postman" href="https://www.postman.com/" colorClass="hover:text-orange-500" icon={<SiPostman size={20} />} />
            </div>
          </div>
        </div>
      </motion.section>

      {/* 03 // SELECTED PROJECTS */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              03 // Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Recent Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] text-[#111111] dark:text-zinc-200 transition-colors w-fit"
          >
            <span>All Projects ({projects.length})</span>
            <ArrowUpRight
              size={14}
              className="text-zinc-500 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              index={idx}
              title={project.title}
              description={project.description}
              imageSrc={project.imageSrc}
              link={project.link}
              imageFile={project.imageFile}
              tags={project.tags}
            />
          ))}
        </div>
      </section>

      {/* 04 // CREDENTIALS */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              04 // Credentials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Certificates &amp; Badges
            </h2>
          </div>
          <Link
            href="/certificate"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] text-[#111111] dark:text-zinc-200 transition-colors w-fit"
          >
            <span>All Certificates ({certificates.length})</span>
            <ArrowUpRight
              size={14}
              className="text-zinc-500 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCertificates.map((cert, idx) => (
            <CertificateCard
              key={cert.title}
              index={idx}
              title={cert.title}
              description={cert.description}
              imageSrc={cert.imageSrc}
              link={cert.link}
              imageFile={cert.imageFile}
            />
          ))}
        </div>
      </section>

      {/* 05 // ACTIVITIES */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              05 // Field Log
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Hackathons &amp; Activities
            </h2>
          </div>
          <Link
            href="/activity"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] text-[#111111] dark:text-zinc-200 transition-colors w-fit"
          >
            <span>All Activities ({activities.length})</span>
            <ArrowUpRight
              size={14}
              className="text-zinc-500 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredActivities.map((activity, idx) => (
            <ActivityCard
              key={activity.title}
              index={idx}
              title={activity.title}
              description={activity.description}
              imageSrc={activity.imageSrc}
            />
          ))}
        </div>
      </section>

      {/* 06 // EDUCATION */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              06 // Academic
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Education
            </h2>
          </div>
          <Link
            href="/education"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-[#0055FF] dark:text-[#4F8BFF] transition-colors"
          >
            <span>Full Timeline</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  2024 — PRESENT
                </span>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[#0055FF]/10 dark:bg-[#3B82F6]/15 text-[#0044CC] dark:text-[#60A5FA] border border-[#0055FF]/20 dark:border-[#3B82F6]/30">
                  GPA 3.63
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] dark:text-white mb-1">
                Mahidol University
              </h3>
              <p className="text-sm sm:text-[15px] font-medium text-zinc-700 dark:text-zinc-300 mb-3">
                B.Sc. in Digital Science &amp; Technology (DST) — Faculty of ICT
              </p>
            </div>
            <p className="font-mono text-xs text-zinc-500 flex items-center gap-1.5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
              <MapPin size={13} className="text-[#0055FF] dark:text-[#4F8BFF]" />
              <span>Salaya Campus, Nakhon Pathom, Thailand</span>
            </p>
          </div>

          <div className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  2018 — 2024
                </span>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                  GPA 3.94
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] dark:text-white mb-1">
                Kanchanapisek Wittayalai Nakhon Pathom
              </h3>
              <p className="text-sm sm:text-[15px] font-medium text-zinc-700 dark:text-zinc-300 mb-3">
                High School — Mathematics &amp; English Program
              </p>
            </div>
            <p className="font-mono text-xs text-zinc-500 flex items-center gap-1.5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
              <MapPin size={13} className="text-zinc-400" />
              <span>Salaya, Nakhon Pathom, Thailand</span>
            </p>
          </div>
        </div>
      </section>

      {/* 07 // CONTACT & LOCATION */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-4 mb-8 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-1.5">
              07 // Connect
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-white">
              Get in Touch
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-[#0055FF] dark:text-[#4F8BFF] transition-colors"
          >
            <span>All Channels</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <a
              href="mailto:saksit.jit@student.mahidol.ac.th"
              className="group rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] p-5 transition-colors flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                  UNIVERSITY EMAIL
                </span>
                <p className="font-medium text-sm text-[#111111] dark:text-white truncate">
                  saksit.jit@student.mahidol.ac.th
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </a>

            <a
              href="https://github.com/Saksit-Jittasopee"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] p-5 transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                  GITHUB
                </span>
                <p className="font-medium text-sm text-[#111111] dark:text-white">
                  @Saksit-Jittasopee
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/saksit-jittasopee-743981382/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] p-5 transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                  LINKEDIN
                </span>
                <p className="font-medium text-sm text-[#111111] dark:text-white">
                  Saksit Jittasopee
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </a>

            <Link
              href="/contact"
              className="mt-auto rounded-xl border border-dashed border-zinc-400/80 dark:border-zinc-700 hover:border-[#111111] dark:hover:border-white p-5 flex items-center justify-between text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-[#111111] dark:hover:text-white transition-colors"
            >
              <span>View all emails &amp; social links</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Map Frame */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-4 sm:p-5 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-[#0055FF] dark:text-[#4F8BFF]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#111111] dark:text-white">
                  Faculty of ICT, Mahidol University
                </h3>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">
                13.7945° N, 100.3245° E
              </span>
            </div>
            <ContactMapLoader />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
