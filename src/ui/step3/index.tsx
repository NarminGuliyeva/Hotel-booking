import type { BookingData } from '../../types/booking';
import { boardTypes, hotels, meals } from '../../data/data';
import styles from './style.module.css';

interface Props {
    bookingData: BookingData;
    onBack: () => void;
    onConfirm: () => void;
}

const getHotel = (destinationId: string | number, citizenship: string) => {
    const hotelLists = hotels[citizenship as keyof typeof hotels];
    if (hotelLists) {
        const hotel = hotelLists.find(h => h.id === destinationId);
        return hotel;
    }
};

const getMealDetails = (id: number | string, citizenship: string, mealType: 'lunch' | 'dinner'): { name: string, price: number } | null => {
    const mealId = Number(id);
    if (!mealId) return null;

    const mealList = meals[citizenship as keyof typeof meals]?.[mealType];
    const meal = mealList?.find(m => m.id === mealId);

    return meal ? { name: meal.name, price: meal.price } : null;
};



export default function Summary({ bookingData, onBack, onConfirm }: Props) {
    const {
        citizenship,
        startDate,
        numberOfDays,
        destination,
        boardType,
        dailySelections
    } = bookingData;

    const boardTypeName = boardTypes.find(b => b.code === boardType)?.name || 'N/A';
    const hotel = getHotel(destination, citizenship);
    let totalHotelCost = 0;
    let totalMealCost = 0;

    const detailedSelections = dailySelections.map(day => {
        const lunchDetails = getMealDetails(day.selectedLunch, citizenship, 'lunch');
        const dinnerDetails = getMealDetails(day.selectedDinner, citizenship, 'dinner');

        const lunchCost = lunchDetails?.price || 0;
        const dinnerCost = dinnerDetails?.price || 0;
        const dayHotelCost = hotel ? hotel.price : 0;
        const dailyTotal = hotel && hotel.price + lunchCost + dinnerCost;

        totalHotelCost += dayHotelCost;
        totalMealCost += (lunchCost + dinnerCost);
        return {
            ...day,
            lunchName: lunchDetails?.name || '-',
            dinnerName: dinnerDetails?.name || '-',
            lunchCost,
            dinnerCost,
            dailyTotal
        };
    });

    const grandTotal = totalHotelCost + totalMealCost;
    const totalDays = numberOfDays;
    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Step 3: Trip Summary & Price</h2>
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>1. Configuration Summary</h3>
                <div className={styles.summaryGrid}>
                    <p><b>Citizenship:</b> {citizenship}</p>
                    <p><b>Destination Hotel:</b> {hotel?.name}</p>
                    <p><b>Start Date:</b> {startDate} ({numberOfDays} days)</p>
                    <p><b>Board Type:</b> {boardType} ({boardTypeName})</p>
                </div>
            </div>


            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>2. Daily Selections</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.dailyTable}>
                        <thead>
                            <tr>
                                <th className={styles.colDay}>Day</th>
                                <th className={styles.colDate}>Date</th>
                                <th className={styles.colHotel}>Hotel Price</th>
                                <th className={styles.colMeal}>Lunch</th>
                                <th className={styles.colMeal}>Dinner</th>
                                <th className={styles.colTotal}>Daily Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {detailedSelections.map((day) => (
                                <tr key={day.day}>
                                    <td>{day.day}</td>
                                    <td>{day.date}</td>
                                    <td className={styles.priceCell}>$ {hotel?.price.toFixed(2)}</td>
                                    <td>
                                        {day.lunchName} {day.lunchCost > 0 ? `($${day.lunchCost.toFixed(2)})` : ''}
                                    </td>
                                    <td>
                                        {day.dinnerName} {day.dinnerCost > 0 ? `($${day.dinnerCost.toFixed(2)})` : ''}
                                    </td>
                                    <td className={styles.priceTotal}>$ {day.dailyTotal?.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>


            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>3. Total Price Calculation</h3>
                <div className={styles.calculationGrid}>
                    <div className={styles.breakdownItem}>
                        <h4>Total Hotel Cost (for {totalDays} days):</h4>
                        <p className={styles.totalValue}>$ {totalHotelCost.toFixed(2)}</p>
                    </div>

                    <div className={styles.breakdownItem}>
                        <h4>Total Selected Meal Cost:</h4>
                        <p className={styles.totalValue}>$ {totalMealCost.toFixed(2)}</p>
                    </div>

                    <div className={styles.breakdownGrandTotal}>
                        <h3>GRAND TOTAL (Hotel + Meals):</h3>
                        <p className={styles.grandTotalValue}>$ {grandTotal.toFixed(2)}</p>
                    </div>
                </div>
            </div>

            <div className={styles.actions}>
                <button type="button" onClick={onBack}>
                    Prev
                </button>
                <button type="button" className={styles.confirmButton} onClick={onConfirm}>
                    Confirm
                </button>
            </div>

        </div>
    );
}