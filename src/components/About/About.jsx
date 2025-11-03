import React from "react";
import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section id="about" className={styles.container}>
      <h2 className={styles.title}>Education</h2>

      <div className={styles.educationContent}>
        <div className={styles.educationCard}>
          <img
            src={getImageUrl("about/degree.png")}
            alt="Graduation cap"
            className={styles.eduIcon}
          />
          <div className={styles.eduText}>
            <h3>Bachelor of Technology</h3>
            <p>
               <span className={styles.t}>
              Pursuing this degree in the department of Information Technology at{" "}
                </span>
              <a
                href="https://www.iiests.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.highlight}
              >
                Indian Institute of Engineering Science and Technology, Shibpur
              </a>
            </p>
          </div>
        </div>

        <div className={styles.educationRow}>
          <div className={styles.educationCard}>
            <img
              src={getImageUrl("about/degree.png")}
              alt="School icon"
              className={styles.eduIcon}
            />
            <div className={styles.eduText}>
              <h3>Higher Secondary Education</h3>
              <p>
                <a
                  href="https://www.facebook.com/profile.php?id=100063702109942"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.highlight}
                >
                  Amar Memorial St George’s Prepratory School
                </a>
              </p>
            </div>
          </div>

          <div className={styles.educationCard}>
            <img
              src={getImageUrl("about/degree.png")}
              alt="School icon"
              className={styles.eduIcon}
            />
            <div className={styles.eduText}>
              <h3>Secondary Education</h3>
              <p>
                <a
                  href="https://kvnpublicschool.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.highlight}
                >
                  KVN Public School
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
