import { useState } from "react";

export default function contactoCard({
  nombre,
  telefono,
  correo,
  etiqueta,
  empresa,
  onEliminar,
  onEditar,
}) {

  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  const confirmarEliminar = () => {
    onEliminar();
    setMostrarConfirmacion(false);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex justify-between items-center">

        {/* Información del contacto */}
        <div>

          <h3 className="text-lg font-semibold text-gray-900">
            {nombre}
          </h3>

          {telefono && (
            <p className="text-sm text-gray-600">
              📞 {telefono}
            </p>
          )}

          {correo && (
            <p className="text-sm text-gray-600">
              ✉️ {correo}
            </p>
          )}

          {empresa && (
            <p className="text-gray-600 text-sm flex items-center gap-2">
              <span className="text-purple-500 text-lg">🏢</span>
              {empresa}
            </p>
          )}

          {etiqueta && (
            <span className="inline-block mt-1 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
              {etiqueta}
            </span>
          )}

        </div>

        {/* Botones */}
        <div className="flex gap-2">

          <button
            onClick={onEditar}
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded-lg transition"
          >
            Editar
          </button>

          <button
            onClick={() => setMostrarConfirmacion(true)}
            className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-lg transition"
          >
            Eliminar
          </button>

        </div>

      </div>

      {/* MODAL DE CONFIRMACIÓN */}
      {mostrarConfirmacion && (

        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">

          <div className="bg-white rounded-xl shadow-xl p-6 w-80 text-center">

            <div className="text-4xl mb-3">
              ⚠️
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Confirmar eliminación
            </h3>

            <p className="text-sm text-gray-600 mb-5">
              ¿Estás seguro que deseas eliminar este contacto?
            </p>

            <div className="flex justify-center gap-3">

              <button
                onClick={() => setMostrarConfirmacion(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm"
              >
                Cancelar
              </button>

              <button
                onClick={confirmarEliminar}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
              >
                Eliminar
              </button>

            </div>

          </div>

        </div>

      )}
    </>
  );
}