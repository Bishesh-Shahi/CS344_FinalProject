# Wazoo's Pizza - User & Deployment Manual

**Author:** Bishesh Shahi

## 1. Deployment Manual

### Prerequisites
*   **Node.js**: Ensure Node.js (v18 or higher) is installed on your machine.
*   **NPM**: Comes with Node.js.

### Installation Steps
1.  **Unzip the Project**: Extract the project files to a folder on your computer.
2.  **Open Terminal**: Navigate to the project root directory in your terminal.
    ```bash
    cd path/to/project
    ```
3.  **Install Dependencies**: Run the following command to install all required libraries.
    ```bash
    npm install
    ```
4.  **Database Setup**: The project comes with a pre-configured SQLite database (`api/pizza.sqlite`). No additional setup is required.

### Running the Application
1.  **Start the Server & Frontend**: Run the build command and then start the server.
    ```bash
    npm run build
    node api/server.js
    ```
2.  **Access the App**: Open your web browser and go to:
    ```
    http://localhost:3000
    ```

### Why React & TanStack Router? (Requirement #7)
*   **React**: Chosen for its component-based architecture, making it easy to build reusable UI elements like the Pizza Card and Modal. It ensures a fast, interactive user experience without reloading the page.
*   **TanStack Router**: Used for client-side routing. It provides type-safe routing and manages the URL state, allowing users to bookmark specific pages (like a specific order receipt) and navigate back/forward seamlessly.
*   **TanStack Query**: Used for data fetching. It handles caching and background updates, ensuring the menu and order history are always up-to-date without manual refreshing.

---

## 2. User Manual

### Home Page
*   **Pizza of the Day**: See the special pizza featured for today.
*   **Menu**: Browse the full list of available pizzas. Click on any pizza image to see details.

### Ordering
1.  **Add to Cart**: Select a size (S, M, L) and click "Add to Cart".
2.  **View Cart**: Click the cart icon in the top right corner to review your items.
3.  **Checkout**: Click the "Order" button in the cart. Your order will be placed, and you will be redirected to the order confirmation page.

### Order History
*   Click on "Past Orders" in the navigation bar to see a list of all your previous orders.
*   Click on any order ID to view the full receipt for that specific order.

### Contact
*   Use the "Contact" page to send us a message or feedback.
