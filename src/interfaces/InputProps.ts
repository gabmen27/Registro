import React from 'react';

export interface InputProps {
    label: string;
    nombre: string;
    value: string;
    onChage: (e: React.ChangeEvent<HTMLInputElement>) => void;
    readonly?: boolean;
    placeHolder?: boolean;
    type?: string; // Agregamos esto para poder ocultar la contraseña
}