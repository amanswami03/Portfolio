import ibgroup from "../../assets/images/Project1.png";
import memento from "../../assets/images/Project1a.png";
import acc from "../../assets/images/Project1b.png";
import daddy from "../../assets/images/godaddy-desktop.webp";
import godaddySquare from "../../assets/images/godaddy-square.webp";
import Projects from "../ui/Projects";
import Heading from "../ui/Heading";

export default function Works({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change overflow-hidden my-[10%]"
    >
     <Heading title="Projects" />
      <div className="mt-10 grid grid-cols-1 gap-16 gap-y-10 md:grid-cols-12">
        {/* Project #1 */}
        <div className=" col-span-1 md:col-span-12">
          <Projects
            link="https://musical-stroopwafel-1c2327.netlify.app/landing.html"
            img={ibgroup}
            alt="Studybuddy project mockup"
            name="Studybuddy"
            type="Full Stack Project"
            year="2025"
            tools="JavaScript • HTML • CSS • TailwindCSS • ReactJS • Golang • Gin • PostgreSQL"
            description="Built StudyBuddy, a real-time collaborative study platform enabling group chats and study streaks. Developed using Go, React, PostgreSQL, and WebSockets, delivering a WhatsApp-like experience with scalable real-time features and improved user engagement."

          />
        </div>
        {/* Project #2 */}
        <div className="col-span-1 pt-0 md:col-span-7 md:pt-16">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://mementostudio.netlify.app/"
            className="img group inline-block overflow-hidden duration-200 ease-linear hover:rounded-3xl"
          >
            <img
              className="w-screen duration-700 ease-in-out group-hover:scale-105"
              src={memento}
              alt="project1a mockup"
              width="800"
              height="600"
            />
          </a>
        </div>
        <div className="col-span-1 pt-0 md:col-span-5 md:pt-80">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://realbusinessaccountants.netlify.app"
            className="img group inline-block overflow-hidden duration-200 ease-linear hover:rounded-3xl"
          >
            <img
              className="w-screen duration-700 ease-in-out group-hover:scale-105"
              src={acc}
              alt="project1b mockup"
              width="800"
              height="600"
            />
          </a>
        </div>
        <div className="col-span-1 h-fit pt-0 md:col-span-8 md:pt-20">
          <Projects
            link="https://godaddyuiclone.netlify.app"
            img={daddy}
            alt="godaddy clone page mockup"
            name="RentHub"
            type="RentHub"
            year="2026"
            tools="JavaScript • HTML • CSS • TailwindCSS • ReactJS • Golang • Gin • PostgreSQL"
            description={`RentHub is a comprehensive peer-to-peer (P2P) rental marketplace platform designed to
facilitate the rental of items among users within a geographic location. The platform connects
item owners with potential renters, enabling a circular economy where underutilized assets can
generate passive income for owners while providing affordable access to a wide variety of items
for renters.`}
          />
        </div>
        <div className="col-span-1 h-fit md:col-span-4">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://godaddyuiclone.netlify.app"
            className="img group inline-block overflow-hidden duration-200 ease-linear hover:rounded-3xl"
          >
            <img
              className="w-screen duration-700 ease-in-out group-hover:scale-105"
              src={godaddySquare}
              alt="RentHub project mockup"
              width="600"
              height="400"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
