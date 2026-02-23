import type { InputProps } from '../interfaces/InputProps';

export const Input = ({ label, nombre, value, onChage, readonly, placeHolder, type = "text" }: InputProps) => {
    return (
        <div className="flex flex-col mb-4 w-full text-left">
            <label className="text-sm font-semibold text-gray-600 mb-1">{label}</label>
            <input
                type={type}
                name={nombre}
                value={value}
                onChange={onChage}
                readOnly={readonly}
                placeholder={placeHolder ? `Ingrese su ${label.toLowerCase()}...` : ""}
                className={`p-3 border rounded-xl outline-none transition-all ${
                    readonly 
                        ? 'bg-gray-100' 
                        : 'focus:ring-2 focus:ring-emerald-500 border-gray-300'
                }`}
            />
        </div>
    );
};