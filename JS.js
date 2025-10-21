const productos = [
    {
      nombre: 'Camaro',
      descripcion: '1000 hp',
      precio: 599.99,
      imagen: 'camaro.jpeg'
    },
    {
      nombre: 'challenger',
      descripcion: '1200 hp',
      precio: 899.99,
      imagen: 'challenger.jpeg'
    },
    {
      nombre: 'charger',
      descripcion: '1200hp',
      precio: 1200.00,
      imagen:'charger.jpeg'
    },
    {   nombre:'mustang',
        descripcion: '1150 hp',
        precio: 149.99,
        imagen:'mustang.jpg'
    }
    ];

    const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`; 
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;