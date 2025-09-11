import { toast } from 'react-toastify'
import { usePatientStore } from '../store'
import type { Patient } from '../types'
import PatientDetailItem from './PatientDetailItem'

type PatientDetailsProps = {
    patient: Patient
}

export default function PatientDetails({patient} : PatientDetailsProps) {

  const removePatient  = usePatientStore((state) => state.removePatient)
  const getPatientById  = usePatientStore((state) => state.getPatientById)

  const handleClick = (patient: Patient) => {
    removePatient(patient.id)
    toast.error('Paciente eliminado correctamente')
  }

  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
        <PatientDetailItem label="id" data={patient.id} />
        <PatientDetailItem label="Nombre" data={patient.name} />
        <PatientDetailItem label="Propietario" data={patient.caretaker} />
        <PatientDetailItem label="Email" data={patient.email} />
        <PatientDetailItem label="Fecha Alta" data={patient.date.toString()} />
        <PatientDetailItem label="Síntomas" data={patient.symptoms} />

        <div className="flex flex-col md:flex-row justify-between mt-10 gap-4">
          <button
            type="button"
            className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
            onClick={() => getPatientById(patient.id)}
          >
            Editar
          </button>

          <button
            type="button"
            className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
            onClick={() => handleClick(patient)}
          >
            Eliminar
          </button>
        </div>
    </div>
  )
}
