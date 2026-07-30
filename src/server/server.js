import http from 'http';
import Koa from 'koa';
import koaBody from 'koa-body';
import Router from 'koa-router';
import { faker } from '@faker-js/faker';

function generateMessage() {
    return {
        id: faker.string.uuid(),
        from: faker.internet.email(),
        subject: faker.lorem.sentence(),
        body: faker.lorem.paragraph(),
        received: Date.now() / 1000,
    };
}

const app = new Koa();
const router = new Router();

app.use(koaBody({ urlencoded: true }))


router.get('/messages/unread', (ctx) => {
    const messages = Array.from({ length: Math.floor(Math.random() * 2) }, generateMessage);
    messages.sort((a, b) => b.received - a.received);

    ctx.response.body = {
        "status": "ok",
        "timestamp": Date.now() / 1000,
        "messages": messages
    };
})

app.use(router.routes())

const server = http.createServer(app.callback());

const port = 7070;

server.listen(port, (err) => {
    if (err) {

    }

    console.log('Server is listening to ' + port)
})