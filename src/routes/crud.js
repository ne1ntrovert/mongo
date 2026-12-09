import { Router } from 'express';

// Пользователи и книги обрабатываются одинаково, поэтому роутер один на любую модель.
export default (Model) => {
    const router = Router();

    const sendOr404 = (response, entity) =>
        entity
            ? response.json(entity)
            : response.status(404).json({ message: 'Сущность не найдена' });

    router.get('/', async (request, response) => {
        response.json(await Model.find());
    });

    router.post('/', async (request, response) => {
        response.status(201).json(await Model.create(request.body));
    });

    router.get('/:id', async (request, response) => {
        sendOr404(response, await Model.findById(request.params.id));
    });

    router.patch('/:id', async (request, response) => {
        const entity = await Model.findByIdAndUpdate(request.params.id, request.body, {
            returnDocument: 'after',
            runValidators: true,
        });
        sendOr404(response, entity);
    });

    router.delete('/:id', async (request, response) => {
        sendOr404(response, await Model.findByIdAndDelete(request.params.id));
    });

    return router;
};
