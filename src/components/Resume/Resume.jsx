import React from "react";
import styles from "./Resume.module.css";

export const Resume = () => {
  return (
    <section id="resume" className={styles.container}>
      <h2 className={styles.title}>Resume</h2>
      <p className={styles.text}>
        You can view my resume directly on Google Drive by clicking the link below:
      </p>
      <a
        href="https://drive.google.com/file/d/1JxAaYAoPA5EWrbmp-aLP78j5ZmyQ_xq_/view?usp=drive_link"  
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
      >
        View My Resume
      </a>
    </section>
  );
};
