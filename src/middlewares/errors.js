export const notFound = (request, response) => {
    response.status(404).json({ message: 'Роут не найден' });
};

// Четыре аргумента обязательны: по ним Express узнаёт обработчик ошибок.
export const errorHandler = (error, request, response, next) => {
    if (error.name === 'ValidationError') {
        return response.status(400).json({ message: error.message });
    }
    // CastError — id не похож на ObjectId, такой сущности быть не может.
    if (error.name === 'CastError') {
        return response.status(404).json({ message: 'Сущность не найдена' });
    }
    if (error.type === 'entity.parse.failed') {
        return response.status(400).json({ message: 'Некорректный JSON в теле запроса' });
    }
    console.error(error);
    response.status(500).json({ message: 'Внутренняя ошибка сервера' });
};
