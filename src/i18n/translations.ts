import type { Lang } from "../types";

export type Messages = {
  language: string;
  back: string;
  toTop: string;
  login: string;
  logout: string;
  loading: string;
  retry: string;
  greeting: string;
  greetingNamed: string;
  homeLead: string;
  nextEvent: string;
  noEvents: string;
  seeAgenda: string;
  openHymnal: string;
  wordTitle: string;
  wordLead: string;
  wordButton: string;
  wordLocked: string;
  wordError: string;
  wordHome: string;
  songsTitle: string;
  songsLead: string;
  searchSongs: string;
  noSongs: string;
  smaller: string;
  larger: string;
  missingSong: string;
  themes: Record<"all" | "adoracao" | "comunhao" | "oracao" | "envio", string>;
  agendaTitle: string;
  agendaLead: string;
  upcoming: string;
  past: string;
  pastPhotos: string;
  noUpcoming: string;
  kinds: Record<"culto" | "ensaio" | "estudo" | "oracao" | "jovens" | "ceia", string>;
  bibleTitle: string;
  bibleLead: string;
  bibleOnline: string;
  oldTestament: string;
  newTestament: string;
  searchBooks: string;
  chapters: string;
  noBook: string;
  noChapter: string;
  loadError: string;
  previous: string;
  next: string;
  generosityTitle: string;
  generosityLead: string;
  offer: string;
  tither: string;
  pixCopy: string;
  pixCopied: string;
  linkMissing: string;
  testimoniesTitle: string;
  testimoniesLead: string;
  shareTestimony: string;
  testimonyDraft: string;
  contactTitle: string;
  contactLead: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  schedule: string;
  branchEmpty: string;
  map: string;
  openMaps: string;
  callUber: string;
  galleryTitle: string;
  galleryLead: string;
  galleryEmpty: string;
  moreTitle: string;
  moreLead: string;
  loginTitle: string;
  loginLead: string;
  loginExternal: string;
  loginLocal: string;
  nameLabel: string;
  yourName: string;
  saveName: string;
  saved: string;
  aboutTitle: string;
  aboutLead: string;
  privacyTitle: string;
  privacyBody: string;
  creditsTitle: string;
  nav: {
    home: string;
    songs: string;
    bible: string;
    agenda: string;
    give: string;
    more: string;
  };
  moreItems: {
    word: string;
    wordHint: string;
    generosity: string;
    generosityHint: string;
    testimonies: string;
    testimoniesHint: string;
    contact: string;
    contactHint: string;
    gallery: string;
    galleryHint: string;
    login: string;
    loginHint: string;
    about: string;
    aboutHint: string;
  };
  admin: {
    entry: string;
    title: string;
    lead: string;
    loginTitle: string;
    loginLead: string;
    setupLead: string;
    password: string;
    passwordAgain: string;
    enter: string;
    createPassword: string;
    mismatch: string;
    shortPassword: string;
    wrongPassword: string;
    events: string;
    eventsHint: string;
    songs: string;
    songsHint: string;
    contact: string;
    contactHint: string;
    newEvent: string;
    editEvent: string;
    newSong: string;
    editSong: string;
    save: string;
    remove: string;
    confirmRemove: string;
    number: string;
    date: string;
    start: string;
    end: string;
    place: string;
    description: string;
    lyrics: string;
    branchName: string;
    titleField: string;
    kind: string;
    theme: string;
    required: string;
    timeOrder: string;
    invalidNumber: string;
    latitude: string;
    longitude: string;
    coordPair: string;
    saved: string;
    missing: string;
  };
};

