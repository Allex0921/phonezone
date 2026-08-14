export const productos = [
  { id: 1, nombre: 'Galaxy A55 5G', categoria: 'Celulares', precio: 1299, icono: '📱', imagen: '/imagenes/galaxy-a55.jpeg' },
  { id: 2, nombre: 'iPhone 13', categoria: 'Celulares', precio: 2499, icono: '📱', imagen: '/imagenes/iphone-13.jpeg' },
  { id: 3, nombre: 'Redmi Note 13', categoria: 'Celulares', precio: 899, icono: '📱', imagen: '/imagenes/redmi-note-13.jpeg' },
  { id: 4, nombre: 'Motorola Edge 40', categoria: 'Celulares', precio: 1099, icono: '📱', imagen: '/imagenes/motorola-edge-40.jpeg' },

  { id: 5, nombre: 'Funda Silicona', categoria: 'Fundas', precio: 29, icono: '🛡️', imagen: '/imagenes/funda-silicona.jpeg' },
  { id: 6, nombre: 'Funda Antigolpes', categoria: 'Fundas', precio: 35, icono: '🛡️', imagen: '/imagenes/funda-antigolpes.webp' },
  { id: 7, nombre: 'Funda Cuero Premium', categoria: 'Fundas', precio: 59, icono: '🛡️', imagen: '/imagenes/funda-cuero-premium.jpeg' },

  { id: 8, nombre: 'Cargador Rápido 33W', categoria: 'Cargadores', precio: 49, icono: '🔌', imagen: '/imagenes/cargador-rapido-33w.jpeg' },
  { id: 9, nombre: 'Cargador Inalámbrico', categoria: 'Cargadores', precio: 69, icono: '🔌', imagen: '/imagenes/cargador-inalambrico.webp' },
  { id: 10, nombre: 'Cable USB-C', categoria: 'Cargadores', precio: 19, icono: '🔌', imagen: '/imagenes/cable-usb-c.jpg' },

  { id: 11, nombre: 'Audífonos Bluetooth', categoria: 'Audio', precio: 89, icono: '🎧', imagen: '/imagenes/audifonos-bluetooth.jpeg' },
  { id: 12, nombre: 'Audífonos con Cable', categoria: 'Audio', precio: 25, icono: '🎧', imagen: '/imagenes/audifonos-con-cable.webp' },
  { id: 13, nombre: 'Parlante Portátil', categoria: 'Audio', precio: 129, icono: '🎧', imagen: '/imagenes/parlante-portatil.jpeg' },

  { id: 14, nombre: 'Mica de Vidrio Templado', categoria: 'Protección', precio: 15, icono: '🔲', imagen: '/imagenes/mica-vidrio-templado.webp' },
  { id: 15, nombre: 'Protector de Cámara', categoria: 'Protección', precio: 12, icono: '🔲', imagen: '/imagenes/protector-camara.jpeg' },

  { id: 16, nombre: 'Smartwatch Deportivo', categoria: 'Wearables', precio: 249, icono: '⌚', imagen: '/imagenes/smartwatch-deportivo.jpeg' },
  { id: 17, nombre: 'Band Fitness', categoria: 'Wearables', precio: 99, icono: '⌚', imagen: '/imagenes/band-fitness.jpeg' },
]

export const ofertas = [
  {
    id: 101,
    nombre: 'Combo Viajero',
    descripcion: 'Cargador rápido + Cable USB-C + Funda antigolpes',
    precioAntes: 133,
    precio: 99,
    descuento: 25,
    icono: '🔌',
    imagen: '/imagenes/cargador-rapido-33w.jpeg',
  },
  {
    id: 102,
    nombre: 'Pack Protección Total',
    descripcion: 'Mica de vidrio + Funda de silicona + Protector de cámara',
    precioAntes: 76,
    precio: 59,
    descuento: 20,
    icono: '🛡️',
    imagen: '/imagenes/mica-vidrio-templado.webp',
  },
  {
    id: 103,
    nombre: 'Kit Audio',
    descripcion: 'Audífonos Bluetooth + Parlante portátil',
    precioAntes: 218,
    precio: 185,
    descuento: 15,
    icono: '🎧',
    imagen: '/imagenes/audifonos-bluetooth.jpeg',
  },
]
