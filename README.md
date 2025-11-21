Hotel Booking System

This project implements a robust, four-step hotel booking form using React and Redux Toolkit for centralized state management. The solution is designed to handle complex multi-step data flow, ensuring data persistence when navigating back through the form.

Live Demo URL: https://nhotelbooking.netlify.app/

GitHub Repository: https://github.com/NarminGuliyeva/Hotel-booking

Setup Instructions

This project was bootstrapped with Vite and uses npm.


Clone the repository:

git clone https://github.com/NarminGuliyeva/Hotel-booking


Install dependencies:

npm install


Start the application in development mode:

npm run dev


Technology Stack

Frontend: React.js (with TypeScript). Core UI development and component structure.

State Management: Redux Toolkit. Centralized, predictable state management for cross-step data persistence (bookingData, currentStep).

Form Handling: react-hook-form. High-performance, isolated form state and validation within each step (Step 1 and Step 2).

UI Components: rsuite. Used for consistent UI elements (Select, DatePicker, etc.).

Bundler/Compiler: Vite. Fast development server and optimized production build.


Architecture and Data Flow

The booking process is structured into four distinct steps managed by Redux.

Multi-Step Flow

Step 1 (Configuration): Collects basic trip details (Dates, Days, Hotel, Board Type).

Step 2 (Daily Configuration): Allows per-day meal selections. The dailySelections array size is dynamically determined by Step 1's numberOfDays.

Step 3 (Summary): Displays the final cost calculation and selected details for review.

Step 4 (Confirmation): Success state after booking is confirmed.


Future Scope

API Integration: Connect Step 3/4 with a real backend API for payment processing.

Pricing Complexity: Introduce dynamic pricing (seasonal rates, weekend surcharges) to the calculation logic.
