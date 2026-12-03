/* ============================================================
   NSN 24h · Noticias Sin Niños
   ------------------------------------------------------------
   ESTE ES EL FICHERO QUE HAY QUE TOCAR PARA CADA QUEDADA.
   Cambia fecha, sitios y titulares, haz push y Vercel lo publica.
   ============================================================ */

window.QUEDADA = {
  edicion: "Edición especial Día de la Constitución",

  // Hora de la reserva (formato ISO). En invierno España es +01:00, en verano +02:00.
  // ⚠️ HORA PROVISIONAL: cámbiala aquí y en restaurante.hora cuando esté confirmada.
  reserva: "2026-12-06T14:30:00+01:00",

  previo: {
    hora: "13:30",          // hora aproximada
    lugar: "Por confirmar", // p. ej. "Bar La Conveniente"
    nota: "Se comunicará por el grupo. Según la AEMET, a esa hora ya habrá dejado de llover (casualidad, dicen)."
  },

  restaurante: {
    nombre: "La Voladora",
    ciudad: "Santander",
    hora: "14:30",
    nota: "Hora pendiente de confirmar. Corresponsal desplazado al lugar.",
    mapa: "https://www.google.com/maps/search/?api=1&query=La+Voladora+Santander"
  },

  despues: {
    lugar: "Por decidir sobre la marcha",
    nota: "El lunes es festivo. No decimos nada más."
  },

  // La broma de la llamada (sale en la sección «Reconstrucción de los hechos» y en la llamada falsa)
  llamada: {
    quienLlama: "Naza ❤️",
    autor: "Pitu",
    complices: "Toda la mesa",
    victima: "Nacho"
  },

  // Fichas de los protagonistas. La imagen es opcional: si no existe, sale el emoji.
  parejas: [
    {
      nombres: "Pitu & Carli",
      alias: "Los Puntuales (según ellos)",
      imagen: "img/pitu-carli.png",
      emoji: "⏰",
      especialidad: "Llegar «en cinco minutos» desde hace veinte. Pitu, además, sommelier oficial de agua con gas y autor intelectual de llamadas falsas.",
      frase: "«Para mí un agua con gas, con hielo y limón.»",
      alerta: "Pitu tiene antecedentes en simulación de llamadas. Vigilad su móvil.",
      riesgoFuga: 35
    },
    {
      nombres: "Euge & Fran",
      alias: "La Sobremesa Infinita",
      imagen: "img/euge-fran.png",
      emoji: "🍷",
      especialidad: "Pedir «la última» tres veces seguidas. Fran, abrazar columnas a partir de cierta hora. Euge, meteorología aplicada a la hostelería.",
      frase: "«En los bares no llueve.»",
      alerta: "Tendencia documentada de Fran a abrazar columnas. Se ruega localizar las del local al llegar.",
      riesgoFuga: 10
    },
    {
      nombres: "Anuar & Pau",
      alias: "Los Negociadores",
      imagen: "img/anuar-pau.png",
      emoji: "📱",
      especialidad: "Ampliar el horario de recogida con los abuelos por WhatsApp sin que nadie se entere.",
      frase: "«Tranquilos, que me dan hasta las nueve.»",
      alerta: "A partir de la tercera copa, Anuar saca la anaconda. Quedan avisados.",
      riesgoFuga: 25
    },
    {
      nombres: "Naza & Nacho",
      alias: "Los Organizadores",
      imagen: "img/naza-nacho.png",
      emoji: "📋",
      especialidad: "Montar una web para una comida. Sí, en serio. Nacho, además, récord autonómico de salto desde silla de bar.",
      frase: "«¿Diga? ¿Naza? ¿Ha pasado algo?»",
      alerta: "Nacho tiene el tequila PROHIBIDO y el teléfono en cuarentena. Si alguien le ofrece cualquiera de los dos, será considerado cómplice.",
      riesgoFuga: 45
    },
    {
      nombres: "Santi & Carlota",
      alias: "Los Fichajes de Invierno",
      nuevo: true,
      imagen: "img/santi-carlota.png",
      emoji: "🚒",
      especialidad: "Santi: bombero, el único de la mesa capacitado para apagar la sobremesa (se niega en redondo). Entre plato y plato, farmea en su juego del móvil. Carlota: hablar. Mucho. Y saber el precio exacto de cualquier bolso a 20 metros.",
      frase: "«Oye nene…» / «Oye nena…»",
      alerta: "Santi entra en modo Jägermeister al salir. El bolso de Carlota vale más que la cuenta: no lo dejéis en el suelo.",
      riesgoFuga: 30
    }
  ],

  // Titulares del rótulo inferior (ticker)
  titulares: [
    "Última hora: Santi y Carlota se incorporan a la Comida de Padres. Periodo de prueba: una sobremesa completa",
    "Santi pide un Jägermeister antes de quitarse el abrigo. Los bomberos de guardia, en alerta",
    "Santi abandona brevemente la conversación para farmear: «Es que si no, me atacan»",
    "Carlota inicia una frase con «Oye nena…» a las 14:31. A las 17:00 sigue en ella",
    "Alarma en La Voladora: el bolso de Carlota tiene más valor que el local",
    "Pitu niega cualquier relación con la llamada mientras el resto de la mesa silba mirando al techo",
    "Nacho acudirá a la comida con el móvil en modo avión «por si acaso»",
    "El Constitucional avala la doctrina Euge: en los bares no llueve",
    "La lluvia cesará a mediodía por respeto institucional a la Comida de Padres",
    "Podemos se refunda como «Podríamos» tras una caída estrepitosa a partir de las 20:00",
    "PP y VOX firman un pacto de gobernabilidad de la sobremesa: «Todo va a cambiar, empezando por la ronda»",
    "El lunes es festivo: los expertos no descartan una sobremesa histórica",
    "Los abuelos confirman que tienen «todo controlado» mientras buscan en Google cómo poner una película",
    "Detectado un grupo de padres terminando un plato caliente sin interrupciones",
    "Un padre consigue terminar una frase completa sin que nadie le llame «papá»",
    "Las columnas de La Voladora, en alerta máxima ante la llegada de Fran",
    "La Voladora retira preventivamente el tequila del campo de visión de Nacho",
    "Pitu pide su tercera agua con gas y el camarero opta por dejarle la botella grande",
    "Protección Civil recuerda que la anaconda de Anuar no sale antes de la tercera copa"
  ],

  // Hemeroteca: añade aquí las quedadas pasadas cuando termine cada una
  hemeroteca: [
    {
      fecha: "2026-10-17",
      sitio: "El Cadelo",
      titular: "Pitu, con la complicidad de toda la mesa, simula una llamada de Naza. Nacho salta de la silla. Los sismógrafos lo registran."
    }
  ]
};
