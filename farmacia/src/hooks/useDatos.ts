import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

interface MedicamentoActualizado {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  tipo: string;
}

function useDatos() {
    const[datos, setDatos] = useState<any[]>([]);

    const traer = async () => {
        const {data} = await supabase.from("medicamentos").select("*");
        if(data){
            setDatos(data);
        }
        
    }

    const insertar = async(nombre: string, descripcion: string, precio: number, stock: number, tipo: string) =>{
        const {error} = await supabase.from("medicamentos").insert({nombre, descripcion, precio, stock, tipo});

        if(error){
            console.log(error);
        } else {
            traer();
        }
    }

    const actualizar = async(id: number, datos: MedicamentoActualizado) =>{
        const {error} = await supabase.from("medicamentos").update(datos).eq("id", id);

        if(error){
            console.log(error);
        } else {
            traer();
        }
    }

    const eliminar = async(id: number) =>{
        const {error} = await supabase.from("medicamentos").delete().eq("id", id);

        if(error){
            console.log(error);
        } else {
            traer();
        }
    }

    const valortotal = datos.reduce((acumulador, item) =>{
        return acumulador + (item.precio * item.stock);
    }, 0)

    useEffect(() => {
        traer();
    }, []);
    return{ datos, insertar, actualizar, eliminar, valortotal };
}

export default useDatos;