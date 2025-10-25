function renderizarPropiedades(
    listaPropiedades,
    contenedorId,
    limite = listaPropiedades.length
) {
    const contenedor = document.getElementById(contenedorId);
    contenedor.innerHTML = "";

    for (let i = 0; i < limite && i < listaPropiedades.length; i++) {
        const propiedad = listaPropiedades[i];
        const html = `
      <div class="propiedad">
        <img src="${propiedad.src}" alt="${propiedad.nombre}">
        <h3>${propiedad.nombre}</h3>
        <p>${propiedad.descripcion}</p>
        <p><strong>Ubicación:</strong> ${propiedad.ubicacion}</p>
        <p><strong>Habitaciones:</strong> ${propiedad.habitaciones}</p>
        <p><strong>Precio:</strong> $${propiedad.costo.toLocaleString()}</p>
        <p>${propiedad.smoke ? "🚬 Se permite fumar" : "🚭 No se permite fumar"
            }</p>
        <p>${propiedad.pets
                ? "🐶 Se permiten mascotas"
                : "🚫 No se permiten mascotas"
            }</p>
      </div>
    `;
        contenedor.innerHTML += html;
    }
}
