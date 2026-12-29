"""100 curated Spanish vocabulary words across 9 categories for ages 3-5."""

VOCABULARY_CATEGORIES = [
    {"id": "animales", "name": "Animales", "color": "#FF8A3D", "bg": "#FFF3E8", "icon": "paw"},
    {"id": "alimentos", "name": "Alimentos", "color": "#22C55E", "bg": "#ECFDF3", "icon": "apple"},
    {"id": "colores", "name": "Colores", "color": "#EC4899", "bg": "#FDF2F8", "icon": "palette"},
    {"id": "numeros", "name": "Números", "color": "#3B82F6", "bg": "#EFF6FF", "icon": "hash"},
    {"id": "cuerpo", "name": "Partes del cuerpo", "color": "#8B5CF6", "bg": "#F5F3FF", "icon": "hand"},
    {"id": "familia", "name": "Familia", "color": "#F59E0B", "bg": "#FFFBEB", "icon": "heart"},
    {"id": "objetos", "name": "Objetos cotidianos", "color": "#06B6D4", "bg": "#ECFEFF", "icon": "box"},
    {"id": "transportes", "name": "Transportes", "color": "#EF4444", "bg": "#FEF2F2", "icon": "car"},
    {"id": "naturaleza", "name": "Naturaleza", "color": "#10B981", "bg": "#ECFDF5", "icon": "sun"},
]

