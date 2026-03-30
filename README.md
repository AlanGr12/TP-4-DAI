Servidor Express con Node.js

Servidor HTTP construido con Node.js y Express que expone rutas para consultar la hora y fecha actual.

Rutas disponibles
MétodoRutaDescripciónGET/Mensaje de bienvenidaGET/horaDevuelve la hora actual en formato HH:mm:ssGET/fecha-completaDevuelve la fecha y hora completa en español
Las rutas inexistentes devuelven un error 404 personalizado con el mensaje "No se encontro lo que estas buscando".

Funcionalidades
Hora actual
La ruta /hora utiliza la función horaActual() definida en time.js. Obtiene la hora del sistema con el objeto nativo Date y aplica padStart para garantizar el formato de dos dígitos en horas, minutos y segundos.

Fecha completa
La ruta /fecha-completa combina la función fechaAct() con horaActual(). La fecha se formatea en español usando toLocaleDateString con configuración regional es-AR, incluyendo el día de la semana, el día del mes, el mes y el año.

Manejo de errores 404
Cualquier ruta que no esté definida devuelve un status 404 con un mensaje personalizado, evitando que Express muestre su mensaje de error por defecto.

Tener en cuenta todo lo nesecario para poder correr el proyecto
