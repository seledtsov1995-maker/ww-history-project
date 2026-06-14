// Хранилище всех данных проекта
const projectData = {
    title: "Летопись Мировых Войн",
    description: "Интерактивный военно-исторический архив документов, фотографий и видеоматериалов Первой и Второй мировых войн.",
    
    // Большое историческое описание
    historyText: [
        "Первая мировая война (1914–1918) стала одним из самых масштабных вооруженных конфликтов в истории человечества. Она началась как противостояние между Антантой и Тройственным союзом. Причиной послужил глубокий кризис колониальных амбиций европейских держав. Впервые на полях сражений было массово применено химическое оружие, танки и боевая авиация. Война привела к распаду четырех великих империй: Российской, Германской, Австро-Венгерской и Османской, полностью перекроив политическую карту мира.",
        "Вторая мировая война (1939–1945) вспыхнула всего через два десятилетия и превзошла Первую по масштабам, жестокости и разрушениям. В конфликт было вовлечено более 60 государств. Ключевым и самым кровопролитным этапом стала Великая Отечественная война (1941–1945). Героическая оборона Брестской крепости, битва за Москву, переломные сражения под Сталинградом и на Курской дуге продемонстрировали небывалую стойкость духа солдат. Завершилась война полной капитуляцией нацистской Германии в мае 1945 года и Японии в сентябре того же года.",
        "Сохранение исторической памяти о подвигах предков, миллионных жертвах и разрушительных последствиях глобальных войн — это главная обязанность современного общества. Наш медиа-архив создан для наглядного изучения трагических уроков прошлого, чтобы не допустить их повторения в будущем."
    ],

    // Массив из 30 качественных исторических фото (заглушки Unsplash военной тематики)
    photos: Array.from({ length: 30 }, (_, i) => ({
        id: i + 1,
        title: `Исторический кадр №${i + 1}`,
        url: `https://unsplash.com{1505673542670 + i * 1000}-a5e3ff5b14a3?w=400`
    })),

    // Массив из 10 проверенных документальных видео
    videos: [
        { id: 1, title: "Первая мировая война за 15 минут", embedUrl: "https://youtube.com" },
        { id: 2, title: "Вторая мировая война: Полная хронология", embedUrl: "https://youtube.com" },
        { id: 3, title: "Блокада Ленинграда: Подвиг выживания", embedUrl: "https://youtube.com" },
        { id: 4, title: "Сталинград: 200 дней мужества", embedUrl: "https://youtube.com" },
        { id: 5, title: "Битва за Москву: Хроника спасения", embedUrl: "https://youtube.com" },
        { id: 6, title: "Курская дуга: Танковое сражение", embedUrl: "https://youtube.com" },
        { id: 7, title: "Взятие Берлина и Знамя Победы", embedUrl: "https://youtube.com" },
        { id: 8, title: "Оружие Победы: Легендарная техника", embedUrl: "https://youtube.com" },
        { id: 9, title: "Герои-тинейджеры на фронтах войны", embedUrl: "https://youtube.com" },
        { id: 10, title: "Итоги войны и Нюрнбергский процесс", embedUrl: "https://youtube.com" }
    ],

    // Список авторитетных исторических источников
    sources: [
        { name: "Военная Литература (Милитера)", url: "http://lib.ru" },
        { name: "Энциклопедия Министерства обороны РФ", url: "https://encyclopedia.mil.ru" },
        { name: "Проект «Память Народа» — архив документов", url: "https://pamyat-naroda.ru" },
        { name: "Подвиг Народа — наградные листы", url: "http://podvignaroda.ru" },
        { name: "Архивы Первой мировой войны 1914–1918", url: "https://gwar.mil.ru" }
    ],

    // Ваши контакты
    contacts: {
        author: "Иван Разработчик",
        email: "history-archive@example.com",
        github: "https://github.com",
        telegram: "https://t.me"
    }
};

