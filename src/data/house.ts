/**
 * Características de la casa que se muestran en la portada.
 * `null` = pendiente de confirmar por la propiedad. No inventar cifras.
 * Solo se marca "Sí" lo que se ve en las fotos.
 */
export const houseFacts: { label: string; value: string | null }[] = [
  { label: 'Huéspedes', value: null },
  { label: 'Dormitorios', value: null },
  { label: 'Baños', value: null },
  { label: 'Jardín privado', value: 'Sí' },
  { label: 'Porche', value: 'Sí' },
  { label: 'Mascotas', value: null },
];
