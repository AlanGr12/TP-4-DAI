Servidor Express con Node.js

Servidor HTTP construido con Node.js y Express que expone rutas para consultar la hora y fecha actual.

Rutas disponibles
http://localhost:3000/ devuelve un mensaje de bienvenida
http://localhost:3000/hora devuelve la hora actual
http://localhost:3000/fecha-completa devuelve el dia y la hora actual
Las rutas inexistentes devuelven un error 404 "No se encontro lo que estas buscando".

Funcionalidades
Hora actual
La ruta /hora utiliza la función horaActual() definida en time.js. Obtiene la hora del sistema con el objeto nativo Date y aplica padStart para garantizar el formato de dos dígitos en horas, minutos y segundos.

Fecha completa
La ruta /fecha-completa combina la función fechaAct() con horaActual(). La fecha se formatea en español usando toLocaleDateString con configuración regional es-AR, incluyendo el día de la semana, el día del mes, el mes y el año.

Manejo de errores 404
Cualquier ruta que no esté definida devuelve un status 404 con un mensaje personalizado, evitando que Express muestre su mensaje de error por defecto.

Tener en cuenta todo lo nesecario para poder correr el proyecto
