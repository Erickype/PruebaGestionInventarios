# ​ Guía de Ejecución — Backend y Frontend (Local)

# 1. Requisitos

Para ejecutar el proyecto localmente, necesitas:

- **.NET 9 SDK** instalado: la versión estándar.  
- **Node.js** (versión ≥ 18) y **Angular CLI compatible con Angular 18**.  
- **Docker + Docker Compose** (para levantar únicamente la base de datos Postgres descrita en el `docker-compose.yml`).

---

# 2. Ejecución del Backend (.NET 9 APIs)

### Levantar solo la base de datos

```
docker compose up -d postgresDBInventory
```

### Microservicio Productos
```
cd .\backend\ProductService\
dotnet run
# Predeterminado: http://localhost:5182
```

### Microservicio Transacciones
```
cd .\backend\TransactionsService\
dotnet run
# Predeterminado: http://localhost:5296
```

## 2. Ejecución del frontend (Angular 18)
```
cd .\frontend\gestionInventariosUI\
npm install
ng serve --open
```


# Documentación del Sistema — UI

Esta documentación muestra los flujos principales de la aplicación, con capturas para ilustrar cada paso.

---

## 1. Productos

### 1.1 Listado de productos
Captura de la pantalla principal con listado y acciones disponibles.

![Productos - Listado](/docs/img/productos-lista.png)

---

### 1.2 Filtro de productos
Demuestra cómo se pueden aplicar filtros dinámicos sobre el listado.

![Productos - Filtro](/docs/img/productos-filtro.png)  
![Productos - Filtro avanzado](/docs/img/productos-filtro2.png)

---

### 1.3 Crear nuevo producto
Formulario de creación de producto y confirmación de creación.

![Producto - Nuevo](/docs/img/productos-nuevo.png)  
![Producto - Nuevo creado](/docs/img/productos-nuevo-creado.png)

---

### 1.4 Editar producto
Pantallas antes y después de editar un producto.

![Producto - Editar](/docs/img/productos-edit.png)  
![Producto - Editado correctamente](/docs/img/productos-edit-hecho.png)

---

## 2. Transacciones

### 2.1 Listado de transacciones
Vista principal con transacciones registradas.

![Transacciones - Listado](/docs/img/transacciones-listado.png)

---

### 2.2 Filtrar transacciones
Ejemplo de aplicación de filtros como fecha o tipo.

![Transacciones - Filtro](/docs/img/transacciones-filtro.png)

---

### 2.3 Crear compra / venta
Pantalla para registrar una transacción, y resultado exitoso.

![Transacciones - Nueva compra](/docs/img/transacciones-compra.png)  
![Transacciones - Compra realizada](/docs/img/transacciones-compra-hecha.png)

---

### 2.4 Venta con stock insuficiente
Caso de error al intentar vender más de lo disponible.

![Transacciones - Stock insuficiente](/docs/img/transacciones-nuevo-stock-insuficiente.png)  
![Error de stock insuficiente](/docs/img/transacciones-nuevo-stock-insuficinete-error.png)

---

### 2.5 Venta con stock válido
Transacción exitosa cuando hay suficiente inventario.

![Transacciones - Stock válido](/docs/img/transacciones-stock-valido.png)

