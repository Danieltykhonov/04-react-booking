# Guest House Admin

A booking form for guest house staff. The administrator picks a room, fills in the guest's details and sends the booking to a REST API.

Built as a learning project during the GoIT Fullstack course.

**Live demo:** ADD_YOUR_VERCEL_LINK

## Features

- Room list loaded from the server, with the capacity of each room
- Validation of every field, with messages shown under the field
- Check-in date cannot be in the past
- Submit button is disabled while the request is running
- Success notification with the guest name and check-in date
- Server errors shown above the button, and the form keeps the entered data
- Labels linked to their fields for better accessibility

## Tech stack

- React
- TypeScript
- Vite
- React Hook Form
- Zod
- Sonner
- CSS Modules

## Run locally

1. Clone the repository and install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```
   VITE_API_URL=https://room-booking-api.goit.study
   ```

3. Start the project:

   ```bash
   npm run dev
   ```

The API is a training one: it checks the data but does not save bookings.

## Roadmap

- [x] Load rooms from the API
- [x] Form validation with Zod
- [x] Send bookings and handle server errors
- [ ] List of created bookings
- [ ] Total price based on the room and number of nights
- [ ] Editing and cancelling a booking

## What I practised

- Connecting a Zod schema to React Hook Form
- Working with async requests and their loading and error states
- Typing props, form data and API responses in TypeScript

## Author

Danylo Tykhonov: [GitHub](https://github.com/Danieltykhonov) · [LinkedIn](https://www.linkedin.com/in/danylo-tykhonov-b85a0b166)
