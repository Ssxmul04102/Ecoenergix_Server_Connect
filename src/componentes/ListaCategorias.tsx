import axios from 'axios'
import React, {useState , 
               useEffect 
} from 'react'

export default function ListaCategorias() {

    const [brands , setBrands] 
              = useState([])

    useEffect(() => {
        //deifinir funcion
        //para traer paneles desde
        //el backend
        async function traerMarcas() {
            //traer response desde backend
            const response = await axios.get("http://localhost:3010/marcas")
            //almacenar los datos en el estado  
            setBrands(response.data)
        }
        //llamar a la función
        traerMarcas()
    }, [])


  return (
    <>
        <h1>ListaCategorias</h1>
        <table>
            <tr>
                <th>nombre </th>
                <th>precio</th>
            </tr>
            { brands.map((a:any)=> (
                    <tr>
                        <td>{a.nombre_producto}</td>
                        <td>{a.precio}</td>
                    </tr>
            )
            ) }
        </table>
    </>

  )
}
 