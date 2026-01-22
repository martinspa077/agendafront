export type UnidadAsistencial = {
    id: number;
    nombre: string;
    departamentoId: number;
    activo: boolean;
};

export type Departamento = {
    id: number;
    nombre: string;
    unidades: UnidadAsistencial[];
};
