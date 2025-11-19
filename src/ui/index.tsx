import { useState } from "react";
import type { BookingData, DailySelection, Step1Form, Step2Form } from "../types/booking";
import Step1 from "./step1";
import Step2 from "./step2";
import { getFormattedDate } from "../utils/dateFormat";
import Summary from "./step3";

const initialBookingData: BookingData = {
    citizenship: "UAE",
    startDate: "",
    numberOfDays: 7,
    destination: "",
    boardType: "NB",
    dailySelections: [],
};

const MainBooking = () => {
    const [currentStep, setCurrentStep] = useState<number>(1);
    const [bookingData, setBookingData] = useState<BookingData>(initialBookingData);

    const handleNextFromStep1 = (data: Step1Form) => {
        const newDailySelections = Array.from({ length: data.numberOfDays }, (_, index): DailySelection => {
            const currentDate = getFormattedDate(data.startDate, index);

            return {
                day: index + 1,
                date: currentDate,
                selectedLunch: "",
                selectedDinner: "",
            };
        });

        setBookingData({
            ...data,
            dailySelections: newDailySelections
        });
        setCurrentStep(2);
    };

    const handleNextFromStep2 = (data: Step2Form) => {
        setBookingData(prevData => ({
            ...prevData,
            dailySelections: data.dailySelections,
        }));
        setCurrentStep(3);
    };
    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1 onNext={handleNextFromStep1} />;
            case 2:
                return <Step2
                    bookingData={bookingData}
                    onNext={handleNextFromStep2}
                />;
            case 3:
                return <Summary bookingData={bookingData} />;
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