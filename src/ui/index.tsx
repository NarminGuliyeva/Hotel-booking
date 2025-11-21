import type { Step1Form, Step2Form } from "../types/booking";
import Step1 from "./step1";
import Step2 from "./step2";
import Summary from "./step3";
import styles from './style.module.css'
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { saveStep1Data, saveStep2Data, setStep } from "../store/bookingSlice";
import Confirmation from "./confirmation";
;

const MainBooking = () => {
    const currentStep = useSelector((state: RootState) => state.booking.currentStep);
    const bookingData = useSelector((state: RootState) => state.booking.data);

    const dispatch = useDispatch<AppDispatch>();

    const handleNextFromStep1 = (data: Step1Form) => {
        dispatch(saveStep1Data(data));
    };

    const handleNextFromStep2 = (data: Step2Form) => {
        dispatch(saveStep2Data(data));
    };

    const handleBackFromStep2 = () => {
        dispatch(setStep(1));
    };

    const handleBackFromSummary = () => {
        dispatch(setStep(2));
    };

    const handleConfirmBooking = () => {
        dispatch(setStep(4));
    };
    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1 onNext={handleNextFromStep1} initialData={bookingData} />;
            case 2:
                return <Step2
                    bookingData={bookingData}
                    onBack={handleBackFromStep2}
                    onNext={handleNextFromStep2}
                    key={`${bookingData.startDate}-${bookingData.numberOfDays}`}
                />;
            case 3:
                return <Summary bookingData={bookingData}
                    onBack={handleBackFromSummary}
                    onConfirm={handleConfirmBooking}
                />;
            case 4:
                return <Confirmation />;
            default:
                return <Step1 onNext={handleNextFromStep1} initialData={bookingData} />;
        }
    };
    return (
        <div className={styles.container} >
            <div className={styles.img_wrapper} style={{ backgroundImage: "linear-gradient(0deg, rgba(1, 14, 106, 0.21), rgba(1, 14, 106, 0.21)), url('/img_hotel.jpg')", }}>
                <h1>Hotel Booking Application</h1>
            </div>
            <div className={styles.form_wrapper}>{renderStep()}</div>

        </div>
    )
}

export default MainBooking