// src/utils/date-utils.ts

// "dd.MM.yyyy" formatındakı stringi Date obyektinə çevirir
const parseDateString = (dateString: string): Date | null => {
    const parts = dateString.split('.');
    if (parts.length === 3) {
        // JS Date constructor-da ay 0-dan başlayır (parts[1] - 1)
        // Format: new Date(year, monthIndex, day)
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const year = parseInt(parts[2], 10);

        // Yoxlama: Tarixin etibarlı olub-olmaması
        const date = new Date(year, month, day);
        if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
            return date;
        }
    }
    return null;
};

// Tarixi dd.MM.yyyy formatında stringə çevirir
const formatDateToString = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

/**
 * Başlanğıc tarixindən (startDay) müəyyən sayda gün (daysToAdd) sonrakı tarixi hesablayır.
 * @param startDayString Başlanğıc tarixi ("dd.MM.yyyy" formatında)
 * @param daysToAdd Əlavə ediləcək gün sayı (0 = Başlanğıc Günü)
 * @returns Yeni tarix ("dd.MM.yyyy" formatında)
 */
export const getFormattedDate = (startDayString: string, daysToAdd: number): string => {
    const startDate = parseDateString(startDayString);

    if (!startDate) return "Invalid Date";

    const newDate = new Date(startDate);
    newDate.setDate(startDate.getDate() + daysToAdd);

    return formatDateToString(newDate);
};