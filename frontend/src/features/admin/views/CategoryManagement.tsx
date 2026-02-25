import { useState } from "react";
import { Link } from "react-router-dom";
import type { Category } from "../../categories/types";

// 🔴 Importamos los Custom Hooks
import { useCategories } from "../../categories/hooks/useCategories";
import { useCreateCategory } from "../../categories/hooks/useCreateCategory";
import { useUpdateCategory } from "../../categories/hooks/useUpdateCategory";
import { useDeleteCategory } from "../../categories/hooks/useDeleteCategory";

export const CategoryManagement = () => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  // 1. Hook para leer categorías
  const { data: categories, isLoading } = useCategories();

  // 2. Hooks para mutar datos (pasando callbacks para limpiar el UI)
  const { mutate: createCat, isPending: isCreating } = useCreateCategory(() => {
    setFormData({ name: "", description: "" });
  });

  const { mutate: updateCat, isPending: isUpdating } = useUpdateCategory(() => {
    setEditingId(null);
    setFormData({ name: "", description: "" });
  });

  const { mutate: deleteCat } = useDeleteCategory();

  // 3. Handlers de UI
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateCat({ id: editingId, ...formData });
    } else {
      createCat(formData);
    }
  };

  const handleEditClick = (cat: Category) => {
    setEditingId(cat.id);
    setFormData({ name: cat.name, description: cat.description || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: "", description: "" });
  };

  const isSaving = isCreating || isUpdating;

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 mb-4 border-4 border-blue-200 rounded-full border-t-blue-600 animate-spin"></div>
        <p className="text-xl font-medium text-gray-500">
          Cargando categorías...
        </p>
      </div>
    );

  return (
    <div className="max-w-5xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      {/* Cabecera */}
      <div className="mb-10">
        <Link
          to="/admin"
          className="inline-flex items-center mb-4 text-sm font-medium text-gray-500 transition-colors group hover:text-blue-600"
        >
          <svg className="w-5 h-5 mr-2 transition-transform transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Volver al Panel Principal
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Gestión de Categorías
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Crea y organiza las secciones de tu tienda.
        </p>
      </div>

      {/* Formulario Crear/Editar */}
      <div className={`p-6 mb-10 transition-colors border shadow-sm rounded-3xl ${editingId ? "bg-orange-50 border-orange-200" : "bg-white border-gray-100"}`}>
        <h2 className={`text-lg font-bold mb-4 flex items-center ${editingId ? "text-orange-800" : "text-gray-800"}`}>
          {editingId ? (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
              Editando Categoría #{editingId}
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Nueva Categoría
            </>
          )}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col items-end gap-4 md:flex-row">
          <div className="w-full md:flex-1">
            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Nombre de la Categoría</label>
            <input
              required
              placeholder="Ej: Smartphones"
              className="w-full px-4 py-3 text-gray-900 transition-colors bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="w-full md:flex-2">
            <label className="block mb-1.5 text-sm font-semibold text-gray-700">
              Descripción <span className="font-normal text-gray-400">(Opcional)</span>
            </label>
            <input
              placeholder="Ej: Dispositivos móviles de última generación"
              className="w-full px-4 py-3 text-gray-900 transition-colors bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="flex w-full gap-3 md:w-auto">
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="flex-1 px-6 py-3 font-bold text-gray-700 transition-colors bg-white border border-gray-300 rounded-xl md:flex-none hover:bg-gray-50"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              disabled={isSaving}
              className={`flex-1 md:flex-none px-8 py-3 font-bold text-white transition-all transform rounded-xl hover:-translate-y-0.5 hover:shadow-md disabled:opacity-50 disabled:transform-none ${editingId ? "bg-orange-600 hover:bg-orange-700" : "bg-blue-600 hover:bg-blue-700"}`}
            >
              {isSaving ? "Guardando..." : editingId ? "Actualizar" : "Crear"}
            </button>
          </div>
        </form>
      </div>

      {/* Lista de Categorías */}
      <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-3xl">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-gray-500 uppercase">ID</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-gray-500 uppercase">Descripción</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-right text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories?.map((cat: Category) => (
                <tr key={cat.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-500 whitespace-nowrap">#{cat.id}</td>
                  <td className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="flex items-center justify-center w-8 h-8 mr-3 text-blue-600 bg-blue-100 rounded-lg">📁</span>
                      {cat.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {cat.description || <span className="italic text-gray-400">Sin descripción</span>}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        onClick={() => handleEditClick(cat)}
                        className="p-2 text-orange-600 transition-colors bg-orange-50 rounded-lg hover:bg-orange-100 hover:text-orange-800"
                        title="Editar Categoría"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`¿Estás seguro de borrar la categoría "${cat.name}"?`)) {
                            deleteCat(cat.id);
                          }
                        }}
                        className="p-2 text-red-600 transition-colors bg-red-50 rounded-lg hover:bg-red-100 hover:text-red-800"
                        title="Eliminar Categoría"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!categories?.length && (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-500">
                    <span className="block mb-2 text-4xl">📁</span>
                    <p className="font-medium text-gray-900">No hay categorías creadas.</p>
                    <p>Usa el formulario de arriba para crear tu primera categoría.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};