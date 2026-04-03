# Effort Estimator Demo

A React + TypeScript application for estimating project effort, sprint allocations, and timelines for software development projects.

## Features

- **Project Setup**: Define project details, sprint duration, and public holidays
- **Resource Management**: Add team members with roles (QA, API_DEV, UI_DEV, BA, PM) and capacities
- **Feature Estimation**: Create features with effort estimates per role
- **Sequential Allocation**: Development (API/UI) completed before QA testing begins
- **Sprint Planning**: Automatic allocation across sprints with capacity constraints
- **Results Visualization**: View completion dates, sprint allocations, and team utilization

## Demo

Click "Load Sample Data" to see a complete example with realistic project data.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with modern design
- **State Management**: React hooks

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Gowtham-Rajendran/effort-estimator-demo.git
   cd effort-estimator-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1. **Load Sample Data**: Click the button to populate with example data
2. **Or Manual Setup**:
   - Create a project with start/end dates and sprint details
   - Add resources with their roles and daily capacities
   - Add features with effort estimates per role
3. **Calculate Estimation**: View sprint allocations, completion dates, and utilization

## Estimation Logic

- **Sequential Phases**: Dev (API_DEV, UI_DEV) → QA → BA/PM
- **Sprint Allocation**: Effort split across sprints based on available capacity
- **Completion Dates**: Calculated from sprint end dates
- **Utilization**: Percentage of capacity used per role

## Project Structure

```
src/
├── components/          # React components
│   ├── ProjectForm.tsx
│   ├── ResourceForm.tsx
│   ├── FeatureForm.tsx
│   ├── ResourceList.tsx
│   ├── FeatureList.tsx
│   └── EstimationView.tsx
├── types/               # TypeScript type definitions
├── utils/               # Estimation calculation logic
└── App.tsx              # Main application
```

## Contributing

Feel free to fork and contribute improvements!

## License

MIT License
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
