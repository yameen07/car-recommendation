# Car Recommendation Assistant

An agentic AI-powered chat application that helps users find their perfect car through a conversational interface. Built with React Native (Expo) and Node.js.

## Product Goal

To provide a consumer-grade, transparent car recommendation service that asks intelligent clarifying questions and explains *why* a car fits the user's needs.

## Architecture

The project follows a clean separation of concerns:

-   **Frontend (`car-recommendation-assistant-fe`)**:
    -   **Tech**: React Native (Expo), React Native Paper, TypeScript.
    -   **Pattern**: Functional Components + Custom Hooks.
    -   **Structure**: `src/` directory containing `components`, `screens`, `hooks`, `services` and `models`. All logic is abstracted into hooks like `useCarAgent`.

-   **Backend (`backend`)**:
    -   **Tech**: Node.js, Express, TypeScript.
    -   **Logic**: State-machine driven Agent (`COLLECTING` -> `RECOMMENDING`).
    -   **Service**: Designed to wrap LLM providers (currently mocked for stability/cost).

## Getting Started

### Prerequisites

-   Node.js (v18+)
-   Expo CLI
-   iOS Simulator or Android Emulator

### Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm run dev
    ```
    The server runs on `http://localhost:3000`.

### Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd car-recommendation-assistant-fe
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Expo app:
    ```bash
    npx expo start
    ```
4.  Press `i` for iOS simulator or run on Android emulator.

## Key Decisions

-   **Agent Loop**: We implemented an explicit state machine for the agent to ensure it knows when to ask vs when to recommend.
-   **Streaming UI**: The UI supports streaming text updates (simulated in mock) and structured data rendering (Cards).
-   **No "Over-Engineering"**: Kept backend simple with in-memory session storage as per requirements.

## Deployment (Future Steps)

-   **Backend**: Ready for deployment on Render or Railway. Just set `PORT` environment variable.
-   **Frontend**: Can be built via EAS Build or published to stores.
