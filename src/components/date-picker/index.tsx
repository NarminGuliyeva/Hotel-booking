import type { ControllerRenderProps } from 'react-hook-form';
import { DatePicker, Stack } from 'rsuite';
import "rsuite/dist/rsuite.min.css";
import { FaCalendar } from 'react-icons/fa';

const formatDateToString = (date: Date | null | undefined): string => {
    if (!date) return "";

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}.${month}.${year}`;
};

const parseDateString = (dateString: string): Date | null => {
    if (!dateString) return null;
    const parts = dateString.split('.');

    if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);

        const date = new Date(year, month - 1, day);

        if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
            return date;
        }
    }
    return null;
};

interface Props extends ControllerRenderProps {
}
const DatePickerComponent = ({ value, onChange, onBlur }: Props) => {

    const dateValue = typeof value === 'string' && value ? parseDateString(value) : null;
    
    const handleDateChange = (date: Date | null) => {
        const stringValue = formatDateToString(date);

        onChange(stringValue);
    };
    return (
        <Stack spacing={10} direction="column" alignItems="flex-start">
            <DatePicker format="dd.MM.yyyy" caretAs={FaCalendar}
                style={{ width: 220 }}
                value={dateValue}
                onChange={handleDateChange}
                onBlur={onBlur}
            />
        </Stack>
    );
}
export default DatePickerComponent;
