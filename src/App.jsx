import React, { useState } from 'react'
import './App.css'
import './index.css'

import CabeceraCV from './components/CabeceraCV'
import Perfil from './components/Perfil'
import Educacion from './components/Educacion'
import Experiencia from './components/Experiencia'
import StackTecnologias from './components/StackTecnologias'
import Proyectos from './components/Proyectos'
import ToggleHabilidades from './components/ToggleHabilidades'
import FormularioTecnologia from './components/FormularioTecnologia'

import {
  cabecera,
  perfil,
  educacion,
  experiencia,
  stackTecnologias as tecnologiasIniciales,
  proyectos,
  habilidades
} from './data/cvData'

function App() {
  const [tecnologias, setTecnologias] = useState(tecnologiasIniciales)

  const agregarTecnologia = (nueva) => {
    setTecnologias((prev) => [...prev, nueva])
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <CabeceraCV
        nombre={cabecera.nombre}
        cargo={cabecera.cargo}
        ciudad={cabecera.ciudad}
        contacto={cabecera.contacto}
      />

      <Perfil resumen={perfil.resumen} />

      <Educacion estudios={educacion} />

      <Experiencia experiencias={experiencia} />

      <StackTecnologias tecnologias={tecnologias} />

      <FormularioTecnologia onAgregar={agregarTecnologia} />

      <ToggleHabilidades habilidades={habilidades} />

      <Proyectos proyectos={proyectos} />
    </div>
  )
}

export default App
