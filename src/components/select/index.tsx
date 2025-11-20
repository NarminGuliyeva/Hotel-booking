import type { ControllerRenderProps } from 'react-hook-form';
import { SelectPicker, VStack } from 'rsuite';
import "rsuite/dist/rsuite.min.css";

interface Props extends ControllerRenderProps {
    data: Array<{ label: string; value: string | number }>;
    disabled?: boolean;
}
const Select = ({ data, value, onChange, onBlur, disabled }: Props) => (
    <VStack>
        <SelectPicker
            data={data}
            style={{ width: 224 }}
            placeholder="Select"
            value={value}

            onChange={onChange}
            onBlur={onBlur}
            disabled={disabled}
        />
    </VStack>
);

export default Select;
