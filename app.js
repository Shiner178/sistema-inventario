const url = 'http://localhost:3000/productos';
const form = document.getElementById('form-producto');
const tabla = document.getElementById('lista-productos');

// Cargar productos al iniciar
document.addEventListener('DOMContentLoaded', getProductos);

async function getProductos() {
    const res = await fetch(url);
    const productos = await res.json();
    tabla.innerHTML = '';
    productos.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>${p.precio.toFixed(2)}</td>
                <td>${p.stock}</td>
                <td class="text-center">
                    <button class="btn btn-warning btn-sm me-2"><i class="bi bi-pencil"></i> Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminar(${p.id})"><i class="bi bi-trash"></i> Eliminar</button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nuevo = {
        nombre: document.getElementById('nombre').value,
        precio: parseFloat(document.getElementById('precio').value),
        stock: parseInt(document.getElementById('stock').value)
    };

    await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevo)
    });

    form.reset();
    getProductos();
});

async function eliminar(id) {
    if(confirm('¿Seguro que deseas eliminarlo?')) {
        await fetch(`${url}/${id}`, { method: 'DELETE' });
        getProductos();
    }
}