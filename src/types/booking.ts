export interface Step1Form {
    citizenship: string;
    startDate: string;
    numberOfDays: number;
    destination: string;
    boardType: "FB" | "HB" | "NB";
}


export interface DailySelection {
    day: number;
    date: string; 
    selectedLunch: number | string;
    selectedDinner: number | string; 
}

export interface Step2Form {
    dailySelections: {
        day: number;
        date: string;
        selectedLunch: number | string;
        selectedDinner: number | string;
    }[];
}

export interface BookingData extends Step1Form {
    dailySelections: DailySelection[];
}