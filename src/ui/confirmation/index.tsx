import styles from './style.module.css';
const Confirmation = () => {

    return (
        <div className={styles.confirmationContainer}>
            <h2 className={styles.successTitle}>Reservation Confirmed!</h2>
            <p className={styles.successMessage}>
                Your hotel booking has been successfully processed.
                A confirmation email with all the details has been sent to your address.
            </p>

            <div className={styles.icon}>
                <img src="./success-56.png" alt="" />
            </div>
        </div>
    );
};

export default Confirmation;