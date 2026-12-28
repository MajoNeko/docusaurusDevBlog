import styles from './profile.module.css';
import './../../css/custom.css';

const Profile = () => {
  return (
    <section id="profile-section" className={styles.profile}>
      <div className={`${styles.container} globalPadding`}>
        <div className={styles.profileTextContainer}>
            <span className={styles.greetText}>Hey there. <span className={styles.wave}>👋</span> I am</span>
            <h1 className={styles.profileName}>Rita Lima</h1>
            <span className={styles.role}>Gameplay Programemr and Software Engineer</span>

            {/* Mobile view */}
            <img className={styles.profileImageMobile} src="img/profileRita.jpg" alt="profile-image" />

            <p className={styles.aboutMe}>I am a developer with many years experience in game development and a strong interest in devSecOps, modern infrastructure and new technologies. This portfolio shocases my projects, experiments, and continuous learning journey in software development.</p>

            <a className={styles.btn1} href="#contact-section">Contact me</a>
        </div>
        <div className={styles.profileImageContainer}>
            {/* Desktop view */}
            <img className={styles.profileImage} src="img/profileRita.jpg" alt="profile-image" />
        </div>
        
      </div>
    </section>
  );
};

export default Profile;