export const messages: Record<Lang, Messages> = {
  pt: {
    language: "Idioma",
    back: "Voltar",
    toTop: "Voltar ao topo",
    login: "Entrar",
    logout: "Sair",
    loading: "Carregando…",
    retry: "Tentar de novo",
    greeting: "Bem-vindo",
    greetingNamed: "Olá, {name}",
    homeLead: "Hinário, agenda e a Bíblia da assembleia, em português, espanhol, inglês ou russo.",
    nextEvent: "Próximo encontro",
    noEvents: "Nenhum encontro à frente.",
    seeAgenda: "Ver agenda",
    openHymnal: "Abrir o hinário",
    wordTitle: "Palavra do dia",
    wordLead: "Ao abrir, um versículo é escolhido ao acaso e permanece o mesmo até o fim do dia.",
    wordButton: "Abrir a palavra de hoje",
    wordLocked: "Esta palavra fica a mesma até amanhã.",
    wordError: "Não foi possível buscar o versículo. É preciso internet.",
    wordHome: "A palavra de hoje",
    songsTitle: "Canções",
    songsLead: "Hinário da assembleia.",
    searchSongs: "Número ou título",
    noSongs: "Nenhuma canção encontrada.",
    smaller: "Diminuir letra",
    larger: "Aumentar letra",
    missingSong: "Esta canção não está no hinário.",
    themes: {
      all: "Todas",
      adoracao: "Adoração",
      comunhao: "Comunhão",
      oracao: "Oração",
      envio: "Envio",
    },
    agendaTitle: "Agenda",
    agendaLead: "Encontros da assembleia.",
    upcoming: "Próximos",
    past: "Anteriores",
    pastPhotos: "Clique aqui para ver as fotos de eventos passados",
    noUpcoming: "Nenhum encontro marcado.",
    kinds: {
      culto: "Culto",
      ensaio: "Ensaio",
      estudo: "Estudo",
      oracao: "Oração",
      jovens: "Jovens",
      ceia: "Santa ceia",
    },
    bibleTitle: "Bíblia",
    bibleLead: "Escolha um livro e depois o capítulo.",
    bibleOnline: "A leitura pede internet. O capítulo não fica salvo no aparelho.",
    oldTestament: "Antigo Testamento",
    newTestament: "Novo Testamento",
    searchBooks: "Buscar livro",
    chapters: "Capítulos",
    noBook: "Livro não encontrado.",
    noChapter: "Capítulo não encontrado.",
    loadError: "Não foi possível carregar o texto. Verifique a internet.",
    previous: "Anterior",
    next: "Seguinte",
    generosityTitle: "Generosidade",
    generosityLead: "Dois caminhos: ofertar ou assumir o compromisso do dízimo.",
    offer: "Ofertar",
    tither: "Quero ser dizimista",
    pixCopy: "Toque para copiar a chave",
    pixCopied: "Chave copiada",
    linkMissing: "Este link ainda não foi definido pela assembleia.",
    testimoniesTitle: "Testemunhos",
    testimoniesLead: "Histórias de quem faz parte da assembleia.",
    shareTestimony: "Quero compartilhar um testemunho",
    testimonyDraft: "Olá, quero compartilhar um testemunho com a assembleia.",
    contactTitle: "Contato",
    contactLead: "Fale com a assembleia.",
    address: "Endereço",
    phone: "Telefone",
    email: "E-mail",
    whatsapp: "Chamar no WhatsApp",
    instagram: "Instagram",
    schedule: "Horários",
    branchEmpty: "Os dados desta filial ainda não foram publicados.",
    map: "Mapa",
    openMaps: "Abrir no Maps",
    callUber: "Chamar Uber",
    galleryTitle: "Galeria",
    galleryLead: "Fotos dos encontros da assembleia.",
    galleryEmpty: "Ainda não há fotos neste evento.",
    moreTitle: "Mais",
    moreLead: "O restante da vida da assembleia.",
    loginTitle: "Entrar",
    loginLead: "O login é opcional. Hinário, agenda, Bíblia e o restante continuam abertos sem uma conta.",
    loginExternal: "Ir para o login",
    loginLocal: "Se quiser, deixe seu nome neste aparelho. Ele só aparece na saudação e não cria uma conta.",
    nameLabel: "Nome",
    yourName: "Como podemos te chamar?",
    saveName: "Salvar neste aparelho",
    saved: "Nome salvo neste aparelho.",
    aboutTitle: "Sobre",
    aboutLead: "Um aplicativo da assembleia para o culto, a leitura e o encontro.",
    privacyTitle: "Privacidade",
    privacyBody:
      "Não há cadastro obrigatório. O nome, se você informar, fica só neste aparelho. A Bíblia e a palavra do dia consultam a internet. O login abre uma página de fora, definida pela assembleia. A oferta mostra a chave PIX e o dízimo abre o WhatsApp da sede.",
    creditsTitle: "Textos bíblicos",
    nav: {
      home: "Início",
      songs: "Canções",
      bible: "Bíblia",
      agenda: "Agenda",
      give: "Generosidade",
      more: "Mais",
    },
    moreItems: {
      word: "Palavra do dia",
      wordHint: "Sua dose diária do espírito",
      generosity: "Generosidade",
      generosityHint: "Ofertar ou tornar-se dizimista",
      testimonies: "Testemunhos",
      testimoniesHint: "Histórias da assembleia",
      contact: "Contato",
      contactHint: "Dados de contato",
      gallery: "Galeria",
      galleryHint: "Fotos dos eventos",
      login: "Entrar",
      loginHint: "Opcional, o app segue aberto",
      about: "Sobre",
      aboutHint: "Privacidade e créditos da Bíblia",
    },
    admin: {
      entry: "Administração",
      title: "Administração",
      lead: "Cadastre eventos, canções e os dados de contato. O que for salvo fica neste aparelho.",
      loginTitle: "Acesso da administração",
      loginLead: "Entre com a senha de administrador.",
      setupLead: "Crie a senha de administrador deste aparelho. Ela protege os cadastros.",
      password: "Senha",
      passwordAgain: "Repetir a senha",
      enter: "Entrar",
      createPassword: "Criar senha",
      mismatch: "As senhas não coincidem.",
      shortPassword: "Use pelo menos 6 caracteres.",
      wrongPassword: "Senha incorreta.",
      events: "Eventos",
      eventsHint: "Incluir e alterar a agenda",
      songs: "Canções",
      songsHint: "Incluir e alterar o hinário",
      contact: "Dados de contato",
      contactHint: "Endereço, horário e telefone das filiais",
      newEvent: "Novo evento",
      editEvent: "Editar evento",
      newSong: "Nova canção",
      editSong: "Editar canção",
      save: "Salvar",
      remove: "Excluir",
      confirmRemove: "Excluir este cadastro?",
      number: "Número",
      date: "Data",
      start: "Início",
      end: "Fim",
      place: "Local",
      description: "Descrição",
      lyrics: "Letra",
      branchName: "Nome da filial",
      titleField: "Título",
      kind: "Tipo",
      theme: "Tema",
      required: "Preencha o título em pelo menos um idioma.",
      timeOrder: "O horário final precisa ser depois do início.",
      invalidNumber: "Informe um número.",
      latitude: "Latitude",
      longitude: "Longitude",
      coordPair: "Informe latitude e longitude juntas, ou deixe as duas vazias.",
      saved: "Salvo neste aparelho.",
      missing: "Este cadastro não foi encontrado.",
    },
  },
  es: {
    language: "Idioma",
    back: "Volver",
    toTop: "Volver arriba",
    login: "Entrar",
    logout: "Salir",
    loading: "Cargando…",
    retry: "Intentar de nuevo",
    greeting: "Bienvenido",
    greetingNamed: "Hola, {name}",
    homeLead: "Himnario, agenda y la Biblia de la asamblea, en portugués, español, inglés o ruso.",
    nextEvent: "Próximo encuentro",
    noEvents: "No hay encuentros por delante.",
    seeAgenda: "Ver agenda",
    openHymnal: "Abrir el himnario",
    wordTitle: "Palabra del día",
    wordLead: "Al abrirla, se elige un versículo al azar y sigue siendo el mismo hasta el final del día.",
    wordButton: "Abrir la palabra de hoy",
    wordLocked: "Esta palabra queda igual hasta mañana.",
    wordError: "No fue posible buscar el versículo. Se necesita internet.",
    wordHome: "La palabra de hoy",
    songsTitle: "Himnos",
    songsLead: "Himnario de la asamblea.",
    searchSongs: "Número o título",
    noSongs: "Ningún cántico encontrado.",
    smaller: "Reducir letra",
    larger: "Aumentar letra",
    missingSong: "Este cántico no está en el himnario.",
    themes: {
      all: "Todos",
      adoracao: "Adoración",
      comunhao: "Comunión",
      oracao: "Oración",
      envio: "Envío",
    },
    agendaTitle: "Agenda",
    agendaLead: "Encuentros de la asamblea.",
    upcoming: "Próximos",
    past: "Anteriores",
    pastPhotos: "Haga clic aquí para ver las fotos de los eventos pasados",
    noUpcoming: "No hay encuentros previstos.",
    kinds: {
      culto: "Culto",
      ensaio: "Ensayo",
      estudo: "Estudio",
      oracao: "Oración",
      jovens: "Jóvenes",
      ceia: "Santa cena",
    },
    bibleTitle: "Biblia",
    bibleLead: "Elige un libro y después el capítulo.",
    bibleOnline: "La lectura necesita internet. El capítulo no queda guardado en el aparato.",
    oldTestament: "Antiguo Testamento",
    newTestament: "Nuevo Testamento",
    searchBooks: "Buscar libro",
    chapters: "Capítulos",
    noBook: "Libro no encontrado.",
    noChapter: "Capítulo no encontrado.",
    loadError: "No fue posible cargar el texto. Revisa la internet.",
    previous: "Anterior",
    next: "Siguiente",
    generosityTitle: "Generosidad",
    generosityLead: "Dos caminos: ofrendar o asumir el compromiso del diezmo.",
    offer: "Ofrendar",
    tither: "Quiero diezmar",
    pixCopy: "Toque para copiar la clave",
    pixCopied: "Clave copiada",
    linkMissing: "Este enlace todavía no fue definido por la asamblea.",
    testimoniesTitle: "Testimonios",
    testimoniesLead: "Historias de quienes forman parte de la asamblea.",
    shareTestimony: "Quiero compartir un testimonio",
    testimonyDraft: "Hola, quiero compartir un testimonio con la asamblea.",
    contactTitle: "Contacto",
    contactLead: "Habla con la asamblea.",
    address: "Dirección",
    phone: "Teléfono",
    email: "Correo",
    whatsapp: "Llamar por WhatsApp",
    instagram: "Instagram",
    schedule: "Horarios",
    branchEmpty: "Los datos de esta filial todavía no fueron publicados.",
    map: "Mapa",
    openMaps: "Abrir en Maps",
    callUber: "Pedir Uber",
    galleryTitle: "Galería",
    galleryLead: "Fotos de los encuentros de la asamblea.",
    galleryEmpty: "Todavía no hay fotos de este evento.",
    moreTitle: "Más",
    moreLead: "El resto de la vida de la asamblea.",
    loginTitle: "Entrar",
    loginLead: "Entrar es opcional. El himnario, la agenda, la Biblia y el resto siguen abiertos sin una cuenta.",
    loginExternal: "Ir al inicio de sesión",
    loginLocal: "Si quieres, deja tu nombre en este aparato. Solo aparece en el saludo y no crea una cuenta.",
    nameLabel: "Nombre",
    yourName: "¿Cómo podemos llamarte?",
    saveName: "Guardar en este aparato",
    saved: "Nombre guardado en este aparato.",
    aboutTitle: "Acerca de",
    aboutLead: "Una aplicación de la asamblea para el culto, la lectura y el encuentro.",
    privacyTitle: "Privacidad",
    privacyBody:
      "No hay registro obligatorio. El nombre, si lo informas, queda solo en este aparato. La Biblia y la palabra del día consultan internet. El inicio de sesión abre una página externa, definida por la asamblea. La ofrenda muestra la clave PIX y el diezmo abre el WhatsApp de la sede.",
    creditsTitle: "Textos bíblicos",
    nav: {
      home: "Inicio",
      songs: "Himnos",
      bible: "Biblia",
      agenda: "Agenda",
      give: "Generosidad",
      more: "Más",
    },
    moreItems: {
      word: "Palabra del día",
      wordHint: "Tu dosis diaria del Espíritu",
      generosity: "Generosidad",
      generosityHint: "Ofrendar o comenzar a diezmar",
      testimonies: "Testimonios",
      testimoniesHint: "Historias de la asamblea",
      contact: "Contacto",
      contactHint: "Datos de contacto",
      gallery: "Galería",
      galleryHint: "Fotos de los eventos",
      login: "Entrar",
      loginHint: "Opcional, la app sigue abierta",
      about: "Acerca de",
      aboutHint: "Privacidad y créditos de la Biblia",
    },
    admin: {
      entry: "Administración",
      title: "Administración",
      lead: "Registre eventos, cánticos y los datos de contacto. Lo que se guarde queda en este aparato.",
      loginTitle: "Acceso de administración",
      loginLead: "Entre con la contraseña de administrador.",
      setupLead: "Cree la contraseña de administrador de este aparato. Protege los registros.",
      password: "Contraseña",
      passwordAgain: "Repetir la contraseña",
      enter: "Entrar",
      createPassword: "Crear contraseña",
      mismatch: "Las contraseñas no coinciden.",
      shortPassword: "Use al menos 6 caracteres.",
      wrongPassword: "Contraseña incorrecta.",
      events: "Eventos",
      eventsHint: "Incluir y cambiar la agenda",
      songs: "Cánticos",
      songsHint: "Incluir y cambiar el himnario",
      contact: "Datos de contacto",
      contactHint: "Dirección, horario y teléfono de las filiales",
      newEvent: "Nuevo evento",
      editEvent: "Editar evento",
      newSong: "Nuevo cántico",
      editSong: "Editar cántico",
      save: "Guardar",
      remove: "Eliminar",
      confirmRemove: "¿Eliminar este registro?",
      number: "Número",
      date: "Fecha",
      start: "Inicio",
      end: "Fin",
      place: "Lugar",
      description: "Descripción",
      lyrics: "Letra",
      branchName: "Nombre de la filial",
      titleField: "Título",
      kind: "Tipo",
      theme: "Tema",
      required: "Escriba el título en al menos un idioma.",
      timeOrder: "La hora final tiene que ser después del inicio.",
      invalidNumber: "Indique un número.",
      latitude: "Latitud",
      longitude: "Longitud",
      coordPair: "Escriba latitud y longitud juntas, o deje las dos vacías.",
      saved: "Guardado en este aparato.",
      missing: "No se encontró este registro.",
    },
  },
  ru: {
    language: "Язык",
    back: "Назад",
    toTop: "Наверх",
    login: "Войти",
    logout: "Выйти",
    loading: "Загрузка…",
    retry: "Повторить",
    greeting: "Добро пожаловать",
    greetingNamed: "Здравствуйте, {name}",
    homeLead: "Песенник, расписание и Библия собрания — на португальском, испанском, английском или русском.",
    nextEvent: "Ближайшая встреча",
    noEvents: "Впереди нет встреч.",
    seeAgenda: "Смотреть",
    openHymnal: "Открыть песенник",
    wordTitle: "Слово дня",
    wordLead: "При открытии выбирается случайный стих, и он остаётся тем же до конца дня.",
    wordButton: "Открыть слово на сегодня",
    wordLocked: "Это слово не меняется до завтра.",
    wordError: "Не удалось загрузить стих. Нужен интернет.",
    wordHome: "Слово на сегодня",
    songsTitle: "Песни",
    songsLead: "Песенник собрания.",
    searchSongs: "Номер или название",
    noSongs: "Песни не найдены.",
    smaller: "Уменьшить шрифт",
    larger: "Увеличить шрифт",
    missingSong: "Этой песни нет в песеннике.",
    themes: {
      all: "Все",
      adoracao: "Поклонение",
      comunhao: "Общение",
      oracao: "Молитва",
      envio: "Напутствие",
    },
    agendaTitle: "Расписание",
    agendaLead: "Встречи собрания.",
    upcoming: "Предстоящие",
    past: "Прошедшие",
    pastPhotos: "Нажмите здесь, чтобы посмотреть фото прошедших событий",
    noUpcoming: "Встреч не назначено.",
    kinds: {
      culto: "Богослужение",
      ensaio: "Репетиция",
      estudo: "Изучение",
      oracao: "Молитва",
      jovens: "Молодёжь",
      ceia: "Вечеря",
    },
    bibleTitle: "Библия",
    bibleLead: "Выберите книгу, затем главу.",
    bibleOnline: "Для чтения нужен интернет. Глава не сохраняется на устройстве.",
    oldTestament: "Ветхий Завет",
    newTestament: "Новый Завет",
    searchBooks: "Найти книгу",
    chapters: "Главы",
    noBook: "Книга не найдена.",
    noChapter: "Глава не найдена.",
    loadError: "Не удалось загрузить текст. Проверьте интернет.",
    previous: "Назад",
    next: "Дальше",
    generosityTitle: "Щедрость",
    generosityLead: "Два пути: пожертвование или обязательство десятины.",
    offer: "Пожертвовать",
    tither: "Хочу давать десятину",
    pixCopy: "Нажмите, чтобы скопировать ключ",
    pixCopied: "Ключ скопирован",
    linkMissing: "Собрание ещё не указало эту ссылку.",
    testimoniesTitle: "Свидетельства",
    testimoniesLead: "Истории тех, кто принадлежит к собранию.",
    shareTestimony: "Хочу поделиться свидетельством",
    testimonyDraft: "Здравствуйте, я хочу поделиться свидетельством с собранием.",
    contactTitle: "Контакты",
    contactLead: "Свяжитесь с собранием.",
    address: "Адрес",
    phone: "Телефон",
    email: "Почта",
    whatsapp: "Написать в WhatsApp",
    instagram: "Instagram",
    schedule: "Часы",
    branchEmpty: "Данные этого филиала ещё не опубликованы.",
    map: "Карта",
    openMaps: "Открыть в Maps",
    callUber: "Вызвать Uber",
    galleryTitle: "Галерея",
    galleryLead: "Фотографии встреч собрания.",
    galleryEmpty: "В этом событии пока нет фотографий.",
    moreTitle: "Ещё",
    moreLead: "Остальная жизнь собрания.",
    loginTitle: "Войти",
    loginLead: "Вход необязателен. Песенник, расписание, Библия и остальное открыты без учётной записи.",
    loginExternal: "Перейти ко входу",
    loginLocal: "Если хотите, оставьте имя на этом устройстве. Оно только в приветствии и не создаёт учётную запись.",
    nameLabel: "Имя",
    yourName: "Как к вам обращаться?",
    saveName: "Сохранить на устройстве",
    saved: "Имя сохранено на этом устройстве.",
    aboutTitle: "О приложении",
    aboutLead: "Приложение собрания для богослужения, чтения и встреч.",
    privacyTitle: "Конфиденциальность",
    privacyBody:
      "Регистрация не обязательна. Имя, если вы его укажете, остаётся только на этом устройстве. Библия и слово дня обращаются к интернету. Вход открывает внешнюю страницу, которую задаёт собрание. Пожертвование показывает ключ PIX, а десятина открывает WhatsApp центра.",
    creditsTitle: "Библейские тексты",
    nav: {
      home: "Начало",
      songs: "Песни",
      bible: "Библия",
      agenda: "Встречи",
      give: "Щедрость",
      more: "Ещё",
    },
    moreItems: {
      word: "Слово дня",
      wordHint: "Ваша ежедневная доза Духа",
      generosity: "Щедрость",
      generosityHint: "Пожертвование или десятина",
      testimonies: "Свидетельства",
      testimoniesHint: "Истории собрания",
      contact: "Контакты",
      contactHint: "Контактные данные",
      gallery: "Галерея",
      galleryHint: "Фотографии событий",
      login: "Войти",
      loginHint: "Необязательно, приложение открыто",
      about: "О приложении",
      aboutHint: "Конфиденциальность и источники Библии",
    },
    admin: {
      entry: "Администрирование",
      title: "Администрирование",
      lead: "Добавляйте встречи, песни и контактные данные. Сохранённое остаётся на этом устройстве.",
      loginTitle: "Вход для администратора",
      loginLead: "Введите пароль администратора.",
      setupLead: "Создайте пароль администратора на этом устройстве. Он защищает разделы регистрации.",
      password: "Пароль",
      passwordAgain: "Повторите пароль",
      enter: "Войти",
      createPassword: "Создать пароль",
      mismatch: "Пароли не совпадают.",
      shortPassword: "Не меньше 6 символов.",
      wrongPassword: "Неверный пароль.",
      events: "Встречи",
      eventsHint: "Добавлять и изменять расписание",
      songs: "Песни",
      songsHint: "Добавлять и изменять песенник",
      contact: "Контактные данные",
      contactHint: "Адрес, время и телефон филиалов",
      newEvent: "Новая встреча",
      editEvent: "Изменить встречу",
      newSong: "Новая песня",
      editSong: "Изменить песню",
      save: "Сохранить",
      remove: "Удалить",
      confirmRemove: "Удалить эту запись?",
      number: "Номер",
      date: "Дата",
      start: "Начало",
      end: "Конец",
      place: "Место",
      description: "Описание",
      lyrics: "Текст",
      branchName: "Название филиала",
      titleField: "Название",
      kind: "Тип",
      theme: "Тема",
      required: "Заполните название хотя бы на одном языке.",
      timeOrder: "Время окончания должно быть позже начала.",
      invalidNumber: "Укажите номер.",
      latitude: "Широта",
      longitude: "Долгота",
      coordPair: "Укажите широту и долготу вместе или оставьте оба поля пустыми.",
      saved: "Сохранено на этом устройстве.",
      missing: "Запись не найдена.",
    },
  },
  en: {
    language: "Language",
    back: "Back",
    toTop: "Back to top",
    login: "Sign in",
    logout: "Sign out",
    loading: "Loading…",
    retry: "Try again",
    greeting: "Welcome",
    greetingNamed: "Hello, {name}",
    homeLead: "The assembly hymnal, schedule, and Bible, in Portuguese, Spanish, English, or Russian.",
    nextEvent: "Next gathering",
    noEvents: "No gatherings ahead.",
    seeAgenda: "See schedule",
    openHymnal: "Open the hymnal",
    wordTitle: "Word of the day",
    wordLead: "When you open it, a verse is chosen at random and stays the same until the end of the day.",
    wordButton: "Open today's word",
    wordLocked: "This word stays the same until tomorrow.",
    wordError: "The verse could not be loaded. An internet connection is needed.",
    wordHome: "Today's word",
    songsTitle: "Songs",
    songsLead: "The assembly hymnal.",
    searchSongs: "Number or title",
    noSongs: "No songs found.",
    smaller: "Smaller text",
    larger: "Larger text",
    missingSong: "This song is not in the hymnal.",
    themes: {
      all: "All",
      adoracao: "Worship",
      comunhao: "Fellowship",
      oracao: "Prayer",
      envio: "Sending",
    },
    agendaTitle: "Schedule",
    agendaLead: "Gatherings of the assembly.",
    upcoming: "Upcoming",
    past: "Past",
    pastPhotos: "Click here to see photos of past events",
    noUpcoming: "No gatherings scheduled.",
    kinds: {
      culto: "Service",
      ensaio: "Rehearsal",
      estudo: "Study",
      oracao: "Prayer",
      jovens: "Youth",
      ceia: "Communion",
    },
    bibleTitle: "Bible",
    bibleLead: "Choose a book, then a chapter.",
    bibleOnline: "Reading needs the internet. The chapter is not stored on the device.",
    oldTestament: "Old Testament",
    newTestament: "New Testament",
    searchBooks: "Search books",
    chapters: "Chapters",
    noBook: "Book not found.",
    noChapter: "Chapter not found.",
    loadError: "The text could not be loaded. Check your connection.",
    previous: "Previous",
    next: "Next",
    generosityTitle: "Generosity",
    generosityLead: "Two paths: give an offering or take on the commitment of the tithe.",
    offer: "Give an offering",
    tither: "I want to tithe",
    pixCopy: "Tap to copy the key",
    pixCopied: "Key copied",
    linkMissing: "The assembly has not set this link yet.",
    testimoniesTitle: "Testimonies",
    testimoniesLead: "Stories from people in the assembly.",
    shareTestimony: "I want to share a testimony",
    testimonyDraft: "Hello, I want to share a testimony with the assembly.",
    contactTitle: "Contact",
    contactLead: "Talk with the assembly.",
    address: "Address",
    phone: "Phone",
    email: "Email",
    whatsapp: "Message on WhatsApp",
    instagram: "Instagram",
    schedule: "Hours",
    branchEmpty: "This branch has not published its details yet.",
    map: "Map",
    openMaps: "Open in Maps",
    callUber: "Request Uber",
    galleryTitle: "Gallery",
    galleryLead: "Photos from the assembly's gatherings.",
    galleryEmpty: "This event has no photos yet.",
    moreTitle: "More",
    moreLead: "The rest of the life of the assembly.",
    loginTitle: "Sign in",
    loginLead: "Signing in is optional. The hymnal, schedule, Bible, and the rest stay open without an account.",
    loginExternal: "Go to sign in",
    loginLocal: "If you want, leave your name on this device. It only appears in the greeting and does not create an account.",
    nameLabel: "Name",
    yourName: "What should we call you?",
    saveName: "Save on this device",
    saved: "Name saved on this device.",
    aboutTitle: "About",
    aboutLead: "An app of the assembly for worship, reading, and gathering.",
    privacyTitle: "Privacy",
    privacyBody:
      "No account is required. A name, if you give one, stays only on this device. The Bible and the word of the day use the internet. Sign-in opens an outside page chosen by the assembly. The offering shows the PIX key, and the tithe opens the headquarters WhatsApp.",
    creditsTitle: "Bible texts",
    nav: {
      home: "Home",
      songs: "Songs",
      bible: "Bible",
      agenda: "Schedule",
      give: "Giving",
      more: "More",
    },
    moreItems: {
      word: "Word of the day",
      wordHint: "Your daily portion of the Spirit",
      generosity: "Generosity",
      generosityHint: "Give an offering or become a tither",
      testimonies: "Testimonies",
      testimoniesHint: "Stories from the assembly",
      contact: "Contact",
      contactHint: "Contact details",
      gallery: "Gallery",
      galleryHint: "Photos from the events",
      login: "Sign in",
      loginHint: "Optional, the app stays open",
      about: "About",
      aboutHint: "Privacy and Bible credits",
    },
    admin: {
      entry: "Administration",
      title: "Administration",
      lead: "Add events, songs, and contact details. What you save stays on this device.",
      loginTitle: "Administration access",
      loginLead: "Enter the administrator password.",
      setupLead: "Create the administrator password for this device. It protects the records.",
      password: "Password",
      passwordAgain: "Repeat the password",
      enter: "Sign in",
      createPassword: "Create password",
      mismatch: "The passwords do not match.",
      shortPassword: "Use at least 6 characters.",
      wrongPassword: "Wrong password.",
      events: "Events",
      eventsHint: "Add and change the schedule",
      songs: "Songs",
      songsHint: "Add and change the hymnal",
      contact: "Contact details",
      contactHint: "Address, hours, and phone for each branch",
      newEvent: "New event",
      editEvent: "Edit event",
      newSong: "New song",
      editSong: "Edit song",
      save: "Save",
      remove: "Delete",
      confirmRemove: "Delete this record?",
      number: "Number",
      date: "Date",
      start: "Start",
      end: "End",
      place: "Place",
      description: "Description",
      lyrics: "Lyrics",
      branchName: "Branch name",
      titleField: "Title",
      kind: "Type",
      theme: "Theme",
      required: "Fill in the title in at least one language.",
      timeOrder: "The end time must be after the start.",
      invalidNumber: "Enter a number.",
      latitude: "Latitude",
      longitude: "Longitude",
      coordPair: "Enter latitude and longitude together, or leave both empty.",
      saved: "Saved on this device.",
      missing: "This record was not found.",
    },
  },
};
