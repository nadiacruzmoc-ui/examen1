import React from 'react'

export default function primerComponente() {
  return (
    <div className='nota-card'>
        <h3>{nota.titulo}</h3>
        <p>{nota.contenido}</p>
        <p className='nota-fecha'>Fecha: {nota.fecha}</p>
      
    </div>
  )
}
