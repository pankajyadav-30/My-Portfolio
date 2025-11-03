import React from "react";
import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
    return (
        <footer id = "contact" className={styles.container}>
            <div className={styles.text}>
                <h2>Contact</h2>
                <p>Feel free to reach out!</p>
            </div>
            <ul className={styles.links}>
                <li className={styles.link}>
                    <img src={getImageUrl("contact/emailIcon.png")} alt = "Email icon" />
                    <a href = "mailto:pankaj009it@gmail.com" target="_blank">pankaj009it@gmail.com</a>
                </li>
                <li className={styles.link}>
                    <img src = { getImageUrl ("contact/linkedinIcon.png")} alt = "LinkedIn icon" />
                    <a href="https://www.linkedin.com/in/pankaj-yadav-0a3aa5260/" target="_blank">linkedin.com/Pankaj Yadav</a>
                </li>
                <li className={styles.link}>
                    <img src = { getImageUrl ("contact/githubIcon.png")} alt = "Github icon" />
                    <a href = "https://github.com/pankajyadav-30" target="_blank">github.com/pankajyadav-30</a>
                </li>
                 <li className={styles.link}>
                    <img src = { getImageUrl ("contact/xIcon.png")} alt = "X icon" />
                    <a href = "https://x.com/Py160026Yadav?t=MxKxQc83uHZQ8e0hwyntpQ&s=09" target="_blank">x.com/Py160026Yadav</a>
                </li>
            </ul>
        </footer>
    );
};