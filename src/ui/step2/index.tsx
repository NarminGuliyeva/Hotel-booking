import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Table, Button, SelectPicker, Checkbox } from 'rsuite';
import styles from './Step2.module.css';
import type { BookingData, Step2Form } from '../../types/booking';
import { meals } from '../../data/data';

const { Column, HeaderCell, Cell } = Table;

interface Props {
    bookingData: BookingData; // Step 1-dən gələn data (əsasən boardType və dailySelections lazımdır)
    onNext: (data: Step2Form) => void;
    onBack: () => void;
}

// Helper: Təyinat ölkəsini tapmaq üçün
const getDestinationCountry = (hotelId: number | string): string | undefined => {
    // Burada Otel ID-sinə görə Ölkə adını tapmaq üçün mürəkkəb bir axtarış lazımdır.
    // Sadəlik üçün, fərz edək ki, biz otellərin ID-sinə baxaraq ölkəni tapacağıq.
    // Məsələn, 100-lü ID-lər Turkey, 200-lülər UAE üçündür.
    // Lakin ən yaxşısı bookingData-da destinationCountry-ni saxlamaqdır.
    // Müvəqqəti olaraq bunu düzəldək:
    const idNum = Number(hotelId);
    if (idNum >= 100 && idNum < 200) return 'Turkey';
    if (idNum >= 200 && idNum < 300) return 'UAE';
    if (idNum >= 300) return 'Italy';
    return undefined;
};


export default function Step2({ bookingData, onNext, onBack }: Props) {
    const { boardType, destination } = bookingData;
    const destinationCountry = getDestinationCountry(destination);
    
    // Default values Step 1-dən gələn ilkin data ilə doldurulur
    const { control, handleSubmit, watch, getValues, setValue } = useForm<Step2Form>({
        defaultValues: {
            dailySelections: bookingData.dailySelections,
        },
    });

    // useFieldArray massivi idarə etmək üçün açardır
    const { fields } = useFieldArray({
        control,
        name: "dailySelections",
    });

    // Yemək seçimi dropdown datası
    const lunchData = destinationCountry ? meals[destinationCountry as keyof typeof meals]?.lunch.map(m => ({ label: m.name, value: m.id })) : [];
    const dinnerData = destinationCountry ? meals[destinationCountry as keyof typeof meals]?.dinner.map(m => ({ label: m.name, value: m.id })) : [];

    const onSubmit = (data: Step2Form) => {
        onNext(data); // Step 3-ə keçid
    };
    
    // Gündəlik seçimləri izləmək üçün watch (Half Board məntiqində lazım olacaq)
    const watchedSelections = watch("dailySelections");


    // Məntiqin tətbiqi üçün daxili komponent (yemək qaydaları burada tətbiq olunur)
    const MealSelectionCell = ({ rowIndex, mealType }: { rowIndex: number, mealType: 'lunch' | 'dinner' }) => {
        const currentDaySelections = watchedSelections[rowIndex];
        
        // Bu gün üçün seçilmiş dəyərlər
        const currentLunchValue = currentDaySelections?.selectedLunch;
        const currentDinnerValue = currentDaySelections?.selectedDinner;
        
        let isDisabled = false;
        let isExclusive = false;

        // 1. No Board (NB) Qayda: Tamamilə Disabled
        if (boardType === 'NB') {
            isDisabled = true;
        } 
        
        // 2. Half Board (HB) Qayda: Qarşılıqlı İstisna (Əgər biri seçilibsə, o biri disabled olsun)
        else if (boardType === 'HB') {
            const otherMealType = mealType === 'lunch' ? 'dinner' : 'lunch';
            const otherMealValue = mealType === 'lunch' ? currentDinnerValue : currentLunchValue;
            
            // Əgər digər yemək seçilibsə VƏ cari yemək boşdursa, disabled et.
            if (otherMealValue && !currentDaySelections[`selected${mealType === 'lunch' ? 'Lunch' : 'Dinner'}`]) {
                isDisabled = true;
                isExclusive = true; // Əgər digər yemək seçilibsə, disabled olur
            } else if (currentDaySelections[`selected${mealType === 'lunch' ? 'Lunch' : 'Dinner'}`]) {
                 // Əgər cari yemək seçilibsə, o birini disabled etmək üçün heç nə etmirik (bu, digər MealSelectionCell-də idarə olunur)
            }
        }
        
        // 3. Full Board (FB) Qayda: Disabled deyil. Hər ikisi seçilə bilər. (Default)


        // Dropdown data-sını təyin et
        const mealOptions = mealType === 'lunch' ? lunchData : dinnerData;
        const fieldName = `dailySelections.${rowIndex}.selected${mealType === 'lunch' ? 'Lunch' : 'Dinner'}`;

        return (
            <Controller
                name={fieldName as keyof Step2Form}
                control={control}
                render={({ field }) => (
                    <SelectPicker
                        data={mealOptions}
                        style={{ width: 180 }}
                        cleanable
                        placeholder={isDisabled ? "Not available" : "Select Meal"}
                        disabled={isDisabled}
                        // Rsuite-in SelectPicker-i boş dəyər üçün null qəbul edir.
                        // Bizim field dəyərlərimiz string/number olduğu üçün bu yoxlama vacibdir.
                        value={field.value || null} 
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                    />
                )}
            />
        );
    };

    if (!destinationCountry) return <div>Please complete Step 1 correctly.</div>;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Step 2: Daily Configuration</h2>
            <div className={styles.summaryBox}>
                <p><strong>Board Type:</strong> {boardType}</p>
                <p><strong>Destination:</strong> {destinationCountry}</p>
                <p className={styles.rule}>
                    **Rules:** {boardType === 'NB' ? ' No meals allowed.' : ''}
                    {boardType === 'HB' ? ' Max 1 meal (Lunch OR Dinner) per day.' : ''}
                    {boardType === 'FB' ? ' Both Lunch and Dinner can be selected.' : ''}
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Table
                    data={fields} // useFieldArray-dan gələn datanı istifadə edirik
                    autoHeight={true}
                    wordWrap="break-word"
                    rowKey="id"
                >
                    <Column width={60} align="center">
                        <HeaderCell>Day</HeaderCell>
                        <Cell dataKey="day" />
                    </Column>

                    <Column width={100} align="center">
                        <HeaderCell>Date</HeaderCell>
                        <Cell dataKey="date" />
                    </Column>
                    
                    {/* Lunch Selection Column */}
                    <Column width={200}>
                        <HeaderCell>Lunch Selection</HeaderCell>
                        <Cell>
                            {({ rowIndex }) => (
                                <MealSelectionCell rowIndex={rowIndex} mealType="lunch" />
                            )}
                        </Cell>
                    </Column>

                    {/* Dinner Selection Column */}
                    <Column width={200}>
                        <HeaderCell>Dinner Selection</HeaderCell>
                        <Cell>
                            {({ rowIndex }) => (
                                <MealSelectionCell rowIndex={rowIndex} mealType="dinner" />
                            )}
                        </Cell>
                    </Column>

                </Table>
                
                <div className={styles.actions}>
                    <Button appearance="subtle" onClick={onBack}>Back</Button>
                    <Button appearance="primary" type="submit">Continue to Summary (Step 3)</Button>
                </div>
            </form>
        </div>
    );
}