# Tuple format:
# (id, word, syllables, category, level, is_free, phrase, sound_hint, accent_color)
_RAW_WORDS = [
    # 1. Animales (12)
    ("ani-perro", "Perro", "pe-rro", "animales", 1, True, "El perro mueve la cola feliz.", "¡Guau, guau!", "#F97316"),
    ("ani-gato", "Gato", "ga-to", "animales", 1, True, "El gato duerme en el sofá.", "¡Miau, miau!", "#FB7185"),
    ("ani-vaca", "Vaca", "va-ca", "animales", 1, True, "La vaca come pasto verde.", "¡Muuu!", "#1E293B"),
    ("ani-pajaro", "Pájaro", "pá-ja-ro", "animales", 1, True, "El pájaro canta en el árbol.", "¡Pío, pío!", "#0EA5E9"),
    ("ani-pez", "Pez", "pez", "animales", 1, False, "El pez nada en el agua azul.", "¡Glub, glub!", "#06B6D4"),
    ("ani-leon", "León", "le-ón", "animales", 2, True, "El león tiene una gran melena.", "¡Groar!", "#D97706"),
    ("ani-elefante", "Elefante", "e-le-fan-te", "animales", 2, False, "El elefante tiene una trompa larga.", "¡Barrito alegre!", "#64748B"),
    ("ani-tortuga", "Tortuga", "tor-tu-ga", "animales", 2, False, "La tortuga camina despacito con su caparazón.", "Paso tranquilo", "#16A34A"),
    ("ani-mariposa", "Mariposa", "ma-ri-po-sa", "animales", 2, False, "La mariposa vuela sobre las flores.", "Alas suaves", "#A855F7"),
    ("ani-mono", "Mono", "mo-no", "animales", 3, False, "El mono salta de rama en rama.", "¡Uh, uh, ah!", "#B45309"),
    ("ani-rana", "Rana", "ra-na", "animales", 3, False, "La rana salta cerca de la charca.", "¡Croac, croac!", "#22C55E"),
    ("ani-conejo", "Conejo", "co-ne-jo", "animales", 3, False, "El conejo tiene orejas muy largas.", "Saltito suave", "#EC4899"),

    # 2. Alimentos (12)
    ("ali-manzana", "Manzana", "man-za-na", "alimentos", 1, True, "La manzana es roja y crujiente.", "¡Crunch!", "#EF4444"),
    ("ali-platano", "Plátano", "plá-ta-no", "alimentos", 1, True, "El plátano amarillo da mucha energía.", "Suave y dulce", "#EAB308"),
    ("ali-leche", "Leche", "le-che", "alimentos", 1, True, "Tomo un vaso de leche tibia.", "Bebida nutritiva", "#38BDF8"),
    ("ali-pan", "Pan", "pan", "alimentos", 1, True, "El pan recién horneado huele rico.", "Esponjoso", "#D97706"),
    ("ali-agua", "Agua", "a-gua", "alimentos", 1, False, "El agua fresca calma la sed.", "¡Glu, glu!", "#0EA5E9"),
    ("ali-mango", "Mango", "man-go", "alimentos", 2, True, "El mango maduro es dulce y jugoso.", "Fruta tropical", "#F59E0B"),
    ("ali-arroz", "Arroz", "a-rroz", "alimentos", 2, False, "En casa comemos arroz en el almuerzo.", "Granos blancos", "#64748B"),
    ("ali-huevo", "Huevo", "hue-vo", "alimentos", 2, False, "El huevo se prepara para el desayuno.", "Redondito", "#FBBF24"),
    ("ali-queso", "Queso", "que-so", "alimentos", 2, False, "El queso acompaña el pan en la merienda.", "Amarillo suave", "#FACC15"),
    ("ali-fresa", "Fresa", "fre-sa", "alimentos", 3, False, "La fresa es pequeña y roja.", "Aroma dulce", "#F43F5E"),
    ("ali-zanahoria", "Zanahoria", "za-na-ho-ria", "alimentos", 3, False, "La zanahoria anaranjada ayuda a ver bien.", "¡Croc, croc!", "#EA580C"),
    ("ali-sopa", "Sopa", "so-pa", "alimentos", 3, False, "La sopa calientita reconforta mucho.", "Con cuchara", "#F97316"),

    # 3. Colores (10)
    ("col-rojo", "Rojo", "ro-jo", "colores", 1, True, "Rojo como una manzana brillante.", "Color cálido", "#EF4444"),
    ("col-azul", "Azul", "a-zul", "colores", 1, True, "Azul como el cielo despejado.", "Color tranquilo", "#3B82F6"),
    ("col-amarillo", "Amarillo", "a-ma-ri-llo", "colores", 1, True, "Amarillo como el sol de la mañana.", "Color alegre", "#EAB308"),
    ("col-verde", "Verde", "ver-de", "colores", 1, True, "Verde como las hojas del árbol.", "Color natural", "#22C55E"),
    ("col-naranja", "Naranja", "na-ran-ja", "colores", 2, False, "Naranja como una fruta cítrica.", "Color vibrante", "#F97316"),
    ("col-morado", "Morado", "mo-ra-do", "colores", 2, False, "Morado como las uvas dulces.", "Color creativo", "#8B5CF6"),
    ("col-rosado", "Rosado", "ro-sa-do", "colores", 2, False, "Rosado como una flor de primavera.", "Color tierno", "#EC4899"),
    ("col-blanco", "Blanco", "blan-co", "colores", 2, False, "Blanco como las nubes del cielo.", "Color claro", "#94A3B8"),
    ("col-negro", "Negro", "ne-gro", "colores", 3, False, "Negro como la noche estrellada.", "Color profundo", "#1E293B"),
    ("col-marron", "Marrón", "ma-rrón", "colores", 3, False, "Marrón como el tronco del árbol.", "Color tierra", "#92400E"),

    # 4. Números (10)
    ("num-uno", "Uno", "u-no", "numeros", 1, True, "Tengo un sol brillante en el cielo.", "1", "#3B82F6"),
    ("num-dos", "Dos", "dos", "numeros", 1, True, "Tengo dos manos para saludar.", "2", "#06B6D4"),
    ("num-tres", "Tres", "tres", "numeros", 1, True, "Hay tres globos de colores.", "3", "#10B981"),
    ("num-cuatro", "Cuatro", "cua-tro", "numeros", 2, True, "La mesa tiene cuatro patas.", "4", "#F59E0B"),
    ("num-cinco", "Cinco", "cin-co", "numeros", 2, False, "Cinco dedos en una mano.", "5", "#EC4899"),
    ("num-seis", "Seis", "seis", "numeros", 2, False, "Seis estrellitas brillando juntas.", "6", "#8B5CF6"),
    ("num-siete", "Siete", "sie-te", "numeros", 3, False, "Siete colores tiene el arcoíris.", "7", "#EF4444"),
    ("num-ocho", "Ocho", "o-cho", "numeros", 3, False, "Ocho patitas tiene el pulpo amigo.", "8", "#0EA5E9"),
    ("num-nueve", "Nueve", "nue-ve", "numeros", 3, False, "Nueve bloques forman una torre.", "9", "#22C55E"),
    ("num-diez", "Diez", "diez", "numeros", 3, False, "Diez dedos en mis dos manos.", "10", "#F97316"),

    # 5. Partes del cuerpo (11)
    ("cue-cabeza", "Cabeza", "ca-be-za", "cuerpo", 1, True, "Con mi cabeza pienso e imagino.", "Arriba", "#8B5CF6"),
    ("cue-ojos", "Ojos", "o-jos", "cuerpo", 1, True, "Con mis ojos miro los colores.", "Parpadeo", "#3B82F6"),
    ("cue-nariz", "Nariz", "na-riz", "cuerpo", 1, True, "Con mi nariz huelo las flores.", "¡Snif, snif!", "#F59E0B"),
    ("cue-boca", "Boca", "bo-ca", "cuerpo", 1, True, "Con mi boca hablo, río y canto.", "¡Sonrisa!", "#EF4444"),
    ("cue-orejas", "Orejas", "o-re-jas", "cuerpo", 2, False, "Con mis orejas escucho música.", "Escuchar", "#EC4899"),
    ("cue-manos", "Manos", "ma-nos", "cuerpo", 2, True, "Con mis manos aplaudo y dibujo.", "¡Plas, plas!", "#10B981"),
    ("cue-pies", "Pies", "pies", "cuerpo", 2, False, "Con mis pies camino y salto.", "¡Tap, tap!", "#06B6D4"),
    ("cue-brazos", "Brazos", "bra-zos", "cuerpo", 2, False, "Con mis brazos doy grandes abrazos.", "Abrazo", "#F97316"),
    ("cue-piernas", "Piernas", "pier-nas", "cuerpo", 3, False, "Mis piernas me ayudan a correr.", "Movimiento", "#6366F1"),
    ("cue-barriga", "Barriga", "ba-rri-ga", "cuerpo", 3, False, "Cuando respiro profundo sube mi barriga.", "Respirar", "#14B8A6"),
    ("cue-corazon", "Corazón", "co-ra-zón", "cuerpo", 3, False, "Mi corazón late con ritmo alegre.", "¡Tun, tun!", "#F43F5E"),

    # 6. Familia (10)
    ("fam-mama", "Mamá", "ma-má", "familia", 1, True, "Mamá me cuida y me lee cuentos.", "Cariño", "#EC4899"),
    ("fam-papa", "Papá", "pa-pá", "familia", 1, True, "Papá juega conmigo en el parque.", "Acompañar", "#3B82F6"),
    ("fam-hermano", "Hermano", "her-ma-no", "familia", 1, True, "Mi hermano comparte sus bloques.", "Juego", "#10B981"),
    ("fam-hermana", "Hermana", "her-ma-na", "familia", 2, True, "Mi hermana canta canciones conmigo.", "Alegría", "#A855F7"),
    ("fam-abuela", "Abuela", "a-bue-la", "familia", 2, False, "La abuela prepara galletas ricas.", "Ternura", "#F59E0B"),
    ("fam-abuelo", "Abuelo", "a-bue-lo", "familia", 2, False, "El abuelo cuenta historias divertidas.", "Sabiduría", "#0EA5E9"),
    ("fam-tia", "Tía", "tí-a", "familia", 3, False, "Mi tía nos visita los domingos.", "Sonrisas", "#FB7185"),
    ("fam-tio", "Tío", "tí-o", "familia", 3, False, "Mi tío nos enseña canciones nuevas.", "Diversión", "#6366F1"),
    ("fam-bebe", "Bebé", "be-bé", "familia", 2, False, "El bebé ríe cuando hacemos cosquillas.", "¡Agoo!", "#F472B6"),
    ("fam-familia", "Familia", "fa-mi-lia", "familia", 3, False, "En familia nos cuidamos y ayudamos.", "Hogar", "#F97316"),

    # 7. Objetos cotidianos (12)
    ("obj-casa", "Casa", "ca-sa", "objetos", 1, True, "Mi casa es un lugar seguro y cálido.", "Hogar", "#F59E0B"),
    ("obj-mesa", "Mesa", "me-sa", "objetos", 1, True, "En la mesa dibujamos y comemos.", "Madera", "#B45309"),
    ("obj-silla", "Silla", "si-lla", "objetos", 1, True, "Me siento en la silla para pintar.", "Descanso", "#06B6D4"),
    ("obj-cama", "Cama", "ca-ma", "objetos", 1, True, "En la cama descanso por la noche.", "Dulces sueños", "#8B5CF6"),
    ("obj-libro", "Libro", "li-bro", "objetos", 2, True, "El libro tiene cuentos e imágenes.", "Leer", "#3B82F6"),
    ("obj-pelota", "Pelota", "pe-lo-ta", "objetos", 1, False, "La pelota rebota alto en el patio.", "¡Boing!", "#EF4444"),
    ("obj-lapiz", "Lápiz", "lá-piz", "objetos", 2, False, "Con el lápiz trazo líneas y dibujos.", "Dibujar", "#EAB308"),
    ("obj-vaso", "Vaso", "va-so", "objetos", 2, False, "Uso el vaso para tomar agua.", "Cuidado", "#0EA5E9"),
    ("obj-cuchara", "Cuchara", "cu-cha-ra", "objetos", 2, False, "Con la cuchara tomo mi sopa.", "Comer", "#64748B"),
    ("obj-reloj", "Reloj", "re-loj", "objetos", 3, False, "El reloj marca la hora de jugar.", "¡Tic, tac!", "#14B8A6"),
    ("obj-zapato", "Zapato", "za-pa-to", "objetos", 3, False, "Me pongo el zapato para salir a caminar.", "Paso firme", "#EC4899"),
    ("obj-mochila", "Mochila", "mo-chi-la", "objetos", 3, False, "En la mochila guardo mi merienda.", "Explorar", "#F97316"),

    # 8. Transportes (11)
    ("tra-carro", "Carro", "ca-rro", "transportes", 1, True, "El carro avanza por la carretera.", "¡Bip, bip!", "#EF4444"),
    ("tra-autobus", "Autobús", "au-to-bús", "transportes", 1, True, "El autobús lleva a los niños al colegio.", "¡Run, run!", "#F59E0B"),
    ("tra-avion", "Avión", "a-vión", "transportes", 1, True, "El avión vuela muy alto entre las nubes.", "¡Fiuuu!", "#0EA5E9"),
    ("tra-barco", "Barco", "bar-co", "transportes", 2, True, "El barco navega sobre el mar azul.", "¡Tu-tuuu!", "#3B82F6"),
    ("tra-bicicleta", "Bicicleta", "bi-ci-cle-ta", "transportes", 2, False, "La bicicleta tiene dos ruedas para pedalear.", "¡Rin, rin!", "#22C55E"),
    ("tra-tren", "Tren", "tren", "transportes", 2, False, "El tren viaja rápido por las vías.", "¡Chucu-chú!", "#8B5CF6"),
    ("tra-helicoptero", "Helicóptero", "he-li-cóp-te-ro", "transportes", 3, False, "El helicóptero gira sus hélices arriba.", "¡Fap-fap-fap!", "#06B6D4"),
    ("tra-camion", "Camión", "ca-mión", "transportes", 2, False, "El camión grande transporta alimentos.", "Fuerza", "#EA580C"),
    ("tra-motocicleta", "Motocicleta", "mo-to-ci-cle-ta", "transportes", 3, False, "La motocicleta usa casco de seguridad.", "¡Brumm!", "#64748B"),
    ("tra-cohete", "Cohete", "co-he-te", "transportes", 3, False, "El cohete despega hacia las estrellas.", "¡3, 2, 1!", "#EC4899"),
    ("tra-ambulancia", "Ambulancia", "am-bu-lan-cia", "transportes", 3, False, "La ambulancia ayuda a las personas rápido.", "Ayuda", "#F43F5E"),

    # 9. Naturaleza (12)
    ("nat-sol", "Sol", "sol", "naturaleza", 1, True, "El sol ilumina y calienta el día.", "Luz cálida", "#F59E0B"),
    ("nat-luna", "Luna", "lu-na", "naturaleza", 1, True, "La luna brilla suave en la noche.", "Calma", "#6366F1"),
    ("nat-estrella", "Estrella", "es-tre-lla", "naturaleza", 1, True, "Las estrellas titilan en el cielo.", "Brillo", "#EAB308"),
    ("nat-nube", "Nube", "nu-be", "naturaleza", 1, True, "La nube blanca flota en lo alto.", "Suave", "#38BDF8"),
    ("nat-lluvia", "Lluvia", "llu-via", "naturaleza", 2, True, "La lluvia riega las plantas del jardín.", "¡Plip, plip!", "#0EA5E9"),
    ("nat-arbol", "Árbol", "ár-bol", "naturaleza", 2, False, "El árbol da sombra fresca y frutas.", "Verde vida", "#16A34A"),
    ("nat-flor", "Flor", "flor", "naturaleza", 2, False, "La flor abre sus pétalos coloridos.", "Aroma", "#EC4899"),
    ("nat-mar", "Mar", "mar", "naturaleza", 2, False, "Las olas del mar suenan en la playa.", "¡Shhh!", "#0284C7"),
    ("nat-rio", "Río", "rí-o", "naturaleza", 3, False, "El río lleva agua limpia entre piedras.", "Corriente", "#06B6D4"),
    ("nat-montana", "Montaña", "mon-ta-ña", "naturaleza", 3, False, "La montaña es muy alta y verde.", "Naturaleza", "#10B981"),
    ("nat-arcoiris", "Arcoíris", "ar-co-í-ris", "naturaleza", 3, False, "El arcoíris sale cuando llueve y hay sol.", "7 colores", "#A855F7"),
    ("nat-tierra", "Tierra", "tie-rra", "naturaleza", 3, False, "Cuidamos nuestro planeta Tierra entre todos.", "Hogar común", "#22C55E"),
]

VOCABULARY_WORDS = [
    {
        "id": item[0],
        "word": item[1],
        "syllables": item[2],
        "category": item[3],
        "level": item[4],
        "is_free": item[5],
        "phrase": item[6],
        "sound_hint": item[7],
        "accent_color": item[8],
        "illustration_key": item[0],
    }
    for item in _RAW_WORDS
]

assert len(VOCABULARY_WORDS) == 100, f"Expected 100 words, got {len(VOCABULARY_WORDS)}"
