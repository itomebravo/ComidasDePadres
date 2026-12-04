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
      especialidad: "Llegar «en cinco minutos» desde hace veinte. Pitu: altas capacidades (os lo recordará), broker de bolsa a jornada completa durante la sobremesa, sommelier de agua con gas y autor intelectual de llamadas falsas.",
      frase: "«Es que yo tengo altas capacidades. ¿Os lo había dicho?»",
      alerta: [
        "Pitu tiene antecedentes en simulación de llamadas. Vigilad su móvil.",
        "Si Pitu empieza con «hay que invertir», tenéis 3 segundos para cambiar de tema."
      ],
      riesgoFuga: 35
    },
    {
      nombres: "Euge & Fran",
      alias: "La Sobremesa Infinita",
      imagen: "img/euge-fran.png",
      emoji: "🍷",
      especialidad: "Pedir «la última» tres veces seguidas. Euge: meteorología aplicada a la hostelería. Fran: abrazar columnas, defender el reino vegetal y echar de menos a su hijo desde el minuto uno (incluido hoy).",
      frase: "«En los bares no llueve.»",
      alerta: [
        "Tendencia documentada de Fran a abrazar columnas. Se ruega localizar las del local al llegar.",
        "No pinchéis aceitunas con palillo delante de Fran: es madera. Y no toquéis las plantas del local."
      ],
      riesgoFuga: 10
    },
    {
      nombres: "Anuar & Pau",
      alias: "Los Negociadores (de juegos y de arepas)",
      imagen: "img/anuar-pau.png",
      emoji: "📱",
      especialidad: "Anuar: sacar un juego de mesa en cualquier situación, incluido un funeral. Pau: prometer arepas (seguimos esperando) y servir el mate más infame de Las Landas.",
      frase: "«¿Echamos una partida?» / «La próxima vez traigo arepas, de verdad.»",
      alerta: [
        "A partir de la tercera copa, Anuar saca la anaconda. Quedan avisados.",
        "Si Pau ofrece mate, sonreíd y decid que ya habéis tomado."
      ],
      riesgoFuga: 25
    },
    {
      nombres: "Naza & Nacho",
      alias: "Los Organizadores",
      imagen: "img/naza-nacho.png",
      emoji: "📋",
      especialidad: "Montar una web para una comida. Sí, en serio. Nacho: récord autonómico de salto desde silla de bar. Naza: a dieta y campeona vigente de retirada temprana (la última vez, la primera en irse a por los niños).",
      frase: "«¿Diga? ¿Naza? ¿Ha pasado algo?»",
      alerta: [
        "Nacho tiene el tequila PROHIBIDO y el teléfono en cuarentena. Si alguien le ofrece cualquiera de los dos, será considerado cómplice.",
        "Naza está a dieta: su postre queda a disposición de la mesa. Se aceptan apuestas sobre su hora de salida."
      ],
      riesgoFuga: 85
    },
    {
      nombres: "Santi & Carlota",
      alias: "Los Fichajes de Invierno",
      nuevo: true,
      imagen: "img/santi-carlota.png",
      emoji: "🚒",
      especialidad: "Santi: bombero, el único de la mesa capacitado para apagar la sobremesa (se niega en redondo). Entre plato y plato, farmea en su juego del móvil. Carlota: hablar. Mucho. Saber el precio exacto de cualquier bolso a 20 metros y consultar en Google si el postre tiene efectos secundarios.",
      frase: "«Oye nene…» / «Oye nena…»",
      alerta: "Santi entra en modo Jägermeister al salir. El bolso de Carlota vale más que la cuenta: no lo dejéis en el suelo.",
      riesgoFuga: 30
    }
  ],

  // Titulares del rótulo inferior (ticker)
  titulares: [
    "Pitu recuerda por cuarta vez en la caña que tiene altas capacidades. El camarero ya lo sabía",
    "Pitu recomienda invertir en agua con gas: «Es un valor refugio, hacedme caso»",
    "Las arepas de Pau cumplen otro año sin llegar. Los expertos dudan de su existencia",
    "El mate de Las Landas, declarado patrimonio de lo intomable",
    "Fran detiene la comida para rescatar una planta del local: «Está pidiendo agua»",
    "Fran mira la foto de su hijo por tercera vez antes del primer plato",
    "Anuar saca un juego de mesa entre el primero y el segundo. Nadie sabe de dónde",
    "Carlota consulta en Google si el Jägermeister de Santi es contagioso",
    "Naza mira el reloj a las 16:00. La mesa entra en alerta naranja",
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
