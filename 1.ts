// 1 задание
type Product = {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
};

let product1: Product = {
    id: 1,
    name: "Телефон",
    price: 55555,
    inStock: true
};

let cartItems: Product[] = [];

function addToCart(product: Product): void {
    cartItems.push(product);
}

addToCart(product1);

console.log(cartItems);

// 2 задание


type CardPayment = {
    type: 'card';
    cardNumber: string;
    expiryDate: string;
    cvv: string;
};

type CashPayment = {
    type: 'cash';
    deliveryAddress: string;
    changeFrom: number;
};

type OnlinePayment = {
    type: 'online';
    walletId: string;
    email: string;
};

type PaymentMethod = CardPayment | CashPayment | OnlinePayment;

function isCardPayment(payment: PaymentMethod): payment is CardPayment{
    return payment.type === 'card';
}

function isCashPayment(payment: PaymentMethod): payment is CashPayment{
    return payment.type === 'cash';
}

function processPayment(payment: PaymentMethod): void {
    if (isCardPayment(payment)) {
        console.log("Обработка карты: ****-****-****-" + payment.cardNumber.slice(-4));
    } else if (isCashPayment(payment)) {
        console.log("Доставка по адресу: " + payment.deliveryAddress);
        console.log("Нужна сдача с суммы: " + payment.changeFrom);
    } else {
        console.log("Оплата через кошелёк " + payment.walletId);
        console.log("Подтверждение отправлено на " + payment.email);
    }
}

let card: CardPayment = {
    type: 'card',
    cardNumber: "123456789101",
    expiryDate: "01/01",
    cvv: "123"
};

let cash: CashPayment = {
    type: 'cash',
    deliveryAddress: "ул. Мира, д. 32",
    changeFrom: 2555
};

let online: OnlinePayment = {
    type: 'online',
    walletId: "12345",
    email: "Matvey@yandex.ru"
};

processPayment(card);
processPayment(cash);
processPayment(online);

// 3 задание


function lastOrNull<T>(array: T[]): T | null {
    if (array.length === 0) {
        return null;
    }
    return array[array.length - 1];
}
console.log(lastOrNull([]));
console.log(lastOrNull([1, 2, 3, 4, 5]));

// 4 задание


type TNotification =
    {
        type: 'text';
        content: string;
        priority: 'low' | 'high';
    }
    | {
        type: 'image';
        url: string;
        size: {
            width: number;
            height: number;
        };
    }
    | {
        type: 'video';
        url: string;
        duration: number;
    };

type NotificationHandlers = {
    text: (content: string, priority: 'low' | 'high') => void;
    image: (url: string, size: { width: number; height: number }) => void;
    video: (url: string, duration: number) => void;
};

function processNotifications(
    notifications: TNotification[],
    handlers: NotificationHandlers
): void {
    for (let notification of notifications) {
        if (notification.type === 'text') {
            handlers.text(notification.content, notification.priority);
        } else if (notification.type === 'image') {
            handlers.image(notification.url, notification.size);
        } else if (notification.type === 'video') {
            handlers.video(notification.url, notification.duration);
        }
    }
}

let notifications: TNotification[] = [
    {
        type: 'text',
        content: "test123",
        priority: 'high'
    },
    {
        type: 'image',
        url: "test123.png",
        size: {
            width: 500,
            height: 555
        }
    },
    {
        type: 'video',
        url: "test123.mp3",
        duration: 66
    }
];

let handlers: NotificationHandlers = {
    text: function (content, priority) {
        console.log(content);
        console.log(priority);
    },

    image: function (url, size) {
        console.log("Картинка " + url);
        console.log(size.width + " " + size.height);
    },

    video: function (url, duration) {
        console.log(url);
        console.log(duration + " с");
    }
};

processNotifications(notifications, handlers);