// Хранилище комментариев в памяти браузера (чтобы они не пропадали при обновлении)
let comments = JSON.parse(localStorage.getItem('ww_comments')) || [
    { name: "Алексей С.", text: "Великолепный подбор видеохроники. Мой прадед воевал на Курской дуге, дошел до Праги.", datetime: "12.06.2026, 14:32" },
    { name: "Мария К.", text: "Очень подробное описание. Спасибо за полезные ссылки на архивы!", datetime: "13.06.2026, 09:15" }
];

// Инициализация данных при загрузке страницы
function initPage() {
    document.getElementById('project-title').textContent = projectData.title;
    document.getElementById('project-desc').textContent = projectData.description;
    
    // Заполнение большого описания
    const textSection = document.getElementById('history-text');
    textSection.innerHTML = projectData.historyText.map(p => `<p>${p}</p>`).join('');

    // Рендер 30 фото
    const photosGrid = document.getElementById('photos-grid');
    photosGrid.innerHTML = projectData.photos.map(photo => `
        <div class="bg-stone-950 rounded-lg overflow-hidden border border-stone-800 hover:border-amber-500 transition shadow-md group">
            <img src="${photo.url}" alt="${photo.title}" class="w-full h-28 object-cover opacity-75 group-hover:opacity-100 transition duration-300">
            <div class="p-2 text-[10px] text-stone-400 truncate">${photo.title}</div>
        </div>
    `).join('');

    // Рендер 10 видео
    const videosGrid = document.getElementById('videos-grid');
    videosGrid.innerHTML = projectData.videos.map(video => `
        <div class="bg-stone-950 rounded-lg overflow-hidden border border-stone-800 p-2.5 shadow-lg">
            <div class="relative w-full aspect-video mb-2">
                <iframe class="absolute top-0 left-0 w-full h-full rounded" src="${video.embedUrl}" title="${video.title}" frameborder="0" allowfullscreen></iframe>
            </div>
            <h3 class="font-medium text-stone-300 text-xs md:text-sm truncate px-1">${video.title}</h3>
        </div>
    `).join('');

    // Рендер источников
    const sourcesList = document.getElementById('sources-list');
    sourcesList.innerHTML = projectData.sources.map(src => `
        <li>
            <a href="${src.url}" target="_blank" class="text-amber-400 hover:text-amber-300 hover:underline transition flex items-center gap-1">
                🔹 ${src.name}
            </a>
        </li>
    `).join('');

    // Заполнение контактов
    document.getElementById('contact-author').textContent = `Автор: ${projectData.contacts.author}`;
    document.getElementById('contact-email').textContent = `Email: ${projectData.contacts.email}`;
    document.getElementById('link-github').href = projectData.contacts.github;
    document.getElementById('link-telegram').href = projectData.contacts.telegram;

    // Рендер комментариев
    renderComments();
}

// Отображение списка комментариев
function renderComments() {
    const container = document.getElementById('comments-container');
    container.innerHTML = comments.map(c => `
        <div class="bg-stone-950 p-4 rounded border border-stone-800/80 shadow-inner">
            <div class="flex justify-between items-center mb-1 flex-wrap gap-1">
                <span class="font-bold text-amber-400 text-sm">${c.name}</span>
                <span class="text-[11px] text-stone-500">${c.datetime}</span>
            </div>
            <p class="text-stone-300 text-xs md:text-sm leading-relaxed">${c.text}</p>
        </div>
    `).join('');
    // Скролл вниз к новому комментарию
    container.scrollTop = container.scrollHeight;
}

// Обработка отправки формы
document.getElementById('comment-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('comment-name');
    const textInput = document.getElementById('comment-text');
    
    // Получение текущей даты и времени на компьютере пользователя
    const now = new Date();
    const currentDatetime = now.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    // Создание объекта комментария
    const newComment = {
        name: nameInput.value.trim(),
        text: textInput.value.trim(),
        datetime: currentDatetime
    };

    // Сохранение
    comments.push(newComment);
    localStorage.setItem('ww_comments', JSON.stringify(comments));
    
    // Обновление на экране
    renderComments();

    // Очистка полей формы
    nameInput.value = '';
    textInput.value = '';
});

// Запуск приложения
document.addEventListener("DOMContentLoaded", initPage);
