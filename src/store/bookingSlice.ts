import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BookingData, Step1Form, DailySelection } from '../types/booking';
import { getFormattedDate } from '../utils/dateFormat';

export interface BookingState {
    data: BookingData;
    currentStep: number;
}

const initialBookingData: BookingData = {
    citizenship: "",
    startDate: "",
    numberOfDays: 0,
    destination: "",
    boardType: "NB",
    dailySelections: [],
};

const initialState: BookingState = {
    data: initialBookingData,
    currentStep: 1,
};

const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        saveStep1Data: (state, action: PayloadAction<Step1Form>) => {
            const step1Data = action.payload;

            const previousDailySelections = state.data.dailySelections;

            const newDailySelections: DailySelection[] = Array.from({ length: step1Data.numberOfDays }, (_, index) => {
                const currentDate = getFormattedDate(step1Data.startDate, index);

                const existingSelection: DailySelection | undefined = previousDailySelections.find(s => s.date === currentDate);
                return {
                    day: index + 1,
                    date: currentDate,
                    selectedLunch: existingSelection?.selectedLunch || "",
                    selectedDinner: existingSelection?.selectedDinner || "",
                };
            });

            state.data = {
                ...state.data,
                ...step1Data,
                dailySelections: newDailySelections,
            };

            state.currentStep = 2;
        },

        saveStep2Data: (state, action: PayloadAction<{ dailySelections: DailySelection[] }>) => {
            state.data.dailySelections = action.payload.dailySelections;
            state.currentStep = 3;
        },

        setStep: (state, action: PayloadAction<number>) => {
            state.currentStep = action.payload;
        },

        resetBooking: (state) => {
            state.data = initialBookingData;
            state.currentStep = 1;
        }
    },
});

export const { saveStep1Data, saveStep2Data, setStep, resetBooking } = bookingSlice.actions;
export default bookingSlice.reducer;