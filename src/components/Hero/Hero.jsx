import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
    return (
        <section className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Hi, I'm Pankaj Yadav</h1>
                <p className={styles.description}>
                  A MERN Stack Developer and DSA enthusiast with a passion for building scalable applications and solving complex problems. I'm channeling my curiosity into Machine Learning to develop innovative and impactful intelligent solutions.   
                     <br /><br />
                    Reach out if you'd like to learn more!
                </p>
                <a href = "#contact" className={styles.contactBtn} >
                    Contact Me
                </a>
            </div>
            <img
                src = {getImageUrl("hero/pankaj.png")} alt = "Hero image of me" className = {styles.heroImg}
                />
                <div className={styles.topBlur} />
                <div className={styles.bottomBlur} />
        </section>
    );
};
