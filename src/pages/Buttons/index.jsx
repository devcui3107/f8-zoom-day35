import Button from "../../components/Buttons";
import styles from "./Buttons.module.scss";

function Buttons() {
  return (
    <main>
      <h1>Buttons PAGE</h1>
      <div className={styles.groupRow}>
        <span className={styles.label}>Basic Button:</span>
        <Button>Default</Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Primary Button:</span>
        <Button primary>Primary Button</Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Link Button:</span>
        <Button href="https://google.com" target="_blank">
          Go to Google
        </Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Size Button:</span>
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Button với Variants:</span>
        <Button bordered>Bordered</Button>
        <Button rounded>Rounded</Button>
        <Button primary rounded>
          Primary Rounded
        </Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Button với onClick:</span>
        <Button onClick={() => alert("Clicked!")}>Click Alert</Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Disabled Button:</span>
        <Button disabled onClick={() => alert("Should not show")}>
          Disabled Button
        </Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Loading Button:</span>
        <Button loading onClick={() => console.log("Should not log")}>
          Loading Button
        </Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Custom className:</span>
        <Button className="my-custom-class" primary>
          Custom Styled
        </Button>
      </div>

      <div className={styles.groupRow}>
        <span className={styles.label}>Button với Icon:</span>
        <Button primary>
          <span>📧</span> Send Email
        </Button>
      </div>
    </main>
  );
}

export default Buttons;
