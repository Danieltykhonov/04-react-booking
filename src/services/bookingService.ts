import type { Booking } from "@/types/booking";
import type { Room } from "@/types/room";

const apiUrl = import.meta.env.VITE_API_URL;

export async function fetchRooms(): Promise<Room[]> {
  const res = await fetch(`${apiUrl}/rooms`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json();
}

export async function createBooking(
  booking: Omit<Booking, "id" | "createdAt">,
): Promise<Booking> {
  const res = await fetch(`${apiUrl}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json();
}

// createBooking(booking) — запит POST /bookings, приймає дані нового бронювання
// без id і createdAt (тип Omit<Booking, "id" | "createdAt">) і повертає бронювання з
// відповіді сервера (тип результату — Promise<Booking>). Тіло запиту — JSON, тому додай
//  заголовок Content-Type: application/json і передай дані через JSON.stringify.

// Обидві функції перевіряють res.ok і, якщо відповідь неуспішна, кидають помилку з кодом відповіді в тексті, наприклад Request failed with status 400.

// booking без типу. Потрібний тип є у твоєму ж коментарі внизу, постав його після двокрапки.
// Немає другого аргументу. У fetchMovies після адреси йшов об'єкт { headers: ... }. Тут теж потрібен об'єкт, але з трьома полями. Запитай себе: який це метод? У якому форматі дані? Де самі дані?
// Порожній const видали, він ламає файл.
// Код помилки. 400 у тебе записано вручну, тож навіть при помилці 500 буде написано 400. В умові це лише приклад. У fetchRooms ти вже зробив правильно.
// res.json це функція. Чого бракує, щоб її викликати?

// Дрібниця: після } в кінці function крапка з комою не потрібна.

// Почни з await і пункту 6, вони найлегші. Потім тип, а об'єкт для POST лиши наостанок. Якщо застрягнеш, скажи, на якому пункті, і я дам підказку саме до нього. Коли допишеш, скинь, перевірю.
