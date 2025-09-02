# Zicops Tech Labs

## Project Overview

Welcome to **Zicops Tech Labs**, a gamified dashboard designed to help developers explore various technologies in an interactive way. This project simulates a "Pac-Man"-style interface where users can navigate a grid of technology icons. By moving a Pac-Man character to a specific lab icon and clicking "Enter Lab," the user is directed to the official documentation or website for that technology.

The application includes an access gate with a time-bound session, adding a layer of challenge and realism.

## Features

-   **Interactive Dashboard**: A 5x5 grid representing different technology labs.
-   **Gamified Navigation**: Use directional controls to move a Pac-Man character around the grid.
-   **Dynamic "Enter Lab" Button**: The button text changes based on the lab the Pac-Man character is currently on (e.g., "Enter React Lab").
-   **Access Gate**: A sci-fi themed login screen with a password gate (`lab123`).
-   **Time-Limited Session**: Users have 10 minutes to explore the labs before the session ends. A timer shows the remaining time and displays a warning when time is running out.
-   **Interactive Animations**: Features like a circular fade-out animation for the dialpad on successful login and sliding doors to grant access.
-   **Responsive Design**: The interface is optimized for both desktop and mobile views.

## Technologies Used

-   **React**: The core library for building the user interface.
-   **TypeScript**: Ensures type safety and improves code quality.
-   **Tailwind CSS**: A utility-first CSS framework for rapid and consistent styling.
-   **Lucide React**: For icons used in the access gate and dashboard.
-   **React Icons**: Provides a wide range of popular technology icons.
-   **Shadcn/ui**: Used for pre-styled components like the Dropdown Menu.

## How to Run the Project

1.  **Clone the repository**:
    ```bash
    git clone [repository-url]
    cd zicops-tech-labs
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the application**:
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## How to Use the Lab

1.  On the access gate screen, enter the password: `lab123`.
2.  Click the **"Enter Lab"** button.
3.  The lab dashboard will appear, and your 10-minute session will begin.
4.  Use the directional buttons (↑, ↓, ←, →) to move the Pac-Man character to the desired technology icon.
5.  Click the **"Enter [Tech Name] Lab"** button to open the technology's official documentation in a new tab.
6.  You can also click the `=` button in the center of the directional pad to enter a lab.
7.  To end your session, click the **"Exit Lab"** button.

## Code Structure

-   `src/components/LabAccessGate.jsx`: Manages the initial access screen, password authentication, and time-based session logic.
-   `src/components/LabDashboard.jsx`: The main component for the interactive grid, handling player movement, lab interactions, and time display.
-   `src/components/ui/`: Contains UI components styled with Shadcn/ui.
-   `src/Pacman.webp`: The image file for the Pac-Man character.

## Project Visuals

Images and videos showcasing the project's functionality are stored in the src/assets folder.

1. The Access Gate
2. The Lab Dashboard
3. Unlocking the Gate
4. Watch the circular fade-out and the doors sliding open after a successful login.

---

---

## License

This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).