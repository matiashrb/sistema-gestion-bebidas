import { useState, useEffect } from "react";
import type { Bebida } from "./models/Bebida";
import { FormularioBebida } from "./components/FormularioBebida";
import { TablaBebidas } from "./components/TablaBebidas";




function App() {
  //JAVASCRIPT

  const [bebidas, setBebidas] = useState<Bebida[]>([]);




  //GET
  const obtenerBebidas = async () => {
    try {
      const response = await fetch('https://localhost:7163/api/Bebida');


      if (response.ok) {
        const data = await response.json();
        setBebidas(data);
        console.log("bebidas", data);
      }

    } catch (error) {
      console.error('Error al obtener las bebidas:', error);
    }
  }

  //DELETE
  const eliminarBebida = async (id: number) => {
    // Pregunta de seguridad básica
    if (!window.confirm("¿Seguro que quieres eliminar esta bebida?")) return;

    try {
      const response = await fetch(`https://localhost:7163/api/Bebida/${id}`, {
        method: "DELETE" // <--- Importante: Verbo DELETE
      });

      if (response.ok) {
        // Si se borró bien, recargamos la lista para que desaparezca visualmente
        obtenerBebidas();
      } else {
        alert("No se pudo eliminar");
      }
    } catch (error) {
      console.error(error);
    }
  }



  //cargamos las bebidas al inicio
  useEffect(() => {
    obtenerBebidas();
  }, []);


  return (
    //HTML
    <div className="min-h-screen bg-slate-950 flex flex-wrap items-center justify-center gap-10 p-6 font-sans text-white">
      <FormularioBebida alGuardar={obtenerBebidas} />
      <TablaBebidas bebidas={bebidas} eliminarBebida={eliminarBebida} />
    </div>



  )
}

export default App
