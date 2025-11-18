import { useState } from "react";
import type { BookingData, DailySelection, Step1Form } from "../types/booking";
// import { getFormattedDate } from '../utils/dateFormat';
import Step1 from "./step1";

type Props = {}

const initialBookingData: BookingData = {
    citizenship: "",
    startDate: "",
    numberOfDays: 1,
    destination: "",
    boardType: "NB",
    dailySelections: [],
};

const MainBooking = (props: Props) => {
    const [currentStep, setCurrentStep] = useState<number>(1);
    const [bookingData, setBookingData] = useState<BookingData>(initialBookingData);

    const handleNextFromStep1 = (data: Step1Form) => {

        // const newDailySelections = Array.from({ length: data.numberOfDays }, (_, index): DailySelection => {
        //     const date = new Date(data.startDate);

        //     const currentDate = getFormattedDate(data.startDate, index);

        //     return {
        //         day: index + 1,
        //         date: currentDate,
        //         selectedLunch: "",
        //         selectedDinner: "",
        //     };
        // });

        // setBookingData({
        //     ...data,
        //     dailySelections: newDailySelections
        // });
        setCurrentStep(2);
    };
    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1 onNext={handleNextFromStep1} />;
            case 2:
                return <Step2 
                bookingData={bookingData} 
                // onNext={handleNextFromStep2} 
                onBack={() => setCurrentStep(1)}
                 />;
                // return <div>Step 2: Daily Configuration (Qurulur...)</div>;
            case 3:
                // return <Summary bookingData={bookingData} />;
                return <div>Step 3: Summary & Price (Qurulur...)</div>;
            default:
                return <div>Xəta: Naməlum addım</div>;
        }
    };
    return (
        <div className="booking-flow" >
            <h1>Hotel Booking Application</h1>
            {renderStep()}
        </div>
    )
}

export default MainBooking