// ====== LOGIN ======
function loginAdmin(){
    let u = document.getElementById("usuario").value;
    let c = document.getElementById("clave").value;

    if(u === "admin" && c === "admin123"){
        window.location.href = "admin.html";
    } else {
        alert("Datos incorrectos");
    }
}

// ====== DATOS ======
let productos = JSON.parse(localStorage.getItem("productos")) || [];
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

// ====== ADMIN: MOSTRAR ======
function mostrarAdmin(){
    let cont = document.getElementById("listaProductos");
    if(!cont) return;

    cont.innerHTML = "";

    productos.forEach((p,i)=>{
        cont.innerHTML += `
        <div class="border p-2 mb-2">
            <b>${p.nombre}</b> - RD$${p.precio}<br>
            <img src="${p.imagen}" width="80">
            <button onclick="eliminar(${i})" class="bg-red-500 text-white px-2 py-1">Eliminar</button>
        </div>
        `;
    });
}

// ====== AGREGAR PRODUCTO ======
function agregar(){
    let nombre = document.getElementById("nombre").value;
    let precio = document.getElementById("precio").value;
    let imagen = document.getElementById("imagen").value;

    productos.push({nombre, precio, imagen});
    localStorage.setItem("productos", JSON.stringify(productos));

    mostrarAdmin();
}

// ====== ELIMINAR ======
function eliminar(i){
    productos.splice(i,1);
    localStorage.setItem("productos", JSON.stringify(productos));
    mostrarAdmin();
}

// ====== PEDIDOS ======
function mostrarPedidos(){
    let cont = document.getElementById("listaPedidos");
    if(!cont) return;

    cont.innerHTML = pedidos.length === 0
        ? "No hay pedidos"
        : pedidos.map(p => `<p><b>${p.cliente}</b> compró ${p.producto}</p>`).join("");
}

// ====== SALIR ======
function salir(){
    window.location.href = "index.html";
}

// ejecutar
mostrarAdmin();
mostrarPedidos();