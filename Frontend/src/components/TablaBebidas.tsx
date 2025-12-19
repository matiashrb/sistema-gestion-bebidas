import type { Bebida } from "../models/Bebida";

interface Props {
    bebidas: Bebida[];
    eliminarBebida: (id: number) => void;
}

export const TablaBebidas = ({ bebidas, eliminarBebida }: Props) => {


    return (
        <table className="w-full text-center">
            {/* 1. El THEAD va fuera del TBODY siempre */}
            <thead>
                <tr className="text-cyan-300 border-b border-slate-700">
                    <th className="p-3 uppercase tracking-wider">Nombre</th>
                    <th className="p-3 uppercase tracking-wider">Precio</th>

                </tr>
            </thead>

            {/* 2. El TBODY contiene la lógica de si mostrar datos o el mensaje de vacío */}
            <tbody className="divide-y divide-slate-800">
                {bebidas.length === 0 ? (
                    // CASO A: No hay datos
                    <tr>
                        {/* colSpan=3 para que ocupe las 3 columnas (Nombre, Precio, Acción) */}
                        <td colSpan={3} className="p-6 text-center text-slate-500 italic">
                            No hay bebidas cargadas
                        </td>
                    </tr>
                ) : (
                    // CASO B: Hay datos (Recorremos con map)
                    bebidas.map((bebida) => (
                        <tr key={bebida.id || bebida.nombre} className="hover:bg-slate-800 transition-colors">
                            <td className="p-3 text-white font-medium">{bebida.nombre}</td>
                            <td className="p-3 text-green-400 font-mono">${bebida.precio}</td>

                            {/* IMPORTANTE: El botón debe estar dentro de un TD */}
                            <td className="p-3">
                                <button
                                    onClick={() => eliminarBebida(bebida.id)}
                                    className="text-red-400 hover:text-red-100 hover:bg-red-500/20 px-3 py-1 rounded transition-all border border-red-500/30"
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )
}