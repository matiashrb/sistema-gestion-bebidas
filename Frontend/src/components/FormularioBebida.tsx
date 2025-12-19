import { useState } from 'react';

interface Props {
    alGuardar: () => void;
}

export const FormularioBebida = ({ alGuardar }: Props) => {

    const [nombre, setNombre] = useState('');
    const [guardado, setGuardado] = useState(false);
    const [precio, setPrecio] = useState(0);
    const [error, setError] = useState('');

    const guardarBebida = async (e: React.FormEvent) => {
        e.preventDefault();

        //validaciones
        if (nombre.trim() === "" || nombre.trim().length < 3) {
            setError("❌ El nombre no puede estar vacío y debe tener al menos 3 caracteres.");
            return; // "return" corta la función aquí, NO envía nada al servidor.
        }


        if (Number(precio) <= 0 || Number(precio) >= 500000) {
            setError("❌ El precio debe ser mayor a 0 y menor a 500000.");
            return;
        }

        setError('');
        const bebida = {
            id: Number,
            nombre: nombre,
            precio: Number(precio), // Convertir a número
        };
        console.log("objeto creado" + bebida);



        //api
        try {
            const response = await fetch('https://localhost:7163/api/Bebida', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(bebida),
            });
            if (!response.ok) {
                throw new Error('Error al guardar la bebida');

            }
            console.log('Bebida guardada correctamente');
            setGuardado(true);
            setNombre('');
            setPrecio(0);
            alGuardar();
        } catch (error) {
            console.error('Error al guardar la bebida:', error);
        }

    }

    return (

        <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-md border border-cyan-500/50 rounded-2xl p-8 shadow-[0_0_40px_-10px_rgba(6,182,212,0.3)]">
            <h1 className="text-4xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" >NUEVA BEBIDA</h1>
            <form className="space-y-6">
                <div className="group">
                    <label className="block text-cyan-300 text-sm font-bold mb-2 tracking-wider uppercase">Nombre del producto</label>
                    <input type="text"
                        placeholder="Nombre del producto"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="w-full bg-slate-800 text-white border-2 border-slate-700 rounded-lg px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:shadow-[0_0_15px_#22d3ee] placeholder-slate-500 "

                    />
                </div>
                <div className="group">
                    <label className="block text-purple-300 text-sm font-bold mb-2 tracking-wider uppercase">
                        Precio
                    </label>
                    <input
                        type="number"
                        placeholder="0.00"
                        value={precio}
                        onChange={(e) => setPrecio(Number(e.target.value))}
                        className="w-full bg-slate-800 text-white border-2 border-slate-700 rounded-lg px-4 py-3 outline-none transition-all duration-300
                         focus:border-purple-500 focus:shadow-[0_0_15px_#a855f7] placeholder-slate-500"

                    />
                </div>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                <button
                    type="submit"
                    onClick={guardarBebida}
                    className="w-full mt-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-4 rounded-xl text-lg tracking-widest uppercase transition-all duration-300 transform hover:scale-[1.02]
                       hover:shadow-[0_0_30px_#06b6d4] active:scale-95 border border-cyan-400/30"
                >
                    Guardar
                </button>
                {guardado && <p className="text-green-500 mt-4">Bebida guardada con exito!</p>}
            </form>
        </div>
    )

}



