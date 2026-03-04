# Task Management App (Trello Clone)

A modern task management application built with Angular 19, featuring drag-and-drop functionality, state management, and optimistic updates.

## 🚀 Features

### Key Concepts Implemented

1. **Drag & Drop CDK**
   - Drag and drop tasks between lists
   - Drag and drop lists to reorder them
   - Smooth animations and visual feedback
   - Connected drop lists for cross-list dragging

2. **Dynamic Components**
   - Standalone components architecture
   - Task cards with inline editing
   - Dynamic task creation and deletion
   - Real-time UI updates

3. **State Management**
   - Centralized state management service
   - RxJS Observables for reactive data flow
   - Immutable state updates
   - Subscription-based component communication

4. **Optimistic Updates**
   - Instant UI feedback before API response
   - Simulated API calls with delays
   - Smooth user experience
   - Error handling ready for real backend integration

## 📋 Features

- ✅ Create, edit, and delete boards
- ✅ Create, edit, and delete lists
- ✅ Create, edit, and delete tasks
- ✅ Drag and drop tasks between lists
- ✅ Drag and drop lists to reorder
- ✅ Task priority levels (Low, Medium, High)
- ✅ Task descriptions and tags
- ✅ Due dates for tasks
- ✅ Responsive design
- ✅ Beautiful gradient background
- ✅ Hover effects and animations

## 🛠️ Technologies

- **Angular 19** - Latest Angular framework with standalone components
- **Angular CDK** - Component Dev Kit for drag-and-drop
- **RxJS** - Reactive programming for state management
- **TypeScript** - Type-safe development
- **SCSS** - Advanced styling with variables and nesting

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── board/          # Board container component
│   │   ├── task-list/      # List component with drop zones
│   │   └── task-card/      # Individual task card with editing
│   ├── models/
│   │   ├── board.model.ts  # Board interface and DTOs
│   │   ├── list.model.ts   # List interface and DTOs
│   │   └── task.model.ts   # Task interface and DTOs
│   ├── services/
│   │   └── state-management.service.ts  # Centralized state with optimistic updates
│   ├── app.ts
│   ├── app.config.ts
│   └── app.routes.ts
└── styles.scss
```

## 🎯 Architecture Highlights

### State Management Service

The `StateManagementService` implements:
- Centralized application state
- BehaviorSubject for reactive state updates
- Optimistic update pattern for all mutations
- Simulated async operations (300-500ms delays)
- Demo data initialization

### Drag & Drop Implementation

Using Angular CDK's drag-drop module:
- `cdkDropList` for drop zones
- `cdkDrag` for draggable items
- `cdkDropListConnectedTo` for cross-list dragging
- Custom placeholder styling
- Smooth animation transitions

### Component Communication

- Parent-child communication via `@Input()` and `@Output()`
- Service-based state updates
- Observable subscriptions for reactive updates
- Event emitters for user actions

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. Navigate to the project directory:
   ```bash
   cd d:\angular\taskmgmt
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:4200
   ```

## 🎮 Usage

### Creating Lists

1. Click "Add another list" button
2. Enter list title
3. Press Enter or click "Add List"

### Creating Tasks

1. Click "Add a card" in any list
2. Enter task title
3. Press Enter or click "Add Card"

### Editing Tasks

1. Click the three dots (⋯) on a task card
2. Select "Edit"
3. Modify title and description
4. Click "Save"

### Drag and Drop

- **Move Tasks**: Click and drag a task card to another list
- **Reorder Lists**: Click and drag the grip icon (⋮⋮) on a list header

### Setting Priority

1. Click the three dots (⋯) on a task card
2. Select priority level (Low, Medium, High)
3. The color badge will update automatically

### Deleting Items

- **Delete Task**: Click ⋯ → Delete on task card
- **Delete List**: Click ⋯ → Delete List (deletes all tasks in the list)

## 🎨 Customization

### Styling

Global styles are in `src/styles.scss`
Component-specific styles are in each component's `.scss` file

### Colors

The app uses a purple gradient background and Trello-inspired colors:
- Primary Blue: `#0079bf`
- High Priority: `#eb5a46`
- Medium Priority: `#f2d600`
- Low Priority: `#61bd4f`

### Adding New Features

1. **Backend Integration**: Replace simulated API calls in `state-management.service.ts` with real HTTP calls
2. **User Authentication**: Add auth service and guards
3. **Multiple Boards**: Implement board routing
4. **Real-time Collaboration**: Add WebSocket support
5. **Persistence**: Connect to a database (MongoDB, PostgreSQL, etc.)

## 📚 Learning Resources

- [Angular CDK Drag & Drop](https://material.angular.io/cdk/drag-drop/overview)
- [RxJS Observable](https://rxjs.dev/guide/observable)
- [Angular Standalone Components](https://angular.dev/guide/components/standalone)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🐛 Known Limitations

- Data is stored in memory (resets on page refresh)
- No backend integration (simulated with delays)
- Single board only (can be extended for multiple boards)
- No user authentication

## 🚀 Future Enhancements

- [ ] Local storage persistence
- [ ] Multiple boards with routing
- [ ] User authentication and authorization
- [ ] Backend API integration
- [ ] Real-time collaboration
- [ ] Task comments and attachments
- [ ] Search and filter functionality
- [ ] Dark mode
- [ ] Mobile responsive improvements
- [ ] Keyboard shortcuts

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

Built with ❤️ using Angular 19
