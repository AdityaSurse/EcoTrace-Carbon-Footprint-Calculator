# EcoTrace: Carbon Footprint Calculator

**EcoTrace** is a sophisticated web application designed to help individuals measure, visualize, and reduce their annual carbon emissions. Built with a focus on "Natural Tones" aesthetics and user-centric data visualization, it provides a clear path toward understanding personal environmental impact.

![EcoTrace Preview](https://placehold.co/1200x600/F5F2ED/2D3A28?text=EcoTrace+Preview)

## 🌿 Features

-   **Interactive Assessment**: Calculate emissions across three key pillars:
    -   **Transportation**: Private car usage, public transit, and air travel.
    -   **Diet & Food**: From plant-based to meat-heavy lifestyle choices.
    -   **Home Energy**: Electricity and heating consumption metrics.
-   **Dynamic Visualization**: 
    -   High-fidelity pie charts using **Recharts** for impact breakdown.
    -   Tiered progress indicators comparing your results to the **Global Average (4.0t)** and **Sustainable Target (2.0t)**.
-   **Personalized Action Plan**: Context-aware reduction tips tailored to your highest contributing factors.
-   **Aesthetic UI**: A "Natural Tones" theme built with Tailwind CSS, utilizing a soft serif-typography and earth-inspired color palette.

## 🛠️ Tech Stack

-   **Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Animations**: [Motion](https://motion.dev/)
-   **Charts**: [Recharts](https://recharts.org/)
-   **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/ecotrace.git
    cd ecotrace
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env` file in the root directory and add the following (required for advanced features, though the app works locally without them for basic calculations):
    ```env
    VITE_APP_URL="http://localhost:3000"
    ```

4.  **Start the development server**:
    ```bash
    npm run dev
    ```

5.  **Build for production**:
    ```bash
    npm run build
    ```

## 📊 Methodology

EcoTrace utilizes standardized emission factors (tCO2e) based on the **2023 Global Carbon Budget** and IPCC guidelines. 
-   **Transport**: Calculated based on average fuel efficiencies and occupancy.
-   **Diet**: Values derived from lifecycle assessments (LCA) of different protein sources.
-   **Energy**: Regional electricity grid mix averages per kWh.

## 📄 License

This project is licensed under the Apache-2.0 License - see the [LICENSE](LICENSE) file for details.

## 🌍 Contribution

Contributions are welcome! If you have ideas for more accurate emission factors or integration with smart meters, please feel free to open an issue or submit a pull request.

---
*Developed with ❤️ for a more sustainable planet.*
