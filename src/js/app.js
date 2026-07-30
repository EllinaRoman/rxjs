import { ajax } from 'rxjs/ajax';
import { interval, switchMap, catchError, of } from 'rxjs'
const container = document.querySelector('.messages');
const url = '/messages/unread'

const dateFormate = (date) => {
    return date >= 10 ? date : '0' + date;
}

const createElement = (el, clas, text) => {
    const newEl = document.createElement(el);
    newEl.classList.add(clas);
    newEl.textContent = text;
    return newEl;
}

function renderMessage(data) {


    data.messages.forEach(el => {
        const dateNoFormate = new Date(el.received * 1000);
        const newDate = `${dateFormate(dateNoFormate.getHours())}:${dateFormate(dateNoFormate.getMinutes())} ${dateFormate(dateNoFormate.getMonth() + 1)}.${dateFormate(dateNoFormate.getDate())}.${dateNoFormate.getFullYear()}`;

        const mes = createElement('div', 'message');
        const email = createElement('p', 'email', el.from);

        const subjectText = el.subject.length > 15 ? el.subject.slice(0, 15) + '...' : el.subject;

        const text = createElement('p', 'text', subjectText);
        const date = createElement('p', 'date', newDate);

        mes.append(email, text, date);
        container.prepend(mes);
    })
}

interval(5000).pipe(switchMap((e) => ajax.getJSON(url).pipe(catchError(() => of({ messages: [] }))))
).subscribe(data => renderMessage(data))