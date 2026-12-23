import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsView, { ProjectItem } from "@/components/ProjectsView";

import webapp1 from "@/public/assets/Projects/Ayema5kon1.png";
import currentchamp1 from "@/public/assets/Projects/Current_Wrestling_Champions_1.png";
import teasmoker from "@/public/assets/Projects/Tea_Smoker_Chart.png";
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

export const metadata = {
  title: "Projects — Saksit Jittasopee",
  description:
    "Showcase of web apps, data science projects, deep learning models, and IoT work by Saksit Jittasopee.",
};

export default function Projects() {
  const projects: ProjectItem[] = [
    {
      title: "shirt-size-recommendation",
      description:
        "This project is about using deep learning to recommend shirt sizes. The goal is to build a model that can accurately predict the appropriate shirt size for a user based on the features provided in the dataset. The project involves data preprocessing, model building, training, and evaluation to achieve high accuracy in shirt size recommendation.",
      imageSrc: shirt_size,
      link: "https://github.com/Saksit-Jittasopee/shirt-size-recommendation",
      imageFile: "/assets/Projects/shirt_size_recommendation.pdf",
      tags: ["Python", "Tensorflow", "Keras", "Streamlit", "Deep Learning", "Classification"],
      category: "AI / ML",
    },
    {
      title: "nlp-spam-email-detection",
      description:
        "This project is about using AutoModelForSequenceClassification Model to classify the email spam dataset. The goal is to build a model that can accurately predict whether an email is spam or not based on the features provided in the dataset. The project involves data preprocessing, model building, training, and evaluation to achieve high accuracy in spam detection.",
      imageSrc: nlp_email,
      link: "https://github.com/Saksit-Jittasopee/nlp-spam-email-detection",
      imageFile: "/assets/Projects/nlp_email.pdf",
      tags: ["Python", "Scikit-Learn", "Transformers", "Pandas", "NLP"],
      category: "AI / ML",
    },
    {
      title: "healthcare-insurance-fraud-detection",
      description:
        "This project is about using deep learning to classify the healthcare insurance fraud detection dataset. The goal is to build a model that can accurately predict whether a healthcare insurance claim is fraudulent or not based on the features provided in the dataset. The project involves data preprocessing, model building, training, and evaluation to achieve high accuracy in fraud detection.",
      imageSrc: healthcare,
      link: "https://github.com/Saksit-Jittasopee/healthcare-insurance-fraud-detection",
      imageFile: "/assets/Projects/healthcare_fraud_detection.pdf",
      tags: ["Python", "Tensorflow", "Keras", "Numpy", "Pandas", "Scikit-Learn"],
      category: "AI / ML",
    },
    {
      title: "Full-Stacks-IoT-Project",
      description:
        "This project is about developing an IoT Smart Devices using various software and tools from tech stacks like NodeRED, Netpie, Thingsboard, and InfluxDB from Docker to develop and Arduino to implemented.",
      imageSrc: iot_project,
      link: "",
      imageFile: "/assets/Projects/iot_project.pdf",
      tags: ["Arduino", "Node-RED", "Netpie", "Thingsboard", "ESP32", "InfluxDB", "Telegram"],
      category: "Systems & IoT",
    },
    {
      title: "Weather App Mobile Application",
      description:
        "This project is about developing a mobile application that provides real-time air quality information and weather updates for users in their respective countries. using Flutter and Dart in frontend part and Javascript and Node.js in backend part. Also, PostgreSQL and Prisma are used for database management. Oracle Cloud is used for deployment.",
      imageSrc: ikillair,
      link: "https://github.com/Saksit-Jittasopee/ITDS283-IKillAir-6787015-6787077",
      imageFile: "/assets/Projects/ITDS283_Sec2_Group08_Presentation.pdf",
      tags: ["Flutter", "Dart", "Node.js", "PostgreSQL", "Prisma", "Oracle Cloud"],
      category: "Web & Mobile",
    },
    {
      title: "age-prediction-deep-learning",
      description:
        "This project is about using deep learning to predict the age of people in pictures using a CNN (Convolutional Neural Network) and PyTorch. The output layer is a linear regression model. The dataset is from jangedoo's Kaggle (UTKFace). The application captures video from the webcam, detects faces, and predicts the age of the detected faces using CascadeClassifier (haarcascade_frontalface_default) from OpenCV, displaying the results using Streamlit to deploy the web application.",
      imageSrc: age,
      link: "https://github.com/Saksit-Jittasopee/age-prediction-deep-learning",
      imageFile: "/assets/Projects/age_prediction.pdf",
      tags: ["Python", "OpenCV", "PyTorch", "Streamlit", "CNN", "Deep Learning"],
      category: "AI / ML",
    },
    {
      title: "gender-classification-deep-learning",
      description:
        "This project is about using deep learning to classify the gender of people in photo feed using OpenCV's DNN module. The project utilizes a pre-trained Caffe model for face detection and a trained PyTorch model using mobilenet_v2 model to classify gender. The dataset is from saadpd's Kaggle (Men-Women Classification). The application captures video from the webcam, detects faces, and classifies the gender of the detected faces, displaying the results and confidence in photo using streamlit to deploy the web application.",
      imageSrc: gender,
      link: "https://github.com/Saksit-Jittasopee/gender-classification-deep-learning",
      imageFile: "/assets/Projects/gender-classification-deep-learning.pdf",
      tags: ["Python", "OpenCV", "PyTorch", "Streamlit", "Deep Learning", "Classification"],
      category: "AI / ML",
    },
    {
      title: "class-discord-bot",
      description:
        "This project A discord bot that remind class every weekday (Monday-Friday) at 7 AM. This bot is made with Go and Discord. You can invite this bot to your server and use it for free.",
      imageSrc: monday,
      link: "https://github.com/Saksit-Jittasopee/class-discord-bot",
      imageFile: "/assets/Projects/class-discord-bot.pdf",
      tags: ["Go", "Bot", "Discord Bot"],
      category: "Systems & IoT",
    },
    {
      title: "chanasorn-travel-2025",
      description:
        "My friend Chanasorn / Sugus. He's travelled a lot. So, we make this project to collect his data and making charts to show the results of his data in 2025 by using Python, Pandas, NumPy, Matplotlib, Scikit-Learn for this project.",
      imageSrc: chanasorntravel,
      link: "https://github.com/Saksit-Jittasopee/chanasorn-travel-2025",
      imageFile: "/assets/Projects/chanasorn-travel-2025.pdf",
      tags: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-Learn", "Linear-Regression"],
      category: "Data & Viz",
    },
    {
      title: "Python-Charts",
      description:
        "This project using Python libraries (Pandas, Matplotlib) to create each type of charts from movies.csv like Bar Chart, Horizontal Bar Chart, Scatter Plot, Pie Chart, Line Chart, and Histogram.",
      imageSrc: bar,
      link: "https://github.com/Saksit-Jittasopee/python-charts",
      imageFile: "/assets/Projects/Python-Chart.pdf",
      tags: ["Python", "Pandas", "Matplotlib"],
      category: "Data & Viz",
    },
    {
      title: "CD Keys Website",
      description:
        "This is a project for 'Web Technologies and Application' Class. We made the CD-Keys Website using React, Vite, and JavaScript to develop the frontend part and Node.Js and Javascript to develop backend and using MySQL as Database for this project. My role in this project was backend part doing the Authentication using JSON Web Token, Steam API Players Count, Search, MySQL Databases, and also the frontend part by using API to connect with backend and databases.",
      imageSrc: webapp1,
      link: "https://github.com/Saksit-Jittasopee/Ayema5kon-project",
      imageFile: "/assets/Projects/Ayema5kon.pdf",
      tags: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express", "MySQL"],
      category: "Web & Mobile",
    },
    {
      title: "R-Assignments-Project",
      description:
        "This is an in-class lab assignment for 'Applied Statistics for Computing' by using R with the group of 2. We have assigned an assignment to make histogram, scatterplot, qqplot, boxplot and many more using R to read a data from CSV file.",
      imageSrc: teasmoker,
      link: "https://github.com/Saksit-Jittasopee/R-Programming-Lab-Lesson",
      imageFile: "/assets/Projects/R-Project.pdf",
      tags: ["R", "Data Science", "ggplot2", "tidyverse"],
      category: "Data & Viz",
    },
    {
      title: "Current Wrestling Champions",
      description:
        "I'm a wrestling fan. I love watching professional wrestling so I made this website to show the current champions in major promotions like (WWE, NXT, AEW, etc.) by using React & Vite and use GitHub to deploy. This is my very first web project so It may look simple and basic but I am very proud with this work.",
      imageSrc: currentchamp1,
      link: "https://saksit-jittasopee.github.io/current-champions/",
      imageFile: "/assets/Projects/Current_Wrestling_Champions.pdf",
      tags: ["React", "JavaScript", "HTML / CSS", "Vite"],
      category: "Web & Mobile",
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
                02 // Archive
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] dark:text-white">
                Projects<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Deep learning models, full-stack web and mobile apps, statistical visualizations, and IoT systems built across coursework and personal exploration.
              </p>
            </div>
            <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
              TOTAL // <span className="text-[#111111] dark:text-white font-semibold">{projects.length} WORKS</span>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-grow py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <ProjectsView projects={projects} />
      </main>

      <Footer />
    </div>
  );
}
