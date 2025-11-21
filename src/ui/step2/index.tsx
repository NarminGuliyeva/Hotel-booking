import { useForm, useFieldArray, Controller, type UseFormReturn, useWatch } from 'react-hook-form';
import styles from './style.module.css';
import type { BookingData, Step2Form } from '../../types/booking';
import { meals } from '../../data/data';
import Select from '../../components/select';

interface Props {
    bookingData: BookingData;
    onNext: (data: Step2Form) => void;
    onBack: () => void;
}

const MealSelectionCell = ({
    rowIndex,
    mealType,
    boardType,
    lunchOptions,
    dinnerOptions,
    control
}: {
    rowIndex: number,
    mealType: 'lunch' | 'dinner',
    boardType: BookingData['boardType'],
    lunchOptions: any[],
    dinnerOptions: any[],
    control: UseFormReturn<Step2Form>['control']
}) => {
    const currentDaySelections = useWatch({
        control,
        name: `dailySelections.${rowIndex}`
    });

    const fieldName = `dailySelections.${rowIndex}.selected${mealType === 'lunch' ? 'Lunch' : 'Dinner'}`;
    const mealOptions = mealType === 'lunch' ? lunchOptions : dinnerOptions;

    const otherMealValue = mealType === 'lunch'
        ? currentDaySelections?.selectedDinner
        : currentDaySelections?.selectedLunch;

    let isDisabled = false;

    if (boardType === 'NB') {
        isDisabled = true;
    } else if (boardType === 'HB') {
        if (otherMealValue) {
            isDisabled = true;
        }
    }
    return (
        <Controller
            name={fieldName as keyof Step2Form}
            control={control}
            render={({ field }) => (
                <Select
                    data={mealOptions.map((meal: any) => ({ label: meal.name, value: meal.id }))}
                    {...field}
                    value={field.value || null}
                    disabled={isDisabled}
                />
            )}
        />
    );
};

export default function Step2({ bookingData, onNext, onBack }: Props) {
    const { boardType, citizenship, dailySelections } = bookingData;
    const { control, handleSubmit, getValues } = useForm<Step2Form>({
        defaultValues: {
            dailySelections: dailySelections,
        },
    });

    const { fields } = useFieldArray({
        control,
        name: "dailySelections",
    });

    const mealsOptions = meals[citizenship as keyof typeof meals];
    const dinnerOptions = mealsOptions["dinner"]
    const lunchOptions = mealsOptions["lunch"]
    // const watchedDailySelections = watch("dailySelections");


    const onSubmit = (data: Step2Form) => {
        onNext(data);
    };

    const handleBack = () => {
        const currentData = getValues();
        onNext(currentData);
    };

    return (
        <div className={styles.table_container}>
            <h2 className={styles.title}>Step 2: Daily Configuration</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th className={styles.colDay}>Day</th>
                                <th className={styles.colDate}>Date</th>
                                <th className={styles.colLunch}>Lunch</th>
                                <th className={styles.colDinner}>Dinner</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fields.map((field, index) => (
                                <tr key={field.id}>
                                    <td>{field.day}</td>
                                    <td>{field.date}</td>
                                    <td>
                                        <MealSelectionCell
                                            rowIndex={index}
                                            mealType="lunch"
                                            boardType={boardType}
                                            lunchOptions={lunchOptions}
                                            dinnerOptions={dinnerOptions}
                                            control={control}
                                        />
                                    </td>
                                    <td>
                                        <MealSelectionCell
                                            rowIndex={index}
                                            mealType="dinner"
                                            boardType={boardType}
                                            lunchOptions={lunchOptions}
                                            dinnerOptions={dinnerOptions}
                                            control={control}
                                        />                                  </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className={styles.actions}>
                    <button type="button" onClick={() => {
                        const currentData = getValues();
                        onNext(currentData);
                        onBack(); 

                    }}>Prev</button>
                    <button type="submit">Next</button>
                </div>
            </form>
        </div>
    );
}