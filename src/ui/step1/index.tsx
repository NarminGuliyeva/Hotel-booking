import { Controller, useForm } from "react-hook-form";
import styles from "./style.module.css";
import type { Step1Form } from "../../types/booking";
import Select from "../../components/select";
import { boardTypes, countries, hotels } from "../../data/data";
import DatePickerComponent from "../../components/date-picker";
import { Radio, RadioGroup } from "rsuite";

interface Props {
    initialData?: Step1Form;
    onNext: (data: Step1Form) => void;
}

export default function Step1({ onNext, initialData }: Props) {
    const { control, handleSubmit, watch, formState } = useForm<Step1Form>({
        defaultValues: {
            citizenship: initialData?.citizenship || null as any,
            startDate: initialData?.startDate || null as any,
            numberOfDays: initialData?.numberOfDays || 1,
            destination: initialData?.destination || null as any,
            boardType: initialData?.boardType || "FB"
        },
        mode: "onChange",
    });

    const { isValid } = formState;
    const countriesData = countries.map(country => {
        return { label: country.name, value: country.name }
    })

    const selectedCountry = watch("citizenship");

    const destinationsData = selectedCountry
        ? (hotels[selectedCountry as keyof typeof hotels] || []).map((hotel: any) => {
            return { label: hotel.name, value: hotel.id }
        })
        : [];



    // useEffect(() => {
    //     setValue("destination", "");
    // }, [selectedCountry, setValue]);


    const onSubmit = (data: Step1Form) => {
        onNext(data)
    };



    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Trip Configuration</h2>

            <form onSubmit={handleSubmit(onSubmit)} className={styles.formGrid}>

                <div className={styles.formGroup}>
                    <label>Citizenship</label>
                    <Controller
                        name="citizenship"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => {
                            return <Select data={countriesData} {...field} />
                        }}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Destination Country</label>
                    <Controller
                        name="destination"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => {
                            return <Select data={destinationsData} {...field} />
                        }}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Start Date</label>
                    <Controller
                        name="startDate"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => {
                            return <DatePickerComponent {...field} />
                        }}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Number of Days</label>
                    <Controller
                        name="numberOfDays"
                        control={control}
                        rules={{ required: true, min: 1 }}
                        render={({ field }) => (
                            <input type="number" min="1" {...field} value={field.value.toString()} className={styles.input}
                            onWheel={(e) => (e.target as HTMLElement).blur()} />
                        )}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Board Type</label>
                    <Controller
                        name="boardType"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                            <RadioGroup
                                inline
                                name={field.name}
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                            >
                                {boardTypes.map(board => (
                                    <Radio key={board.code} value={board.code}>
                                        {board.code} - ({board.name})
                                    </Radio>
                                ))}
                            </RadioGroup>
                        )}
                    />
                </div>
                <button className={styles.nextBtn} type="submit" disabled={!isValid}>
                    Next
                </button>

            </form >
        </div >
    );
}
