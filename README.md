# 🚨 SOS Emergency Platform

A web-based emergency application that helps users quickly send an SOS alert with their current location to an emergency contact.

## 🌟 Features

- **SOS Alert:** Hold the SOS button for 2 seconds to send an emergency alert.
- **SMS Notification:** Send emergency messages using OpenSMS.
- **Live Location:** Share your current location through a Google Maps link.
- **Emergency Contacts:** Manage emergency contact information.
- **Responsive Design:** Works on desktop and mobile devices.
- **Dashboard:** View emergency-related information.

## 🛠️ Technologies Used

**Frontend:**
- React.js
- Vite
- Tailwind CSS
- React Router

**Backend:**
- Node.js
- Express.js
- OpenSMS API

## 🚀 Live Demo

[View Live Project](https://sos-emergency-platform.vercel.app)

## 💻 Run Locally

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Start the frontend:

   ```bash
   npm run dev
   ```

4. Start the backend in a separate terminal:

   ```bash
   cd backend
   npm install
   npm start
   ```

5. Configure your backend `.env` file:

   ```env
   OPENSMS_API_KEY=your_api_key
   FRONTEND_URL=http://localhost:5173
   ```

## 👨‍💻 Developer

**Ayush Kumar Bansal**

---

*Note: This project is developed for learning and demonstration purposes. Do not rely on it as your only emergency communication method.*
