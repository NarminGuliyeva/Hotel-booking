const parseDateString = (dateString: string): Date | null => {
    const parts = dateString.split('.');
    if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const year = parseInt(parts[2], 10);

        const date = new Date(year, month, day);
        if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
            return date;
        }
    }
    return null;
};

const formatDateToString = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};


export const getFormattedDate = (startDayString: string, daysToAdd: number): string => {
    const startDate = parseDateString(startDayString);

    if (!startDate) return "Invalid Date";

    const newDate = new Date(startDate);
    newDate.setDate(startDate.getDate() + daysToAdd);

    return formatDateToString(newDate);
};