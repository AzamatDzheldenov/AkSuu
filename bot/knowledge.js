(function defineGuide(root, factory) {
  const guide = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = guide;
  }
  root.AKSUU_GUIDE = guide;
})(typeof globalThis !== "undefined" ? globalThis : window, function createGuide() {
  const content = {
    ru: {
      welcome:
        "Здравствуйте. Я гид по Ак-Суу и отвечаю только по предоставленным материалам. Могу рассказать об Ак-Суйской православной церкви, Доме культуры, концертном зале, историческом холле и культурно-исторической галерее.",
      fallback:
        "В предоставленных материалах нет точного ответа на этот вопрос. Я могу рассказать о православной церкви святого Димитрия Солунского, Доме культуры Ак-Суу, концертном зале, историческом холле и культурно-исторической галерее.",
      sections: [
        {
          id: "church",
          title: "Ак-Суйская православная церковь",
          keywords: ["церковь", "храм", "димитрий", "солунский", "православная", "дерево", "резьба", "духовный"],
          text:
            "Одна из главных исторических и духовных достопримечательностей Ак-Суу — православная церковь святого Димитрия Солунского. Этот деревянный храм был построен в конце XIX — начале XX века и считается архитектурным памятником региона. Здание полностью выполнено из дерева и украшено традиционной резьбой, сохранив атмосферу старинного горного поселения.",
        },
        {
          id: "churchInterior",
          title: "Интерьер православной церкви",
          keywords: ["внутри", "интерьер", "иконы", "свет", "окна", "тишина", "спокойствие"],
          text:
            "Внутри храма царит особая тишина и спокойствие. Свет, проходящий через окна, отражается на иконах и деревянных элементах интерьера, создавая теплую и уютную атмосферу. Сегодня церковь остается действующим духовным центром и важной частью истории Ак-Суу.",
        },
        {
          id: "cultureHouse",
          title: "Дом культуры Ак-Суу",
          keywords: ["дом культуры", "культура", "колонны", "фасад", "концерты", "мероприятия", "встречи"],
          text:
            "Дом культуры Ак-Суу — одно из главных общественных и культурных мест села. Здесь проходят концерты, праздничные мероприятия, выступления творческих коллективов, встречи жителей и культурные события района. Здание выполнено в классическом стиле с массивными колоннами и просторным фасадом, что придает ему торжественный и узнаваемый вид.",
        },
        {
          id: "concertHall",
          title: "Концертный зал Дома культуры",
          keywords: ["зал", "концертный", "сцена", "фестиваль", "школьные", "театр", "выступления"],
          text:
            "Просторный концертный зал Дома культуры предназначен для проведения выступлений, фестивалей, школьных мероприятий и различных культурных программ. Большая сцена и зрительный зал создают атмосферу настоящего театрального пространства, где проходят как местные, так и районные мероприятия. Зал является важной площадкой для развития творчества и сохранения культурной жизни Ак-Суу.",
        },
        {
          id: "historicHall",
          title: "Исторический холл и выставочная зона",
          keywords: ["холл", "выставка", "стенды", "фотографии", "исторические", "материалы", "наследие"],
          text:
            "Внутренние помещения Дома культуры оформлены тематическими стендами, фотографиями и историческими материалами, посвященными истории региона, известным личностям и культурному наследию Ак-Суйского района. Здесь можно увидеть архивные фотографии, национальные элементы декора и экспозиции, рассказывающие о традициях, культуре и развитии села.",
        },
        {
          id: "culturalGallery",
          title: "Культурно-историческая галерея",
          keywords: ["галерея", "портреты", "личности", "деятели", "образование", "общественная", "памятные"],
          text:
            "Одна из частей Дома культуры посвящена выдающимся людям региона и культурному наследию Ак-Суу. Галерея включает памятные стенды, портреты и информационные материалы, рассказывающие о деятелях культуры, образования и общественной жизни района. Это пространство служит напоминанием о богатой истории села и людях, внесших вклад в развитие региона.",
        },
      ],
      menu: {
        architecture:
          "Архитектура в предоставленных материалах раскрывается через деревянную церковь святого Димитрия Солунского и Дом культуры Ак-Суу. Церковь важна деревом, традиционной резьбой и атмосферой старинного горного поселения. Дом культуры узнаваем по классическому фасаду, массивным колоннам и общественной роли.",
        route:
          "В новом тексте нет подробной логистики или маршрутов. По материалам сайта я могу подсказать, какие объекты посмотреть: церковь, Дом культуры, концертный зал, исторический холл и культурно-историческую галерею.",
        gallery:
          "В галерее представлены Ак-Суйская православная церковь, интерьер храма, Дом культуры, концертный зал, исторический холл и культурно-историческая галерея.",
      },
    },
    ky: {
      welcome:
        "Саламатсызбы. Мен Ак-Суу боюнча гидмин жана берилген материалдарга гана таянып жооп берем. Ак-Суу православ чиркөөсү, Маданият үйү, концерттик зал, тарыхый холл жана маданий-тарыхый галерея тууралуу айтып бере алам.",
      fallback:
        "Берилген материалдарда бул суроого так жооп жок. Мен чиркөө, Маданият үйү, концерттик зал, тарыхый холл жана маданий-тарыхый галерея тууралуу айтып бере алам.",
      sections: [
        {
          id: "church",
          title: "Ак-Суу православ чиркөөсү",
          keywords: ["чиркөө", "храм", "димитрий", "жыгач", "оймо", "руханий"],
          text:
            "Ак-Суунун башкы тарыхый жана руханий жайларынын бири — ыйык Димитрий Солунский православ чиркөөсү. Бул жыгач храм XIX кылымдын аягы — XX кылымдын башында курулган жана аймактын архитектуралык эстелиги болуп саналат. Имарат толугу менен жыгачтан жасалып, салттуу оймо менен кооздолгон.",
        },
        {
          id: "cultureHouse",
          title: "Ак-Суу Маданият үйү",
          keywords: ["маданият", "үйү", "концерт", "колонна", "фасад", "иш-чара"],
          text:
            "Ак-Суу Маданият үйү — айылдын башкы коомдук жана маданий жайларынын бири. Бул жерде концерттер, майрамдык иш-чаралар, чыгармачыл жамааттардын чыгыштары, тургундардын жолугушуулары жана райондук маданий окуялар өтөт.",
        },
        {
          id: "concertHall",
          title: "Концерттик зал",
          keywords: ["зал", "сахна", "фестиваль", "мектеп", "театр"],
          text:
            "Маданият үйүнүн кең концерттик залы чыгыштар, фестивалдар, мектептик иш-чаралар жана ар түрдүү маданий программалар үчүн арналган. Чоң сахна жана көрүүчүлөр залы театрдык мейкиндиктин атмосферасын түзөт.",
        },
      ],
      menu: {
        architecture:
          "Архитектура жыгач православ чиркөөсү жана Маданият үйү аркылуу ачылат: чиркөөдө жыгач жана оймо, Маданият үйүндө классикалык фасад жана массивдүү колонналар маанилүү.",
        route:
          "Жаңы текстте так маршрут же транспорт маалыматтары жок. Берилген материалдар боюнча чиркөөнү, Маданият үйүн, концерттик залды, холлдорду жана галереяны көрүүгө болот.",
        gallery:
          "Галереяда чиркөө, храмдын ичи, Маданият үйү, концерттик зал, тарыхый холл жана маданий-тарыхый галерея көрсөтүлгөн.",
      },
    },
    en: {
      welcome:
        "Hello. I am an Ak-Suu guide and answer only from the provided materials. I can tell you about the Ak-Suu Orthodox church, the House of Culture, the concert hall, the historical hall and the cultural-historical gallery.",
      fallback:
        "The provided materials do not contain an exact answer to that question. I can tell you about the Orthodox church, the House of Culture, the concert hall, the historical hall and the cultural-historical gallery.",
      sections: [
        {
          id: "church",
          title: "Ak-Suu Orthodox Church",
          keywords: ["church", "temple", "orthodox", "wood", "carving", "spiritual"],
          text:
            "One of Ak-Suu's main historical and spiritual landmarks is the Orthodox Church of Saint Demetrius of Thessaloniki. This wooden church was built in the late 19th and early 20th century and is considered an architectural monument of the region. The building is made entirely of wood and decorated with traditional carving.",
        },
        {
          id: "cultureHouse",
          title: "Ak-Suu House of Culture",
          keywords: ["culture", "house", "concert", "columns", "facade", "events"],
          text:
            "The Ak-Suu House of Culture is one of the village's main public and cultural places. Concerts, celebrations, performances by creative groups, residents' meetings and district cultural events take place here.",
        },
        {
          id: "concertHall",
          title: "Concert hall of the House of Culture",
          keywords: ["hall", "stage", "festival", "school", "theatre", "theater"],
          text:
            "The spacious concert hall of the House of Culture is intended for performances, festivals, school events and various cultural programs. The large stage and auditorium create the atmosphere of a real theatrical space.",
        },
      ],
      menu: {
        architecture:
          "The architecture in the provided materials is shown through the wooden Orthodox church and the Ak-Suu House of Culture: wood and carving are central to the church, while the House of Culture is marked by its classical facade and massive columns.",
        route:
          "The new text does not include detailed transport or route information. From the provided materials, the key objects are the church, House of Culture, concert hall, historical hall and cultural-historical gallery.",
        gallery:
          "The gallery includes the Ak-Suu Orthodox church, church interior, House of Culture, concert hall, historical hall and cultural-historical gallery.",
      },
    },
  };

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[^\p{L}\p{N}\s-]/gu, " ");
  }

  function pickLang(lang) {
    return content[lang] ? lang : "ru";
  }

  function scoreSection(question, section) {
    const normalized = normalize(question);
    return section.keywords.reduce((score, keyword) => {
      return normalized.includes(normalize(keyword)) ? score + 1 : score;
    }, 0);
  }

  function answer(question, lang = "ru") {
    const activeLang = pickLang(lang);
    const pack = content[activeLang];
    const normalized = normalize(question);
    if (!normalized.trim()) return getWelcome(activeLang);

    if (/(привет|здравств|салам|hello|hi|start|начать)/.test(normalized)) return getWelcome(activeLang);
    if (/(архитектур|резьб|дерев|фасад|колонн|architecture|wood|carving|facade)/.test(normalized)) {
      return pack.menu.architecture;
    }
    if (/(добраться|маршрут|дорог|route|transport|жол|маршрут)/.test(normalized)) return pack.menu.route;
    if (/(галере|фото|сним|изображ|gallery|photo|сүрөт)/.test(normalized)) return pack.menu.gallery;

    const ranked = pack.sections
      .map((section) => ({ section, score: scoreSection(question, section) }))
      .sort((a, b) => b.score - a.score);

    if (ranked[0] && ranked[0].score > 0) {
      return `${ranked[0].section.title}: ${ranked[0].section.text}`;
    }

    return pack.fallback;
  }

  function getWelcome(lang = "ru") {
    return content[pickLang(lang)].welcome;
  }

  return {
    content,
    sections: content.ru.sections,
    menu: content.ru.menu,
    answer,
    getWelcome,
  };
});
