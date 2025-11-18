export interface Step1Form {
    citizenship: string;
    startDate: string;
    numberOfDays: number;
    destination: string;
    boardType: "FB" | "HB" | "NB";
}


export interface DailySelection {
    day: number;
    date: string; // Gündəlik tarix
    selectedLunch: number | string; // Seçilmiş nahar ID-si
    selectedDinner: number | string; // Seçilmiş şam yeməyi ID-si
}

export interface Step2Form {
    dailySelections: {
        date: string;
        selectedLunch: number | string;
        selectedDinner: number | string;
    }[];
}

// Ümumi Booking State (Bütün addımların datası)
export interface BookingData extends Step1Form {
    dailySelections: DailySelection[];
}